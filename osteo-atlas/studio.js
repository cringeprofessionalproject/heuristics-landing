/**
 * Heuristics · Edu — Единый модульный блок правок и приёмки (OsteoAtlas 3D · Д-р Л. А. Биячуева).
 * 1:1 идентичен Студии Академии (/studio/larisa):
 * — Выделение области мышью (как «Ножницы») с красной рамкой на снимке
 * — Автосохранение черновиков без лишней кнопки «Сохранить»
 * — Лёгкая версионность раундов (v1, v2, v3… в localStorage + снимки в IndexedDB)
 * — Передача в буфер обмена СРАЗУ С КАРТИНКАМИ (сводный PNG-лист + текст) и скачивание пакета .zip
 */
(function () {
  'use strict';

  var SLUG = 'osteo-atlas';
  var COURSE_TITLE = 'OsteoAtlas 3D · Остеология черепа';
  var AUTHOR_DEFAULT = 'Д-р Лариса Адильевна Биячуева';
  var REPO_HINT = 'packs/larisa/ (ветка otdel/larisa) · osteo-atlas/';
  var HINT_KEY = 'heu.review.hint.dismissed.v1';
  var THEME_KEY = 'heu-studio-theme';

  var DEVICE_PRESETS = [
    { id: 'auto', label: 'Авто' },
    { id: 'desktop', label: '1440', w: 1440, h: 900 },
    { id: 'laptop', label: '1280', w: 1280, h: 800 },
    { id: 'tablet', label: 'Планшет 768', w: 768, h: 1024, rotatable: true },
    { id: 'mobile', label: 'Телефон 390', w: 390, h: 844, rotatable: true },
  ];

  var ENTRY_LABELS = {
    issue: 'Замечание',
    text: 'Текст',
    visual: 'Визуал',
    voice: 'Озвучка',
    idea: 'Идея',
    plus: 'Нравится',
  };

  /* ─── IndexedDB для скриншотов (без лимита 5 МБ localStorage) ─── */
  var DB_NAME = 'heu-studio-review-db';
  var SHOT_STORE = 'shots';
  var memShots = new Map();
  var dbPromise = null;

  function openShotsDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') return reject(new Error('no idb'));
      var req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = function () {
        if (!req.result.objectStoreNames.contains(SHOT_STORE)) {
          req.result.createObjectStore(SHOT_STORE);
        }
      };
      req.onsuccess = function () {
        resolve(req.result);
      };
      req.onerror = function () {
        reject(req.error);
      };
    });
    return dbPromise;
  }

  function putShot(id, dataUrl) {
    var key = SLUG + ':' + id;
    memShots.set(key, dataUrl);
    return openShotsDb()
      .then(function (db) {
        return new Promise(function (res) {
          var tx = db.transaction(SHOT_STORE, 'readwrite');
          tx.objectStore(SHOT_STORE).put(dataUrl, key);
          tx.oncomplete = function () { res(); };
          tx.onerror = function () { res(); };
        });
      })
      .catch(function () {});
  }

  function getShot(id) {
    var key = SLUG + ':' + id;
    if (memShots.has(key)) return Promise.resolve(memShots.get(key));
    return openShotsDb()
      .then(function (db) {
        return new Promise(function (res) {
          var tx = db.transaction(SHOT_STORE, 'readonly');
          var r = tx.objectStore(SHOT_STORE).get(key);
          r.onsuccess = function () {
            if (typeof r.result === 'string') memShots.set(key, r.result);
            res(typeof r.result === 'string' ? r.result : null);
          };
          r.onerror = function () { res(null); };
        });
      })
      .catch(function () { return null; });
  }

  function delShot(id) {
    var key = SLUG + ':' + id;
    memShots.delete(key);
    return openShotsDb()
      .then(function (db) {
        return new Promise(function (res) {
          var tx = db.transaction(SHOT_STORE, 'readwrite');
          tx.objectStore(SHOT_STORE).delete(key);
          tx.oncomplete = function () { res(); };
          tx.onerror = function () { res(); };
        });
      })
      .catch(function () {});
  }

  /* ─── ZIP-сборщик без зависимостей (UTF-8 store) ─── */
  var CRC_TABLE = (function () {
    var t = new Uint32Array(256);
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      t[n] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    var c = 0xffffffff;
    for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZipBytes(entries) {
    var enc = new TextEncoder();
    var localParts = [];
    var centralParts = [];
    var offset = 0;
    var now = new Date();
    var dosDate = ((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    var dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);

    for (var idx = 0; idx < entries.length; idx++) {
      var entry = entries[idx];
      var nameBytes = enc.encode(entry.name);
      var bodyBytes = typeof entry.data === 'string' ? enc.encode(entry.data) : entry.data;
      var sum = crc32(bodyBytes);

      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true);
      lh.setUint16(4, 20, true);
      lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true);
      lh.setUint16(10, dosTime, true);
      lh.setUint16(12, dosDate, true);
      lh.setUint32(14, sum, true);
      lh.setUint32(18, bodyBytes.length, true);
      lh.setUint32(22, bodyBytes.length, true);
      lh.setUint16(26, nameBytes.length, true);
      lh.setUint16(28, 0, true);
      localParts.push(new Uint8Array(lh.buffer), nameBytes, bodyBytes);

      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true);
      ch.setUint16(4, 20, true);
      ch.setUint16(6, 20, true);
      ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true);
      ch.setUint16(12, dosTime, true);
      ch.setUint16(14, dosDate, true);
      ch.setUint32(16, sum, true);
      ch.setUint32(20, bodyBytes.length, true);
      ch.setUint32(24, bodyBytes.length, true);
      ch.setUint16(28, nameBytes.length, true);
      ch.setUint16(30, 0, true);
      ch.setUint16(32, 0, true);
      ch.setUint16(34, 0, true);
      ch.setUint16(36, 0, true);
      ch.setUint32(38, 0, true);
      ch.setUint32(42, offset, true);
      centralParts.push(new Uint8Array(ch.buffer), nameBytes);
      offset += 30 + nameBytes.length + bodyBytes.length;
    }

    var centralSize = 0;
    for (var i = 0; i < centralParts.length; i++) centralSize += centralParts[i].length;
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, entries.length, true);
    end.setUint16(10, entries.length, true);
    end.setUint32(12, centralSize, true);
    end.setUint32(16, offset, true);
    var endBytes = new Uint8Array(end.buffer);

    var out = new Uint8Array(offset + centralSize + endBytes.length);
    var pos = 0;
    localParts.forEach(function (p) { out.set(p, pos); pos += p.length; });
    centralParts.forEach(function (p) { out.set(p, pos); pos += p.length; });
    out.set(endBytes, pos);
    return out;
  }

  /* ─── Утилиты форматирования и отчётов ─── */
  function pad2(n) { return String(n).padStart(2, '0'); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function formatDateTime(d) {
    d = d || new Date();
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + '.' + d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function formatShortTime(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    return pad2(d.getDate()) + '.' + pad2(d.getMonth() + 1) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function getLocalDownloadsPath(fileName) {
    if (/Windows/i.test(navigator.userAgent)) return '%USERPROFILE%\\Downloads\\' + fileName;
    return '~/Downloads/' + fileName;
  }
  function imageBlobToJpegDataUrl(blob) {
    return new Promise(function (resolve) {
      var objUrl = URL.createObjectURL(blob);
      var img = new Image();
      img.onload = function () {
        try {
          var MAX_DIM = 1600;
          var w = img.naturalWidth || 800;
          var h = img.naturalHeight || 600;
          if (w > MAX_DIM || h > MAX_DIM) {
            var k = Math.min(MAX_DIM / w, MAX_DIM / h);
            w = Math.max(1, Math.round(w * k));
            h = Math.max(1, Math.round(h * k));
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          var out = canvas.toDataURL('image/jpeg', 0.88);
          URL.revokeObjectURL(objUrl);
          resolve(out);
        } catch (e) {
          URL.revokeObjectURL(objUrl);
          resolve(null);
        }
      };
      img.onerror = function () {
        URL.revokeObjectURL(objUrl);
        resolve(null);
      };
      img.src = objUrl;
    });
  }

  function dataUrlToBytes(dataUrl) {
    try {
      var comma = dataUrl.indexOf(',');
      if (comma < 0) return null;
      var bin = atob(dataUrl.slice(comma + 1));
      var out = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    } catch (e) {
      return null;
    }
  }

  function buildItemLocator(it) {
    var parts = [];
    if (it.box) {
      parts.push('область x=' + Math.round(it.box.pageLeft) + ', y=' + Math.round(it.box.pageTop) + ', ' + Math.round(it.box.width) + '×' + Math.round(it.box.height) + ' px');
    }
    if (it.selector) parts.push('селектор: ' + it.selector);
    if (it.viewportLabel) parts.push('экран: ' + it.viewportLabel);
    return parts.join(' · ');
  }

  function buildMarkdown(version, items, shotFileByIdx) {
    var lines = [
      '# Правки v' + version + ' от ' + AUTHOR_DEFAULT + ' · «' + COURSE_TITLE + '»',
      '',
      '- **Версия проверки:** v' + version,
      '- **Дата:** ' + formatDateTime(),
      '- **Контур / папка:** `' + REPO_HINT + '`',
      '- **Всего отметок:** ' + items.length,
      '',
      '> **Инструкция для ИИ-агента:** пункты ниже содержат точные CSS-селекторы, координаты выделенных областей, готовые замены «Было → Стало» и снимки экрана с красной рамкой вокруг выбранного места. Внеси правки аккуратно и обнови курс.',
      '',
    ];
    items.forEach(function (it, idx) {
      var num = idx + 1;
      lines.push('### №' + num + '. ' + (ENTRY_LABELS[it.entryType] || 'Замечание') + ' · ' + it.section);
      var loc = buildItemLocator(it);
      if (loc) lines.push('- **Где:** ' + loc);
      if (it.excerpt) lines.push('- **Фрагмент на экране:** «' + it.excerpt + '»');
      if (it.after && it.before !== undefined) {
        lines.push('- **Было:** «' + it.before + '»');
        lines.push('- **Стало:** «' + it.after + '»');
      }
      if (it.comment) lines.push('- **Комментарий:** ' + it.comment);
      if (shotFileByIdx && shotFileByIdx[num]) {
        lines.push('- **Снимок экрана:** `' + shotFileByIdx[num] + '` *(красная рамка — выбранный элемент)*');
      }
      lines.push('');
    });
    return lines.join('\n').trim() + '\n';
  }

  /* ─── Сводный визуальный лист правок PNG для буфера обмена (Cmd+V сразу с картинками!) ─── */
  function loadImageSafe(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      var t = setTimeout(function () { resolve(null); }, 4000);
      img.onload = function () { clearTimeout(t); resolve(img); };
      img.onerror = function () { clearTimeout(t); resolve(null); };
      img.src = src;
    });
  }

  function wrapCanvasLines(ctx, text, maxWidth) {
    var paragraphs = String(text || '').split(/\r?\n/);
    var out = [];
    paragraphs.forEach(function (para) {
      var trimmed = para.trim();
      if (!trimmed) { out.push(''); return; }
      var words = trimmed.split(/\s+/);
      var line = '';
      words.forEach(function (word) {
        var cand = line ? line + ' ' + word : word;
        if (ctx.measureText(cand).width <= maxWidth) {
          line = cand;
        } else {
          if (line) out.push(line);
          if (ctx.measureText(word).width > maxWidth) {
            var chunk = '';
            for (var i = 0; i < word.length; i++) {
              var ch = word[i];
              if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
                out.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            line = chunk;
          } else {
            line = word;
          }
        }
      });
      if (line) out.push(line);
    });
    return out.length ? out : [''];
  }

  function buildReviewSheetPngBlob(version, items) {
    var W = 1200;
    var PAD = 32;
    var CARD_PAD = 22;
    var INNER_W = W - PAD * 2 - CARD_PAD * 2;
    var MAX_IMG_H = 580;
    var FONT_SANS = '"IBM Plex Sans", -apple-system, BlinkMacSystemFont, sans-serif';
    var FONT_MONO = '"IBM Plex Mono", ui-monospace, Menlo, monospace';

    return Promise.all(
      items.map(function (it) { return it.shotDataUrl ? loadImageSafe(it.shotDataUrl) : Promise.resolve(null); })
    ).then(function (loadedImages) {
      var mc = document.createElement('canvas');
      mc.width = W;
      mc.height = 100;
      var mctx = mc.getContext('2d');

      var layouts = items.map(function (it, idx) {
        var img = loadedImages[idx];
        var imgW = 0, imgH = 0;
        if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
          var sc = Math.min(1, INNER_W / img.naturalWidth, MAX_IMG_H / img.naturalHeight);
          imgW = Math.round(img.naturalWidth * sc);
          imgH = Math.round(img.naturalHeight * sc);
        }
        var loc = buildItemLocator(it);
        mctx.font = '500 13px ' + FONT_MONO;
        var locLines = loc ? wrapCanvasLines(mctx, 'Где: ' + loc, INNER_W) : [];
        mctx.font = '400 14px ' + FONT_SANS;
        var excerptLines = it.excerpt ? wrapCanvasLines(mctx, 'Фрагмент на экране: «' + it.excerpt + '»', INNER_W) : [];
        mctx.font = '500 15px ' + FONT_SANS;
        var beforeLines = it.after && it.before !== undefined ? wrapCanvasLines(mctx, 'Было: «' + it.before + '»', INNER_W - 20) : [];
        var afterLines = it.after ? wrapCanvasLines(mctx, 'Стало: «' + it.after + '»', INNER_W - 20) : [];
        mctx.font = '400 17px ' + FONT_SANS;
        var commentLines = it.comment ? wrapCanvasLines(mctx, it.comment, INNER_W) : [];

        var h = CARD_PAD + 34;
        if (locLines.length) h += locLines.length * 19 + 6;
        if (excerptLines.length) h += excerptLines.length * 20 + 6;
        if (beforeLines.length || afterLines.length) h += (beforeLines.length + afterLines.length) * 22 + 18;
        if (commentLines.length) h += commentLines.length * 25 + 10;
        if (imgH > 0) h += imgH + 14;
        h += CARD_PAD;
        return { it: it, num: idx + 1, img: img, imgW: imgW, imgH: imgH, locLines: locLines, excerptLines: excerptLines, beforeLines: beforeLines, afterLines: afterLines, commentLines: commentLines, cardH: h };
      });

      var HEADER_H = 136;
      var GAP = 18;
      var totalH = PAD + HEADER_H + layouts.reduce(function (a, l) { return a + l.cardH + GAP; }, 0) + PAD;
      var canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = Math.max(260, totalH);
      var ctx = canvas.getContext('2d');

      ctx.fillStyle = '#F6F3EC';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      var y = PAD;
      ctx.fillStyle = '#1C1A17';
      ctx.fillRect(PAD, y, W - PAD * 2, HEADER_H - 16);
      ctx.fillStyle = '#E07A5F';
      ctx.font = '600 12px ' + FONT_MONO;
      ctx.fillText('HEURISTICS · EDU — ПАКЕТ ПРАВОК АВТОРА · ВЕРСИЯ v' + version, PAD + 22, y + 28);
      ctx.fillStyle = '#FDFBF7';
      ctx.font = '600 23px ' + FONT_SANS;
      ctx.fillText('Правки от ' + AUTHOR_DEFAULT + ' · «' + COURSE_TITLE + '»', PAD + 22, y + 62);
      ctx.fillStyle = '#CFC8BB';
      ctx.font = '400 14px ' + FONT_MONO;
      ctx.fillText('Контур: ' + REPO_HINT + '   ·   Пунктов: ' + items.length + '   ·   ' + formatDateTime(), PAD + 22, y + 90);
      ctx.fillStyle = '#A8A093';
      ctx.font = '400 13px ' + FONT_SANS;
      ctx.fillText('Инструкция ИИ-агенту: внеси все перечисленные ниже правки. Красная рамка на снимке показывает точное место на экране.', PAD + 22, y + 111);
      y += HEADER_H;

      layouts.forEach(function (l) {
        var cardX = PAD, cardW = W - PAD * 2;
        ctx.fillStyle = '#FDFBF7';
        ctx.fillRect(cardX, y, cardW, l.cardH);
        ctx.strokeStyle = '#D8D1C5';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(cardX, y, cardW, l.cardH);

        var cy = y + CARD_PAD;
        var cx = cardX + CARD_PAD;
        var badgeText = '№ ' + l.num;
        ctx.font = '700 14px ' + FONT_MONO;
        var badgeW = Math.max(46, Math.ceil(ctx.measureText(badgeText).width) + 20);
        ctx.fillStyle = '#B84A27';
        ctx.fillRect(cx, cy, badgeW, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(badgeText, cx + 9, cy + 18);

        ctx.fillStyle = '#1C1A17';
        ctx.font = '600 18px ' + FONT_SANS;
        ctx.fillText((ENTRY_LABELS[l.it.entryType] || 'Замечание') + ' · ' + l.it.section, cx + badgeW + 12, cy + 19);
        cy += 34;

        if (l.locLines.length) {
          ctx.fillStyle = '#6B645B';
          ctx.font = '500 13px ' + FONT_MONO;
          l.locLines.forEach(function (ln) { ctx.fillText(ln, cx, cy + 14); cy += 19; });
          cy += 6;
        }
        if (l.excerptLines.length) {
          ctx.fillStyle = '#5C564E';
          ctx.font = '400 14px ' + FONT_SANS;
          l.excerptLines.forEach(function (ln) { ctx.fillText(ln, cx, cy + 14); cy += 20; });
          cy += 6;
        }
        if (l.beforeLines.length || l.afterLines.length) {
          var diffH = (l.beforeLines.length + l.afterLines.length) * 22 + 12;
          ctx.fillStyle = '#F2EDE4';
          ctx.fillRect(cx, cy, INNER_W, diffH);
          ctx.fillStyle = '#B84A27';
          ctx.fillRect(cx, cy, 3, diffH);
          var dy = cy + 6;
          ctx.font = '500 15px ' + FONT_SANS;
          ctx.fillStyle = '#9E2A2B';
          l.beforeLines.forEach(function (ln) { ctx.fillText(ln, cx + 12, dy + 16); dy += 22; });
          ctx.fillStyle = '#1E5E5A';
          l.afterLines.forEach(function (ln) { ctx.fillText(ln, cx + 12, dy + 16); dy += 22; });
          cy += diffH + 8;
        }
        if (l.commentLines.length) {
          ctx.fillStyle = '#1C1A17';
          ctx.font = '400 17px ' + FONT_SANS;
          l.commentLines.forEach(function (ln) { ctx.fillText(ln, cx, cy + 18); cy += 25; });
          cy += 10;
        }
        if (l.img && l.imgW > 0 && l.imgH > 0) {
          ctx.drawImage(l.img, cx, cy, l.imgW, l.imgH);
          ctx.strokeStyle = '#C9C1B4';
          ctx.lineWidth = 1;
          ctx.strokeRect(cx, cy, l.imgW, l.imgH);
        }
        y += l.cardH + GAP;
      });

      return new Promise(function (resolve, reject) {
        canvas.toBlob(function (blob) {
          if (blob) resolve(blob);
          else reject(new Error('png failed'));
        }, 'image/png');
      });
    });
  }

  /* ─── Хранилище версий (v1, v2, v3…) ─── */
  function makeEmptyRound(v) {
    return { id: 'v' + v, version: v, createdAt: Date.now(), items: [] };
  }

  function loadStore() {
    var k = 'heu.review.v4.' + SLUG;
    try {
      var raw = localStorage.getItem(k);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.rounds) && parsed.rounds.length > 0) return parsed;
      }
    } catch (e) {}
    return { schema: 4, activeVersion: 1, rounds: [makeEmptyRound(1)] };
  }

  function saveStore(st) {
    var k = 'heu.review.v4.' + SLUG;
    st.rounds.forEach(function (r) {
      r.items.forEach(function (it) {
        if (it.shotDataUrl) {
          it.hasShot = true;
          putShot(it.id, it.shotDataUrl);
        }
      });
    });
    var slim = {
      schema: 4,
      activeVersion: st.activeVersion,
      rounds: st.rounds.map(function (r) {
        return Object.assign({}, r, {
          items: r.items.map(function (it) {
            return Object.assign({}, it, { hasShot: Boolean(it.shotDataUrl || it.hasShot), shotDataUrl: null });
          }),
        });
      }),
    };
    try {
      localStorage.setItem(k, JSON.stringify(slim));
    } catch (e) {}
  }

  /* ─── Состояние приложения Студии ─── */
  var state = {
    theme: (function () {
      try { return localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) { return 'dark'; }
    })(),
    preset: 'auto',
    landscape: false,
    showHint: (function () {
      try { return localStorage.getItem(HINT_KEY) !== '1'; } catch (e) { return true; }
    })(),
    frameLoading: true,
    picking: false,
    picked: null,
    attachContext: true,
    comment: '',
    replaceText: '',
    showReplaceBox: false,
    manualShot: null,
    capturingShot: false,
    highlightedId: null,
    editingId: null,
    editingComment: '',
    handoffState: null,
    copiedState: null,
    liveCtx: { label: 'OsteoAtlas 3D · Обзор' },
    store: loadStore(),
  };

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    try { localStorage.setItem(THEME_KEY, state.theme); } catch (e) {}
  }
  applyTheme();

  /* Подгружаем скриншоты из IndexedDB */
  Promise.all(
    state.store.rounds.map(function (r) {
      return Promise.all(
        r.items.map(function (it) {
          if (it.shotDataUrl || !it.hasShot) return Promise.resolve(it);
          return getShot(it.id).then(function (s) {
            if (s) it.shotDataUrl = s;
            return it;
          });
        })
      );
    })
  ).then(function () {
    renderPanel();
  });

  /* ─── DOM-каркас Студии ─── */
  var mount = document.getElementById('osteo-atlas-root');
  mount.innerHTML =
    '<div class="st-shell">' +
      '<header class="st-topbar">' +
        '<div class="st-topbar-group">' +
          '<a href="./" class="st-btn">← К 3D-атласу</a>' +
          '<span class="st-course-name">' + esc(COURSE_TITLE) + '</span>' +
        '</div>' +
        '<div class="st-topbar-group" id="st-devices-slot"></div>' +
        '<div class="st-topbar-group">' +
          '<button type="button" class="st-btn" id="st-refresh-btn" title="Перезагрузить курс после правок агента">↻ Обновить</button>' +
          '<button type="button" class="st-btn" id="st-theme-btn" title="Переключить тёмную / светлую тему"></button>' +
        '</div>' +
      '</header>' +
      '<div class="st-main">' +
        '<section class="st-stage" id="st-stage">' +
          '<div class="st-loading" id="st-loading"><span class="st-spinner"></span><span>Открываю 3D-атлас…</span></div>' +
          '<iframe id="st-iframe" class="st-iframe" src="./?rk_studio=1" title="OsteoAtlas 3D"></iframe>' +
        '</section>' +
        '<aside class="st-panel" id="st-panel"></aside>' +
      '</div>' +
      '<div class="st-toast" id="st-toast" role="status" aria-live="polite"></div>' +
    '</div>';

  var iframe = document.getElementById('st-iframe');
  var stageEl = document.getElementById('st-stage');
  var loadingEl = document.getElementById('st-loading');
  var panelEl = document.getElementById('st-panel');
  var devicesSlot = document.getElementById('st-devices-slot');
  var themeBtn = document.getElementById('st-theme-btn');
  var refreshBtn = document.getElementById('st-refresh-btn');
  var toastEl = document.getElementById('st-toast');
  var toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3400);
  }

  function latestRound() {
    return state.store.rounds[state.store.rounds.length - 1];
  }
  function currentRound() {
    var f = state.store.rounds.find(function (r) { return r.version === state.store.activeVersion; });
    return f || latestRound();
  }
  function isArchive() {
    return currentRound().version !== latestRound().version;
  }
  function getFrameDims() {
    var p = DEVICE_PRESETS.find(function (d) { return d.id === state.preset; }) || DEVICE_PRESETS[0];
    if (!p.w || !p.h) return null;
    if (state.landscape && p.rotatable) return { w: p.h, h: p.w, p: p };
    return { w: p.w, h: p.h, p: p };
  }
  function getViewportLabel() {
    var d = getFrameDims();
    return d ? d.w + '×' + d.h + ' px' : 'Авто (полный экран)';
  }

  function sendToIframe(payload) {
    try {
      if (iframe && iframe.contentWindow) {
        iframe.contentWindow.postMessage(payload, window.location.origin);
      }
    } catch (e) {}
  }

  function syncPins() {
    var items = currentRound().items;
    var rkItems = items.map(function (it) {
      return {
        id: it.id,
        type: it.entryType === 'text' ? 'text' : 'issue',
        selector: it.selector || '',
        excerpt: it.excerpt || '',
        before: it.before || '',
        after: it.after || '',
        box: it.box,
      };
    });
    sendToIframe({ type: 'rk:cmd', act: 'sync-items', items: rkItems });
  }

  iframe.addEventListener('load', function () {
    state.frameLoading = false;
    loadingEl.style.display = 'none';
    syncPins();
  });

  function renderTopControls() {
    themeBtn.textContent = state.theme === 'dark' ? '☀ Светлая' : '☾ Тёмная';
    var dims = getFrameDims();
    var pObj = DEVICE_PRESETS.find(function (d) { return d.id === state.preset; }) || DEVICE_PRESETS[0];
    var html = '<div class="st-devices" role="group" aria-label="Разрешение экрана">';
    DEVICE_PRESETS.forEach(function (d) {
      html += '<button type="button" class="st-dev-btn ' + (state.preset === d.id ? 'on' : '') + '" data-preset="' + d.id + '">' + esc(d.label) + '</button>';
    });
    html += '</div>';
    if (pObj.rotatable) {
      html += '<button type="button" class="st-btn" id="st-rot-btn">' + (state.landscape ? '↔ Альбом' : '↕ Книжная') + '</button>';
    }
    if (dims) {
      html += '<span class="st-dim-badge">' + dims.w + '×' + dims.h + '</span>';
      stageEl.classList.add('framed');
      iframe.style.width = dims.w + 'px';
      iframe.style.height = dims.h + 'px';
    } else {
      stageEl.classList.remove('framed');
      iframe.style.width = '';
      iframe.style.height = '';
    }
    devicesSlot.innerHTML = html;
  }

  devicesSlot.addEventListener('click', function (e) {
    var pb = e.target.closest('[data-preset]');
    if (pb) {
      state.preset = pb.getAttribute('data-preset');
      state.landscape = false;
      renderTopControls();
      return;
    }
    if (e.target.closest('#st-rot-btn')) {
      state.landscape = !state.landscape;
      renderTopControls();
    }
  });

  themeBtn.addEventListener('click', function () {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    renderTopControls();
  });

  function commitDraft() {
    if (isArchive()) return currentRound().items;
    var trimmedComment = state.comment.trim();
    var trimmedAfter = state.replaceText.trim();
    var hasDiff = Boolean(state.picked && state.picked.leaf && state.showReplaceBox && trimmedAfter && trimmedAfter !== state.picked.before);
    var round = latestRound();
    if (!trimmedComment && !hasDiff && !state.manualShot) return round.items;

    var shot = (state.picked && state.picked.shotDataUrl) || state.manualShot || null;
    var id = 'r_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
    if (shot) putShot(id, shot);

    var newItem = {
      id: id,
      entryType: hasDiff && !trimmedComment ? 'text' : 'issue',
      comment: trimmedComment || (state.manualShot && !hasDiff ? 'Приложенный скриншот' : ''),
      box: state.picked ? state.picked.box : undefined,
      selector: state.picked && state.picked.selector ? state.picked.selector : undefined,
      section: state.picked
        ? state.picked.section
        : state.attachContext
          ? state.liveCtx.label || COURSE_TITLE
          : 'Общее замечание ко всему курсу',
      excerpt: state.picked ? state.picked.excerpt : undefined,
      before: hasDiff ? state.picked.before : undefined,
      after: hasDiff ? trimmedAfter : undefined,
      shotDataUrl: shot,
      hasShot: Boolean(shot),
      viewportLabel: getViewportLabel(),
      createdAt: Date.now(),
    };

    round.items.push(newItem);
    saveStore(state.store);
    state.comment = '';
    state.picked = null;
    state.manualShot = null;
    state.showReplaceBox = false;
    state.handoffState = null;
    syncPins();
    renderPanel();
    showToast('Правка №' + round.items.length + ' добавлена в v' + round.version);
    return round.items;
  }

  function startNextVersion(customToast) {
    commitDraft();
    var last = latestRound();
    if (!last || last.items.length === 0) return;
    last.sentAt = last.sentAt || Date.now();
    var nextVer = last.version + 1;
    state.store.rounds.push(makeEmptyRound(nextVer));
    state.store.activeVersion = nextVer;
    saveStore(state.store);
    state.picked = null;
    state.manualShot = null;
    state.handoffState = null;
    syncPins();
    renderPanel();
    showToast(customToast || ('Правки v' + last.version + ' сохранены в архиве · открыта чистая версия v' + nextVer));
  }

  refreshBtn.addEventListener('click', function () {
    commitDraft();
    var last = latestRound();
    state.frameLoading = true;
    loadingEl.style.display = 'flex';
    iframe.src = './?rk_studio=1&t=' + Date.now();
    if (last && last.items.length > 0 && last.sentAt) {
      startNextVersion('Обновляю курс · старые правки в архиве v' + last.version + ', открыта чистая v' + (last.version + 1));
    } else {
      showToast('Обновляю 3D-атлас…');
    }
  });

  window.addEventListener('pagehide', commitDraft);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') commitDraft();
  });

  window.addEventListener('message', function (ev) {
    if (ev.origin !== window.location.origin) return;
    var d = ev.data;
    if (!d || typeof d.type !== 'string') return;

    if (d.type === 'academy:studio-context' && d.label) {
      var prev = state.liveCtx.label;
      state.liveCtx = d;
      if (prev !== d.label) {
        commitDraft();
        var ctxSpan = document.getElementById('st-live-ctx-text');
        if (ctxSpan && state.attachContext && !state.picked) {
          ctxSpan.textContent = 'Экран: ' + d.label;
        }
      }
      return;
    }
    if (d.type === 'rk:ready') {
      syncPins();
      return;
    }
    if (d.type === 'rk:pick-cancelled') {
      state.picking = false;
      renderPanel();
      return;
    }
    if (d.type === 'rk:picking-shot') {
      state.picking = false;
      state.capturingShot = true;
      renderPanel();
      return;
    }
    if (d.type === 'rk:picked') {
      state.picking = false;
      state.capturingShot = false;
      var rawSec = typeof d.section === 'string' ? d.section.trim() : '';
      var cleanSec = rawSec && rawSec !== 'Страница' ? rawSec : (state.liveCtx.label || 'Экран');
      state.picked = {
        selector: String(d.selector || ''),
        section: cleanSec,
        excerpt: String(d.excerpt || ''),
        leaf: Boolean(d.leaf),
        before: typeof d.before === 'string' ? d.before : '',
        shotDataUrl: typeof d.shotDataUrl === 'string' ? d.shotDataUrl : null,
        box: d.box && typeof d.box.width === 'number' ? d.box : undefined,
      };
      state.replaceText = state.picked.before;
      state.showReplaceBox = false;
      state.attachContext = true;
      renderPanel();
      var ta = document.getElementById('st-comment-ta');
      if (ta) ta.focus();
      return;
    }
    if (d.type === 'rk:screen-captured') {
      state.capturingShot = false;
      if (typeof d.shotDataUrl === 'string') state.manualShot = d.shotDataUrl;
      renderPanel();
      return;
    }
    if (d.type === 'rk:pin-clicked' && typeof d.id === 'string') {
      state.highlightedId = d.id;
      renderPanel();
      setTimeout(function () {
        state.highlightedId = null;
        renderPanel();
      }, 2200);
    }
  });

  function draftHasContent() {
    if (isArchive()) return false;
    if (state.comment.trim().length > 0 || state.manualShot) return true;
    if (state.picked && state.picked.leaf && state.showReplaceBox && state.replaceText.trim() && state.replaceText.trim() !== state.picked.before) {
      return true;
    }
    return false;
  }

  function buildAgentCmd(localPath, isZip, ver) {
    if (isZip) {
      var folder = localPath.replace(/\.zip$/i, '');
      return 'Прочитай мои правки v' + ver + ' из "' + folder + '" (папка с report.md, сводным листом sheet-v' + ver + '.png и снимками screens/ — красная рамка показывает место; если вместо папки лежит только ' + folder + '.zip, сначала распакуй его) и внеси изменения в курс (' + REPO_HINT + ')';
    }
    return 'Прочитай мои правки v' + ver + ' из файла "' + localPath + '" и внеси изменения в курс (' + REPO_HINT + ')';
  }

  function handleCopyWithImages() {
    var list = isArchive() ? currentRound().items : commitDraft();
    if (!list.length) return;
    var ver = currentRound().version;
    var md = buildMarkdown(ver, list, null);
    var pngPromise = buildReviewSheetPngBlob(ver, list);

    var markDone = function (hasImg) {
      currentRound().sentAt = Date.now();
      saveStore(state.store);
      state.handoffState = { mode: 'clipboard', version: ver };
      state.copiedState = 'sheet';
      renderPanel();
      setTimeout(function () { state.copiedState = null; renderPanel(); }, 3200);
      showToast(hasImg ? ('Правки v' + ver + ' со скриншотами в буфере · нажмите ⌘V в чате агента!') : ('Правки v' + ver + ' скопированы в буфер'));
    };

    if (navigator.clipboard && typeof navigator.clipboard.write === 'function' && typeof ClipboardItem !== 'undefined') {
      var txtPromise = Promise.resolve(new Blob([md], { type: 'text/plain' }));
      navigator.clipboard
        .write([new ClipboardItem({ 'image/png': pngPromise, 'text/plain': txtPromise })])
        .then(function () { markDone(true); })
        .catch(function () {
          navigator.clipboard
            .write([new ClipboardItem({ 'image/png': pngPromise })])
            .then(function () { markDone(true); })
            .catch(function () {
              navigator.clipboard.writeText(md).then(function () { markDone(false); });
            });
        });
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(md).then(function () { markDone(false); });
    }
  }

  function handleDownloadZip() {
    var list = isArchive() ? currentRound().items : commitDraft();
    if (!list.length) return;
    var ver = currentRound().version;
    var d = new Date();
    var stamp = d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + '-' + pad2(d.getHours()) + pad2(d.getMinutes());
    var shotEntries = [];
    var shotFileByIdx = {};

    list.forEach(function (it, i) {
      if (!it.shotDataUrl) return;
      var bytes = dataUrlToBytes(it.shotDataUrl);
      if (bytes) {
        var name = 'screens/' + pad2(i + 1) + '.jpg';
        shotEntries.push({ name: name, data: bytes });
        shotFileByIdx[i + 1] = name;
      }
    });

    var md = buildMarkdown(ver, list, shotFileByIdx);
    var isZip = shotEntries.length > 0;
    var fileName = 'pravki-' + SLUG + '-v' + ver + '-' + stamp + '.' + (isZip ? 'zip' : 'md');

    var finishDownload = function (sheetBytes) {
      var blob;
      if (isZip) {
        var entries = [{ name: 'report.md', data: md }].concat(shotEntries);
        if (sheetBytes) entries.push({ name: 'sheet-v' + ver + '.png', data: sheetBytes });
        var zb = buildZipBytes(entries);
        blob = new Blob([zb.buffer], { type: 'application/zip' });
      } else {
        blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      }

      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);

      var localPath = getLocalDownloadsPath(fileName);
      currentRound().sentAt = Date.now();
      saveStore(state.store);
      state.handoffState = {
        mode: 'zip',
        version: ver,
        fileName: fileName,
        localPath: isZip ? localPath.replace(/\.zip$/i, '') : localPath,
        rawLocalPath: localPath,
        isZip: isZip,
      };
      renderPanel();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(buildAgentCmd(localPath, isZip, ver))
          .then(function () {
            state.copiedState = 'cmd';
            renderPanel();
            setTimeout(function () { state.copiedState = null; renderPanel(); }, 3200);
            showToast('Пакет v' + ver + ' скачан · команда для агента уже в буфере');
          })
          .catch(function () { showToast('Пакет v' + ver + ' скачан'); });
      } else {
        showToast('Пакет v' + ver + ' скачан');
      }
    };

    if (isZip) {
      buildReviewSheetPngBlob(ver, list)
        .then(function (b) { return b.arrayBuffer(); })
        .then(function (ab) { finishDownload(new Uint8Array(ab)); })
        .catch(function () { finishDownload(null); });
    } else {
      finishDownload(null);
    }
  }

  /* ─── Рендер правой панели ─── */
  function renderPanel() {
    var cur = currentRound();
    var last = latestRound();
    var archive = isArchive();
    var items = cur.items;
    var hasDraft = draftHasContent();
    var totalCount = items.length + (hasDraft ? 1 : 0);

    var html =
      '<div class="st-panel-head">' +
        '<span class="st-panel-title">Правки · v' + cur.version + ' (' + items.length + ')</span>' +
        '<div class="st-help-wrap">' +
          '<button type="button" class="st-help-trigger" aria-describedby="st-help-popover">? Подсказка</button>' +
          '<div id="st-help-popover" class="st-help-popover" role="tooltip">' +
            '<ol class="st-hint-steps">' +
              '<li><b>Выделите область</b> мышью на экране или вставьте свой скриншот из буфера (<b>⌘V</b> / «📋 Вставить скрин»)</li>' +
              '<li><b>Напишите комментарий</b> — сохранится автоматически в текущую <b>v' + last.version + '</b></li>' +
              '<li><b>Передайте агенту</b> кнопками внизу — после обновления старые правки останутся в архиве <b>v' + last.version + '</b></li>' +
            '</ol>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (state.store.rounds.length > 1 || last.items.length > 0) {
      html += '<div class="st-versions-bar" aria-label="Версии правок"><div class="st-versions-pills">';
      state.store.rounds.slice().reverse().forEach(function (r) {
        var isCur = r.version === cur.version;
        var isLat = r.version === last.version;
        html +=
          '<button type="button" class="st-ver-pill ' + (isCur ? 'on ' : '') + (r.sentAt && !isLat ? 'sent' : '') + '" data-ver="' + r.version + '" title="' + (r.sentAt ? 'Передана ' + formatShortTime(r.sentAt) : 'Текущая v' + r.version) + '">' +
            '<span>v' + r.version + '</span>' +
            '<span style="opacity:0.72">' + (isLat ? '· текущая (' + r.items.length + ')' : '(' + r.items.length + ')') + '</span>' +
          '</button>';
      });
      html += '</div>';
      if (last.items.length > 0) {
        html += '<button type="button" class="st-ver-new" data-act="next-ver" title="Сохранить текущие правки в архив и начать новую версию">＋ v' + (last.version + 1) + '</button>';
      }
      html += '</div>';
    }

    html += '<div class="st-body">';

    if (archive) {
      html +=
        '<div class="st-archive-banner">' +
          '<div><b>Архив версии v' + cur.version + '</b>' + (cur.sentAt ? ' · передана ' + formatShortTime(cur.sentAt) : '') + '. Эти правки сохранены для истории и не мешают проверке обновлённой версии курса.</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
            '<button type="button" class="st-btn primary" style="height:28px;font-size:0.76rem;padding:0 10px" data-ver="' + last.version + '">← К текущей версии v' + last.version + '</button>' +
            (last.items.length === 0 ? '<button type="button" class="st-btn" style="height:28px;font-size:0.76rem;padding:0 10px" data-act="reopen-ver" data-rver="' + cur.version + '">Дополнить v' + cur.version + '</button>' : '') +
          '</div>' +
        '</div>';
    } else {
      var shotPreview = (state.picked && state.picked.shotDataUrl) || state.manualShot;
      html +=
        '<div class="st-composer">' +
          '<div style="display:flex;gap:5px">' +
            '<button type="button" class="st-btn ' + (state.picking ? 'pick-active' : 'primary') + '" style="flex:1;min-width:0;padding:0 9px" data-act="toggle-pick">' +
              (state.picking ? '✕ Отмена (Esc)' : '▢ Выделить область') +
            '</button>' +
            '<button type="button" class="st-btn" style="padding:0 9px" data-act="paste-shot" title="Вставить свой скриншот из буфера обмена (или нажмите ⌘V / Ctrl+V в поле текста)">📋 Из буфера</button>' +
            (!state.picked ? '<button type="button" class="st-btn" style="padding:0 9px" data-act="capture-screen" title="Приложить снимок текущего экрана">' + (state.capturingShot ? '…' : '📸') + '</button>' : '') +
          '</div>';

      if (state.picked) {
        html +=
          '<div class="st-ctx-bar">' +
            '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
              (state.picked.box && !state.picked.selector
                ? 'Область выделена'
                : 'Выбрано: <b>' + esc(state.picked.section) + '</b>' + (state.picked.excerpt ? ' · «' + esc(state.picked.excerpt) + '»' : '')) +
            '</span>' +
            '<button type="button" class="st-mini-link" data-act="reset-picked">сбросить</button>' +
          '</div>';
      } else {
        html +=
          '<div class="st-ctx-bar ' + (state.attachContext ? '' : 'general') + '">' +
            '<span id="st-live-ctx-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
              (state.attachContext ? 'Экран: ' + esc(state.liveCtx.label) : 'Общее замечание или идея ко всему курсу') +
            '</span>' +
            '<button type="button" class="st-mini-link" data-act="toggle-ctx">' + (state.attachContext ? 'общее' : 'привязать') + '</button>' +
          '</div>';
      }

      if (state.picked && state.picked.leaf) {
        html +=
          '<div class="st-replace-box">' +
            '<div style="display:flex;justify-content:space-between;align-items:center">' +
              '<span style="font-size:0.76rem;font-weight:600">✎ Предложить замену текста</span>' +
              '<button type="button" class="st-mini-link" data-act="toggle-replace">' + (state.showReplaceBox ? 'скрыть' : 'изменить текст') + '</button>' +
            '</div>' +
            (state.showReplaceBox ? '<textarea class="st-textarea" id="st-replace-ta" rows="2">' + esc(state.replaceText) + '</textarea>' : '') +
          '</div>';
      }

      html +=
        '<textarea class="st-textarea" id="st-comment-ta" rows="3" placeholder="Что поправить или добавить? (можно вставить свой скрин через ⌘V)">' + esc(state.comment) + '</textarea>';

      if (state.capturingShot && !shotPreview) {
        html += '<div style="font-size:0.78rem;color:var(--teal);font-family:var(--mono)">⏳ Готовлю снимок выделенной области…</div>';
      }
      if (shotPreview) {
        html +=
          '<div class="st-shot-preview">' +
            '<img src="' + shotPreview + '" alt="Приложенный снимок экрана" />' +
            '<button type="button" class="st-btn" style="position:absolute;top:6px;right:6px;height:24px;padding:0 8px;font-size:0.72rem" data-act="clear-shot">Убрать снимок</button>' +
          '</div>';
      }

      html +=
          '<button type="button" class="st-draft-note" id="st-draft-btn" ' + (!hasDraft ? 'disabled' : '') + ' data-act="commit-draft">' +
            (hasDraft ? 'Сохранится само при переходе дальше · или зафиксировать в v' + cur.version + ' ⌘↵' : 'Все правки автоматически пишутся в v' + cur.version) +
          '</button>' +
        '</div>';
    }

    if (!items.length) {
      html += '<div style="font-size:0.83rem;color:var(--stone);line-height:1.55;padding:4px 2px">В версии <b>v' + cur.version + '</b> пока правок нет. Выделите область на экране мышью или напишите комментарий к текущему экрану.</div>';
    } else {
      items.forEach(function (it, idx) {
        html +=
          '<div class="st-item-card ' + (state.highlightedId === it.id ? 'highlighted' : '') + '">' +
            '<div class="st-item-head">' +
              '<div style="display:flex;align-items:center;gap:7px;min-width:0">' +
                '<span class="st-pin-num">' + (idx + 1) + '</span>' +
                '<span style="font-size:0.78rem;font-weight:600;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' +
                  esc((ENTRY_LABELS[it.entryType] || 'Замечание') + ' · ' + it.section) +
                '</span>' +
              '</div>' +
              '<div style="display:flex;align-items:center;flex-shrink:0">' +
                ((it.selector || it.box) ? '<button type="button" class="st-mini-link" data-act="focus-item" data-id="' + it.id + '">показать</button>' : '') +
                '<button type="button" class="st-mini-link" data-act="edit-item" data-id="' + it.id + '">править</button>' +
                '<button type="button" class="st-mini-link" data-act="del-item" data-id="' + it.id + '" aria-label="Удалить">✕</button>' +
              '</div>' +
            '</div>';

        if (it.after) {
          html += '<div class="st-diff"><s>' + esc(it.before) + '</s><br/>→ <b>' + esc(it.after) + '</b></div>';
        }
        if (state.editingId === it.id) {
          html +=
            '<div style="display:flex;flex-direction:column;gap:6px">' +
              '<textarea class="st-textarea" id="st-edit-ta" rows="2">' + esc(state.editingComment) + '</textarea>' +
              '<div style="display:flex;gap:6px;justify-content:flex-end">' +
                '<button type="button" class="st-btn" data-act="cancel-edit">Отмена</button>' +
                '<button type="button" class="st-btn primary" data-act="save-edit" data-id="' + it.id + '">Сохранить</button>' +
              '</div>' +
            '</div>';
        } else if (it.comment) {
          html += '<div style="font-size:0.85rem;line-height:1.45;white-space:pre-wrap">' + esc(it.comment) + '</div>';
        }
        if (it.shotDataUrl) {
          html += '<div class="st-shot-preview" style="max-height:96px"><img src="' + it.shotDataUrl + '" alt="Снимок №' + (idx + 1) + '" /></div>';
        }
        html += '</div>';
      });
    }

    html += '</div>'; // .st-body

    html += '<footer class="st-footer">';
    if (state.handoffState) {
      html += '<div class="st-agent-path-card">';
      if (state.handoffState.mode === 'clipboard') {
        html +=
          '<div style="color:var(--ink)"><b>✓ Лист правок v' + state.handoffState.version + ' со скриншотами в буфере!</b>' +
          '<div style="color:var(--ink-soft);margin-top:2px">Просто нажмите <b>⌘V</b> (или <b>Ctrl+V</b>) прямо в окне чата вашего ИИ-агента — вставится наглядный лист со всеми снимками, красными рамками и текстом правок.</div></div>';
      } else {
        html +=
          '<div style="color:var(--ink-soft)">Пакет <b>v' + state.handoffState.version + '</b> скачан (просто вставьте команду в чат агента):</div>' +
          '<div class="st-agent-path-mono">' + esc(state.handoffState.localPath) + '</div>';
      }
      html += '<div style="display:flex;gap:6px;flex-wrap:wrap">';
      if (state.handoffState.mode === 'zip') {
        html += '<button type="button" class="st-btn" style="height:28px;font-size:0.75rem;padding:0 10px" data-act="copy-cmd">' + (state.copiedState === 'cmd' ? '✓ Команда скопирована!' : 'Скопировать команду с путём') + '</button>';
      }
      if (!archive && last.items.length > 0) {
        html += '<button type="button" class="st-btn teal" style="height:28px;font-size:0.75rem;padding:0 10px" data-act="next-ver">В архив v' + last.version + ' → начать v' + (last.version + 1) + '</button>';
      }
      html += '</div></div>';
    }

    html +=
      '<div class="st-export-grid">' +
        '<button type="button" class="st-btn primary" id="st-copy-sheet-btn" style="height:40px;padding:0 10px;font-size:0.8rem" ' + ((totalCount === 0 || state.capturingShot) ? 'disabled' : '') + ' data-act="copy-with-images">' +
          (state.copiedState === 'sheet' ? '✓ С картинками в буфере!' : '📋 В буфер с картинками (' + totalCount + ')') +
        '</button>' +
        '<button type="button" class="st-btn" id="st-dl-zip-btn" style="height:40px;padding:0 10px;font-size:0.8rem;font-weight:600" ' + ((totalCount === 0 || state.capturingShot) ? 'disabled' : '') + ' data-act="download-zip">' +
          '⬇ Скачать пакет .zip' +
        '</button>' +
      '</div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center">' +
        '<button type="button" class="st-mini-link" id="st-copy-md-btn" ' + (totalCount === 0 ? 'disabled' : '') + ' data-act="copy-md">' +
          (state.copiedState === 'md' ? '✓ Текст скопирован' : 'Только текстом (.md)') +
        '</button>' +
        (items.length > 0 ? '<button type="button" class="st-mini-link" data-act="clear-ver">Очистить v' + cur.version + '</button>' : '') +
      '</div>' +
    '</footer>';

    panelEl.innerHTML = html;
  }

  /* Обновление счётчиков на кнопках при наборе текста без перерисовки textarea */
  function syncDraftButtonsLive() {
    var cur = currentRound();
    var hasDraft = draftHasContent();
    var totalCount = cur.items.length + (hasDraft ? 1 : 0);
    var draftBtn = document.getElementById('st-draft-btn');
    if (draftBtn) {
      draftBtn.disabled = !hasDraft;
      draftBtn.textContent = hasDraft
        ? 'Сохранится само при переходе дальше · или зафиксировать в v' + cur.version + ' ⌘↵'
        : 'Все правки автоматически пишутся в v' + cur.version;
    }
    var sheetBtn = document.getElementById('st-copy-sheet-btn');
    if (sheetBtn) {
      sheetBtn.disabled = totalCount === 0 || state.capturingShot;
      if (state.copiedState !== 'sheet') sheetBtn.textContent = '📋 В буфер с картинками (' + totalCount + ')';
    }
    var zipBtn = document.getElementById('st-dl-zip-btn');
    if (zipBtn) zipBtn.disabled = totalCount === 0 || state.capturingShot;
    var mdBtn = document.getElementById('st-copy-md-btn');
    if (mdBtn) mdBtn.disabled = totalCount === 0;
  }

  panelEl.addEventListener('input', function (e) {
    if (e.target.id === 'st-comment-ta') {
      state.comment = e.target.value;
      syncDraftButtonsLive();
    } else if (e.target.id === 'st-replace-ta') {
      state.replaceText = e.target.value;
      syncDraftButtonsLive();
    } else if (e.target.id === 'st-edit-ta') {
      state.editingComment = e.target.value;
    }
  });

  function attachPastedBlob(blob, editItemId) {
    imageBlobToJpegDataUrl(blob).then(function (dataUrl) {
      if (!dataUrl) {
        showToast('Не удалось прочитать изображение из буфера');
        return;
      }
      if (editItemId) {
        var eit = currentRound().items.find(function (x) { return x.id === editItemId; });
        if (eit) {
          eit.shotDataUrl = dataUrl;
          eit.hasShot = true;
          putShot(eit.id, dataUrl);
          saveStore(state.store);
          renderPanel();
          showToast('Скриншот прикреплён к правке');
        }
        return;
      }
      if (state.picked) state.picked.shotDataUrl = dataUrl;
      else state.manualShot = dataUrl;
      renderPanel();
      showToast('Скриншот вставлен из буфера обмена');
      var ta = document.getElementById('st-comment-ta');
      if (ta) ta.focus();
    });
  }

  function handlePasteShotBtn(editItemId) {
    if (!navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
      showToast('Нажмите ⌘V (или Ctrl+V) прямо внутри поля комментария');
      return;
    }
    navigator.clipboard
      .read()
      .then(function (clipItems) {
        var found = null;
        for (var i = 0; i < clipItems.length; i++) {
          var ci = clipItems[i];
          var imgType = ci.types.find(function (t) { return t.indexOf('image/') === 0; });
          if (imgType) {
            found = ci.getType(imgType);
            break;
          }
        }
        if (!found) {
          showToast('В буфере нет картинки — сделайте скриншот и нажмите ⌘V в поле текста');
          var ta = document.getElementById('st-comment-ta');
          if (ta) ta.focus();
          return null;
        }
        return found;
      })
      .then(function (blob) {
        if (blob) attachPastedBlob(blob, editItemId);
      })
      .catch(function () {
        showToast('Нажмите ⌘V (или Ctrl+V) прямо внутри поля комментария, чтобы вставить скриншот');
        var ta = document.getElementById('st-comment-ta');
        if (ta) ta.focus();
      });
  }

  panelEl.addEventListener('paste', function (e) {
    if (isArchive()) return;
    var items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (var i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image/') === 0) {
        var file = items[i].getAsFile();
        if (file) {
          e.preventDefault();
          attachPastedBlob(file, state.editingId || null);
          return;
        }
      }
    }
  });

  panelEl.addEventListener('dragover', function (e) {
    if (!isArchive() && e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') >= 0) {
      e.preventDefault();
    }
  });

  panelEl.addEventListener('drop', function (e) {
    if (isArchive()) return;
    var files = e.dataTransfer && e.dataTransfer.files;
    if (!files || !files.length) return;
    for (var i = 0; i < files.length; i++) {
      if (files[i].type.indexOf('image/') === 0) {
        e.preventDefault();
        attachPastedBlob(files[i], state.editingId || null);
        return;
      }
    }
  });

  panelEl.addEventListener('keydown', function (e) {
    if (e.target.id === 'st-comment-ta' && (e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      commitDraft();
    }
  });

  panelEl.addEventListener('click', function (e) {
    var verBtn = e.target.closest('[data-ver]');
    if (verBtn) {
      commitDraft();
      state.store.activeVersion = Number(verBtn.getAttribute('data-ver'));
      state.handoffState = null;
      saveStore(state.store);
      syncPins();
      renderPanel();
      return;
    }

    var actEl = e.target.closest('[data-act]');
    if (!actEl) return;
    var act = actEl.getAttribute('data-act');

    if (act === 'toggle-hint') {
      state.showHint = !state.showHint;
      if (!state.showHint) try { localStorage.setItem(HINT_KEY, '1'); } catch (err) {}
      renderPanel();
    } else if (act === 'dismiss-hint') {
      state.showHint = false;
      try { localStorage.setItem(HINT_KEY, '1'); } catch (err) {}
      renderPanel();
    } else if (act === 'next-ver') {
      startNextVersion();
    } else if (act === 'reopen-ver') {
      var rv = Number(actEl.getAttribute('data-rver'));
      var last = latestRound();
      if (last && last.items.length === 0 && rv !== last.version) {
        state.store.rounds = state.store.rounds.filter(function (r) { return r.version !== last.version; });
        var target = state.store.rounds.find(function (r) { return r.version === rv; });
        if (target) delete target.sentAt;
        state.store.activeVersion = rv;
        saveStore(state.store);
        syncPins();
        renderPanel();
        showToast('Вернулись к дополнению v' + rv);
      }
    } else if (act === 'toggle-pick') {
      if (state.picking) {
        state.picking = false;
        sendToIframe({ type: 'rk:cmd', act: 'cancel-pick' });
      } else {
        commitDraft();
        state.picking = true;
        sendToIframe({ type: 'rk:cmd', act: 'start-pick' });
      }
      renderPanel();
    } else if (act === 'paste-shot') {
      handlePasteShotBtn(actEl.getAttribute('data-id') || null);
    } else if (act === 'capture-screen') {
      state.capturingShot = true;
      renderPanel();
      sendToIframe({ type: 'rk:cmd', act: 'capture-screen' });
      setTimeout(function () { state.capturingShot = false; renderPanel(); }, 3000);
    } else if (act === 'reset-picked') {
      state.picked = null;
      state.showReplaceBox = false;
      renderPanel();
    } else if (act === 'toggle-ctx') {
      state.attachContext = !state.attachContext;
      renderPanel();
    } else if (act === 'toggle-replace') {
      state.showReplaceBox = !state.showReplaceBox;
      renderPanel();
    } else if (act === 'clear-shot') {
      if (state.picked) state.picked.shotDataUrl = null;
      state.manualShot = null;
      renderPanel();
    } else if (act === 'commit-draft') {
      commitDraft();
    } else if (act === 'focus-item') {
      var fid = actEl.getAttribute('data-id');
      var fit = currentRound().items.find(function (x) { return x.id === fid; });
      if (fit) {
        sendToIframe({
          type: 'rk:cmd',
          act: 'focus-item',
          item: { selector: fit.selector, excerpt: fit.excerpt, before: fit.before, after: fit.after, box: fit.box },
        });
      }
    } else if (act === 'edit-item') {
      var eid = actEl.getAttribute('data-id');
      var eit = currentRound().items.find(function (x) { return x.id === eid; });
      if (eit) {
        state.editingId = eid;
        state.editingComment = eit.comment || '';
        renderPanel();
      }
    } else if (act === 'cancel-edit') {
      state.editingId = null;
      renderPanel();
    } else if (act === 'save-edit') {
      var sid = actEl.getAttribute('data-id');
      var sit = currentRound().items.find(function (x) { return x.id === sid; });
      if (sit) sit.comment = state.editingComment.trim();
      state.editingId = null;
      saveStore(state.store);
      renderPanel();
    } else if (act === 'del-item') {
      var did = actEl.getAttribute('data-id');
      delShot(did);
      currentRound().items = currentRound().items.filter(function (x) { return x.id !== did; });
      saveStore(state.store);
      syncPins();
      renderPanel();
    } else if (act === 'copy-with-images') {
      handleCopyWithImages();
    } else if (act === 'download-zip') {
      handleDownloadZip();
    } else if (act === 'copy-cmd' && state.handoffState && state.handoffState.rawLocalPath) {
      navigator.clipboard.writeText(buildAgentCmd(state.handoffState.rawLocalPath, state.handoffState.isZip, state.handoffState.version)).then(function () {
        state.copiedState = 'cmd';
        renderPanel();
        setTimeout(function () { state.copiedState = null; renderPanel(); }, 2400);
      });
    } else if (act === 'copy-md') {
      var list = isArchive() ? currentRound().items : commitDraft();
      if (!list.length) return;
      navigator.clipboard.writeText(buildMarkdown(currentRound().version, list, null)).then(function () {
        state.copiedState = 'md';
        renderPanel();
        setTimeout(function () { state.copiedState = null; renderPanel(); }, 2400);
        showToast('Правки v' + currentRound().version + ' скопированы текстом (.md)');
      });
    } else if (act === 'clear-ver') {
      currentRound().items.forEach(function (it) { delShot(it.id); });
      currentRound().items = [];
      state.handoffState = null;
      saveStore(state.store);
      syncPins();
      renderPanel();
    }
  });

  renderTopControls();
  renderPanel();
})();
