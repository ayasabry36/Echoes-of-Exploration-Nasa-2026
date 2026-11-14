# Echoes of Exploration

**An interactive 3D journey through the Solar System — and onto the real landing sites of the Moon and Mars.**

Fly through a stylized Solar System, click any planet to inspect it, then visit actual mission landing sites marked on the surface of the Moon and Mars. Every site opens a cinematic close-up where the real spacecraft stands on its native terrain, while **Echo**, a 3D narrator, tells the mission's story in her own voice.

Built with plain HTML, CSS and JavaScript on top of **Three.js**. No frameworks, no build step — the whole experience runs from any static file server.

| | |
| --- | --- |
| **Current build** | R11 |
| **Vehicles** | 19 missions — 9 on Mars, 10 on the Moon |
| **Stack** | HTML / CSS / JavaScript / Three.js (ES Modules) |
| **Requirements** | Any local static server (no `file://`), a WebGL-capable browser |

---

## What's New in R11

### 1. A completely clean vehicle view — no buttons at all

Inside the vehicle experience (watching a spacecraft on the Moon or Mars surface), the **RESET VIEW / ORBITS / LABELS** buttons are now **hidden entirely**. Nothing floats over the equipment and nothing appears behind Echo — the scene is purely cinematic: the vehicle, its terrain, and Echo.

The **GALLERY** button stays hidden here as well, exactly as in previous builds.

Exiting a vehicle restores **precisely** the layout you came from:

- Entered from the **home screen** → the docked GALLERY button returns beside RESET VIEW in the bottom-right corner.
- Entered after **BEGIN EXPLORATION** → the GALLERY button returns to its top-left position and the RESET VIEW / ORBITS / LABELS column reappears beneath it, unchanged.

**The home screen itself is untouched.**

### 2. Echo is back up — vertically centered

In previous builds Echo sat low to avoid overlapping the button column. With the buttons gone, she is **raised back up and sits vertically centered** on the left side of the screen, no longer squeezed to the bottom. On smaller screens she stays in a safe position above the instrument panel, and after leaving the vehicle she returns to her normal placement automatically.

### 3. Files changed in R11

| File | Change |
| --- | --- |
| `css/style.css` | New R11 block: hides the control column inside the vehicle view and re-centers Echo. |
| `js/main.js` | Vehicle-view logic: instead of forcing the button column to appear, it now hides it completely (along with the GALLERY button) and restores the previous layout on exit. |
| `js/config.js` | Build version bumped to `R11`. |
| `index.html` | Stylesheet and script URLs carry `?v=R11`. |

All other files — `js/echo.js`, `js/stories.js`, every file under `Data/` and `vendor/` — are unchanged in this build.

---

## Version History

- **R11** — Clean vehicle view (buttons fully hidden) + Echo re-centered.
- **R10** — Gallery framing: the whole fleet raised slightly in the frame (`baseLift: 0.14`) so nothing is cut off at the bottom, with Yutu 2 — the highest-sitting model — lowered individually (`galleryLift: -0.10`). Phoenix is now kept upright **by code**: pose storage bumped to v5, every pose saved by older builds purged on startup, and all vehicle GLB URLs re-fetched with a build version (`?v=R11`) so a stale cached model can never return flipped.
- **R9** — The flipped-equipment fix, done properly: Yutu 2, Apollo 15 LRV and Phoenix now ship as **pre-upright GLB files** (the upright rotation is baked into the model files themselves), and the old code-side rotation was removed so it can no longer roll the corrected models over.
- **R8 and earlier** — Control column docked under the GALLERY button after BEGIN EXPLORATION, gallery organization with MARS / MOON tabs, the Echo narrator, and real landing-site markers.

---

## Installation

R11 is a drop-in update built on top of R9/R10. Copy the four files over your existing project — same places, replacing the old ones:

| Included file | Destination in your project |
| --- | --- |
| `index.html` | `index.html` (project root) |
| `css/style.css` | `css/style.css` |
| `js/main.js` | `js/main.js` |
| `js/config.js` | `js/config.js` |

Notes:

