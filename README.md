<div align="center">

<img src="logo.svg" alt="TOOLMENT logo" width="110" />

# TOOLMENT : MATHEMATICAL LABORATORY

**Master the Formulas. Visualize the Math.**
*by Vinay Kuntal*

[![Live site](https://img.shields.io/badge/live-toolment--tools.netlify.app-ffd60a?style=flat-square&labelColor=000000)](https://toolment-tools.netlify.app/)
![Tools](https://img.shields.io/badge/tools-25-ffd60a?style=flat-square&labelColor=000000)
![Stack](https://img.shields.io/badge/stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-ffd60a?style=flat-square&labelColor=000000)
![Theme](https://img.shields.io/badge/theme-dark%20only-ffd60a?style=flat-square&labelColor=000000)

[**Open the laboratory →**](https://toolment-tools.netlify.app/)

</div>

---

## About

TOOLMENT is an interactive, browser-native mathematics laboratory for **NCERT and CBSE senior secondary mathematics**. Instead of reading a formula and guessing what a coefficient does, you drag points on a grid, rotate 3D figures and type expressions, then watch the graph and the step-by-step working update together.

It is built with plain **HTML, CSS, JavaScript, SVG and Canvas**. There are no accounts, no installs, no tracking and no ads. It is meant as a companion to learning, not a replacement: keep your own formal steps for exams.

> Prepared for the **RSBVP 2026–27** exhibition, sub-theme *Mathematical Modelling and Computational Thinking*. A write-up of the project is in [`TOOLMENT-overview.pdf`](TOOLMENT-overview.pdf).

## Contents

[Highlights](#highlights) · [Tools](#tools) · [Keyboard shortcuts](#keyboard-shortcuts) · [Project structure](#project-structure) · [Run locally](#run-locally) · [Add a new tool](#add-a-new-tool) · [Design](#design) · [Hosting and privacy](#hosting-and-privacy) · [Reception](#reception) · [Testing and limitations](#testing-and-limitations) · [Roadmap](#roadmap) · [Credits](#credits)

---

## Highlights

- **25 interactive tools** across 11 topics (grouped as 10 curriculum domains on the landing page)
- **Live 60 FPS sync:** every slider, input and draggable vertex recomputes equations, slopes, areas and curves instantly
- **2D and 3D together:** SVG diagrams, high-DPI canvas planes and orbit-able 3D scenes
- **Step-by-step clarity:** intermediate expansions, domains, asymptotes and properties are shown, never just a final number
- **Keyboard-first hub:** instant search, topic filters, favorites, recently opened and random discovery
- **Private by design:** favorites, recents and the sound preference stay in your browser (`localStorage`)
- **Eye-friendly pure-black dark theme**, responsive from wide desktops down to phones, with subtle optional Web Audio sound feedback

## Tools

| Topic               | Tools                                                                                               |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| Algebra             | Linear Inequalities Solver, Sequences & Series (AP & GP), Common Graphs Explorer, Pascal's Triangle |
| Coordinate Geometry | Conic Sections Studio, Circle & Ellipse Lab, Straight Line Lab                                      |
| Geometry            | Triangle Visualizer & 3D, Quadrilateral Solver                                                      |
| 3D Geometry         | 3D Line Segment & Section, 3D Geometry Lab                                                          |
| Linear Algebra      | Determinant & Area, Matrix & Eigen Lab                                                              |
| Calculus            | Calculus Lab (Diff & Int), 3D Surface Plotter, Fourier Epicycles                                    |
| Trigonometry        | Trigonometry Explorer, Inverse Trig Functions                                                       |
| Vector Algebra      | Vector Playground, Cross Product 3D, Vector Plotter                                                 |
| Complex Numbers     | Complex Argand Lab                                                                                  |
| Set Theory          | Venn Diagram Lab                                                                                    |
| Applied Physics     | Projectile Physics Lab (RK4 with air drag), Solid Angle Simulation                                  |

## Keyboard shortcuts

| Key   | Action                  |
| ----- | ----------------------- |
| `/`   | Focus search            |
| `Esc` | Clear search            |
| `R`   | Open a random tool      |
| `F`   | Toggle full screen      |
| `M`   | Toggle UI sound effects |

Shortcuts are ignored while you are typing in an input.

---

## Project structure

```
Toolment/
├── README.md
├── TOOLMENT-overview.pdf   # project write-up
└── web/
    ├── index.html          # landing page (overview, curriculum, architecture, FAQ, feedback)
    ├── main.html           # laboratory hub: search, topic chips, tool cards
    ├── main.css            # hub styles
    ├── main.js             # hub logic: cards, filters, favorites, recents, sound, shortcuts
    ├── tools-data.js       # tool registry (TOOLS) and SVG icon set (I)
    ├── html-files/         # one self-contained page per tool (25 files)
    └── images/             # one preview image per tool (25 files)
```

### How it fits together

1. `tools-data.js` defines `TOOLS`, one entry per tool, plus `I`, the SVG icon paths.
2. `main.js` turns `TOOLS` into the card grid, topic chips, counts and footer links.
3. Each card opens its tool page from `html-files/` in a new tab.
4. Favorites (`toolment-favorite-tools`), recents and the mute flag live in `localStorage`.

## Run locally

No build step is needed. From the repository root:

```bash
cd web
python3 -m http.server 8000
# open http://localhost:8000/main.html  (hub)  or  /index.html  (landing page)
```

Opening the files directly with `file://` also works for most tools, but a local server is recommended because some browsers restrict features on `file://`. An internet connection is only needed to load Google Fonts and, for 3D tools, any CDN libraries those pages use.

## Add a new tool

1. Create the tool as a single page in `web/html-files/`, for example `web/html-files/my-tool.html`.
2. Add a preview image to `web/images/`.
3. If it needs a new icon, add an SVG path string to `I` in `web/tools-data.js`.
4. Add an entry to `TOOLS` in `web/tools-data.js`:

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

## Design

| Item             | Value                                                                             |
| ---------------- | --------------------------------------------------------------------------------- |
| Theme            | Dark only, pure black `#000000` background                                        |
| Accent           | Yellow `#ffd60a`                                                                  |
| Secondary        | Sky blue `#38bdf8`                                                                |
| Fonts            | Inter (UI), Nova Mono (numbers and code), Black Ops One (display)                 |
| Landing page     | also uses Jersey 10, Underdog and Unica One                                       |
| Logo             | Custom SVG, `viewBox="0 0 500 500"` (see [`logo.svg`](logo.svg))                  |
| Icons            | Inline SVG only, no emojis                                                        |

## Hosting and privacy

- **Hosting:** published on **Netlify** at <https://toolment-tools.netlify.app/>. Hosting only delivers the files; all calculation, drawing, sound and storage run in the browser.
- **No backend, no accounts:** favorites, recent tools and the sound setting stay in `localStorage` on your own device.
- **Feedback form:** it does not post to a server; pressing Send prepares the message in your own email app.
- **External resource:** Google Fonts (an internet connection is needed for the typefaces; fallback fonts are specified).

## Reception

Seven classmates rated the laboratory out of 10: **9, 8.5, 9.5, 8, 7.5, 10 and 8.5**, an average of **8.7 / 10**. Teachers also appreciated the project.

This is informal feedback from a small group, not a controlled survey and not a measure of learning. The write-up has a one-page summary.

## Testing and limitations

TOOLMENT is a prototype. Formal usability testing, independent verification of every numerical result and testing on every device and browser are still to be done. Please compare important results with textbook methods or teacher guidance.

**Edge-case checklist for each tool** (useful when testing or contributing):

- empty, partial or non-numeric input
- zero, negative, decimal and very large or very small values
- division by zero, vertical lines and parallel or coincident lines
- singular matrices, collinear points and degenerate triangles or quadrilaterals
- undefined or discontinuous points of a function
- rapid dragging, window resize, phone screens and full-screen mode

## Roadmap

- More tools and new topics, added once their mathematical logic has been implemented and checked
- A documented set of worked examples
- Clearer notes on assumptions and units
- Offline support for fonts and assets
- Further accessibility improvements
- A regular student and teacher feedback process

## Credits

- **Designed and developed by** Vinay Kuntal
- **Guidance:** Mrs. Kumudini K. Pathak (Mathematics Teacher)

Ideas, bug reports and new concept suggestions are welcome through the feedback form on the landing page or by email at **[kuntal2010oct@gmail.com](mailto:kuntal2010oct@gmail.com)**.

---

<div align="center">

© TOOLMENT · *A companion to learning, not a replacement: keep your own formal steps for exams.*

</div>
