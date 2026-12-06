(function () {
    var STORAGE_KEY = 'color-scheme';

    function getSavedPref() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            if (v === 'light' || v === 'dark' || v === 'system') return v;
        } catch (e) {}
        return 'dark';
    }

    function applyColorScheme(pref) {
        var meta = document.querySelector('meta[name="color-scheme"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'color-scheme';
            document.head.prepend(meta);
        }
        if (pref === 'light' || pref === 'dark') {
            meta.content = pref;
            document.documentElement.dataset.theme = pref;
        } else {
            meta.content = 'light dark';
            delete document.documentElement.dataset.theme;
        }
        try {
            window.dispatchEvent(new CustomEvent('heuristics:themechange', { detail: { pref: pref } }));
        } catch (e) {}
    }

    var currentPref = getSavedPref();
    applyColorScheme(currentPref);

    function createSwitchMarkup() {
        var wrap = document.createElement('div');
        wrap.className = 'theme-switch';
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', 'Режим отображения сайта');
        wrap.innerHTML =
            '<button type="button" class="theme-switch-btn" data-theme-btn="light" title="Светлый режим"><span aria-hidden="true">☀</span><span class="sr-only">Светлый режим</span></button>' +
            '<button type="button" class="theme-switch-btn" data-theme-btn="dark" title="Ночной режим"><span aria-hidden="true">☾</span><span class="sr-only">Ночной режим</span></button>' +
            '<button type="button" class="theme-switch-btn auto" data-theme-btn="system" title="Автоматически как в системе"><span>Авто</span></button>';
        return wrap;
    }

    function mountSwitch() {
        var headerInner = document.querySelector('.header-inner');
        var nav = document.querySelector('.nav');
        if (!nav || !headerInner) return;

        // 1. Desktop theme switch inside .nav (.desk-theme-toggle)
        var deskHolder = nav.querySelector('.desk-theme-toggle');
        if (!deskHolder) {
            deskHolder = document.createElement('span');
            deskHolder.className = 'desk-theme-toggle';
            var existing = nav.querySelector('.theme-switch');
            if (existing) {
                deskHolder.appendChild(existing);
            } else {
                deskHolder.appendChild(createSwitchMarkup());
            }
            nav.appendChild(deskHolder);
        }

        // 2. Mobile controls (.mob-nav-controls) before .nav inside .header-inner
        var mobControls = headerInner.querySelector('.mob-nav-controls');
        if (!mobControls) {
            mobControls = document.createElement('div');
            mobControls.className = 'mob-nav-controls';
            mobControls.appendChild(createSwitchMarkup());

            var menuBtn = document.createElement('button');
            menuBtn.type = 'button';
            menuBtn.className = 'mob-menu-btn';
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Меню навигации');
            menuBtn.textContent = '☰ Меню';
            mobControls.appendChild(menuBtn);

            headerInner.insertBefore(mobControls, nav);

            function setMenuOpen(open) {
                nav.classList.toggle('mob-open', open);
                menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
                menuBtn.textContent = open ? '✕' : '☰ Меню';
            }

            menuBtn.addEventListener('click', function () {
                setMenuOpen(!nav.classList.contains('mob-open'));
            });

            nav.addEventListener('click', function (e) {
                if (e.target.closest('a')) {
                    setMenuOpen(false);
                }
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && nav.classList.contains('mob-open')) {
                    setMenuOpen(false);
                }
            });
        }

        function updateAllSwitches(pref) {
            var btns = headerInner.querySelectorAll('[data-theme-btn]');
            btns.forEach(function (b) {
                var mode = b.getAttribute('data-theme-btn');
                var isActive = mode === pref;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
        }

        headerInner.addEventListener('click', function (e) {
            var btn = e.target.closest('[data-theme-btn]');
            if (!btn) return;
            var next = btn.getAttribute('data-theme-btn');
            currentPref = next;
            applyColorScheme(next);
            updateAllSwitches(next);
            try {
                localStorage.setItem(STORAGE_KEY, next);
            } catch (err) {}
        });

        updateAllSwitches(currentPref);

        window.addEventListener('storage', function (e) {
            if (e.key !== STORAGE_KEY) return;
            var next = (e.newValue === 'light' || e.newValue === 'dark' || e.newValue === 'system') ? e.newValue : 'dark';
            currentPref = next;
            applyColorScheme(next);
            updateAllSwitches(next);
        });

        mountStealthContours();
    }

    function mountStealthContours() {
        var switchEl = document.querySelector('.contour-switch');
        if (!switchEl) return;

        var STEALTH_CONTOURS = [
            {
                id: 'kso',
                label: 'kso',
                title: 'Корпоративные игровые платформы и 3D‑тренажёры',
                prodHref: 'https://kso.heuristics.ru',
                localHref: '/kso/',
                hostRe: /\/\/k[sd]o\.heuristics\.ru/i
            },
            {
                id: 'probe',
                label: 'probe',
                title: 'Heuristics · Probe — фильтр кандидатов за 7 минут до собеседования',
                prodHref: 'https://kso.heuristics.ru/probe/',
                localHref: '/branches/probe/',
                hostRe: /(\/\/probe\.heuristics\.ru|\/(branches\/)?probe(\/|$))/i
            },
            {
                id: 'atlas',
                label: 'atlas',
                title: 'Heuristics · Atlas 3D — интерактивные 3D‑планы операций и станков',
                prodHref: 'https://kso.heuristics.ru/atlas/',
                localHref: '/branches/atlas/',
                hostRe: /(\/\/atlas\.heuristics\.ru|\/(branches\/)?atlas(\/|$))/i
            },
            {
                id: 'arena',
                label: 'arena',
                title: 'Heuristics · Arena — бизнес‑игры по QR на большой экран',
                prodHref: 'https://kso.heuristics.ru/arena/',
                localHref: '/branches/arena/',
                hostRe: /(\/\/arena\.heuristics\.ru|\/(branches\/)?arena(\/|$))/i
            }
        ];
        var LS_KEY = 'heu_unlocked_contours';
        var COOKIE_NAME = 'heu_contours';
        var found = {};

        // 1. localStorage
        try {
            var raw = localStorage.getItem(LS_KEY);
            if (raw) {
                var arr = JSON.parse(raw);
                if (Array.isArray(arr)) {
                    arr.forEach(function (x) { found[String(x).toLowerCase()] = true; });
                }
            }
        } catch (e) {}

        // 2. Shared cookie (.heuristics.ru or localhost)
        try {
            var m = document.cookie.match(new RegExp('(?:^|;\\s*)' + COOKIE_NAME + '=([^;]*)'));
            if (m && m[1]) {
                decodeURIComponent(m[1]).split(',').forEach(function (s) {
                    var k = s.trim().toLowerCase();
                    if (k) found[k] = true;
                });
            }
        } catch (e) {}

        // 3. Query param ?from=kso (and clean address bar)
        try {
            var url = new URL(window.location.href);
            var fromParam = url.searchParams.get('from');
            if (fromParam) {
                var matched = false;
                fromParam.split(',').forEach(function (s) {
                    var k = s.trim().toLowerCase();
                    if (STEALTH_CONTOURS.some(function (c) { return c.id === k; })) {
                        found[k] = true;
                        matched = true;
                    }
                });
                if (matched) {
                    url.searchParams.delete('from');
                    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
                }
            }
        } catch (e) {}

        // 4. Referrer fallback
        try {
            var ref = document.referrer || '';
            STEALTH_CONTOURS.forEach(function (c) {
                if (c.hostRe.test(ref)) found[c.id] = true;
            });
        } catch (e) {}

        var activeIds = [];
        STEALTH_CONTOURS.forEach(function (c) {
            if (found[c.id]) activeIds.push(c.id);
        });

        if (!activeIds.length) return;

        // Persist unlocked state
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(activeIds));
        } catch (e) {}
        try {
            var host = window.location.hostname;
            var domainAttr = (host === 'heuristics.ru' || /\.heuristics\.ru$/i.test(host))
                ? '; domain=heuristics.ru; Secure'
                : '';
            document.cookie = COOKIE_NAME + '=' + encodeURIComponent(activeIds.join(',')) + '; path=/; max-age=31536000; SameSite=Lax' + domainAttr;
        } catch (e) {}

        var isLocalTree = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') && window.location.pathname.indexOf('/main/') === 0;

        // Render unlocked contour pills cleanly inside .contour-switch
        STEALTH_CONTOURS.forEach(function (c) {
            if (!found[c.id]) return;
            if (switchEl.querySelector('[data-contour-id="' + c.id + '"]')) return;
            var a = document.createElement('a');
            a.className = 'contour-pill';
            a.setAttribute('data-contour-id', c.id);
            a.href = isLocalTree ? c.localHref : c.prodHref;
            a.title = c.title;
            a.textContent = c.label;
            switchEl.appendChild(a);
        });

        // Propagate ?from=... to edu pill for strict browsers
        try {
            var eduLink = switchEl.querySelector('a[href*="edu.heuristics.ru"]');
            if (eduLink && !isLocalTree) {
                var u = new URL(eduLink.href);
                u.searchParams.set('from', activeIds.join(','));
                eduLink.href = u.toString();
            }
        } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountSwitch);
    } else {
        mountSwitch();
    }
})();
