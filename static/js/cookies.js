(function () {
    var KEY = "cookieConsent";
    var banner = document.getElementById("cookie-banner");
    if (!banner) return;

    var stored = null;
    try { stored = localStorage.getItem(KEY); } catch (e) {}
    if (!stored) banner.hidden = false;

    function choose(value) {
        try { localStorage.setItem(KEY, value); } catch (e) {}
        banner.hidden = true;
    }

    document.getElementById("cookie-accept").addEventListener("click", function () { choose("accepted"); });
    document.getElementById("cookie-reject").addEventListener("click", function () { choose("rejected"); });
})();
