# 🚀 Echoes of Exploration — NASA Space Apps 2026

[![Three.js](https://img.shields.io/badge/Three.js-0.170.0-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![HTML5](https://img.shields.io/badge/HTML5-ES%20Modules-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![WebGL](https://img.shields.io/badge/WebGL-3D%20Interactive-990000)](https://get.webgl.org/)
[![Demo](https://img.shields.io/badge/🎥%20Demo%20Video-Google%20Drive-4285F4?logo=googledrive&logoColor=white)](https://drive.google.com/file/d/1IwVjk6pmwOdfqz9Lxo5Vr3ocUgQiGZXW/view?usp=sharing)

> **An interactive 3D journey through the Solar System — and onto the real landing sites of the Moon and Mars.**

Fly through a stylized 3D Solar System, inspect celestial worlds, explore **19 real human and robotic missions** at their exact landing coordinates on the Moon and Mars, and listen as **Echo**, an animated 3D storyteller, narrates each spacecraft's story in her own voice.

Built with plain **HTML, CSS, and Vanilla JavaScript (ES Modules)** on top of **Three.js** — zero frameworks, zero build steps, and fully runnable from any local static server.

🎥 **Watch the Demo Video:** [Echoes of Exploration Demo (Google Drive)](https://drive.google.com/file/d/1IwVjk6pmwOdfqz9Lxo5Vr3ocUgQiGZXW/view?usp=sharing)
[
🚀 **Live Website:** (https://echoes-of-exploration-nasa-2026.vercel.app/))](https://echoes-of-exploration-nasa-2026.vercel.app/)


---

## 📋 Table of Contents

- [Key Features](#-key-features)
- [Missions & Fleet (19 Spacecraft)](#-missions--fleet-19-spacecraft)
- [Echo — The 3D Narrator](#-echo--the-3d-narrator)
- [Controls & Navigation](#-controls--navigation)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Tech Stack](#-tech-stack)
- [Troubleshooting](#-troubleshooting)

---

## ✨ Key Features

- **Interactive 3D Solar System**: Orbit around the **Sun**, **Earth**, **Moon**, and **Mars** inside a 6,500-star skybox with cosmic dust, toggleable orbit rings, and a live telemetry HUD (Mission Elapsed Clock since Apollo 11, velocity, and altitude).
- **Real Landing Site Coordinates**: All 19 missions are plotted on the 3D globes of the Moon and Mars at their actual planetary latitude and longitude coordinates.
- **Cinematic Vehicle Experience**: Click any glowing landing-site marker to fly down to the surface, inspect the 3D `.glb` spacecraft on native terrain, view real vehicle & landing-site photography, and read telemetry (Agency, Launch/Landing Year, Sols, Distance Traveled, Surface Temperature).
- **3D Fleet Gallery**: Browse all 19 vehicles organized under **MARS** and **MOON** tabs in a dedicated 3D space showcase, and jump straight to any mission site.
- **First-Person Surface Exploration**: Step onto planetary surfaces in first-person mode using `WASD` movement and pointer-lock mouse look.
- **Zero-Backend, Offline-Ready**: Runs completely client-side with local `.glb` models, textures, and bundled Three.js modules (`setup-libs.ps1`).

---

## 🛰️ Missions & Fleet (19 Spacecraft)

### 🔴 Mars (9 Missions)

| Mission | Type | Agency | Landed | Landing Site |
|---|---|---|---|---|
| **Mars 3 Lander** | Lander | USSR | 1971 | Ptolemaeus Crater (`-45.00°`, `202.00°`) |
| **Viking 1 Lander** | Lander | NASA / JPL | 1976 | Chryse Planitia (`22.70°`, `311.80°`) |
| **Mars Pathfinder** | Lander | NASA / JPL | 1997 | Ares Vallis (`19.13°`, `326.78°`) |
| **Opportunity Rover** | Rover | NASA / JPL | 2004 | Meridiani Planum (`-1.95°`, `354.47°`) |
| **Phoenix Lander** | Lander | NASA / JPL | 2008 | Vastitas Borealis (`68.22°`, `234.25°`) |
| **Curiosity Rover** | Rover | NASA / JPL | 2012 | Gale Crater (`-4.59°`, `137.44°`) |
| **InSight Lander** | Lander | NASA / JPL | 2018 | Elysium Planitia (`4.50°`, `135.62°`) |
| **Perseverance Rover** | Rover | NASA / JPL | 2021 | Jezero Crater (`18.44°`, `77.45°`) |
| **Ingenuity Helicopter** | Helicopter | NASA / JPL | 2021 | Jezero Crater (`18.45°`, `77.45°`) |

### 🌕 Moon (10 Missions)

| Mission | Type | Agency | Landed | Landing Site |
|---|---|---|---|---|
| **Surveyor 3** | Lander | NASA / JPL | 1967 | Oceanus Procellarum (`-2.95°`, `336.66°`) |
| **Apollo Lunar Module (Apollo 11)** | Crewed Lander | NASA | 1969 | Mare Tranquillitatis (`0.67°`, `23.47°`) |
| **Lunokhod 1** | Rover | USSR | 1970 | Mare Imbrium (`38.33°`, `335.37°`) |
| **Apollo 15 Lunar Rover** | Crewed Rover | NASA | 1971 | Hadley-Apennine (`26.13°`, `3.63°`) |
| **Yutu 2 Rover** | Rover | CNSA | 2019 | Von Karman Crater (`-45.46°`, `177.60°`) |
| **Pragyan Rover** | Rover | ISRO | 2023 | Lunar South Polar Region (`-69.37°`, `32.32°`) |
| **SLIM Lander** | Lander | JAXA | 2024 | Shioli Crater (`-13.31°`, `25.23°`) |
| **Odysseus (IM-1)** | Lander | Intuitive Machines | 2024 | Malapert-A Region (`-80.13°`, `1.44°`) |
| **Chang'e 6 Lander** | Sample Return Lander | CNSA | 2024 | Apollo Crater (`-41.63°`, `206.02°`) |
| **Blue Ghost M1** | Lander | Firefly Aerospace | 2025 | Mare Crisium (`18.56°`, `61.81°`) |

---

## 🤖 Echo — The 3D Narrator

Inside every landing-site experience, **Echo (Beacon-77)** (`js/echo.js`, `Data/Echo/echo.glb`) appears in her own transparent WebGL widget on the left of the screen:

- **Voice Narration**: Uses the browser's built-in **Web Speech API (`speechSynthesis`)** to narrate each mission's story (`js/stories.js`) without any external API keys or backend server.
- **Mood-Driven Animation**: Dynamically changes facial/screen expressions (`neutral`, `happy`, `excited`, `sad`, `curious`, `sleepy`, `alert`) per sentence alongside synchronized rising captions.
- **Planet-Adaptive Theme**: Switches automatically between **warm beacon orange** on Mars and **silver & blue** on the Moon, with mute/unmute controls.

---

## 🎮 Controls & Navigation

| Input / Control | Action |
|---|---|
| **Left-drag** | Orbit camera around the scene |
| **Scroll wheel** | Zoom in / out |
| **Right-drag** | Pan camera |
| **Click a planet** | Open the Celestial Body info panel |
| **Click a glowing marker** | Fly to that spacecraft's landing site |
| **`GALLERY`** | Browse all 19 vehicles (`MARS` / `MOON` tabs, `‹` `›` arrows, click to visit) |
| **`RESET VIEW` / `ORBITS` / `LABELS`** | Reset camera, toggle orbit rings, or toggle vehicle labels |
| **`Q` / `E` & `Z` / `C`** *(vehicle view)* | Adjust vehicle roll / pitch (`R` resets to default pose) |
| **`W` `A` `S` `D` + Mouse** *(surface mode)* | First-person surface exploration |
| **`ESC`** | Close overlay / return from vehicle or surface mode |

---

## ⚙️ Getting Started

Because the project uses native **ES Modules**, it must be served over HTTP (opening `index.html` via `file://` is blocked by browser CORS policies).

### 1. Clone the Repository
```bash
git clone https://github.com/ayasabry36/Echoes-of-Exploration-Nasa-2026.git
cd Echoes-of-Exploration-Nasa-2026
```

### 2. (Optional) Ensure Local Three.js Dependencies
Three.js `0.170.0` is included under `vendor/three/`. If you ever need to re-download the local vendor files on Windows PowerShell:
```powershell
.\setup-libs.ps1
```

### 3. Start a Local Static Server
```bash
python -m http.server 8000
```
*(Or use `py -m http.server 8000`, `npx serve`, or the VS Code Live Server extension.)*

### 4. Open in Browser
Navigate to **`http://localhost:8000`** in any WebGL-capable browser.

---

## 📂 Project Structure

```text
Echoes of Exploration Nasa 2026/
├── index.html                  # Main single-page UI, HUD, panels, modals & importmap
├── css/
│   └── style.css               # Complete styling, HUD, gallery & vehicle-view layout
├── js/
│   ├── config.js               # Build R11 config: celestial bodies, 19 vehicles, coordinates & camera
│   ├── main.js                 # Three.js scene graph, orbital navigation, gallery & UI logic
│   ├── echo.js                 # Echo 3D WebGL narrator widget & Web Speech API integration
│   └── stories.js              # Per-mission spoken story segments & emotion tags
├── Data/
│   ├── Sun/                    # Sun 3D GLB model
│   ├── Earth/                  # Earth 3D GLB model
│   ├── Moon/                   # Moon 3D model + 10 lunar vehicle GLBs & photos
│   ├── Mars/                   # Mars 3D model + 9 Martian vehicle GLBs & photos
│   ├── Echo/                   # echo.glb 3D narrator character
│   ├── Textures/               # 8K starfield, Milky Way, lunar & Martian surface textures
│   └── ss_skybox/              # Solar system cubemap skybox textures
├── vendor/three/               # Local Three.js (v0.170.0) & addons (OrbitControls, GLTFLoader)
├── setup-libs.ps1              # PowerShell script to download local Three.js dependencies
└── README.md
```

---

## 🛠️ Tech Stack

- **3D Engine**: Three.js (`v0.170.0`, `OrbitControls`, `GLTFLoader`, `BufferGeometryUtils`)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES Modules)
- **Voice Narration**: Browser Web Speech API (`window.speechSynthesis`)
- **3D Assets**: Binary glTF (`.glb`) models & 8K planetary/skybox textures

---

## 🔧 Troubleshooting

| Symptom | Fix |
|---|---|
| Blank screen when opening `index.html` directly | Serve the folder over HTTP (`python -m http.server 8000`) instead of `file://`. |
| Stale UI or red "update incomplete" banner | Perform a hard refresh (`Ctrl + F5`) to clear cached JS/CSS assets (`?v=R11`). |
| Vehicle pose looks rotated from an older session | Press `R` inside the vehicle view to restore the default pose configured in `js/config.js`. |
| Echo's voice doesn't play | Check browser sound/autoplay settings or unmute Echo in the narrator widget (captions always display regardless). |
