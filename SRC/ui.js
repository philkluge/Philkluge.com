document.addEventListener('DOMContentLoaded', function ()
{
    // Theme-Button: wechselt zwischen Modern Dark und Modern Light.
    // Die neue CSS wird erst geladen und dann die alte entfernt, damit die Seite nicht kurz ohne Design aufblitzt.
    (function ()
    {
        var themeToggle = document.getElementById('theme-toggle');
        if (!themeToggle) return;

        var isLoading = false;

        themeToggle.addEventListener('click', function ()
        {
            if (isLoading) return;
            isLoading = true;

            var newTheme = window.ACTIVE_THEME === 'Modern Light' ? 'Modern Dark' : 'Modern Light';
            var oldCss = document.getElementById('theme-css');

            var newCss = document.createElement('link');
            newCss.rel = 'stylesheet';
            newCss.href = '/Themes/' + newTheme + '/index.css';

            newCss.onload = function ()
            {
                oldCss.remove();
                newCss.id = 'theme-css';
                window.ACTIVE_THEME = newTheme;

                if (!window.CookieConsent || window.CookieConsent.canStore())
                {
                    localStorage.setItem('selectedTheme', newTheme);
                }
                isLoading = false;
            };

            newCss.onerror = function ()
            {
                newCss.remove();
                isLoading = false;
            };

            oldCss.after(newCss);
        });
    })();

    fetch('/SRC/footer.html')
        .then(r => r.text())
        .then(h => document.getElementById('footer-placeholder').innerHTML = h);

    (async function ()
    {
        const langSelect = document.getElementById('lang-select');
        let currentLang = localStorage.getItem('selectedLang') || 'en';
        if (langSelect) langSelect.value = currentLang;
        document.documentElement.lang = currentLang;

        let translations = {};
        const response = await fetch('/SRC/translations.json');
        translations = await response.json();

        function applyTranslations(lang)
        {
            if (!translations[lang]) return;

            const elements = document.querySelectorAll('[data-i18n]');
            elements.forEach(el =>
            {
                const key = el.getAttribute('data-i18n');
                if (translations[lang][key])
                {
                    el.textContent = translations[lang][key];
                }
            });
        }

        window.applyTranslations = applyTranslations;

        applyTranslations(currentLang);

        if (langSelect)
        {
            langSelect.addEventListener('change', function ()
            {
                currentLang = this.value;
                if (!window.CookieConsent || window.CookieConsent.canStore())
                {
                    localStorage.setItem('selectedLang', currentLang);
                }
                document.documentElement.lang = currentLang;
                applyTranslations(currentLang);
            });
        }
    })();

    (async function ()
    {
        var STORAGE_KEY = 'cookieConsent';

        window.CookieConsent =
        {
            value: function () { return localStorage.getItem(STORAGE_KEY); },
            canStore: function () { return localStorage.getItem(STORAGE_KEY) !== 'declined'; }
        };

        const response = await fetch('/SRC/cookie-banner.html');
        const html = await response.text();
        document.getElementById('cookie-banner-placeholder').innerHTML = html;

        var banner = document.getElementById('cookie-banner');

        function hide ()
        {
            banner.classList.remove('is-visible');
        }

        banner.querySelector('.cb-accept').addEventListener('click', function ()
        {
            localStorage.setItem(STORAGE_KEY, 'accepted');
            hide();
        });

        banner.querySelector('.cb-decline').addEventListener('click', function ()
        {
            localStorage.setItem(STORAGE_KEY, 'declined');
            localStorage.removeItem('selectedTheme');
            localStorage.removeItem('selectedLang');
            hide();
        });

        if (window.applyTranslations)
        {
            window.applyTranslations(document.documentElement.lang);
        }

        if (!window.CookieConsent.value())
        {
            requestAnimationFrame(function () { banner.classList.add('is-visible'); });
        }
    })();
});