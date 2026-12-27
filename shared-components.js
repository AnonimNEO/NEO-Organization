const isMobileDevice = window.matchMedia("(max-width: 600px), (pointer: coarse)").matches;
const isWinterSeason = [11, 0, 1].includes(new Date().getMonth());

function setCookie(name, value, days = 3650) {
    document.cookie = `${name}=${value};max-age=${days*24*60*60};path=/`;
}

function getCookie(name) {
    return document.cookie.split("; ").find(row => row.startsWith(name + "="))?.split("=")[1] || null;
}

function loadSettings() {
    return {
        theme: getCookie("theme") || "light",
        fontSize: parseInt(getCookie("fontSize") || "18"),
        fontFamily: getCookie("fontFamily") || "NimbusMonoPS",
        autoScale: getCookie("autoScale") !== "false",
        glitch: getCookie("glitch") !== null
            ? getCookie("glitch") !== "false"
            : !isMobileDevice,
        snow: getCookie("snow") !== null
            ? getCookie("snow") !== "false"
            : isWinterSeason
    };
}

function saveSettings(settings) {
    setCookie("theme", settings.theme);
    setCookie("fontSize", settings.fontSize);
    setCookie("fontFamily", settings.fontFamily);
    setCookie("autoScale", settings.autoScale);
    setCookie("glitch", settings.glitch);
    setCookie("snow", settings.snow);
}

function calculateAutoFontSize() {
    return Math.max(18, Math.min(72, Math.floor(window.innerWidth / 85)));
}

function applySettings(settings) {
    const fontSize = settings.autoScale ? calculateAutoFontSize() : settings.fontSize;
    document.documentElement.style.setProperty("--font-size", fontSize + "px");
    document.body.className = settings.theme + "-theme";
    document.body.style.fontFamily = `"${settings.fontFamily}", serif`;
    document.getElementById("font-size-value").textContent = fontSize;
    document.getElementById("font-size-slider").value = fontSize;
    document.body.classList.toggle("no-glitch", !settings.glitch);
    setSnow(settings.snow);
}

function loadNavbar(logoPath, indexPath) {
    const settings = loadSettings();

    document.getElementById("navbar-container").innerHTML = `
        <nav class="navbar">
            <a href="${indexPath}" class="navbar-left">
                <div class="logo"><img src="${logoPath}" alt="NEO Logo"></div>
                <div class="org-name">NEO Organization</div>
            </a>
            <div class="navbar-right">
                <div class="settings-menu">
                    <button class="settings-btn" onclick="toggleSettings()">⚙️ Настройки</button>
                    <div class="settings-dropdown" id="settings-dropdown">
                        <div class="setting-item">
                            <label>Тема:</label>
                            <select id="theme-select" onchange="changeSetting('theme', this.value)">
                                <option value="light">☀️ Светлая</option>
                                <option value="dark">🌙 Тёмная</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <label>Размер шрифта: <span id="font-size-value">${settings.autoScale ? calculateAutoFontSize() : settings.fontSize}</span>px</label>
                            <input type="range" id="font-size-slider" min="12" max="72" value="${settings.autoScale ? calculateAutoFontSize() : settings.fontSize}" onchange="changeSetting('fontSize', this.value)" ${settings.autoScale ? "disabled" : ""}>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" id="auto-scale-checkbox" ${settings.autoScale ? "checked" : ""} onchange="changeSetting('autoScale', this.checked)">
                                Авто масштаб
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>Шрифт:</label>
                            <select id="font-family-select" onchange="changeSetting('fontFamily', this.value)">
                                <option value="NimbusMonoPS">NimbusMonoPS</option>
                                <option value="Arial">Arial</option>
                                <option value="Courier New">Courier New</option>
                                <option value="Georgia">Georgia</option>
                                <option value="Times New Roman">Times New Roman</option>
                                <option value="Verdana">Verdana</option>
                            </select>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" id="glitch-checkbox" ${settings.glitch ? "checked" : ""} onchange="changeSetting('glitch', this.checked)">
                                Глитч-эффекты
                            </label>
                        </div>
                        <div class="setting-item">
                            <label>
                                <input type="checkbox" id="snow-checkbox" ${settings.snow ? "checked" : ""} onchange="changeSetting('snow', this.checked)">
                                Снег
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    `;

    document.getElementById("theme-select").value = settings.theme;
    document.getElementById("font-family-select").value = settings.fontFamily;
    applySettings(settings);
}

function toggleSettings() {
    document.getElementById("settings-dropdown").classList.toggle("active");
}

function changeSetting(type, value) {
    const settings = loadSettings();

    if (type === "fontSize") {
        settings.fontSize = parseInt(value);
    } else if (type === "theme") {
        settings.theme = value;
    } else if (type === "fontFamily") {
        settings.fontFamily = value;
    } else if (type === "autoScale") {
        settings.autoScale = value;
        document.getElementById("font-size-slider").disabled = value;
    } else if (type === "glitch") {
        settings.glitch = value;
    } else if (type === "snow") {
        settings.snow = value;
    }

    saveSettings(settings);
    applySettings(settings);
}

let resizeTimeout;
window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        const settings = loadSettings();
        if (settings.autoScale) applySettings(settings);
    }, 250);
});

