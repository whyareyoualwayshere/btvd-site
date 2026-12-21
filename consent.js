/* Privacy notice + optional analytics (GoatCounter). Analytics stay OFF unless
   a GoatCounter code is set in config.js AND the visitor accepts. */

(function () {
    const STORAGE_KEY = "consent_v1";
    const banner = document.getElementById("consent");

    if (!banner) {
        return;
    }

    const code =
        typeof CONFIG !== "undefined" && CONFIG.analytics
            ? String(CONFIG.analytics.goatcounterCode || "").trim()
            : "";
    const analyticsEnabled = /^[a-z0-9][a-z0-9-]{0,62}$/i.test(code);
    const mode = analyticsEnabled ? "choice" : "info";

    let lastTrigger = null;
    let analyticsLoaded = false;

    function readChoice() {
        try {
            return localStorage.getItem(STORAGE_KEY);
        } catch {
            return null;
        }
    }

    function writeChoice(value) {
        try {
            localStorage.setItem(STORAGE_KEY, value);
        } catch {
            /* storage unavailable: the notice will simply show again next visit */
        }
    }

    function loadAnalytics() {
        if (!analyticsEnabled || analyticsLoaded) {
            return;
        }

        analyticsLoaded = true;

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://gc.zgo.at/count.js";
        script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
        document.head.appendChild(script);
    }

    function applyMode() {
        banner.querySelectorAll("[data-consent-mode]").forEach((element) => {
            element.hidden = element.dataset.consentMode !== mode;
        });
    }

    function updateOffset() {
        const height = banner.hidden ? 0 : banner.offsetHeight + 16;
        document.documentElement.style.setProperty("--consent-offset", `${height}px`);
    }

    window.addEventListener("resize", updateOffset);

    function show(focusFirst) {
        applyMode();
        banner.hidden = false;
        updateOffset();

        if (focusFirst) {
            const first = banner.querySelector("button:not([hidden])");
            first?.focus();
        }
    }

    function hide() {
        banner.hidden = true;
        updateOffset();

        if (lastTrigger && document.contains(lastTrigger)) {
            lastTrigger.focus();
        }

        lastTrigger = null;
    }

    document.getElementById("consent-ok")?.addEventListener("click", () => {
        writeChoice("ack");
        hide();
    });

    document.getElementById("consent-accept")?.addEventListener("click", () => {
        writeChoice("accepted");
        loadAnalytics();
        hide();
    });

    document.getElementById("consent-reject")?.addEventListener("click", () => {
        writeChoice("rejected");
        hide();
    });

    document.querySelectorAll("[data-consent-open]").forEach((trigger) => {
        trigger.addEventListener("click", (event) => {
            event.preventDefault();
            lastTrigger = trigger;
            show(true);
        });
    });

    const saved = readChoice();

    if (analyticsEnabled) {
        if (saved === "accepted") {
            loadAnalytics();
        } else if (saved !== "rejected") {
            show(false);
        }
    } else if (saved !== "ack") {
        show(false);
    }

    if (window.location.hash === "#cookies") {
        show(true);
    }
})();
