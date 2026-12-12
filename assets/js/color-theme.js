(() => {
    let toggle;
    let isDark;

    function savedDarkTheme() {
        try {
            return localStorage.getItem("theme") !== "light";
        } catch {
            return true;
        }
    }

    function applyTheme(dark) {
        isDark = dark;
        document.documentElement.classList.toggle("dark-mode", dark);
        if (document.body) document.body.classList.toggle("dark-mode", dark);
        const browserTheme = document.querySelector('meta[name="theme-color"]');
        if (browserTheme) browserTheme.content = dark ? "#262626" : "#ffffff";
        if (toggle) {
            toggle.classList.toggle("is-dark", dark);
            toggle.setAttribute("aria-pressed", String(dark));
            const chinese = document.documentElement.lang.startsWith("zh");
            toggle.setAttribute("aria-label", chinese
                ? (dark ? "切换到浅色模式" : "切换到深色模式")
                : (dark ? "Switch to light theme" : "Switch to dark theme"));
        }
    }

    // Apply the saved manual choice, or dark by default, before the first paint.
    applyTheme(savedDarkTheme());

    function initializeToggle() {
        toggle = document.getElementById("theme-toggle");
        applyTheme(isDark);
        if (!toggle) return;

        // Initial page loads restore the icon instantly; only user toggles animate.
        requestAnimationFrame(() => requestAnimationFrame(() => {
            toggle.classList.add("theme-ready");
        }));

        toggle.addEventListener("click", () => {
            document.body.classList.add("transitioning");
            applyTheme(!isDark);
            try {
                localStorage.setItem("theme", isDark ? "dark" : "light");
            } catch {
                // Manual switching still works when browser storage is unavailable.
            }
            setTimeout(() => document.body.classList.remove("transitioning"), 300);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initializeToggle, { once: true });
    } else {
        initializeToggle();
    }

    // Restore the latest manual choice when returning through browser history.
    window.addEventListener("pageshow", () => applyTheme(savedDarkTheme()));
})();
