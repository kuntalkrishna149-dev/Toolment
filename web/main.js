(() => {
    const ICONS = typeof I !== "undefined" && I ? I : {};
    const TOOLS_MAP =
        typeof TOOLS !== "undefined" && TOOLS ? TOOLS : {};
    const hasToolsData = Object.keys(TOOLS_MAP).length > 0;

    const $ = (s) => document.querySelector(s);
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
    ).matches;

    const HEART =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.2s-7.2-4.3-9-8.6C1.2 7.5 3.5 4.5 7 4.5c2.1 0 3.7 1.2 5 3 1.3-1.8 2.9-3 4-3 3.5 0 5.8 3 4 7.1-1.8 4.3-9 8.6-9 8.6Z"/></svg>';
    const ARROW =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>';

    /* ---------- Scroll Progress ---------- */
    const sp = $("#scrollProgress");
    addEventListener(
        "scroll",
        () => {
            const max =
                document.documentElement.scrollHeight -
                window.innerHeight;
            const p = max > 0 ? Math.min(1, scrollY / max) : 0;
            sp.style.transform = `scaleX(${p})`;
        },
        { passive: true },
    );

    /* ---------- Fluted Light Tracking ---------- */
    (() => {
        const hero = $(".hero");
        const light = $("#flutedLight");
        if (!hero || !light || reducedMotion) return;
        hero.addEventListener(
            "pointermove",
            (e) => {
                const r = hero.getBoundingClientRect();
                const pct = Math.max(
                    14,
                    Math.min(
                        82,
                        ((e.clientX - r.left) / r.width) * 100,
                    ),
                );
                light.style.setProperty(
                    "--lx",
                    `${pct.toFixed(1)}%`,
                );
            },
            { passive: true },
        );
    })();

    /* ---------- Rotating User Quotes ---------- */
    (() => {
        const el = $("#heroMantra");
        if (!el || reducedMotion) return;
        const quotes = [
            "CREATE TO UNDERSTAND.",
            "WHERE CURIOSITY TAKES SHAPE.",
            "LEARN BY EXPLORING.",
            "MADE TO MAKE YOU THINK.",
            "EXPLORE THE UNEXPLORED.",
            "TURN CURIOSITY INTO CREATION.",
            "WHERE IDEAS COME ALIVE.",
            "BUILT FOR MINDS THAT QUESTION.",
        ];
        let idx = 0;
        setInterval(() => {
            el.classList.add("is-swap");
            setTimeout(() => {
                idx = (idx + 1) % quotes.length;
                el.textContent = quotes[idx];
                el.classList.remove("is-swap");
            }, 320);
        }, 3400);
    })();

    /* ---------- Fullscreen ('F' + Footer Text Button) ---------- */
    const isFs = () =>
        !!(
            document.fullscreenElement ||
            document.webkitFullscreenElement
        );
    function syncFsLabel() {
        const lbl = $("#fsLabel");
        if (lbl)
            lbl.textContent = isFs()
                ? "Exit fullscreen"
                : "Fullscreen";
    }
    async function toggleFs() {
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
        } catch (_) {}
        syncFsLabel();
    }
    $("#fsBtn")?.addEventListener("click", toggleFs);
    ["fullscreenchange", "webkitfullscreenchange"].forEach((evt) =>
        document.addEventListener(evt, syncFsLabel),
    );
    syncFsLabel();

    /* ---------- Keyboard Shortcuts (/ search, K theme, R random, F fullscreen, Esc clear) ---------- */
    addEventListener("keydown", (e) => {
        const isTyping = ["INPUT", "TEXTAREA"].includes(
            document.activeElement?.tagName,
        );
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        if (e.key === "/" && !isTyping) {
            e.preventDefault();
            $("#q")?.focus();
        } else if (e.key === "Escape") {
            if (document.activeElement === $("#q")) {
                $("#clr")?.click();
                $("#q")?.blur();
            }
        } else if (e.key.toLowerCase() === "f" && !isTyping) {
            e.preventDefault();
            toggleFs();
        }
    });

    /* ---------- Dynamic Tools Rendering from tools-data.js ---------- */
    const T = Object.entries(TOOLS_MAP).map(([k, t]) => [
        t.file,
        t.name || k,
        t.desc || "",
        t.cat || "Mathematics",
        ICONS[t.icon] ? t.icon : "triangle",
        t.img || `images/${k}.png`,
        t.by || "Vinay Kuntal",
        k,
    ]);

    const box = $("#cards");
    T.forEach((t, idx) => {
        const num = String(idx + 1).padStart(2, "0");
        const c = document.createElement("article");
        c.className = "card";
        c.dataset.cat = t[3];
        c.dataset.name = (
            t[1] +
            " " +
            t[2] +
            " " +
            t[3]
        ).toLowerCase();
        c.dataset.k = t[7];
        c.innerHTML = `
            <div class="shot-wrap">
                <a class="shot" href="${t[0]}" target="_blank" rel="noopener noreferrer" aria-label="Open ${t[1]} in a new tab" tabindex="-1">
                    <div class="ph">
                        <span class="ph-ring">
                            <svg viewBox="0 0 24 24">${ICONS[t[4]] || ""}</svg>
                        </span>
                    </div>
                    <img src="${t[5]}" alt="${t[1]} preview" loading="lazy" decoding="async">
                    <span class="shot-scrim" aria-hidden="true"></span>
                </a>
                <span class="shot-cat">${t[3]}</span>
                <button class="fav favorite-card-btn" type="button" data-favorite="${t[7]}" aria-pressed="false" aria-label="Add ${t[1]} to favorites" title="Add to favorites">${HEART}</button>
            </div>
            <div class="body">
                <h3><a class="title-link" href="${t[0]}" target="_blank" rel="noopener noreferrer">${t[1]}</a></h3>
                <p>${t[2]}</p>
                <div class="foot">
                    <span class="card-num">${num}</span>
                    <a class="launch launch-btn" href="${t[0]}" target="_blank" rel="noopener noreferrer">
                        <span>Open lab</span>
                        ${ARROW}
                    </a>
                </div>
            </div>
        `;
        if (!reducedMotion) {
            c.addEventListener(
                "pointermove",
                (e) => {
                    const r = c.getBoundingClientRect();
                    c.style.setProperty(
                        "--mx",
                        `${e.clientX - r.left}px`,
                    );
                    c.style.setProperty(
                        "--my",
                        `${e.clientY - r.top}px`,
                    );
                },
                { passive: true },
            );
        }
        box.appendChild(c);
    });

    /* Graceful preview image fade-in (fallback to SVG icon if missing) */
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

    /* ---------- Categories, Favorites & Live Search ---------- */
    const categories = [...new Set(T.map((t) => t[3]))];
    const catCount = (c) => T.filter((t) => t[3] === c).length;
    let currentCategory = "All";
    let showingFavorites = false;
    let favoriteTools = new Set();

    $("#count").textContent = T.length;
    $("#catn").textContent = categories.length;

    $("#chips").innerHTML =
        `<button class="chip on" data-c="All"><span>All</span><span class="n">${T.length}</span></button>` +
        `<button class="chip favorites-filter" data-c="__favorites__" aria-pressed="false">${HEART}<span>Favorites</span><span class="n" id="favoriteCount">0</span></button>` +
        categories
            .map(
                (c) =>
                    `<button class="chip" data-c="${c}"><span>${c}</span><span class="n">${catCount(c)}</span></button>`,
            )
            .join("");

    try {
        const stored = JSON.parse(
            localStorage.getItem("toolment-favorite-tools") || "[]",
        );
        if (Array.isArray(stored))
            favoriteTools = new Set(
                stored.filter((k) => typeof k === "string"),
            );
    } catch (_) {}

    function syncFavoriteButtons() {
        document
            .querySelectorAll(".favorite-card-btn")
            .forEach((btn) => {
                const saved = favoriteTools.has(
                    btn.dataset.favorite,
                );
                btn.classList.toggle("saved", saved);
                btn.setAttribute("aria-pressed", String(saved));
                btn.title = saved
                    ? "Remove from favorites"
                    : "Add to favorites";
            });
        const chip = $(".favorites-filter");
        if (chip) {
            chip.classList.toggle("on", showingFavorites);
            chip.setAttribute(
                "aria-pressed",
                String(showingFavorites),
            );
        }
        const fc = $("#favoriteCount");
        if (fc) fc.textContent = favoriteTools.size;
    }

    function saveFavorites() {
        try {
            localStorage.setItem(
                "toolment-favorite-tools",
                JSON.stringify([...favoriteTools]),
            );
        } catch (_) {}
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
        } else {
            favoriteTools.add(key);
            btn.classList.remove("pop");
            void btn.offsetWidth;
            btn.classList.add("pop");
        }
        saveFavorites();
        if (showingFavorites) applyFilter();
    });

    function applyFilter(animateCards = false) {
        const q = $("#q").value.trim().toLowerCase();
        let visible = 0;
        document.querySelectorAll(".card").forEach((c) => {
            const ok =
                (currentCategory === "All" ||
                    c.dataset.cat === currentCategory) &&
                c.dataset.name.includes(q) &&
                (!showingFavorites ||
                    favoriteTools.has(c.dataset.k));
            c.classList.toggle("hide", !ok);
            if (ok) {
                if (!reducedMotion && animateCards) {
                    c.classList.remove("anim-in");
                    c.style.animationDelay = `${Math.min(visible, 8) * 28}ms`;
                    void c.offsetWidth;
                    c.classList.add("anim-in");
                }
                visible++;
            }
        });
        const empty = $("#empty");
        empty.style.display = visible ? "none" : "block";
        empty.textContent = !hasToolsData
            ? "tools-data.js was not found in this directory. Place main.html and tools-data.js in the same folder and open main.html in your browser."
            : showingFavorites && favoriteTools.size === 0
              ? "No favorites yet. Tap the heart on any tool card to save it here."
              : showingFavorites
                ? "No favorite tools match your search."
                : "No tools match your search. Try another keyword or domain.";
        const where = showingFavorites
            ? "in favorites"
            : currentCategory === "All"
              ? ""
              : `in ${currentCategory}`;
        $("#resultText").innerHTML =
            `<b>${visible}</b> ${visible === 1 ? "tool" : "tools"} ${where}`.trim();
    }

    $("#chips").onclick = (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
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

    $("#navFavs")?.addEventListener("click", () => {
        const favChip = $(".favorites-filter");
        if (favChip) favChip.click();
        $("#toolsHub")?.scrollIntoView({ behavior: "smooth" });
    });

    $("#q").oninput = () => {
        $("#sb").classList.toggle("has", !!$("#q").value);
        applyFilter();
    };
    $("#q").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const first = document.querySelector(
                ".card:not(.hide) .launch-btn",
            );
            if (first) {
                window.open(
                    first.href,
                    "_blank",
                    "noopener,noreferrer",
                );
            }
        }
    });
    $("#clr").onclick = () => {
        $("#q").value = "";
        $("#sb").classList.remove("has");
        applyFilter();
        $("#q").focus();
    };
    applyFilter();

    /* ---------- Footer ---------- */
    $("#yr").textContent = new Date().getFullYear();
    $("#up").onclick = () =>
        scrollTo({ top: 0, behavior: "smooth" });
    $("#ftTools").innerHTML = T.length
        ? T.slice(0, 6)
              .map(
                  (t) =>
                      `<a href="${t[0]}" target="_blank" rel="noopener noreferrer">${t[1]}</a>`,
              )
              .join("")
        : `<a href="index.html">Back to Landing Page</a>`;
})();