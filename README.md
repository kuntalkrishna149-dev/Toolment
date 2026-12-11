# TOOLMENT

**Master the Formulas. Visualize the Math.**
*by Vinay Kuntal*

TOOLMENT is an interactive, browser-native mathematics laboratory for **NCERT & CBSE Class 11 and 12**. Instead of reading a formula and guessing what a coefficient does, you drag points on a grid, rotate 3D figures and type expressions, then watch the graph and the step-by-step working update together.

It is built with plain HTML, CSS, JavaScript, SVG and Canvas. There are no accounts, no installs, no tracking and no ads.

---

## Highlights

- **25 interactive tools** across 11 topics (grouped as 10 curriculum domains on the landing page)
- **Live 60 FPS sync:** every slider, input and draggable vertex recomputes equations, slopes, areas and curves instantly
- **2D and 3D together:** SVG diagrams, high-DPI canvas planes and orbit-able 3D scenes
- **Step-by-step clarity:** intermediate expansions, domains, asymptotes and properties are shown, never just a final number
- **Keyboard-first hub:** instant search, topic filters, favorites, recently opened and random discovery
- **Private by design:** favorites, recents and sound preference are stored only in your browser (`localStorage`)
- **Pure-black OLED dark theme**, responsive from wide desktops down to phones, with subtle Web Audio sound feedback

---

## Tools

| Topic | Tools |
| --- | --- |
| Algebra | Linear Inequalities Solver, Sequences & Series (AP & GP), Common Graphs Explorer, Pascal's Triangle |
| Coordinate Geometry | Conic Sections Studio, Circle & Ellipse Lab, Straight Line Lab |
| Geometry | Triangle Visualizer & 3D, Quadrilateral Solver |
| 3D Geometry | 3D Line Segment & Section, 3D Geometry Lab |
| Linear Algebra | Determinant & Area, Matrix & Eigen Lab |
| Calculus | Calculus Lab (Diff & Int), 3D Surface Plotter, Fourier Epicycles |
| Trigonometry | Trigonometry Explorer, Inverse Trig Functions |
| Vector Algebra | Vector Playground, Cross Product 3D, Vector Plotter |
| Complex Numbers | Complex Argand Lab |
| Set Theory | Venn Diagram Lab |
| Applied Physics | Projectile Physics Lab (RK4 with air drag), Solid Angle Simulation |

---

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Focus search |
| `Esc` | Clear search |
| `R` | Open a random tool |
| `F` | Toggle full screen |
| `M` | Toggle UI sound effects |

Shortcuts are ignored while you are typing in an input.

---

## Project structure

```
toolment/
├── index.html        # Landing page (overview, curriculum, architecture, FAQ, feedback)
├── main.html         # The laboratory hub: search, topic chips, tool cards
├── main.css          # Hub styles
├── main.js           # Hub logic: cards, filters, favorites, recents, sound, shortcuts
├── tools-data.js     # Tool registry (TOOLS) and SVG icon set (I)
├── html-files/       # One self-contained page per tool
└── images/           # Preview screenshot per tool
```

### How it fits together

1. `tools-data.js` defines `TOOLS`, one entry per tool, plus `I`, the SVG icon paths.
2. `main.js` turns `TOOLS` into the card grid, topic chips, counts and footer links.
3. Each card opens its tool page from `html-files/` in a new tab.
4. Favorites (`toolment-favorite-tools`), recents and the mute flag live in `localStorage`.

---

## Adding a new tool

1. Create the tool as a single page in `html-files/`, e.g. `html-files/my-tool.html`.
2. Add a preview image to `images/`.
3. If it needs a new icon, add an SVG path string to `I` in `tools-data.js`.
4. Add an entry to `TOOLS` in `tools-data.js`:

```js
mytool: {
    name: "My Tool",
    file: "html-files/my-tool.html",
    img: "images/my-tool.png",
    by: "Vinay Kuntal",
    cat: "Algebra",          // a new category automatically creates a new topic chip
    icon: "mytool",          // key from I
    color: "#ffd60a",
    desc: "One or two sentences on what the tool visualizes.",
},
```

The tool count, topic count, cards, search and filters update automatically.

---

## Running locally

No build step is needed.

```bash
# any static server works, for example:
python3 -m http.server 8000
# then open http://localhost:8000/main.html (hub) or /index.html (landing page)
```

Opening the files directly with `file://` also works for most tools. A local server is recommended because some browsers restrict features on `file://`.

An internet connection is only needed to load Google Fonts and, for 3D tools, any CDN libraries those pages use.

---

## Design

| Item | Value |
| --- | --- |
| Theme | Dark only, pure black `#000000` background |
| Accent | Yellow `#ffd60a` |
| Secondary | Sky blue `#38bdf8` |
| UI font | Inter |
| Numbers and code | Nova Mono |
| Display | Black Ops One |
| Logo | Custom SVG, `viewBox="0 0 500 500"` |
| Icons | Inline SVG only, no emojis |

---

## Credits

- **Designed and developed by** Vinay Kuntal
- **Guidance:** Mrs. Kumudini K. Pathak (Mathematics Teacher)

## Feedback

Ideas, bug reports and new concept suggestions are welcome through the feedback form on the landing page or by email at **kuntal2010oct@gmail.com**.

---

<sub>&copy; TOOLMENT. A companion to learning, not a replacement: keep your own formal steps for exams.</sub>