- `js/echo.js`, `js/stories.js`, all model/photo files under `Data/` and the Three.js library under `vendor/three/` are **not included** in this update and were **not changed** — keep your existing copies.
- R11 builds on top of R9/R10; make sure those are installed first.

### After installing

Perform **one hard refresh** (`Ctrl + F5`). On success, the browser console opens with the banner:

```
ECHOES OF EXPLORATION — UPDATE R11
```

If a red "update incomplete" warning appears, an old file is still cached — re-check the table above and hard-refresh again.

---

## Getting Started

The site uses ES Modules, so it must be served over HTTP — opening `index.html` directly from disk (`file://`) will not work.

```bash
# From inside the project folder
python -m http.server 8000
# then open http://localhost:8000
```

Any equivalent works too — `npx serve`, or the Live Server extension in VS Code.

---

## Controls

| Input | Action |
| --- | --- |
| Left-drag | Orbit the camera |
| Mouse wheel | Zoom in / out |
| Right-drag | Pan |
| Click a planet | Open its info panel |
| Click a glowing marker | Open the vehicle experience at that landing site |
| `GALLERY` | Browse the full fleet (MARS / MOON tabs, `‹` `›` arrows, click a vehicle to enter) |
| `RESET VIEW` | Restore the default camera |
| `ORBITS` | Toggle planet orbit lines |
| `LABELS` | Toggle vehicle name labels |
| **Inside the vehicle view** | **No buttons are shown at all** — a clean cinematic view, Echo vertically centered on the left |
| `Q` / `E` (vehicle view) | Roll the vehicle ±90° |
| `Z` / `C` (vehicle view) | Pitch the vehicle ±90° |
| `R` (vehicle view) | Restore the vehicle's configured pose |
| Surface exploration | `W` `A` `S` `D` to move, mouse to look around (pointer lock) |
| `ESC` | Go back / close any open overlay (lightbox → gallery → surface → vehicle) |

---

## Project Structure

```
├── index.html            ← Single-page interface (all UI lives here)
├── css/
│   └── style.css         ← All styling
├── js/
│   ├── config.js         ← Everything configurable: planets, vehicles,
│   │                        camera, gallery framing, build version
│   ├── main.js           ← Three.js scene logic + all UI behavior
│   ├── echo.js           ← The Echo narrator (animated 3D character)
│   └── stories.js        ← Mission story texts that Echo narrates
├── Data/                 ← GLB models, photos, textures (not in the update)
│   ├── Sun / Earth / Moon 3D / Mars 3D
│   ├── Echo/echo.glb     ← Echo's own model
│   ├── Moon/<vehicle>/…  and  Mars/<vehicle>/…
│   └── Textures/         ← Lunar and Martian ground textures
└── vendor/three/         ← Three.js library (required, not in the update)
```

---

## Troubleshooting

| Symptom | Cause & fix |
| --- | --- |
| Buttons appear inside the vehicle view | A stale `css/style.css` or `js/main.js` — copy the R11 files and hard-refresh (`Ctrl + F5`). |
| A model is flipped or lying down | Hard-refresh. Model URLs carry the build version (`?v=R11`), so the first load after updating fetches the corrected files automatically. |
| A vehicle still sits at a strange angle | Press `R` inside the vehicle view — it restores the pose fixed in the configuration. |
| Red warning panel about an incomplete update | The browser is running old files — re-check the installation table and hard-refresh. |
| A vehicle is missing from the gallery | Open the browser console and look for `[vehicle] MODEL FAILED` — the corresponding GLB is missing from `Data/`. |
| Nothing loads at all when opened from disk | The site needs a local server (see "Getting Started" above). |

---

## Technical Notes

- **Cache versioning.** The build version is appended to stylesheet, script and model URLs (`?v=R11`). When the version is bumped, browsers treat every asset as new and fetch fresh copies — this is how flipped or stale models are prevented without asking users to clear their cache manually.
- **Pose persistence.** Manual pose adjustments inside the vehicle view are stored per vehicle (storage key versioned, currently v5). Builds purge pose data saved by older versions on startup, guaranteeing the corrected, code-enforced orientations.
- **Local-first.** All assets are served from the project itself; there is no dependency on external CDNs except optional decoder fallbacks for Draco / Meshopt / KTX2 compressed models.
