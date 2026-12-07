/*!
 * review-kit v1.0 — оверлей «авторский надзор / приёмка заказчика».
 * Один файл, без зависимостей. Накладывается поверх любой открытой страницы.
 * Заказчик отмечает места, оставляет замечания, предлагает замену текста, прикладывает снимок экрана,
 * а в конце сохраняет один файл «Правки от … по …» (.md, а если есть снимки — .zip с картинками).
 * На живой сайт ничего не вносится: это только предложения автору.
 *
 * Подключение:
 *   <script src="review-kit.js" data-project="Название проекта" data-hide="#mobile-dock"></script>
 * Ссылка для заказчика: https://сайт/?review=1&by=Имя   (by — подпись для файла, необязательно)
 */
(function () {
  'use strict';
  if (window.__reviewKit) return;

  var SCRIPT = document.currentScript;
  var qs = new URLSearchParams(location.search);

  function dataAttrs(s) {
    var out = {};
    if (!s) return out;
    ['project', 'version', 'sections', 'hide', 'lib', 'accent', 'by', 'embedded'].forEach(function (k) {
      var v = s.getAttribute('data-' + k);
      if (v) out[k] = v;
    });
    return out;
  }

  var cfg = Object.assign(
    {
      project: (document.title.split(/[|·—]/)[0] || 'Сайт').trim(),
      version: '',
      sections: '[data-review-section]',
      hide: '',
      lib: '',
      accent: '#0c369e',
      by: '',
      embedded: '',
    },
    dataAttrs(SCRIPT),
    window.REVIEW_KIT || {}
  );
  var isEmbeddedStudio = cfg.embedded === 'studio' || qs.get('rk_studio') === '1';
  if (!cfg.lib && SCRIPT && SCRIPT.src) cfg.lib = new URL('vendor/html2canvas-pro.min.js', SCRIPT.src).href;

  var slug = function (s) {
    return String(s).toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-+|-+$/g, '');
  };
  var STORE = 'rk:v1:' + slug(cfg.project);

  /* ---------- состояние ---------- */
  var state = (function () {
    try {
      var s = JSON.parse(localStorage.getItem(STORE) || 'null');
      if (s && Array.isArray(s.items)) return s;
    } catch (e) {}
    return { reviewer: '', items: [] };
  })();
  if (qs.get('by')) state.reviewer = qs.get('by');
  else if (!state.reviewer && cfg.by) state.reviewer = cfg.by;

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(state));
    } catch (e) {}
  }

  var ui = { mode: 'idle', sheet: null, ctx: null, type: 'issue', hlEl: null, swallowUntil: 0 };

  /* ---------- утилиты ---------- */
  var norm = function (s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var uid = function () {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };
  var debounce = function (fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  };
  var nextFrame = function () {
    return new Promise(function (r) {
      requestAnimationFrame(function () {
        requestAnimationFrame(r);
      });
    });
  };
  var isMobile = function () {
    return matchMedia('(max-width: 720px)').matches;
  };

  var TYPES = {
    issue: { icon: '⚠️', label: 'Замечание', md: 'Замечание' },
    plus: { icon: '👍', label: 'Нравится', md: 'Нравится' },
    idea: { icon: '💡', label: 'Идея', md: 'Идея' },
    text: { icon: '✎', label: 'Замена текста', md: 'Замена текста' },
  };

  /* ---------- снимки (IndexedDB с запасным вариантом в памяти) ---------- */
  var mem = new Map();
  var dbp;
  function openDb() {
    return (
      dbp ||
      (dbp = new Promise(function (res, rej) {
        var r = indexedDB.open('review-kit', 1);
        r.onupgradeneeded = function () {
          r.result.createObjectStore('shots');
        };
        r.onsuccess = function () {
          res(r.result);
        };
        r.onerror = function () {
          rej(r.error);
        };
      }))
    );
  }
  function idbDo(mode, fn) {
    return openDb().then(function (db) {
      return new Promise(function (res, rej) {
        var t = db.transaction('shots', mode);
        var rq = fn(t.objectStore('shots'));
        t.oncomplete = function () {
          res(rq && rq.result);
        };
        t.onerror = function () {
          rej(t.error);
        };
      });
    });
  }
  function putShot(id, blob) {
    mem.set(id, blob);
    return idbDo('readwrite', function (s) {
      return s.put(blob, STORE + ':' + id);
    }).catch(function () {});
  }
  function getShot(id) {
    if (mem.has(id)) return Promise.resolve(mem.get(id));
    return idbDo('readonly', function (s) {
      return s.get(STORE + ':' + id);
    }).catch(function () {
      return null;
    });
  }
  function delShot(id) {
    mem.delete(id);
    return idbDo('readwrite', function (s) {
      return s.delete(STORE + ':' + id);
    }).catch(function () {});
  }

  /* ---------- DOM: поиск, секции, селекторы ---------- */
  var host = document.createElement('div');
  host.id = 'rk-host';
  host.setAttribute('data-rk-ignore', '');
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;';
  var root = host.attachShadow({ mode: 'open' });

  var pinsHost = document.createElement('div');
  pinsHost.id = 'rk-pins';
  pinsHost.setAttribute('data-rk-ignore', '');
  pinsHost.style.cssText =
    'position:absolute;left:0;top:0;width:0;height:0;z-index:2147482000;pointer-events:none;overflow:visible;';
  var pinsRoot = pinsHost.attachShadow({ mode: 'open' });

  function inUI(n) {
    return n === host || n === pinsHost || (n && n.closest && n.closest('[data-rk-ignore]'));
  }

  var INLINE = { A: 1, B: 1, I: 1, EM: 1, STRONG: 1, SPAN: 1, SMALL: 1, CODE: 1, BR: 1, MARK: 1, U: 1, SUB: 1, SUP: 1, ABBR: 1 };
  var NOEDIT = { SCRIPT: 1, STYLE: 1, INPUT: 1, TEXTAREA: 1, SELECT: 1, OPTION: 1, IMG: 1, SVG: 1, CANVAS: 1, VIDEO: 1, IFRAME: 1, HTML: 1, BODY: 1 };

  function isTextLeaf(el) {
    if (!el || NOEDIT[el.tagName]) return false;
    var t = norm(el.textContent);
    if (t.length < 2 || t.length > 700) return false;
    for (var i = 0; i < el.children.length; i++) if (!INLINE[el.children[i].tagName]) return false;
    return true;
  }

  function cssPath(el) {
    var parts = [];
    var n = el;
    while (n && n.nodeType === 1 && n !== document.body && parts.length < 9) {
      if (n.id && document.querySelectorAll('#' + CSS.escape(n.id)).length === 1) {
        parts.unshift('#' + CSS.escape(n.id));
        return parts.join(' > ');
      }
      var part = n.tagName.toLowerCase();
      var cls = Array.prototype.find.call(n.classList, function (c) {
        return !/^(active|selected|open|is-|rk-|hover|focus|show|on$)/.test(c);
      });
      if (cls) part += '.' + CSS.escape(cls);
      var sibs = Array.prototype.filter.call(n.parentElement.children, function (s) {
        return s.tagName === n.tagName;
      });
      if (sibs.length > 1) part += ':nth-of-type(' + (sibs.indexOf(n) + 1) + ')';
      parts.unshift(part);
      n = n.parentElement;
    }
    return parts.join(' > ') || 'body';
  }

  function sectionOf(el) {
    var s = el.closest(cfg.sections);
    if (s) return { id: s.id || '', title: s.getAttribute('data-review-section') || (s.querySelector('h1,h2,h3') || {}).textContent || s.id || 'Раздел' };
    var tag = el.closest('header,footer,nav');
    if (tag) return { id: '', title: { HEADER: 'Шапка', FOOTER: 'Подвал', NAV: 'Навигация' }[tag.tagName] };
    return { id: '', title: 'Страница' };
  }

  function excerptOf(el) {
    var t = norm(el.textContent);
    if (!t) t = el.getAttribute('alt') || el.getAttribute('aria-label') || '<' + el.tagName.toLowerCase() + '>';
    return t.length > 90 ? t.slice(0, 90) + '…' : t;
  }

  function findEl(it) {
    var needles = [it.before, it.after].filter(Boolean).map(norm);
    if (it.selector) {
      try {
        var el = document.querySelector(it.selector);
        if (el) {
          if (!needles.length) return el;
          if (needles.indexOf(norm(el.textContent)) >= 0) return el;
        }
      } catch (e) {}
    }
    var probe = needles.length ? null : (it.excerpt || '').replace(/…$/, '');
    if (!needles.length && !probe) return null;
    var all = document.body.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      var c = all[i];
      if (inUI(c) || NOEDIT[c.tagName]) continue;
      if (c.children.length > 4) continue;
      var tx = norm(c.textContent);
      if (needles.length ? needles.indexOf(tx) >= 0 : tx.indexOf(probe) === 0 && tx.length < probe.length + 40) return c;
    }
    return null;
  }

  function targetAt(x, y) {
    var el = document.elementFromPoint(x, y);
    if (!el || inUI(el)) return null;
    while (el.parentElement && INLINE[el.tagName] && el.parentElement !== document.body) el = el.parentElement;
    return el;
  }

  /* ---------- применение замен текста на странице ---------- */
  var pageStyle = document.createElement('style');
  pageStyle.setAttribute('data-rk-ignore', '');
  pageStyle.textContent =
    '[data-rk-edited]{outline:2px dashed ' + cfg.accent + ' !important;outline-offset:3px}' +
    'body.rk-pick,body.rk-pick *{cursor:crosshair !important;user-select:none !important;-webkit-user-select:none !important}body.rk-pick{touch-action:none}' +
    (cfg.hide ? cfg.hide + '{display:none !important}' : '');

  function applyEdit(it) {
    var el = findEl(it);
    if (!el) return;
    if (norm(el.textContent) !== norm(it.after)) el.textContent = it.after;
    el.setAttribute('data-rk-edited', '1');
  }
  function applyAllEdits() {
    state.items.forEach(function (it) {
      if (it.after) applyEdit(it);
    });
  }

  /* ---------- UI ---------- */
  var UI_CSS =
    ':host{all:initial}[hidden]{display:none !important}*{box-sizing:border-box;font-family:system-ui,-apple-system,"SF Pro Text","Segoe UI",sans-serif}' +
    '.wrap{--a:' + cfg.accent + ';--ink:#1c1b19;--mut:#6b6760;--line:rgba(28,27,25,.16);--bg:#fcfbf8;position:fixed;inset:0;pointer-events:none;color:var(--ink);font-size:14px;line-height:1.4}' +
    'button{font:inherit;cursor:pointer;border:0;background:none;color:inherit;-webkit-tap-highlight-color:transparent}' +
    '.bar,.hint,.tab,.sheet,.toast{pointer-events:auto}' +
    '.bar{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:1px;background:#17181a;border-radius:5px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.28)}' +
    '.bar button{color:#fff;padding:13px 16px;font-weight:600;font-size:13.5px;white-space:nowrap;min-height:48px}' +
    '.bar .pri{background:var(--a)}.bar .x{color:#b8b6b0;padding:13px 14px}' +
    '.bar .count{display:inline-block;min-width:20px;padding:0 5px;margin-left:4px;background:#fff;color:var(--a);border-radius:3px;font-size:12px;text-align:center}' +
    '.hint{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:14px;background:var(--a);color:#fff;padding:8px 8px 8px 16px;border-radius:5px;font-weight:600;box-shadow:0 10px 30px rgba(0,0,0,.28);white-space:nowrap}' +
    '.hint button{background:rgba(255,255,255,.18);padding:10px 14px;border-radius:4px;font-weight:600}' +
    '.tab{position:fixed;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));background:var(--a);color:#fff;padding:12px 16px;border-radius:5px;font-weight:600;box-shadow:0 8px 24px rgba(0,0,0,.25)}' +
    '.hl{position:fixed;border:2px solid var(--a);background:rgba(12,54,158,.08);border-radius:2px;pointer-events:none}' +
    '.sel{position:fixed;border:2px solid #e11d48;background:rgba(225,29,72,.12);border-radius:2px;pointer-events:none;box-shadow:0 0 0 9999px rgba(0,0,0,.28)}' +
    '.hl.flash{animation:fl 1.7s ease-out}@keyframes fl{0%,40%{background:rgba(12,54,158,.28)}100%{background:rgba(12,54,158,.04)}}' +
    '.hl-l{position:absolute;left:-2px;top:-22px;background:var(--a);color:#fff;font-size:11px;font-weight:600;padding:2px 7px;border-radius:3px;white-space:nowrap;max-width:70vw;overflow:hidden;text-overflow:ellipsis}' +
    '.sheet{position:fixed;left:0;right:0;bottom:var(--kb,0px);max-height:82vh;background:var(--bg);border-radius:10px 10px 0 0;box-shadow:0 -12px 40px rgba(0,0,0,.22);display:flex;flex-direction:column;border-top:1px solid var(--line)}' +
    '.sh-head{padding:6px 16px 8px;touch-action:none;flex:none}.grab{width:42px;height:4px;border-radius:3px;background:rgba(28,27,25,.25);margin:4px auto 8px}' +
    '.sh-row{display:flex;justify-content:space-between;align-items:center;gap:10px}.sh-title{margin:0;font-size:17px;font-weight:700}' +
    '.x2{width:36px;height:36px;border:1px solid var(--line);border-radius:4px;color:var(--mut)}' +
    '.sh-body{overflow-y:auto;padding:4px 16px calc(18px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}' +
    '.ctx{background:#f1efe9;border-left:3px solid var(--a);padding:8px 11px;margin:4px 0 12px;font-size:12.5px;color:var(--mut)}' +
    '.ctx b{display:block;color:var(--ink);font-size:13px}' +
    '.types{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}' +
    '.types button{border:1px solid var(--line);border-radius:4px;padding:11px 4px;font-weight:600;font-size:13px;background:#fff;min-height:46px}' +
    '.types button.on{border-color:var(--a);background:rgba(12,54,158,.08);color:var(--a)}' +
    'textarea,input.nm{width:100%;border:1px solid var(--line);border-radius:4px;padding:11px 12px;font-size:16px;background:#fff;color:var(--ink);resize:vertical}' +
    'textarea{min-height:92px}textarea:focus,input:focus{outline:2px solid var(--a);outline-offset:-1px}' +
    'details.rep{margin:10px 0;border:1px solid var(--line);border-radius:4px;background:#fff}' +
    'details.rep summary{padding:11px 12px;font-weight:600;cursor:pointer;list-style:none}details.rep summary::-webkit-details-marker{display:none}' +
    'details.rep[open] summary{border-bottom:1px solid var(--line)}details.rep .in{padding:10px 12px}.hint2{font-size:12px;color:var(--mut);margin-top:6px}' +
    '.chk{display:flex;align-items:center;gap:9px;margin:12px 0;font-size:14px}.chk input{width:20px;height:20px;accent-color:var(--a)}' +
    '.btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;border-radius:5px;font-weight:700;font-size:15px;background:#fff;border:1px solid var(--line)}' +
    '.btn.pri{background:var(--a);border-color:var(--a);color:#fff}.btn[disabled]{opacity:.45}' +
    '.btns{display:grid;gap:8px;margin-top:14px}.link{color:var(--mut);text-decoration:underline;font-size:13px;padding:8px;text-align:center}' +
    '.it{display:grid;grid-template-columns:30px 1fr auto;gap:10px;padding:12px 0;border-bottom:1px solid var(--line)}' +
    '.it .n{width:26px;height:26px;border-radius:3px;color:#fff;font-weight:700;font-size:13px;display:grid;place-items:center;background:var(--a)}' +
    '.it .t{font-size:12px;font-weight:700;color:var(--mut)}.it .ex{font-size:12.5px;color:var(--mut);margin:2px 0}' +
    '.it .cm{font-size:14px;margin-top:3px;white-space:pre-wrap}.it .df{font-size:13px;margin-top:5px;background:#f1efe9;padding:6px 8px;border-radius:3px}' +
    '.it .df s{color:#b3261e}.it .df b{color:#15803d}.it img{display:block;width:100%;max-width:220px;margin-top:8px;border:1px solid var(--line);border-radius:3px}' +
    '.it .acts{display:flex;flex-direction:column;gap:6px}.it .acts button{border:1px solid var(--line);border-radius:4px;padding:7px 9px;font-size:12px;font-weight:600;background:#fff;white-space:nowrap}' +
    '.empty{padding:22px 4px;color:var(--mut);text-align:center}' +
    '.sh-body{min-height:0;flex:0 1 auto}.sh-body.lm{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}' +
    '.lm .list{overflow-y:auto;flex:1 1 auto;min-height:90px;-webkit-overflow-scrolling:touch}' +
    '.lm .foot{flex:none;position:static;border-top:1px solid var(--line);padding:10px 0 calc(12px + env(safe-area-inset-bottom));margin-top:0}' +
    '.foot input.nm{min-height:44px;padding:8px 12px}.row2{display:grid;grid-template-columns:1fr;gap:8px;margin-top:10px}#rk-actions:has(#rk-share:not([hidden])){grid-template-columns:1fr 1fr}' +
    '.btn.sm{min-height:46px;font-size:14.5px}.minilinks{display:flex;justify-content:center;gap:20px}.minilinks .link{padding:10px 6px}' +
    '.foot{position:sticky;bottom:0;background:var(--bg);padding-top:10px;border-top:1px solid var(--line);margin-top:8px}' +
    'label.nl{display:block;font-size:12px;font-weight:600;color:var(--mut);margin:0 0 4px}' +
    '.toast{position:fixed;left:50%;transform:translateX(-50%);top:calc(14px + env(safe-area-inset-top));background:#17181a;color:#fff;padding:10px 15px;border-radius:5px;font-size:13.5px;font-weight:600;max-width:90vw;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,.3)}' +
    '@media(max-width:720px){.bar{left:10px;right:10px;transform:none}.bar button{flex:1;padding:13px 6px;font-size:13px}.bar .x{flex:0 0 46px}.hint{left:10px;right:10px;transform:none;justify-content:space-between;white-space:normal}.tab{right:10px}}' +
    '@media(min-width:721px){.sheet{left:auto;top:0;right:0;bottom:0;width:390px;max-height:none;border-radius:0;border-left:1px solid var(--line);border-top:0}.wrap.sheet-open .bar,.wrap.sheet-open .hint{left:calc((100% - 390px) / 2)}}';

  var PIN_CSS =
    '.pin{position:absolute;width:22px;height:22px;border-radius:3px;background:var(--c);color:#fff;font:700 12px system-ui,sans-serif;display:grid;place-items:center;pointer-events:auto;border:1.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);cursor:pointer;padding:0}' +
    '.t-issue{--c:#d97706}.t-plus{--c:#15803d}.t-idea{--c:#7c3aed}.t-text{--c:' + cfg.accent + '}' +
    '.pb{position:absolute;border:2px dashed var(--c);background:rgba(225,29,72,.05);pointer-events:none;border-radius:2px}';

  function $(s) {
    return root.querySelector(s);
  }

  function mountUI() {
    root.innerHTML =
      '<style>' + UI_CSS + '</style><div class="wrap">' +
      '<div class="hl" hidden><span class="hl-l"></span></div>' +
      '<div class="sel" hidden></div>' +
      '<div class="bar" role="toolbar" aria-label="Режим правок">' +
      '<button data-act="pick">＋ Отметить место</button>' +
      '<button data-act="general">Общее</button>' +
      '<button class="pri" data-act="list">Правки<span class="count">0</span></button>' +
      '<button class="x" data-act="collapse" aria-label="Свернуть" title="Свернуть">×</button></div>' +
      '<div class="hint" hidden><span>Коснитесь нужного места на странице</span><button data-act="cancel-pick">Отмена</button></div>' +
      '<button class="tab" data-act="expand" hidden>✎ Правки <span class="count">0</span></button>' +
      '<div class="sheet" hidden><div class="sh-head"><div class="grab"></div><div class="sh-row"><h3 class="sh-title"></h3><button class="x2" data-act="close-sheet" aria-label="Закрыть">✕</button></div></div><div class="sh-body"></div></div>' +
      '<div class="toast" hidden></div></div>';
    root.addEventListener('click', onUIClick);
    wireSwipe();
    wireKeyboard();
    setCount();
  }

  function setCount() {
    root.querySelectorAll('.count').forEach(function (n) {
      n.textContent = state.items.length;
    });
  }
  function toast(msg) {
    var t = $('.toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () {
      t.hidden = true;
    }, 2800);
  }

  /* подсветка выбранного элемента */
  function showHl(el, flash) {
    ui.hlEl = el;
    var hl = $('.hl');
    var r = el.getBoundingClientRect();
    hl.hidden = false;
    hl.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    var sec = sectionOf(el).title;
    hl.querySelector('.hl-l').textContent = norm(sec) + ' · ' + el.tagName.toLowerCase();
    hl.classList.remove('flash');
    if (flash) {
      void hl.offsetWidth;
      hl.classList.add('flash');
      setTimeout(function () {
        if (ui.hlEl === el && !ui.sheet && ui.mode !== 'pick') hideHl();
      }, 1900);
    }
  }
  function hideHl() {
    ui.hlEl = null;
    $('.hl').hidden = true;
  }
  function updateHl() {
    if (ui.hlEl && document.contains(ui.hlEl)) showHl(ui.hlEl, false);
  }

  /* режим «отметить место»: в студии — выделение области мышью (как «Ножницы»), на чужих сайтах — клик по блоку */
  var drag = null;
  function selBox() {
    if (!drag) return null;
    return {
      left: Math.min(drag.x0, drag.x1),
      top: Math.min(drag.y0, drag.y1),
      width: Math.abs(drag.x1 - drag.x0),
      height: Math.abs(drag.y1 - drag.y0),
    };
  }
  function drawSel() {
    var s = $('.sel');
    var b = selBox();
    if (!b) {
      s.hidden = true;
      return;
    }
    s.hidden = false;
    s.style.cssText = 'left:' + b.left + 'px;top:' + b.top + 'px;width:' + b.width + 'px;height:' + b.height + 'px';
  }
  function startPick() {
    closeSheet();
    ui.mode = 'pick';
    document.body.classList.add('rk-pick');
    $('.bar').hidden = true;
    var hint = $('.hint');
    hint.hidden = false;
    hint.querySelector('span').textContent = isEmbeddedStudio
      ? 'Зажмите кнопку мыши и выделите область, как на скриншоте'
      : 'Коснитесь нужного места на странице';
    if (isEmbeddedStudio) {
      document.addEventListener('pointerdown', regionDown, true);
      document.addEventListener('pointermove', regionMove, true);
      document.addEventListener('pointerup', regionUp, true);
    } else {
      document.addEventListener('pointermove', pickMove, true);
      document.addEventListener('pointerdown', pickMove, true);
      document.addEventListener('pointerup', pickUp, true);
    }
  }
  function stopPick() {
    ui.mode = 'idle';
    document.body.classList.remove('rk-pick');
    $('.bar').hidden = isEmbeddedStudio;
    $('.hint').hidden = true;
    drag = null;
    drawSel();
    hideHl();
    document.removeEventListener('pointermove', pickMove, true);
    document.removeEventListener('pointerdown', pickMove, true);
    document.removeEventListener('pointerup', pickUp, true);
    document.removeEventListener('pointerdown', regionDown, true);
    document.removeEventListener('pointermove', regionMove, true);
    document.removeEventListener('pointerup', regionUp, true);
  }
  function regionDown(e) {
    if (e.composedPath().indexOf(host) >= 0) return;
    e.preventDefault();
    e.stopPropagation();
    drag = { x0: e.clientX, y0: e.clientY, x1: e.clientX, y1: e.clientY };
    drawSel();
  }
  function regionMove(e) {
    if (!drag) return;
    e.preventDefault();
    drag.x1 = e.clientX;
    drag.y1 = e.clientY;
    drawSel();
  }
  async function regionUp(e) {
    if (!drag) return;
    e.preventDefault();
    e.stopPropagation();
    drag.x1 = e.clientX;
    drag.y1 = e.clientY;
    var b = selBox();
    var moved = b.width >= 10 || b.height >= 10;
    ui.swallowUntil = Date.now() + 600;
    stopPick();
    var el = targetAt(moved ? b.left + b.width / 2 : e.clientX, moved ? b.top + b.height / 2 : e.clientY);
    if (!moved) {
      // обычный клик без выделения — берём блок под курсором
      if (!el) {
        if (window.parent && window.parent !== window) window.parent.postMessage({ type: 'rk:pick-cancelled' }, window.location.origin);
        return;
      }
      var r = el.getBoundingClientRect();
      b = { left: r.left, top: r.top, width: r.width, height: r.height };
    }
    var sec = el ? sectionOf(el) : { title: 'Экран' };
    // Привязываем к элементу только если область по сути совпадает с ним, иначе это просто «кусок экрана»
    var tgt = el;
    if (moved && el) {
      var er = el.getBoundingClientRect();
      var ix = Math.max(0, Math.min(b.left + b.width, er.right) - Math.max(b.left, er.left));
      var iy = Math.max(0, Math.min(b.top + b.height, er.bottom) - Math.max(b.top, er.top));
      var inter = ix * iy;
      var coincide =
        inter / Math.max(1, b.width * b.height) > 0.6 && inter / Math.max(1, er.width * er.height) > 0.6;
      if (!coincide) tgt = null;
    }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'rk:picking-shot' }, window.location.origin);
    }
    var blob = await snapshot(null, b);
    var shotDataUrl = await blobToDataUrl(blob);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'rk:picked',
          selector: tgt ? cssPath(tgt) : '',
          section: norm(sec.title),
          excerpt: tgt ? excerptOf(tgt) : '',
          leaf: tgt ? isTextLeaf(tgt) : false,
          before: tgt && isTextLeaf(tgt) ? norm(tgt.textContent) : '',
          region: moved,
          box: {
            left: b.left,
            top: b.top,
            width: b.width,
            height: b.height,
            pageLeft: b.left + scrollX,
            pageTop: b.top + scrollY,
          },
          shotDataUrl: shotDataUrl,
          vw: innerWidth,
          vh: innerHeight,
        },
        window.location.origin
      );
    }
  }
  function blobToDataUrl(blob) {
    if (!blob) return Promise.resolve(null);
    return new Promise(function (res) {
      var fr = new FileReader();
      fr.onload = function () { res(typeof fr.result === 'string' ? fr.result : null); };
      fr.onerror = function () { res(null); };
      fr.readAsDataURL(blob);
    });
  }
  function pickMove(e) {
    if (e.composedPath().indexOf(host) >= 0) return;
    var el = targetAt(e.clientX, e.clientY);
    if (el) showHl(el, false);
    else hideHl();
  }
  async function pickUp(e) {
    var path = e.composedPath();
    if (path.indexOf(host) >= 0 || path.indexOf(pinsHost) >= 0) return;
    var el = targetAt(e.clientX, e.clientY);
    if (!el) return;
    e.preventDefault();
    e.stopPropagation();
    ui.swallowUntil = Date.now() + 600;
    stopPick();
    if (isEmbeddedStudio && window.parent && window.parent !== window) {
      var leaf = isTextLeaf(el);
      var sec = sectionOf(el);
      showHl(el, false);
      var blob = await snapshot(el);
      var shotDataUrl = await blobToDataUrl(blob);
      hideHl();
      window.parent.postMessage(
        {
          type: 'rk:picked',
          selector: cssPath(el),
          section: norm(sec.title),
          excerpt: excerptOf(el),
          leaf: leaf,
          before: leaf ? norm(el.textContent) : '',
          shotDataUrl: shotDataUrl,
          vw: innerWidth,
          vh: innerHeight,
        },
        window.location.origin
      );
      return;
    }
    openNoteForm(el);
  }
  document.addEventListener(
    'click',
    function (e) {
      if (ui.mode !== 'pick' && Date.now() > ui.swallowUntil) return;
      var path = e.composedPath();
      if (path.indexOf(host) >= 0 || path.indexOf(pinsHost) >= 0) return;
      e.preventDefault();
      e.stopPropagation();
    },
    true
  );

  /* листы */
  function openSheet(kind, title, html) {
    ui.sheet = kind;
    var s = $('.sheet');
    s.hidden = false;
    s.style.transition = '';
    s.style.transform = '';
    $('.sh-title').textContent = title;
    var b = $('.sh-body');
    b.className = 'sh-body';
    b.innerHTML = html;
    b.scrollTop = 0;
    $('.wrap').classList.add('sheet-open');
  }
  function closeSheet() {
    ui.sheet = null;
    ui.ctx = null;
    $('.sheet').hidden = true;
    $('.wrap').classList.remove('sheet-open');
    if (ui.mode !== 'pick') hideHl();
  }

  function scrollForSheet(el) {
    var r = el.getBoundingClientRect();
    if (isMobile()) {
      if (r.top > innerHeight * 0.34 || r.top < 0 || r.bottom < 0) window.scrollTo({ top: scrollY + r.top - innerHeight * 0.1, behavior: 'instant' });
    } else if (r.top < 0 || r.bottom > innerHeight) {
      window.scrollTo({ top: scrollY + r.top - innerHeight * 0.25, behavior: 'instant' });
    }
  }

  function typesHtml(sel) {
    return (
      '<div class="types">' +
      ['plus', 'issue', 'idea']
        .map(function (k) {
          return '<button type="button" data-type="' + k + '"' + (k === sel ? ' class="on"' : '') + '>' + TYPES[k].icon + ' ' + TYPES[k].label + '</button>';
        })
        .join('') +
      '</div>'
    );
  }

  function openNoteForm(el) {
    var leaf = isTextLeaf(el);
    var sec = sectionOf(el);
    ui.ctx = { el: el, selector: cssPath(el), section: sec, excerpt: excerptOf(el), leaf: leaf, before: leaf ? norm(el.textContent) : '' };
    ui.type = 'issue';
    scrollForSheet(el);
    showHl(el, false);
    openSheet(
      'note',
      'Что здесь поправить?',
      '<div class="ctx"><b>' + esc(norm(sec.title)) + '</b>«' + esc(ui.ctx.excerpt) + '»</div>' +
        typesHtml('issue') +
        '<textarea id="rk-comment" placeholder="Что здесь не так или что понравилось…"></textarea>' +
        (leaf
          ? '<details class="rep"><summary>✎ Заменить текст</summary><div class="in"><textarea id="rk-after">' + esc(ui.ctx.before) + '</textarea><div class="hint2">Покажем новый текст на странице и запишем «было → стало».</div></div></details>'
          : '') +
        '<label class="chk"><input type="checkbox" id="rk-shot" checked> 📸 Приложить снимок экрана</label>' +
        '<button class="btn pri" data-act="save-note">Сохранить отметку</button>'
    );
    if (!isMobile()) setTimeout(function () {
      var c = $('#rk-comment');
      if (c) c.focus();
    }, 50);
    requestAnimationFrame(updateHl);
  }

  function openGeneralForm() {
    closeSheet();
    ui.ctx = { general: true };
    ui.type = 'issue';
    openSheet(
      'general',
      'Общее замечание',
      '<div class="ctx">Не привязано к месту: впечатление в целом, структура, тон, чего не хватает.</div>' +
        typesHtml('issue') +
        '<textarea id="rk-comment" placeholder="Например: «слишком много блоков на первом экране»…"></textarea>' +
        '<div class="btns"><button class="btn pri" data-act="save-note">Сохранить</button></div>'
    );
  }

  /* снимок экрана */
  var h2cPromise;
  function loadLib() {
    if (window.html2canvas) return Promise.resolve(window.html2canvas);
    return (
      h2cPromise ||
      (h2cPromise = new Promise(function (res, rej) {
        var s = document.createElement('script');
        s.src = cfg.lib;
        s.onload = function () {
          window.html2canvas ? res(window.html2canvas) : rej(new Error('html2canvas missing'));
        };
        s.onerror = function () {
          rej(new Error('html2canvas load failed'));
        };
        document.head.appendChild(s);
      }))
    );
  }
  async function snapshot(el, box) {
    try {
      var h2c = await loadLib();
      host.style.display = 'none';
      pinsHost.style.display = 'none';
      await nextFrame();
      var rect = box || (el ? el.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 });
      var scale = innerWidth < 700 ? 1.5 : 1;
      var fixedInfo = [];
      var hiddenIdx = [];
      var tagged = [];
      Array.prototype.forEach.call(document.body.querySelectorAll('*'), function (n, i) {
        if (inUI(n)) return;
        var cs = getComputedStyle(n);
        var hide = cs.opacity === '0' || cs.visibility === 'hidden';
        var pos = cs.position;
        var fix = pos === 'fixed' || pos === 'sticky';
        if (!hide && !fix) return;
        n.setAttribute('data-rk-i', i);
        tagged.push(n);
        if (hide) hiddenIdx.push(i);
        else {
          var r = n.getBoundingClientRect();
          fixedInfo.push({ i: i, sticky: pos === 'sticky', top: r.top + scrollY, left: r.left + scrollX, w: r.width, h: r.height });
        }
      });
      var canvas = await h2c(document.documentElement, {
        x: scrollX,
        y: scrollY,
        width: innerWidth,
        height: innerHeight,
        windowWidth: innerWidth,
        windowHeight: innerHeight,
        scrollX: 0,
        scrollY: 0,
        scale: scale,
        useCORS: true,
        logging: false,
        backgroundColor: getComputedStyle(document.body).backgroundColor || '#ffffff',
        ignoreElements: function (n) {
          return n === host || n === pinsHost;
        },
        onclone: function (doc) {
          hiddenIdx.forEach(function (i) {
            var h = doc.querySelector('[data-rk-i="' + i + '"]');
            if (h) h.style.display = 'none';
          });
          fixedInfo.forEach(function (f) {
            var c = doc.querySelector('[data-rk-i="' + f.i + '"]');
            if (!c) return;
            if (f.sticky) {
              // липкий элемент остаётся в потоке (чтобы не сдвигать страницу), но рисуется там, где он виден сейчас
              c.style.position = 'relative';
              c.style.top = '0px';
              var nat = c.getBoundingClientRect().top + (doc.defaultView.pageYOffset || 0);
              c.style.top = f.top - nat + 'px';
              return;
            }
            c.style.position = 'absolute';
            c.style.top = f.top + 'px';
            c.style.left = f.left + 'px';
            c.style.width = f.w + 'px';
            c.style.height = f.h + 'px';
            c.style.margin = '0';
            c.style.right = 'auto';
            c.style.bottom = 'auto';
            c.style.transform = 'none';
          });
        },
      });
      var ctx = canvas.getContext('2d');
      if (el || box) {
        ctx.lineWidth = 3 * scale;
        ctx.strokeStyle = '#e11d48';
        ctx.fillStyle = 'rgba(225,29,72,.10)';
        var x = Math.max(1, rect.left * scale);
        var y = Math.max(1, rect.top * scale);
        var w = Math.min(rect.width * scale, canvas.width - x - 1);
        var h = Math.min(rect.height * scale, canvas.height - y - 1);
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);
      }
      return await new Promise(function (r) {
        canvas.toBlob(r, 'image/jpeg', 0.76);
      });
    } catch (e) {
      console.warn('[review-kit] снимок не получился:', e);
      return null;
    } finally {
      host.style.display = '';
      pinsHost.style.display = '';
      document.querySelectorAll('[data-rk-i]').forEach(function (n) {
        n.removeAttribute('data-rk-i');
      });
    }
  }

  async function saveNote() {
    var ctx = ui.ctx;
    if (!ctx) return;
    var commentEl = $('#rk-comment');
    var comment = commentEl ? commentEl.value.trim() : '';
    var afterEl = $('#rk-after');
    var after = afterEl ? afterEl.value.trim() : '';
    var changed = !!(ctx.leaf && after && norm(after) !== ctx.before);
    if (!comment && !changed) {
      toast('Напишите комментарий или замените текст');
      return;
    }
    var wantShot = !ctx.general && !!($('#rk-shot') && $('#rk-shot').checked);
    var type = ui.type;
    var item = {
      id: uid(),
      type: changed && !comment ? 'text' : type,
      comment: comment,
      section: ctx.general ? 'Общее' : ctx.section.title,
      selector: ctx.general ? '' : ctx.selector,
      excerpt: ctx.general ? '' : ctx.excerpt,
      vw: innerWidth,
      vh: innerHeight,
      ts: Date.now(),
    };
    var el = ctx.el;
    closeSheet();
    if (wantShot && el) {
      toast('Делаю снимок…');
      var blob = await snapshot(el);
      if (blob) {
        item.shot = true;
        await putShot(item.id, blob);
      } else toast('Снимок не получился, отметка сохранена без него');
    }
    if (changed) {
      item.before = ctx.before;
      item.after = after;
      applyEdit(item);
    }
    state.items.push(item);
    save();
    setCount();
    renderPins();
    if (!(wantShot && !item.shot)) toast('Отметка №' + state.items.length + ' сохранена');
  }

  /* список и экспорт */
  function openList() {
    closeSheet();
    var n = state.items.length;
    var body =
      '<div class="list">' +
      (n
        ? state.items.map(itemHtml).join('')
        : '<div class="empty">Пока нет правок.<br>Нажмите «Отметить место» и коснитесь нужного места на странице.</div>') +
      '</div><div class="foot"><label class="nl" for="rk-name">Как подписать файл</label>' +
      '<input class="nm" id="rk-name" placeholder="Ваше имя" value="' + esc(state.reviewer || '') + '">' +
      '<div class="row2" id="rk-actions">' +
      '<button class="btn sm pri" data-act="share"' + (n ? '' : ' disabled') + ' id="rk-share" hidden>Отправить правки</button>' +
      '<button class="btn sm pri" data-act="save-file"' + (n ? '' : ' disabled') + ' id="rk-save">Сохранить файл</button>' +
      '</div><div class="minilinks">' +
      '<button class="link" data-act="copy"' + (n ? '' : ' disabled') + '>Скопировать текстом</button>' +
      (n ? '<button class="link" data-act="clear">Очистить всё</button>' : '') +
      '</div></div>';
    openSheet('list', 'Ваши правки (' + n + ')', body);
    $('.sh-body').classList.add('lm');
    canShareFiles().then(function (ok) {
      var b = $('#rk-share');
      if (b && ok) {
        b.hidden = false;
        $('#rk-save').classList.remove('pri');
      }
    });
    $('.sh-body').querySelectorAll('img[data-shot]').forEach(function (img) {
      getShot(img.dataset.shot).then(function (b) {
        if (b) img.src = URL.createObjectURL(b);
        else img.remove();
      });
    });
    var nm = $('#rk-name');
    if (nm)
      nm.addEventListener('input', function () {
        state.reviewer = nm.value.trim();
        save();
      });
  }

  function itemHtml(it, i) {
    var T = TYPES[it.type] || TYPES.issue;
    return (
      '<div class="it" data-id="' + it.id + '"><div class="n">' + (i + 1) + '</div><div>' +
      '<div class="t">' + T.icon + ' ' + T.label + ' · ' + esc(norm(it.section)) + '</div>' +
      (it.excerpt ? '<div class="ex">«' + esc(it.excerpt) + '»</div>' : '') +
      (it.comment ? '<div class="cm">' + esc(it.comment) + '</div>' : '') +
      (it.after ? '<div class="df"><s>' + esc(it.before) + '</s><br>→ <b>' + esc(it.after) + '</b></div>' : '') +
      (it.shot ? '<img data-shot="' + it.id + '" alt="Снимок">' : '') +
      '</div><div class="acts">' +
      (it.selector ? '<button data-act="show" data-id="' + it.id + '">Показать</button>' : '') +
      '<button data-act="del" data-id="' + it.id + '" aria-label="Удалить">✕</button></div></div>'
    );
  }

  function showItem(id) {
    var it = state.items.find(function (x) {
      return x.id === id;
    });
    var el = it && findEl(it);
    if (!el) {
      toast('Не нашёл это место на странице');
      return;
    }
    closeSheet();
    window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * 0.25, behavior: 'instant' });
    requestAnimationFrame(function () {
      showHl(el, true);
    });
  }

  function delItem(id) {
    var i = state.items.findIndex(function (x) {
      return x.id === id;
    });
    if (i < 0) return;
    var it = state.items[i];
    if (it.after) {
      var el = findEl(it);
      if (el) {
        el.textContent = it.before;
        el.removeAttribute('data-rk-edited');
      }
    }
    delShot(it.id);
    state.items.splice(i, 1);
    save();
    setCount();
    renderPins();
    openList();
  }

  /* ---------- сборка файла ---------- */
  function deviceInfo() {
    var ua = navigator.userAgent;
    var d = /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Macintosh/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : 'Компьютер';
    return d + ', окно ' + innerWidth + '×' + innerHeight + ' px, DPR ' + devicePixelRatio;
  }
  function pageUrl() {
    var u = new URL(location.href);
    u.searchParams.delete('review');
    u.searchParams.delete('by');
    u.hash = '';
    return u.toString();
  }
  function pad(n) {
    return String(n).padStart(2, '0');
  }
  function fileBase() {
    var d = new Date();
    var name = (state.reviewer || 'заказчика').trim();
    return ('Правки от ' + name + ' по ' + cfg.project + ' — ' + d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + '-' + pad(d.getMinutes()))
      .replace(/[\\/:*?"<>|]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function buildMd(shotNames) {
    var items = state.items;
    var cnt = { issue: 0, plus: 0, idea: 0, text: 0, general: 0 };
    items.forEach(function (it) {
      if (it.after) cnt.text++;
      if (!it.selector) cnt.general++;
      else if (it.type !== 'text') cnt[it.type]++;
    });
    var d = new Date();
    var L = [];
    L.push('# Правки от ' + (state.reviewer || 'заказчика') + ' по «' + cfg.project + '»', '');
    L.push('> Это предложения заказчика. На живой сайт они **не вносились**: применять их решает автор.', '');
    L.push('- Дата: ' + pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()));
    L.push('- Страница: ' + pageUrl());
    L.push('- Устройство: ' + deviceInfo());
    if (cfg.version) L.push('- Версия: ' + cfg.version);
    L.push('- Итого пунктов: ' + items.length + ' (замечаний ' + cnt.issue + ', нравится ' + cnt.plus + ', идей ' + cnt.idea + ', замен текста ' + cnt.text + ', общих ' + cnt.general + ')', '');

    function entry(it, i) {
      var T = TYPES[it.type] || TYPES.issue;
      var o = ['### №' + (i + 1) + ' ' + T.icon + ' ' + T.md + ' · ' + norm(it.section)];
      if (it.selector) o.push('- Где: `' + it.selector + '`' + (it.excerpt ? ' — «' + it.excerpt + '»' : ''));
      if (it.comment) o.push('- Комментарий: ' + it.comment.replace(/\n/g, '\n  '));
      if (it.after) {
        o.push('- Было: «' + it.before + '»');
        o.push('- Стало: «' + it.after + '»');
      }
      if (shotNames && shotNames[i + 1]) o.push('- Снимок: ' + shotNames[i + 1] + ' (красная рамка — выбранное место)');
      o.push('');
      return o.join('\n');
    }

    var texts = items.map(function (it, i) { return it.after ? entry(it, i) : null; }).filter(Boolean);
    var notes = items.map(function (it, i) { return it.selector && !it.after ? entry(it, i) : null; }).filter(Boolean);
    var gens = items.map(function (it, i) { return !it.selector ? entry(it, i) : null; }).filter(Boolean);
    if (texts.length) L.push('## Замена текста', '', texts.join('\n'));
    if (notes.length) L.push('## Замечания, плюсы и идеи по местам', '', notes.join('\n'));
    if (gens.length) L.push('## Общие замечания', '', gens.join('\n'));
    L.push('---', '**Как обработать (для ИИ или разработчика):** пункты привязаны к элементу через CSS-селектор и цитату текста; «Было/Стало» — точные строки для поиска и замены в исходниках. Номер пункта = номер метки на странице. Если место не найдено, ориентируйся по разделу, цитате и снимку.');
    return L.join('\n');
  }

  var CRC = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();
  function crc32(u8) {
    var c = 0xffffffff;
    for (var i = 0; i < u8.length; i++) c = CRC[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }
  function zip(files) {
    var enc = new TextEncoder();
    var parts = [];
    var central = [];
    var offset = 0;
    var now = new Date();
    var dt = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    var tm = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
    files.forEach(function (f) {
      var name = enc.encode(f.name);
      var data = f.data;
      var crc = crc32(data);
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
      lh.setUint16(10, tm, true); lh.setUint16(12, dt, true); lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true);
      lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
      parts.push(new Uint8Array(lh.buffer), name, data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true); ch.setUint16(12, tm, true); ch.setUint16(14, dt, true); ch.setUint32(16, crc, true);
      ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
      ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), name);
      offset += 30 + name.length + data.length;
    });
    var cd = 0;
    central.forEach(function (c) { cd += c.length; });
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cd, true); end.setUint32(16, offset, true);
    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }

  async function buildPackage() {
    var shots = [];
    var names = {};
    for (var i = 0; i < state.items.length; i++) {
      if (!state.items[i].shot) continue;
      var b = await getShot(state.items[i].id);
      if (b) {
        var nm = 'screens/' + pad(i + 1) + '.jpg';
        shots.push({ name: nm, blob: b });
        names[i + 1] = nm;
      }
    }
    var md = buildMd(names);
    var base = fileBase();
    if (!shots.length) return new File([md], base + '.md', { type: 'text/plain;charset=utf-8' });
    var enc = new TextEncoder();
    var files = [{ name: 'report.md', data: enc.encode(md) }];
    for (var j = 0; j < shots.length; j++) files.push({ name: shots[j].name, data: new Uint8Array(await shots[j].blob.arrayBuffer()) });
    return new File([zip(files)], base + '.zip', { type: 'application/zip' });
  }

  function download(file) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () {
      URL.revokeObjectURL(a.href);
    }, 5000);
  }
  async function canShareFiles() {
    try {
      return !!(navigator.canShare && navigator.canShare({ files: [new File(['x'], 'x.zip', { type: 'application/zip' })] }));
    } catch (e) {
      return false;
    }
  }
  function localDownloadPath(fileName) {
    var isWin = /Windows/i.test(navigator.userAgent);
    return isWin ? '%USERPROFILE%\\Downloads\\' + fileName : '~/Downloads/' + fileName;
  }
  async function doSave() {
    if (!state.items.length) return;
    var f = await buildPackage();
    download(f);
    var p = localDownloadPath(f.name);
    try {
      await navigator.clipboard.writeText('Прочитай файл правок "' + p + '" и внеси изменения');
      toast('Сохранено: ' + p + ' (команда для агента скопирована!)');
    } catch (e) {
      toast('Файл сохранён: ' + p);
    }
  }
  async function doShare() {
    if (!state.items.length) return;
    var f = await buildPackage();
    try {
      if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: f.name });
      else download(f);
    } catch (e) {
      if (e.name !== 'AbortError') download(f);
    }
  }
  async function doCopy() {
    var md = buildMd(null);
    try {
      await navigator.clipboard.writeText(md);
    } catch (e) {
      var ta = document.createElement('textarea');
      ta.value = md;
      ta.setAttribute('data-rk-ignore', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('Скопировано текстом (без снимков)');
  }
  function doClear() {
    if (!confirm('Удалить все правки (' + state.items.length + ')?')) return;
    state.items.slice().forEach(function (it) {
      if (it.after) {
        var el = findEl(it);
        if (el) {
          el.textContent = it.before;
          el.removeAttribute('data-rk-edited');
        }
      }
      delShot(it.id);
    });
    state.items = [];
    save();
    setCount();
    renderPins();
    openList();
  }

  /* ---------- метки на странице ---------- */
  function renderPins() {
    if (isEmbeddedStudio) {
      // В модульной Студии не оставляем залипающих контуров выделения поверх живого интерфейса:
      // снимок с красной рамкой уже лежит в правой панели, а место подсвечивается по кнопке «показать».
      pinsRoot.innerHTML = '';
      return;
    }
    var html = state.items
      .map(function (it, i) {
        if (it.box) {
          return (
            '<div class="pb t-' + it.type + '" style="left:' + it.box.pageLeft + 'px;top:' + it.box.pageTop + 'px;width:' + it.box.width + 'px;height:' + it.box.height + 'px"></div>' +
            '<button class="pin t-' + it.type + '" data-pin="' + it.id + '" style="left:' + (it.box.pageLeft - 9) + 'px;top:' + (it.box.pageTop - 9) + 'px">' + (i + 1) + '</button>'
          );
        }
        if (!it.selector) return '';
        var el = findEl(it);
        if (!el) return '';
        var r = el.getBoundingClientRect();
        return '<button class="pin t-' + it.type + '" data-pin="' + it.id + '" style="left:' + (r.left + scrollX - 9) + 'px;top:' + (r.top + scrollY - 9) + 'px">' + (i + 1) + '</button>';
      })
      .join('');
    pinsRoot.innerHTML = '<style>' + PIN_CSS + '</style>' + html;
  }

  /* ---------- события интерфейса ---------- */
  function onUIClick(e) {
    var typeBtn = e.target.closest('[data-type]');
    if (typeBtn) {
      ui.type = typeBtn.dataset.type;
      root.querySelectorAll('.types button').forEach(function (b) {
        b.classList.toggle('on', b === typeBtn);
      });
      return;
    }
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var a = t.dataset.act;
    if (a === 'pick') startPick();
    else if (a === 'cancel-pick') {
      stopPick();
      hideHl();
      if (isEmbeddedStudio && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'rk:pick-cancelled' }, window.location.origin);
      }
    }
    else if (a === 'general') openGeneralForm();
    else if (a === 'list') openList();
    else if (a === 'collapse') { closeSheet(); $('.bar').hidden = true; $('.tab').hidden = false; }
    else if (a === 'expand') { $('.bar').hidden = false; $('.tab').hidden = true; }
    else if (a === 'close-sheet') closeSheet();
    else if (a === 'save-note') saveNote();
    else if (a === 'show') showItem(t.dataset.id);
    else if (a === 'del') delItem(t.dataset.id);
    else if (a === 'save-file') doSave();
    else if (a === 'share') doShare();
    else if (a === 'copy') doCopy();
    else if (a === 'clear') doClear();
  }

  function wireSwipe() {
    var sheet = $('.sheet');
    var head = $('.sh-head');
    var y0 = 0;
    var dy = 0;
    var drag = false;
    var t0 = 0;
    head.addEventListener('touchstart', function (e) { y0 = e.touches[0].clientY; dy = 0; drag = true; t0 = Date.now(); }, { passive: true });
    head.addEventListener('touchmove', function (e) {
      if (!drag) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      sheet.style.transition = 'none';
      sheet.style.transform = 'translateY(' + dy + 'px)';
    }, { passive: true });
    var end = function () {
      if (!drag) return;
      drag = false;
      var v = dy / Math.max(1, Date.now() - t0);
      sheet.style.transition = 'transform .24s cubic-bezier(.32,.72,0,1)';
      if (dy > 90 || (dy > 36 && v > 0.5)) {
        sheet.style.transform = 'translateY(105%)';
        setTimeout(closeSheet, 200);
      } else sheet.style.transform = 'translateY(0)';
    };
    head.addEventListener('touchend', end);
    head.addEventListener('touchcancel', end);
  }

  function wireKeyboard() {
    var vv = window.visualViewport;
    if (!vv) return;
    var upd = function () {
      var kb = Math.max(0, innerHeight - vv.height - vv.offsetTop);
      $('.wrap').style.setProperty('--kb', kb + 'px');
    };
    vv.addEventListener('resize', upd);
    vv.addEventListener('scroll', upd);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (ui.mode === 'pick') {
      stopPick();
      hideHl();
      if (isEmbeddedStudio && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'rk:pick-cancelled' }, window.location.origin);
      }
    } else if (ui.sheet) closeSheet();
  });

  function wireStudioBridge() {
    if (!isEmbeddedStudio || !window.parent || window.parent === window) return;
    window.addEventListener('message', async function (ev) {
      if (ev.origin !== window.location.origin) return;
      var d = ev.data;
      if (!d || d.type !== 'rk:cmd') return;
      if (d.act === 'start-pick') {
        startPick();
      } else if (d.act === 'cancel-pick') {
        stopPick();
        hideHl();
      } else if (d.act === 'capture-screen') {
        var b = await snapshot(null);
        var url = await blobToDataUrl(b);
        window.parent.postMessage({ type: 'rk:screen-captured', shotDataUrl: url }, window.location.origin);
      } else if (d.act === 'sync-items' && Array.isArray(d.items)) {
        hideHl();
        // Сбрасываем удалённые замены текста
        state.items.forEach(function (oldIt) {
          if (oldIt.after && !d.items.some(function (n) { return n.id === oldIt.id && n.after === oldIt.after; })) {
            var el = findEl(oldIt);
            if (el) {
              el.textContent = oldIt.before;
              el.removeAttribute('data-rk-edited');
            }
          }
        });
        state.items = d.items;
        applyAllEdits();
        renderPins();
      } else if (d.act === 'focus-item' && d.item) {
        if (d.item.box) {
          var bx = d.item.box;
          window.scrollTo({ top: Math.max(0, bx.pageTop - innerHeight * 0.25), behavior: 'instant' });
          requestAnimationFrame(function () {
            var hl = $('.hl');
            hl.hidden = false;
            hl.style.cssText =
              'left:' + (bx.pageLeft - scrollX) + 'px;top:' + (bx.pageTop - scrollY) + 'px;width:' + bx.width + 'px;height:' + bx.height + 'px';
            hl.querySelector('.hl-l').textContent = 'Область правки';
            hl.classList.remove('flash');
            void hl.offsetWidth;
            hl.classList.add('flash');
            setTimeout(hideHl, 1900);
          });
          return;
        }
        var el = findEl(d.item);
        if (el) {
          window.scrollTo({ top: scrollY + el.getBoundingClientRect().top - innerHeight * 0.25, behavior: 'instant' });
          requestAnimationFrame(function () {
            showHl(el, true);
          });
        }
      }
    });
    window.parent.postMessage({ type: 'rk:ready' }, window.location.origin);
  }

  /* ---------- запуск ---------- */
  function init() {
    document.head.appendChild(pageStyle);
    document.body.appendChild(pinsHost);
    document.body.appendChild(host);
    mountUI();
    if (isEmbeddedStudio) {
      $('.bar').hidden = true;
      $('.tab').hidden = true;
    }
    applyAllEdits();
    renderPins();
    var refresh = debounce(function () {
      applyAllEdits();
      renderPins();
      updateHl();
    }, 140);
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) if (!inUI(muts[i].target.nodeType === 1 ? muts[i].target : muts[i].target.parentElement)) { refresh(); return; }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    addEventListener('resize', refresh);
    addEventListener('scroll', updateHl, { passive: true });
    addEventListener('load', function () { setTimeout(refresh, 300); });
    pinsRoot.addEventListener('click', function (e) {
      var p = e.target.closest('[data-pin]');
      if (!p) return;
      if (isEmbeddedStudio && window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'rk:pin-clicked', id: p.getAttribute('data-pin') }, window.location.origin);
      } else {
        openList();
      }
    });
    if (isEmbeddedStudio) {
      wireStudioBridge();
    } else if (!state.items.length) {
      setTimeout(function () { toast('Нажмите «Отметить место» и коснитесь нужного элемента'); }, 500);
    }
  }

  window.__reviewKit = {
    version: '2.0',
    _test: { buildPackage: buildPackage, state: function () { return state; } },
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
