(() => {
    const key = "site-language";
    const languages = ["en", "zh-CN"];
    let switching = false;

    function savedLanguage() {
        try {
            let language = localStorage.getItem(key);
            if (!language) {
                language = localStorage.getItem("article-language");
                if (languages.includes(language)) localStorage.setItem(key, language);
            }
            return languages.includes(language) ? language : null;
        } catch {
            return null;
        }
    }

    function syncLanguage() {
        const language = savedLanguage();
        if (!language || language === document.documentElement.lang) return;
        const alternate = [...document.querySelectorAll('link[rel="alternate"][hreflang]')]
            .find(link => link.hreflang === language);
        if (!alternate) return;
        const target = new URL(alternate.href, location.href);
        if (target.pathname !== location.pathname) {
            location.replace(target.pathname + location.search + location.hash);
        }
    }

    function resetControls() {
        switching = false;
        window.siteLanguageGlobe?.reset();
        document.querySelectorAll("[data-site-language]").forEach(link => {
            link.removeAttribute("aria-busy");
        });
    }

    document.addEventListener("click", async event => {
        const link = event.target.closest("[data-site-language]");
        if (!link || event.defaultPrevented) return;
        const language = link.getAttribute("data-site-language");
        if (!languages.includes(language)) return;
        if (switching) {
            event.preventDefault();
            return;
        }
        try {
            localStorage.setItem(key, language);
        } catch {
            // Native translated URLs work without browser storage too.
        }

        const globe = link.querySelector("svg");
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            !globe || !window.siteLanguageGlobe ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        event.preventDefault();
        switching = true;
        link.setAttribute("aria-busy", "true");
        try {
            await window.siteLanguageGlobe.rotate(language);
        } catch {
            // A skipped animation must not prevent the language switch.
        }
        const destination = new URL(link.href, location.href);
        destination.search = location.search;
        destination.hash = location.hash;
        location.assign(destination.href);
    });

    syncLanguage();
    window.addEventListener("pageshow", () => {
        resetControls();
        syncLanguage();
    });
})();
