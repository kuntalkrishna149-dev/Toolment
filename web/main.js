const HEART =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2s-7.2-4.3-9-8.6C1.2 7.5 3.5 4.5 7 4.5c2.1 0 3.7 1.2 5 3 1.3-1.8 2.9-3 4-3 3.5 0 5.8 3 4 7.1-1.8 4.3-9 8.6-9 8.6Z"/></svg>';
const ARROW =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>';

const T = Object.entries(TOOLS).map(([k, t]) => [
    t.file,
    t.name || k,
    t.desc || "",
    t.cat || "Math",
    I[t.icon] ? t.icon : "triangle",
    t.img || `images/${k}.jpg`,
    t.by || "Vinay Kuntal & Parth",
    k,
]);

const $ = (s) => document.querySelector(s);
const box = $("#cards");
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
).matches;

/* -------------------------------------------------------------
   ANIMATED MATHEMATICAL BACKGROUND
------------------------------------------------------------- */
(function initMathBackground() {
    const canvas = $("#bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0,
        h = 0,
        dpr = 1,
        rafId = 0,
        t = 0,
        colorRgb = "56, 189, 248";
    const mouse = { x: -9999, y: -9999, active: false };
    let nodes = [];

    function updateThemeColor(now) {
        const mix =
            0.5 -
            0.5 * Math.cos(((now % 10000) / 10000) * Math.PI * 2);
        const r = Math.round(56 + (255 - 56) * mix);
        const g = Math.round(189 + (214 - 189) * mix);
        const b = Math.round(248 + (10 - 248) * mix);
        colorRgb = `${r}, ${g}, ${b}`;
    }

    function createNodes() {
        const count = w < 640 ? 18 : 34;
        nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.28,
            vy: (Math.random() - 0.5) * 0.28,
            r: i % 4 === 0 ? 2.1 : 1.3,
            gold: i % 3 === 0,
        }));
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createNodes();
        if (reducedMotion) drawFrame();
    }

    function drawGrid() {
        const step = w < 640 ? 48 : 64;
        ctx.strokeStyle = "rgba(39, 39, 42, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = (w % step) / 2; x < w; x += step) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
        }
        for (let y = (h % step) / 2; y < h; y += step) {
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
        }
        ctx.stroke();
    }

    function drawWaves() {
        const waves = [
            {
                amp: h * 0.08,
                freq: 0.0042,
                speed: 0.9,
                yBase: h * 0.28,
                color: `rgba(${colorRgb}, 0.075)`,
                width: 1.4,
            },
            {
                amp: h * 0.06,
                freq: 0.0058,
                speed: -0.65,
                yBase: h * 0.52,
                color: `rgba(${colorRgb}, 0.04)`,
                width: 1.1,
            },
            {
                amp: h * 0.07,
                freq: 0.0032,
                speed: 0.5,
                yBase: h * 0.74,
                color: "rgba(250, 250, 250, 0.022)",
                width: 1,
            },
        ];

        const dx = w < 640 ? 14 : 10;
        waves.forEach((wv, idx) => {
            ctx.beginPath();
            ctx.strokeStyle = wv.color;
            ctx.lineWidth = wv.width;
            for (let x = 0; x <= w + dx; x += dx) {
                const mousePull = mouse.active
                    ? Math.exp(-Math.pow((x - mouse.x) / 240, 2)) *
                      (mouse.y - wv.yBase) *
                      0.08
                    : 0;
                const y =
                    wv.yBase +
                    Math.sin(x * wv.freq + t * wv.speed + idx) *
                        wv.amp +
                    Math.cos(
                        x * wv.freq * 0.55 - t * wv.speed * 0.7,
                    ) *
                        (wv.amp * 0.45) +
                    mousePull;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        });
    }

    function drawNodes() {
        const linkDist = w < 640 ? 110 : 150;
        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (!reducedMotion) {
                n.x += n.vx;
                n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;

                if (mouse.active) {
                    const dx = mouse.x - n.x;
                    const dy = mouse.y - n.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 > 1 && d2 < 26000) {
                        n.x += dx * 0.004;
                        n.y += dy * 0.004;
                    }
                }
            }

            for (let j = i + 1; j < nodes.length; j++) {
                const m = nodes[j];
                const dx = n.x - m.x;
                const dy = n.y - m.y;
                const d = Math.hypot(dx, dy);
                if (d < linkDist) {
                    const alpha = (1 - d / linkDist) * 0.14;
                    ctx.strokeStyle =
                        n.gold || m.gold
                            ? `rgba(${colorRgb}, ${alpha * 0.65})`
                            : `rgba(161, 161, 170, ${alpha * 0.4})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(m.x, m.y);
                    ctx.stroke();
                }
            }

            ctx.fillStyle = n.gold
                ? `rgba(${colorRgb}, 0.28)`
                : "rgba(212, 212, 216, 0.14)";
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawFrame() {
        ctx.clearRect(0, 0, w, h);
        drawGrid();
        drawWaves();
        drawNodes();
    }

    function loop(now) {
        if (!document.hidden && !reducedMotion) {
            t += 0.012;
            updateThemeColor(now || performance.now());
            drawFrame();
        }
        rafId = requestAnimationFrame(loop);
    }

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
        "mousemove",
        (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.active = true;
        },
        { passive: true },
    );
    window.addEventListener(
        "mouseleave",
        () => {
            mouse.active = false;
        },
        { passive: true },
    );

    resize();
    if (!reducedMotion) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
    }
})();

/* -------------------------------------------------------------
   PREMIUM UI SOUND ENGINE (Web Audio API)
------------------------------------------------------------- */
const SFX = (function () {
    const MUTE_KEY = "toolment-sound-muted";
    let ctx = null;
    let muted = false;

    try {
        muted = localStorage.getItem(MUTE_KEY) === "1";
    } catch {}

    function ensureCtx() {
        if (muted) return null;
        if (!ctx) {
            const AC =
                window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            ctx = new AC();
        }
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }

    function tone(freqStart, freqEnd, dur, type, vol, delay = 0) {
        const ac = ensureCtx();
        if (!ac) return;
        const now = ac.currentTime + delay;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        const filter = ac.createBiquadFilter();

        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now);
        if (freqEnd !== freqStart) {
            osc.frequency.exponentialRampToValueAtTime(
                Math.max(20, freqEnd),
                now + dur,
            );
        }

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(3200, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(vol, now + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ac.destination);

        osc.start(now);
        osc.stop(now + dur + 0.02);
    }

    return {
        isMuted: () => muted,
        toggleMute() {
            muted = !muted;
            try {
                localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
            } catch {}
            if (!muted) this.click();
            return muted;
        },
        click() {
            tone(540, 760, 0.045, "sine", 0.045);
        },
        launch() {
            tone(587.33, 880, 0.065, "triangle", 0.05);
            tone(1174.66, 1318.5, 0.08, "sine", 0.025, 0.02);
        },
        favAdd() {
            tone(523.25, 523.25, 0.075, "sine", 0.045, 0);
            tone(659.25, 783.99, 0.11, "sine", 0.05, 0.045);
        },
        favRemove() {
            tone(587.33, 440, 0.08, "sine", 0.038);
        },
        soft() {
            tone(420, 280, 0.055, "sine", 0.035);
        },
    };
})();

const sndOn =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';
const sndOff =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/></svg>';

function updateSoundButtonUI() {
    const m = SFX.isMuted();
    const btn = $("#sndBtn");
    if (!btn) return;
    btn.innerHTML = `${m ? sndOff : sndOn}<span class="t">${m ? "Sound off" : "Sound"}</span>`;
    btn.setAttribute("aria-pressed", String(!m));
    btn.setAttribute(
        "aria-label",
        m ? "Unmute UI sound effects" : "Mute UI sound effects",
    );
}
$("#sndBtn").addEventListener("click", () => {
    SFX.toggleMute();
    updateSoundButtonUI();
});
updateSoundButtonUI();

/* -------------------------------------------------------------
   SCROLL PROGRESS
------------------------------------------------------------- */
const sp = $("#scrollProgress");
addEventListener(
    "scroll",
    () => {
        const max =
            document.documentElement.scrollHeight -
            window.innerHeight;
        sp.style.width =
            (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    },
    { passive: true },
);

/* -------------------------------------------------------------
   FULLSCREEN
------------------------------------------------------------- */
const fsIn =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>';
const fsOut =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>';
const isFs = () =>
    !!(
        document.fullscreenElement ||
        document.webkitFullscreenElement
    );
function updateFsButtonUI() {
    $("#fsBtn").innerHTML =
        `${isFs() ? fsOut : fsIn}<span class="t">${isFs() ? "Exit full screen" : "Full screen"}</span>`;
}
async function toggleFullScreen() {
    try {
        const root = document.documentElement;
        if (!isFs()) {
            if (root.requestFullscreen)
                await root.requestFullscreen();
            else if (root.webkitRequestFullscreen)
                await root.webkitRequestFullscreen();
        } else {
            if (document.exitFullscreen)
                await document.exitFullscreen();
            else if (document.webkitExitFullscreen)
                await document.webkitExitFullscreen();
        }
    } catch (err) {
        console.warn("Fullscreen error:", err);
    } finally {
        updateFsButtonUI();
    }
}
$("#fsBtn").addEventListener("click", toggleFullScreen);
["fullscreenchange", "webkitfullscreenchange"].forEach((evt) =>
    document.addEventListener(evt, updateFsButtonUI),
);
updateFsButtonUI();

/* -------------------------------------------------------------
   KEYBOARD: / search, F full screen, R random, Esc clear
------------------------------------------------------------- */
addEventListener("keydown", (e) => {
    const isTyping = ["INPUT", "TEXTAREA"].includes(
        document.activeElement?.tagName,
    );
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/" && !isTyping) {
        e.preventDefault();
        $("#q").focus();
    } else if (e.key === "Escape") {
        if (document.activeElement === $("#q")) {
            $("#clr").click();
            $("#q").blur();
        }
    } else if ((e.key === "f" || e.key === "F") && !isTyping) {
        e.preventDefault();
        toggleFullScreen();
    } else if ((e.key === "r" || e.key === "R") && !isTyping) {
        e.preventDefault();
        $("#rnd").click();
    } else if ((e.key === "m" || e.key === "M") && !isTyping) {
        e.preventDefault();
        $("#sndBtn").click();
    }
});

/* -------------------------------------------------------------
   CARDS
------------------------------------------------------------- */
T.forEach((t) => {
    const c = document.createElement("article");
    c.className = "card";
    c.dataset.cat = t[3];
    c.dataset.name = (t[1] + " " + t[2] + " " + t[3]).toLowerCase();
    c.dataset.k = t[7];
    c.innerHTML = `
        <a class="shot" href="${t[0]}" target="_blank" rel="noopener noreferrer" aria-label="Open ${t[1]} in a new tab" tabindex="-1">
            <div class="ph"><svg viewBox="0 0 24 24">${I[t[4]]}</svg></div>
            <img src="${t[5]}" alt="${t[1]} preview" loading="lazy" decoding="async">
        </a>
        <div class="body">
            <div class="meta">
                <span class="tag">${t[3]}</span>
                <button class="fav favorite-card-btn" type="button" data-favorite="${t[7]}" aria-pressed="false" aria-label="Add ${t[1]} to favorites" title="Add to favorites">${HEART}</button>
            </div>
            <h3>${t[1]}</h3>
            <p>${t[2]}</p>
            <div class="foot">
                <a class="launch launch-btn" href="${t[0]}" target="_blank" rel="noopener noreferrer">Open tool ${ARROW}</a>
            </div>
        </div>
    `;
    box.appendChild(c);
});

/* image fade-in, with graceful fallback to the icon */
document.querySelectorAll(".shot").forEach((shot) => {
    const img = shot.querySelector("img");
    if (!img) return;
    const done = () => shot.classList.add("loaded");
    if (img.complete && img.naturalWidth > 0) done();
    else {
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", () => img.remove(), {
            once: true,
        });
    }
});

/* -------------------------------------------------------------
   CATEGORIES, FAVORITES, FILTER
------------------------------------------------------------- */
const categories = [...new Set(T.map((t) => t[3]))];
const catCount = (c) => T.filter((t) => t[3] === c).length;
let currentCategory = "All";
let showingFavorites = false;
let favoriteTools = new Set();

$("#catn").textContent = categories.length;

$("#chips").innerHTML =
    `<button class="chip on" data-c="All"><span class="lbl">All tools</span><span class="n">${T.length}</span></button>` +
    categories
        .map(
            (c) =>
                `<button class="chip" data-c="${c}"><span class="lbl">${c}</span><span class="n">${catCount(c)}</span></button>`,
        )
        .join("") +
    `<div class="sep"></div><button class="chip favorites-filter" data-c="__favorites__" aria-pressed="false"><span class="lbl">${HEART}Favorites</span><span class="n" id="favoriteCount">0</span></button>`;

try {
    const stored = JSON.parse(
        localStorage.getItem("toolment-favorite-tools") || "[]",
    );
    if (Array.isArray(stored))
        favoriteTools = new Set(
            stored.filter((k) => typeof k === "string"),
        );
} catch (err) {
    console.warn("Favorites storage unavailable:", err);
}

function syncFavoriteButtons() {
    document
        .querySelectorAll(".favorite-card-btn")
        .forEach((btn) => {
            const saved = favoriteTools.has(btn.dataset.favorite);
            const title =
                btn.closest(".card")?.querySelector("h3")
                    ?.textContent || "tool";
            btn.classList.toggle("saved", saved);
            btn.setAttribute("aria-pressed", String(saved));
            btn.title = saved
                ? "Remove from favorites"
                : "Add to favorites";
            btn.setAttribute(
                "aria-label",
                `${saved ? "Remove" : "Add"} ${title} ${saved ? "from" : "to"} favorites`,
            );
        });
    const chip = $(".favorites-filter");
    chip.classList.toggle("on", showingFavorites);
    chip.setAttribute("aria-pressed", String(showingFavorites));
    $("#favoriteCount").textContent = favoriteTools.size;
}

function saveFavorites() {
    try {
        localStorage.setItem(
            "toolment-favorite-tools",
            JSON.stringify([...favoriteTools]),
        );
    } catch (err) {
        console.warn("Could not save favorites:", err);
    }
    syncFavoriteButtons();
}
syncFavoriteButtons();

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".favorite-card-btn");
    if (!btn) return;
    e.preventDefault();
    const key = btn.dataset.favorite;
    if (favoriteTools.has(key)) {
        favoriteTools.delete(key);
        SFX.favRemove();
    } else {
        favoriteTools.add(key);
        SFX.favAdd();
    }
    saveFavorites();
    if (showingFavorites) applyFilter(false);
});

function applyFilter(animateAll = false) {
    const q = $("#q").value.trim().toLowerCase();
    let visible = 0;
    const toAnimate = [];

    document.querySelectorAll(".card").forEach((c) => {
        const wasHidden = c.classList.contains("hide");
        const ok =
            (currentCategory === "All" ||
                c.dataset.cat === currentCategory) &&
            c.dataset.name.includes(q) &&
            (!showingFavorites || favoriteTools.has(c.dataset.k));

        c.classList.toggle("hide", !ok);
        c.classList.remove("anim-in");
        c.style.animationDelay = "";

        if (ok) {
            if (!reducedMotion && (animateAll || wasHidden)) {
                toAnimate.push({ el: c, idx: visible });
            }
            visible++;
        }
    });

    if (toAnimate.length) {
        void box.offsetWidth;
        toAnimate.forEach(({ el, idx }) => {
            el.style.animationDelay = `${Math.min(idx * 28, 280)}ms`;
            el.classList.add("anim-in");
        });
    }

    const empty = $("#empty");
    empty.style.display = visible ? "none" : "block";
    empty.textContent =
        showingFavorites && favoriteTools.size === 0
            ? "No favorites yet. Tap the heart on any tool to save it here."
            : showingFavorites
              ? "No favorite tools match your search."
              : "No tools match your search. Try a different word or topic.";
    const where = showingFavorites
        ? "in favorites"
        : currentCategory === "All"
          ? ""
          : `in ${currentCategory}`;
    $("#resultText").innerHTML =
        `<b>${visible}</b> ${visible === 1 ? "tool" : "tools"} ${where}`.trim();
    const cs = $("#cardsScroll");
    if (cs) cs.scrollTop = 0;
}

$("#chips").onclick = (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    SFX.click();
    showingFavorites = btn.dataset.c === "__favorites__";
    if (!showingFavorites) currentCategory = btn.dataset.c;
    document.querySelectorAll("#chips .chip").forEach((x) => {
        if (x.dataset.c === "__favorites__")
            x.classList.toggle("on", showingFavorites);
        else
            x.classList.toggle(
                "on",
                !showingFavorites && x === btn,
            );
    });
    applyFilter(true);
    syncFavoriteButtons();
};

$("#q").oninput = () => {
    $("#sb").classList.toggle("has", !!$("#q").value);
    applyFilter(false);
};
$("#clr").onclick = () => {
    SFX.soft();
    $("#q").value = "";
    $("#sb").classList.remove("has");
    applyFilter(true);
    $("#q").focus();
};
applyFilter(true);

/* -------------------------------------------------------------
   RECENT TOOLS
------------------------------------------------------------- */
const RECENT_KEY = "toolment-recent-tools";
const RECENT_LIMIT = 6;

function getRecents() {
    try {
        const raw = JSON.parse(
            localStorage.getItem(RECENT_KEY) || "[]",
        );
        return Array.isArray(raw)
            ? raw.filter((k) => TOOLS[k])
            : [];
    } catch {
        return [];
    }
}
function pushRecent(key) {
    if (!TOOLS[key]) return;
    const list = getRecents().filter((k) => k !== key);
    list.unshift(key);
    if (list.length > RECENT_LIMIT) list.length = RECENT_LIMIT;
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(list));
    } catch {}
    renderRecents();
}
function renderRecents() {
    const keys = getRecents();
    const bar = $("#recentBar");
    if (!keys.length) {
        bar.hidden = true;
        return;
    }
    bar.hidden = false;
    $("#recentScroll").innerHTML = keys
        .map((k) => {
            const t = TOOLS[k];
            return `<a class="recent-item" href="${t.file}" target="_blank" rel="noopener noreferrer" data-recent-key="${k}">
                <svg viewBox="0 0 24 24" aria-hidden="true">${I[t.icon] || I.triangle}</svg>
                <span>${t.name}</span>
            </a>`;
        })
        .join("");
}
document.addEventListener("click", (e) => {
    const item = e.target.closest(".recent-item[data-recent-key]");
    if (item) {
        SFX.launch();
        return pushRecent(item.dataset.recentKey);
    }
    const card = e.target.closest(".card");
    if (!card || !card.dataset.k) return;
    if (e.target.closest(".launch-btn, .shot")) {
        SFX.launch();
        pushRecent(card.dataset.k);
    }
});
renderRecents();

/* random tool */
$("#rnd").onclick = () => {
    SFX.launch();
    const t = T[Math.floor(Math.random() * T.length)];
    pushRecent(t[7]);
    window.open(t[0], "_blank", "noopener,noreferrer");
};

/* -------------------------------------------------------------
   HERO COUNTER
------------------------------------------------------------- */
if (reducedMotion) $("#count").textContent = T.length;
else {
    let n = 0;
    const timer = setInterval(() => {
        $("#count").textContent = ++n;
        if (n >= T.length) clearInterval(timer);
    }, 60);
}

/* -------------------------------------------------------------
   CREDIT LINE (typed)
------------------------------------------------------------- */
const phrases = [
    { prefix: "Made by ", name: "Vinay Kuntal & Parth" },
    { prefix: "In guidance of ", name: "Mrs. Kumudini K. Pathak" },
];
const typedEl = $("#typed");
let pIdx = 0,
    cIdx = 0,
    deleting = false;
function renderTyped(phrase, len) {
    const text = phrase.prefix + phrase.name;
    const visible = text.slice(0, len);
    typedEl.innerHTML =
        visible.length <= phrase.prefix.length
            ? visible
            : phrase.prefix +
              '<span class="typed-name">' +
              phrase.name.slice(
                  0,
                  visible.length - phrase.prefix.length,
              ) +
              "</span>";
}
function runTyping() {
    const phrase = phrases[pIdx];
    const full = phrase.prefix.length + phrase.name.length;
    cIdx += deleting ? -1 : 1;
    renderTyped(phrase, cIdx);
    let speed = deleting ? 28 : 60;
    if (!deleting && cIdx === full) {
        deleting = true;
        speed = 2200;
    } else if (deleting && cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        speed = 400;
    }
    setTimeout(runTyping, speed);
}
if (reducedMotion) {
    renderTyped(phrases[0], 999);
    document.querySelector(".caret").remove();
} else runTyping();

/* -------------------------------------------------------------
   FOOTER
------------------------------------------------------------- */
$("#yr").textContent = new Date().getFullYear();
$("#up").onclick = () => {
    SFX.soft();
    scrollTo({ top: 0, behavior: "smooth" });
};
$("#ftTools").innerHTML = T.slice(0, 6)
    .map(
        (t) =>
            `<li><a href="${t[0]}" target="_blank" rel="noopener noreferrer">${t[1]}</a></li>`,
    )
    .join("");