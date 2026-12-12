(() => {
    const playlists = document.getElementById("music-playlists");
    const emptyState = document.getElementById("music-empty");
    if (!playlists || !emptyState) return;

    playlists.querySelectorAll(".music-player").forEach((player) => {

        const configuredUrl = (player.dataset.playlistUrl || "").trim();
        if (!configuredUrl) return;

        let playlistUrl;
        try {
            playlistUrl = new URL(configuredUrl);
        } catch {
            return;
        }

        // Only accept Spotify playlist links. Keep options supplied in official embed URLs.
        const match = playlistUrl.pathname.match(/^\/(?:intl-[a-z]{2}\/)?(?:embed\/)?playlist\/([A-Za-z0-9]{22})\/?$/);
        if (playlistUrl.origin !== "https://open.spotify.com" ||
            playlistUrl.username || playlistUrl.password || !match) return;

        const playlistId = match[1];
        const iframe = document.createElement("iframe");
        iframe.title = player.dataset.playlistTitle || "Spotify playlist";
        const embedQuery = playlistUrl.pathname.includes("/embed/") ? playlistUrl.search : "";
        iframe.src = `https://open.spotify.com/embed/playlist/${playlistId}${embedQuery}`;
        iframe.dataset.testid = "embed-iframe";
        iframe.width = "100%";
        iframe.height = "352";
        iframe.loading = "lazy";
        iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
        iframe.allowFullscreen = true;

        player.append(iframe);
        player.hidden = false;
        playlists.hidden = false;
        emptyState.hidden = true;
    });
})();