document.getElementById("footer-container").innerHTML = `
    <footer class="footer">
        <div class="footer-content">
            <div class="copyleft">Copyleft NEO Organization 🄯 2022 - 2026 (NEON Life, Mini Life и operawifi.mini.net.win - являются неактуальными названиями.)</div>
            <div class="social-links">
                <a href="https://github.com/AnonimNEO" title="GitHub" target="_blank">🄯</a>
                <a href="https://codeberg./AnonimNEO" title="Codeberg" target="_blank">🄯</a>
                <a href="https://t.me/Links_NEO_Organization" title="Telegram" target="_blank">TG️</a>
                <a href="https://www.youtube.com/channel/UCZvOEU_IDRsfK5j-JoNAVWg" title="Youtube Departament K" target="_blank">YT</a>
                <a href="https://matrix.to/#/@neoorganization:matrix.org" title="Matrix - @neoorganization:matrix.org">M</a>
                <a href="https://camo.githubusercontent.com/d8969ff28adc565507e498ef8d939e102eb4a0cc0b9e3d1d34537db970e1da1a/68747470733a2f2f696d672e736869656c64732e696f2f62616467652f4c696e70686f6e652d7369703a616e6f6e696d6e656f407369702e6c696e70686f6e652e6f72672d4646373330303f7374796c653d666f722d7468652d6261646765" title="Linphone - sip:anonimneo@sip.linphone.org">L</a>
                <a href="mailto:operawifi.mini.net.win.2000@gmail.com" title="Gmail">📧</a>
                <a href="mailto:neo.organization.official@proton.me" title="Proton mail">📧</a>
            </div>
        </div>
    </footer>
`;

// Закрытие меню при клике вне его
document.addEventListener("click", (e) => {
    const menu = document.getElementById("settings-dropdown");
    if (!e.target.closest(".settings-menu")) {
        menu?.classList.remove("active");
    }
});

function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => alert(`Скопировано: "${text}"`));
}

// Глитч
function playGlitchIntro(duration = 600) {
    if (!loadSettings().glitch) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const imgs = [...document.querySelectorAll("img")];
    if (!imgs.length) return;

    const BANDS = 50;
    const start = performance.now();
    let lastTarget = -Infinity;
    const bands = [];

    imgs.forEach(img => {
        const r = img.getBoundingClientRect();
        if (!r.width || !r.height) return;

        for (let b = 0; b < BANDS; b++) {
            const top = Math.random();
            const h = 0.03 + Math.random() * 0.12;
            const bottom = Math.max(0, 100 - (top + h) * 100);

            const clone = img.cloneNode(true);
            if (img.tagName === "IMG") clone.removeAttribute("class");
            clone.removeAttribute("class");
            clone.style.cssText = `
                position: fixed;
                left: ${r.left}px;
                top: ${r.top}px;
                width: ${r.width}px;
                height: ${r.height}px;
                object-fit: cover;
                margin: 0;
                max-width: none;
                pointer-events: none;
                z-index: 9999;
                clip-path: inset(${top * 100}% 0 ${bottom}% 0);
                display: none;
            `;
            document.body.appendChild(clone);

            bands.push({
                el: clone,
                order: Math.random(),
                colorBand: Math.random() < 0.4,
                hue: Math.random() * 360,
                target: 0,
                current: 0
            });
        }
    });

    function frame(now) {
        const t = (now - start) / duration;

        if (t >= 1) {
            bands.forEach(b => b.el.remove());
            return;
        }

        const k = Math.pow(1 - t, 2.5);

        if (now - lastTarget > 80) {
            bands.forEach(b => b.target = (Math.random() - 0.5) * 150 * k);
            lastTarget = now;
        }

        bands.forEach(b => {
            const active = b.order < k;
            b.current += (b.target - b.current) * 0.2;

            b.el.style.display = active ? "block" : "none";
            b.el.style.transform = `translateX(${b.current}px)`;
            b.el.style.filter = b.colorBand && active
                ? `hue-rotate(${b.hue * k}deg) saturate(${1 + 2 * k}) contrast(${1 + 0.3 * k})`
                : "none";
        });

        requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

// Снег
let snowCanvas = null;
let snowRAF = null;
let snowResize = null;
let snowFlakes = [];

function newFlake(anywhere) {
    return {
        x: Math.random() * innerWidth,
        y: anywhere ? Math.random() * innerHeight : -10,
        r: 1 + Math.random() * 3,
        speed: 0.5 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2
    };
}

function startSnow() {
    snowCanvas = document.createElement("canvas");
    snowCanvas.style.cssText = "position: fixed; inset: 0; pointer-events: none; z-index: 999;";
    document.body.appendChild(snowCanvas);

    const ctx = snowCanvas.getContext("2d");
    snowResize = () => {
        snowCanvas.width = innerWidth;
        snowCanvas.height = innerHeight;
    };
    snowResize();
    window.addEventListener("resize", snowResize);

    snowFlakes = Array.from({ length: 150 }, () => newFlake(true));

    function frame() {
        ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
        ctx.fillStyle = "white";

        snowFlakes.forEach(f => {
            f.y += f.speed;
            f.x += Math.sin(f.y * 0.01 + f.phase) * 0.5;
            if (f.y > snowCanvas.height) Object.assign(f, newFlake(false));

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fill();
        });

        snowRAF = requestAnimationFrame(frame);
    }

    frame();
}

function stopSnow() {
    cancelAnimationFrame(snowRAF);
    window.removeEventListener("resize", snowResize);
    snowCanvas.remove();
    snowCanvas = null;
}

function setSnow(on) {
    if (on && !snowCanvas) startSnow();
    if (!on && snowCanvas) stopSnow();
}
