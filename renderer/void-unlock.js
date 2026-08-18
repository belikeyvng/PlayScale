/* ==========================================================
   VOID THEME — SECRET UNLOCK
   Double-click the logo, enter the passphrase, the void opens.
   Double-click again while active to lock it back.

   Works with the multi-<link> theme system: every theme is its
   own <link id="xTheme"> and switching = disabling all of them
   except the one you want. Void just adds itself as one more
   link that isn't in the normal cycle.
   ========================================================== */

(function () {
    const voidSound = new Audio("../assets/sounds/ufo.mp4a");
    voidSound.volume = 0.5;

    // change this to whatever you want the passphrase to be
    const SECRET_PASSWORD = "joker";

    const VOID_HREF = "./styles/themes/void.css";
    const VOID_LINK_ID = "voidTheme";
    const VOID_NAME = "Void";
    const VOID_ICON = "\u2727"; // ✧

    const VOID_TITLE = "NO HORIZON";
    const VOID_CAPTION = "Your world, your rules";

    let previousLinkId = null;
    let previousThemeName = null;
    let previousSubtitle = null;
    let previousLogoText = null;
    let unlocked = false;

    function getEls() {
        return {
            logo: document.querySelector(".logo"),
            themeName: document.getElementById("themeName"),
            themeIcon: document.getElementById("themeIcon"),
            subtitle: document.getElementById("dropSubtitle"),
            themeToggle: document.getElementById("themeToggle"),
        };
    }

    // finds whichever theme <link> is currently enabled, so we know what to restore to
    function getActiveThemeLinkId() {
        const links = document.querySelectorAll('link[id$="Theme"]');
        for (const link of links) {
            if (link.id !== VOID_LINK_ID && !link.disabled) {
                return link.id;
            }
        }
        return null;
    }

    // creates the void <link> if it isn't already in the document
    function ensureVoidLink() {
        let link = document.getElementById(VOID_LINK_ID);
        if (!link) {
            link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = VOID_HREF;
            link.id = VOID_LINK_ID;
            link.disabled = true;
            document.head.appendChild(link);
        }
        return link;
    }

    function disableAllThemeLinks() {
        document.querySelectorAll('link[id$="Theme"]').forEach((link) => {
            link.disabled = true;
        });
    }

    function buildModal() {
        const overlay = document.createElement("div");
        overlay.id = "voidGate";
        overlay.innerHTML = `
            <style>
                #voidGate {
                    position: fixed;
                    inset: 0;
                    z-index: 99999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: rgba(0, 0, 0, .88);
                    backdrop-filter: blur(6px);
                    opacity: 0;
                    transition: opacity .35s ease;
                    font-family: "Sora", system-ui, sans-serif;
                }
                #voidGate.show { opacity: 1; }
                #voidGate .panel {
                    width: min(360px, 90vw);
                    text-align: center;
                    transform: translateY(10px);
                    transition: transform .35s ease;
                }
                #voidGate.show .panel { transform: translateY(0); }
                #voidGate .label {
                    color: #6a6f85;
                    letter-spacing: 3px;
                    font-size: .7rem;
                    text-transform: uppercase;
                    margin-bottom: 18px;
                }
                #voidGate input {
                    width: 100%;
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(255,255,255,.2);
                    color: #fff;
                    font-family: "Sora", monospace;
                    font-size: 1.4rem;
                    letter-spacing: 6px;
                    text-align: center;
                    padding: 10px 0;
                    outline: none;
                    transition: border-color .3s ease, box-shadow .3s ease;
                }
                #voidGate input:focus {
                    border-color: #fff;
                    box-shadow: 0 12px 24px -12px rgba(255,255,255,.4);
                }
                #voidGate.shake .panel { animation: voidShake .4s; }
                @keyframes voidShake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-8px); }
                    75% { transform: translateX(8px); }
                }
                #voidGate .hint {
                    margin-top: 16px;
                    color: #3a3d4d;
                    font-size: .7rem;
                    letter-spacing: 1px;
                }
            </style>
            <div class="panel">
                <div class="label">Enter Access Code</div>
                <input type="password" autocomplete="off" spellcheck="false" />
                <div class="hint">ESC to cancel</div>
            </div>
        `;
        return overlay;
    }

    function openGate() {
        const existing = document.getElementById("voidGate");
        if (existing) return;

        const overlay = buildModal();
        document.body.appendChild(overlay);
        requestAnimationFrame(() => overlay.classList.add("show"));

        const input = overlay.querySelector("input");
        input.focus();

        function close() {
            overlay.classList.remove("show");
            setTimeout(() => overlay.remove(), 300);
            document.removeEventListener("keydown", onKey);
        }

        function tryUnlock() {
            if (input.value.trim().toLowerCase() === SECRET_PASSWORD.toLowerCase()) {
                close();
                activateVoid();
            } else {
                overlay.classList.add("shake");
                input.value = "";
                setTimeout(() => overlay.classList.remove("shake"), 400);
            }
        }

        function onKey(e) {
            if (e.key === "Escape") close();
        }

        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") tryUnlock();
        });

        document.addEventListener("keydown", onKey);
    }

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    function buildScene() {
        const scene = document.createElement("div");
        scene.className = "voidScene";
        scene.id = "voidScene";

        for (let i = 0; i < 6; i++) {
            const star = document.createElement("div");
            star.className = "voidShootingStar";
            star.style.setProperty("--sx", rand(0, 90) + "%");
            star.style.setProperty("--sy", rand(0, 60) + "%");
            star.style.setProperty("--angle", rand(-45, -20) + "deg");
            star.style.setProperty("--dx", rand(200, 420) + "px");
            star.style.setProperty("--dy", rand(140, 280) + "px");
            star.style.setProperty("--dur", rand(3, 7).toFixed(1) + "s");
            star.style.setProperty("--delay", rand(0, 12).toFixed(1) + "s");
            scene.appendChild(star);
        }

        const orbitWrap = document.createElement("div");
        orbitWrap.className = "voidOrbitWrap";

        const ring1 = document.createElement("div");
        ring1.className = "voidOrbitRing";
        ring1.style.setProperty("--ring-size", "160px");
        ring1.style.setProperty("--ring-dur", "40s");
        const planet1 = document.createElement("div");
        planet1.className = "voidPlanet";
        planet1.style.setProperty("--planet-size", "6px");
        ring1.appendChild(planet1);

        const ring2 = document.createElement("div");
        ring2.className = "voidOrbitRing reverse";
        ring2.style.setProperty("--ring-size", "260px");
        ring2.style.setProperty("--ring-dur", "75s");
        const planet2 = document.createElement("div");
        planet2.className = "voidPlanet";
        planet2.style.setProperty("--planet-size", "10px");
        ring2.appendChild(planet2);

        orbitWrap.appendChild(ring1);
        orbitWrap.appendChild(ring2);
        scene.appendChild(orbitWrap);

        const moonWrap = document.createElement("div");
        moonWrap.className = "voidMoonWrap";
        const moonOrbit = document.createElement("div");
        moonOrbit.className = "voidMoonOrbit";
        const moon = document.createElement("div");
        moon.className = "voidMoon";
        moonOrbit.appendChild(moon);
        moonWrap.appendChild(moonOrbit);
        scene.appendChild(moonWrap);

        const satellite = document.createElement("div");
        satellite.className = "voidSatellite";
        scene.appendChild(satellite);

        document.body.appendChild(scene);
    }

    function removeScene() {
        const scene = document.getElementById("voidScene");
        if (scene) scene.remove();
    }

    function consoleEasterEgg() {
        console.log(
            "%c\u2727 you found the void \u2727",
            "color:#fff;background:#000;padding:6px 14px;font-size:14px;letter-spacing:2px;",
        );
        console.log(
            "%cnothing here but starlight and static.",
            "color:#6a6f85;font-style:italic;",
        );
    }

    const KONAMI = [
        "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
        "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
        "b", "a",
    ];
    let konamiProgress = 0;

    document.addEventListener("keydown", (e) => {
        const expected = KONAMI[konamiProgress];
        if (e.key === expected || e.key.toLowerCase() === expected) {
            konamiProgress++;
            if (konamiProgress === KONAMI.length) {
                konamiProgress = 0;
                if (!unlocked) activateVoid();
            }
        } else {
            konamiProgress = e.key === KONAMI[0] ? 1 : 0;
        }
    });

    function applyVoidText() {
        const { themeName, themeIcon, subtitle, logo } = getEls();

        previousThemeName = themeName ? themeName.textContent : null;
        previousSubtitle = subtitle ? subtitle.textContent : null;
        previousLogoText = logo ? logo.textContent : null;

        if (themeName) themeName.textContent = VOID_NAME;
        if (themeIcon) themeIcon.textContent = VOID_ICON;
        if (subtitle) subtitle.textContent = VOID_CAPTION;
        if (logo) logo.textContent = VOID_TITLE;
    }

    function restoreText() {
        const { themeName, themeIcon, subtitle, logo } = getEls();

        if (themeName && previousThemeName) themeName.textContent = previousThemeName;
        if (themeIcon) themeIcon.textContent = "\ud83c\udf19"; // 🌙 — script.js overwrites this anyway on normal switches
        if (subtitle && previousSubtitle) subtitle.textContent = previousSubtitle;
        if (logo && previousLogoText) logo.textContent = previousLogoText;
    }

    function activateVoid() {
        previousLinkId = getActiveThemeLinkId();

        const voidLink = ensureVoidLink();
        disableAllThemeLinks();
        voidLink.disabled = false;

        applyVoidText();
        buildScene();
        consoleEasterEgg();

        unlocked = true;
        showToast("Access Granted", "Welcome to the Void.");
        setTimeout(() => showToast("Achievement unlocked", "Jailbreaker."), 2000);

        voidSound.currentTime = 0;
        voidSound.play().catch(() => {}); // ignore autoplay/codec errors, doesn't affect the theme itself
    }

    function deactivateVoid() {
        const voidLink = document.getElementById(VOID_LINK_ID);
        if (voidLink) voidLink.disabled = true;

        if (previousLinkId) {
            const link = document.getElementById(previousLinkId);
            if (link) link.disabled = false;
        }

        restoreText();
        removeScene();

        unlocked = false;
        showToast("Sealed", "The void closes.");
    }

    function showToast(title, message) {
        const toast = document.getElementById("toast");
        const toastTitle = document.getElementById("toastTitle");
        const toastMessage = document.getElementById("toastMessage");
        if (!toast) return;

        if (toastTitle) toastTitle.textContent = title;
        if (toastMessage) toastMessage.textContent = message;

        toast.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove("show"), 3000);
    }

    function init() {
        const { logo, themeToggle } = getEls();
        if (!logo) return;

        logo.style.cursor = "pointer";

        logo.addEventListener("dblclick", (e) => {
            e.preventDefault();
            if (unlocked) {
                deactivateVoid();
            } else {
                openGate();
            }
        });

        // if the void is active and the person uses the *normal* theme toggle instead of
        // double-clicking the logo, script.js will still correctly swap the stylesheet away —
        // this just keeps the title/caption/icon text in sync with that exit
        if (themeToggle) {
            themeToggle.addEventListener("click", () => {
                if (unlocked) {
                    restoreText();
                    removeScene();
                    unlocked = false;
                }
            });
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();