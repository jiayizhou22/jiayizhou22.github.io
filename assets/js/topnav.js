(() => {
    const nav = document.querySelector(".home-topnav");
    if (!nav) return;

    const links = [...nav.querySelectorAll(".topnav-item")];
    const initialActive = links.find(link => link.classList.contains("active"));
    const timing = { duration: 480, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "both" };
    let navigating = false;

    function select(link) {
        nav.classList.toggle("is-section", link.classList.contains("topnav-blog"));
        for (const item of links) {
            item.classList.toggle("active", item === link);
            if (item === link) item.setAttribute("aria-current", "page");
            else item.removeAttribute("aria-current");
        }
    }

    function capture() {
        const bounds = nav.getBoundingClientRect();
        const items = new Map();
        for (const link of links) {
            const rect = link.getBoundingClientRect();
            if (!rect.width || !rect.height) continue;
            const style = getComputedStyle(link);
            items.set(link, {
                x: rect.left + rect.width / 2 - bounds.left,
                y: rect.top + rect.height / 2 - bounds.top,
                size: parseFloat(style.fontSize),
                font: style.font,
                text: link.innerText.trim(),
                icon: link.classList.contains("topnav-home") && nav.classList.contains("is-section")
            });
        }
        return items;
    }

    function ghost(layer, item, origin = item) {
        const label = document.createElement("span");
        label.className = "topnav-motion-label";
        label.style.left = `${origin.x}px`;
        label.style.top = `${origin.y}px`;
        label.style.font = item.font;
        if (item.icon) {
            const icon = nav.querySelector(".topnav-home-icon").cloneNode(true);
            icon.removeAttribute("class");
            icon.style.width = "22px";
            icon.style.height = "22px";
            icon.style.display = "block";
            label.append(icon);
        } else {
            label.textContent = item.text;
        }
        layer.append(label);
        return label;
    }

    function transform(x, scale) {
        return `translate(-50%, -50%) translateX(${x}px) scale(${scale})`;
    }

    async function animateBlogTitle(layer, from, to) {
        const label = ghost(layer, from);
        const movement = label.animate([
            { transform: transform(0, 1) },
            { transform: transform(to.x - from.x, to.size / from.size) }
        ], timing);
        await movement.finished;

        // Rename a single label only after it reaches its destination.
        // Fade out fully before changing text, so the two titles never overlap.
        await label.animate([{ opacity: 1 }, { opacity: 0 }], {
            duration: 70, easing: "ease-out", fill: "forwards"
        }).finished;
        movement.cancel();
        label.style.left = `${to.x}px`;
        label.style.font = to.font;
        label.style.transform = transform(0, 1);
        label.textContent = to.text;
        await label.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 110, easing: "ease-in", fill: "forwards"
        }).finished;
    }

    async function animateNavigation(link) {
        const before = capture();
        select(link);
        const after = capture();
        const layer = document.createElement("div");
        layer.className = "topnav-motion-layer";
        layer.setAttribute("aria-hidden", "true");
        nav.append(layer);
        nav.setAttribute("data-nav-animating", "");
        const animations = [];
        const titleChanges = [];

        try {
            for (const item of links) {
                const from = before.get(item);
                const to = after.get(item);
                if (from && to && item.classList.contains("topnav-blog")) {
                    titleChanges.push(animateBlogTitle(layer, from, to));
                } else if (from && to) {
                    const dx = to.x - from.x;
                    const scale = to.size / from.size;
                    // Both labels share a fixed vertical center. Only X and uniform scale change.
                    const oldLabel = ghost(layer, from);
                    const newLabel = ghost(layer, to, from);
                    animations.push(oldLabel.animate([
                        { transform: transform(0, 1), opacity: 1 },
                        { transform: transform(dx, scale), opacity: 0 }
                    ], timing));
                    animations.push(newLabel.animate([
                        { transform: transform(0, 1 / scale), opacity: 0 },
                        { transform: transform(dx, 1), opacity: 1 }
                    ], timing));
                } else if (from) {
                    animations.push(ghost(layer, from).animate([
                        { opacity: 1 }, { opacity: 0 }
                    ], timing));
                } else if (to) {
                    animations.push(ghost(layer, to).animate([
                        { opacity: 0 }, { opacity: 1 }
                    ], timing));
                }
            }
            await Promise.allSettled([
                ...animations.map(animation => animation.finished),
                ...titleChanges
            ]);
        } finally {
            layer.remove();
            nav.removeAttribute("data-nav-animating");
        }
    }

    // Restore the original menu when returning from the back/forward cache.
    window.addEventListener("pageshow", () => {
        navigating = false;
        nav.removeAttribute("aria-busy");
        nav.removeAttribute("data-nav-animating");
        nav.querySelectorAll(".topnav-motion-layer").forEach(layer => layer.remove());
        if (initialActive) select(initialActive);
    });

    nav.addEventListener("click", async event => {
        const link = event.target.closest("a.topnav-item");
        if (!link || event.defaultPrevented || event.button !== 0 ||
            event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

        const destination = new URL(link.href);
        if (destination.origin !== location.origin || destination.href === location.href) return;
        const enteringBlog = link.classList.contains("topnav-blog");
        const leavingBlog = nav.classList.contains("is-section");
        if (!enteringBlog && !leavingBlog) return;
        if (!nav.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        event.preventDefault();
        if (navigating) return;
        navigating = true;
        nav.setAttribute("aria-busy", "true");
        try {
            await animateNavigation(link);
        } catch {
            // A skipped animation must never prevent navigation.
        }
        location.assign(destination.href);
    });
})();
