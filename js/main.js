// ========================================
// ECHOES OF EXPLORATION — MAIN SCRIPT (BUILD R11)
// ========================================
// Solar system 3D experience + vehicle landing site tours.
// R11: CLEAN VEHICLE VIEW — NO BUTTONS AT ALL + ECHO BACK UP IN THE MIDDLE.
// 1) VEHICLE VIEW: the RESET VIEW / ORBITS / LABELS buttons are now
//    HIDDEN COMPLETELY inside the vehicle experience (equipment on the
//    Moon/Mars surface) — the user wants a clean cinematic view with
//    nothing floating over the equipment, and nothing appearing behind
//    Echo either. The GALLERY button stays hidden there too. Exiting
//    restores exactly the layout you came from (home row or explore
//    column), and the HOME screen is untouched.
// 2) ECHO: with the button column gone, Echo no longer dives under it —
//    inside the vehicle view she is raised back up and sits VERTICALLY
//    CENTERED on the screen (css: top 50% + half-widget offset). On
//    small screens she keeps her safe high spot above the vehicle panel.
// R10: GALLERY FRAMING + BUTTONS IN THE VEHICLE VIEW + PHOENIX ENFORCED.
// 1) GALLERY: the whole fleet is RAISED a bit in the frame
//    (CONFIG.gallery.baseLift) so nothing sits cut at the bottom —
//    except Yutu 2 which sat the highest, so IT is lowered (config).
// 2) VEHICLE VIEW: entering a vehicle experience (equipment on the
//    Moon/Mars surface) now ALWAYS shows the RESET VIEW / ORBITS /
//    LABELS column — even when you came straight from the HOME screen
//    (previously the buttons shrank back into the small bottom-right
//    row there). Exiting restores whatever layout you came from, so
//    the HOME screen still looks exactly like before.
// 3) PHOENIX upright enforced BY CODE: pose storage bumped v4 → v5,
//    every pose saved by older builds is PURGED on startup (they were
//    saved while the models were still rotated by old code), and all
//    vehicle GLB URLs are re-fetched with ?v=R10 so a stale cached
//    Phoenix.glb can never come back flipped. Phoenix config pose is
//    pinned to [0, 0, 0] and R resets to it.
// R9: THE FLIPPED-EQUIPMENT FIX.
// Yutu 2 / Apollo 15 LRV / Phoenix now load from PRE-UPRIGHT GLB files
// (the fix is baked inside the models), so the code no longer rotates
// them — the old rot: [0, 90, -90] in config.js was rolling the already
// fixed models over, which is why they still looked flipped. The pose
// storage key was bumped to v3 → v4 so any pose saved by an older build
// can never override the corrected models.
// NEW UI: after BEGIN EXPLORATION (and only then) the RESET VIEW /
// ORBITS / LABELS buttons leave the bottom-right row and stack in a
// vertical column directly UNDER the floating GALLERY button — same
// width, same colors, same glow. The HOME screen is untouched: the
// gallery button stays docked next to RESET VIEW as a plain control.
// R8: Apollo 15 / Yutu 2 / Phoenix turned the FULL 90° CCW (upright roll
// kept) — in the gallery AND on the surface. The pose storage key was
// bumped to v3 so an old saved pose from a previous build can never
// override the fixed config rotations again (that is why the fix seemed
// to "not apply" before). Per-vehicle GALLERY framing: SLIM / Apollo 15 /
// Yutu 2 / Phoenix / InSight sit a bit higher, Odysseus a bit lower,
// InSight + Ingenuity display bigger. The FOCUS COORDINATES HUD box and
// the SOUND OFF/ON toggle were removed (with the unused procedural
// audio system behind it). Clear air between Echo and her speech bubble.
// R7: gallery button is DOCKED next to RESET VIEW on the home screen
// and only FLOATS top-left (blue, same width as the mission-clock box)
// after BEGIN EXPLORATION; the cinematic gallery spotlight is gone,
// gallery stars are visible again (bigger, still far), gallery models
// bigger, Echo sits lower with air between her and the bubble and is
// bigger, mute/replay buttons centered under the bubble.
// R6: GALLERY BUTTON moved to the top-left (under the mission clock),
// gallery stars tiny & far with a cinematic per-planet spotlight beam,
// gallery shows only the vehicle name, vehicles sit lower with
// clear air below the tabs, Echo faces the viewer with calm smooth
// body language + a 3-line bubble and floats ABOVE the ground,
// EXPLORE SURFACE on Moon/Mars replaced by a blue HIDE MARKERS
// button, zoom-in can go a bit closer, pose storage bumped to v2.
// R5: sunlit-side default camera + intro sway, closer system layout,
// vehicle ZOOM LIMITS (no clipping in, no flying out to the tiles),
// camera opens a bit farther from every vehicle, per-vehicle upright
// pose fixes (Q/E/Z/C keys + auto-save, config `rot` values), vehicle
// name labels OFF by default, HIDE MARKERS button, and the all-new
// VEHICLE GALLERY (< vehicle > browser with MARS / MOON tabs).
// R4: Echo storyteller widget, natural terrain textures, stacked
// mission photos with click-to-enlarge lightbox.
// R2: Draco / KTX2 / Meshopt decoder support, image fallback probing,
// build watchdog.

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { CONFIG } from "./config.js?v=R11";
import { EchoNarrator } from "./echo.js?v=R11";

// Build handshake — see the watchdog in index.html.
console.log(
    "%c ECHOES OF EXPLORATION — UPDATE R11 ",
    "background:#0b3b2e;color:#7af0b7;font:bold 14px monospace;padding:4px 10px;border-radius:4px;"
);
console.log(
    "%cR11 features: inside the vehicle experience (equipment on the Moon/Mars surface) the RESET VIEW / ORBITS / LABELS buttons are HIDDEN COMPLETELY — a clean cinematic view with nothing floating over the equipment or behind Echo. Echo is raised back up and sits vertically centered on the screen while you watch a vehicle. Exiting restores exactly the layout you came from, and the HOME screen is untouched.",
    "color:#8fb8d8;font:12px monospace;"
);
window.ECHOES_READY = true;

// Echo — BEACON-77, the floating storyteller (mid-left widget).
// She narrates each vehicle's story in English when its experience opens.
const echoNarrator = new EchoNarrator();

// If index.html is the new build but config.js is still an old copy,
// warn loudly — the user should replace BOTH js files.
if (window.ECHOES_BUILD && CONFIG.build !== window.ECHOES_BUILD) {
    console.error("[echoes] config.js is an OLD copy (missing build marker). Replace js/config.js with the new one.");
    if (window.echoesWarn) {
        window.echoesWarn(
            "<b>config.js قديم:</b> انسخ ملف <b>js/config.js</b> الجديد مكان القديم، ثم اعمل تحديث قوي <b>Ctrl + F5</b>." +
            '<div style="direction:ltr;opacity:.85;font-size:12px;margin-top:4px">js/config.js is still an old copy. Replace it with the new file, then hard-refresh.</div>'
        );
    }
}


// ========================================
// 1. INITIAL SETUP
// ========================================

const container = document.getElementById("scene-container");

const scene = new THREE.Scene();
scene.background = new THREE.Color(CONFIG.scene.background);

const camera = new THREE.PerspectiveCamera(
    CONFIG.camera.fov,
    window.innerWidth / window.innerHeight,
    CONFIG.camera.near,
    CONFIG.camera.far
);
camera.position.set(...CONFIG.camera.initialPosition);

const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
// Enable soft shadows for the cinematic vehicle experience.
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);


// ========================================
// 2. CAMERA CONTROLS
// ========================================

const orbitControls = new OrbitControls(camera, renderer.domElement);
orbitControls.enableDamping = true;
orbitControls.dampingFactor = CONFIG.controls.damping;
orbitControls.enablePan = true;
orbitControls.screenSpacePanning = true;
orbitControls.minDistance = CONFIG.controls.minDistance;
orbitControls.maxDistance = CONFIG.controls.maxDistance;
orbitControls.rotateSpeed = 0.55;
orbitControls.zoomSpeed = 0.8;
orbitControls.panSpeed = 0.65;
orbitControls.target.set(0, 0, 0);


// ========================================
// 3. LIGHTING
// ========================================

scene.add(new THREE.AmbientLight(0x9ab9dc, 0.65));

scene.add(new THREE.HemisphereLight(
    0x9dcfff, 0x17101a, 0.45
));

const sunlight = new THREE.PointLight(0xffd7a0, 1500, 500, 1.3);
sunlight.position.set(0, 0, 0);
scene.add(sunlight);

const fillLight = new THREE.DirectionalLight(0x6a9dff, 0.45);
fillLight.position.set(-30, 25, 40);
scene.add(fillLight);


// ========================================
// 4. STARFIELD + DUST
// ========================================

function createStarfield(target = scene, minRadius = 170, maxRadius = 850, starSize = 1.15, opts = {}) {
    const count = CONFIG.scene.starCount;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let i = 0; i < count; i++) {
        const radius = THREE.MathUtils.randFloat(minRadius, maxRadius);
        const theta = Math.random() * Math.PI * 2;
        const u = Math.random() * 2 - 1;
        const s = Math.sqrt(1 - u * u);

        positions[i * 3]     = radius * s * Math.cos(theta);
        positions[i * 3 + 1] = radius * u;
        positions[i * 3 + 2] = radius * s * Math.sin(theta);

        color.setHSL(
            0.54 + Math.random() * 0.12,
            0.25 + Math.random() * 0.35,
            0.68 + Math.random() * 0.28
        );

        colors[i * 3]     = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: starSize,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false
    });

    // R6: optional soft ROUND star sprite — without it large points
    // render as ugly squares (the old gallery stars).
    if (opts.round) {
        material.map = makeStarSprite();
        material.alphaMap = material.map;
        material.depthWrite = false;
    }

    target.add(new THREE.Points(geometry, material));
}

// Soft round star sprite, shared by the solar-system sky and the
// vehicle gallery sky.
function makeStarSprite() {
    const cv = document.createElement("canvas");
    cv.width = 32; cv.height = 32;
    const cx = cv.getContext("2d");
    const g = cx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    cx.fillStyle = g;
    cx.fillRect(0, 0, 32, 32);
    return new THREE.CanvasTexture(cv);
}

createStarfield();

// Floating dust particles for game-feel depth.
let dustPoints = null;
function createDust() {
    const count = CONFIG.scene.dustCount;
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
        positions[i * 3]     = THREE.MathUtils.randFloatSpread(180);
        positions[i * 3 + 1] = THREE.MathUtils.randFloatSpread(120);
        positions[i * 3 + 2] = THREE.MathUtils.randFloatSpread(180);

        velocities[i * 3]     = THREE.MathUtils.randFloatSpread(0.005);
        velocities[i * 3 + 1] = THREE.MathUtils.randFloatSpread(0.003);
        velocities[i * 3 + 2] = THREE.MathUtils.randFloatSpread(0.005);
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
        size: 0.18,
        color: 0x6ab8ff,
        transparent: true,
        opacity: 0.35,
        depthWrite: false,
        blending: THREE.AdditiveBlending
    });

    dustPoints = new THREE.Points(geometry, material);
    dustPoints.userData.velocities = velocities;
    scene.add(dustPoints);
}

createDust();


// ========================================
// 5. ORBIT PATHS
// ========================================

const orbitObjects = [];

function createOrbit(center, radius, color = 0x47799d) {
    const points = [];
    const segments = 256;
    for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        points.push(new THREE.Vector3(
            center.x + Math.cos(angle) * radius,
            center.y,
            center.z + Math.sin(angle) * radius
        ));
    }

    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28
    });

    const orbit = new THREE.LineLoop(geometry, material);
    scene.add(orbit);
    orbitObjects.push(orbit);
    return orbit;
}


// ========================================
// 6. SUN GLOW
// ========================================

function createSunGlow() {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");

    const gradient = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    gradient.addColorStop(0,    "rgba(255,211,139,.8)");
    gradient.addColorStop(0.25, "rgba(255,151,65,.3)");
    gradient.addColorStop(1,    "rgba(255,120,30,0)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);

    const texture = new THREE.CanvasTexture(canvas);
    const material = new THREE.SpriteMaterial({
        map: texture,
        color: 0xffb86b,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });

    const glow = new THREE.Sprite(material);
    glow.scale.set(16.5, 16.5, 1);
    glow.position.set(0, 0, 0);
    scene.add(glow);
}


// ========================================
// 7. HELPERS
// ========================================

// Convert planet lat/lon to a 3D position on a sphere of given radius.
function latLonToVector3(lat, lon, radius) {
    const phi   = (90 - lat) * Math.PI / 180;
    const theta = lon * Math.PI / 180;
    return new THREE.Vector3(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
    );
}

// Easing function for smooth camera moves.
function easeInOutCubic(t) {
    return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// URL-encode a path while preserving the slashes that separate folders.
// Without this, paths with spaces, "&", or parentheses fail to load
// and the GLTFLoader falls back to a placeholder box.
function encodePath(path) {
    return path.split("/").map(seg => encodeURIComponent(seg)).join("/");
}

// Texture cache for terrain surface textures — we load each planet's
// surface texture at most once and reuse it across vehicle experiences.
const terrainTextureCache = {};
function loadTerrainTexture(planet) {
    if (terrainTextureCache[planet]) return terrainTextureCache[planet];

    const texPath = encodePath(`./Data/Textures/${planet}_surface.jpg`);
    const texture = new THREE.TextureLoader().load(
        texPath,
        // onLoad: rebuild the texture into a canvas with natural grain so
        // it never looks stretched/flat:
        // 1. the source image is drawn at full resolution,
        // 2. per-pixel noise + speckles + soft blotches break the tiling,
        // 3. a HIGH repeat count gives a fine texel density (no stretch
        //    when the camera is close),
        // 4. offset (0.5, 0.5) keeps the equipment (always at the disc
        //    center, x=0,z=0) in the MIDDLE of a tile, never on a seam.
        (tex) => {
            try {
                const S = 1024;
                const cv = document.createElement("canvas");
                cv.width = S; cv.height = S;
                const cx = cv.getContext("2d");
                const img = tex.image;
                const iw = img.naturalWidth || img.width;
                const ih = img.naturalHeight || img.height;
                const sc = Math.max(S / iw, S / ih);
                cx.drawImage(img, (S - iw * sc) / 2, (S - ih * sc) / 2, iw * sc, ih * sc);

                // Natural grain — per-pixel brightness variation.
                const data = cx.getImageData(0, 0, S, S);
                const px = data.data;
                for (let i = 0; i < px.length; i += 4) {
                    const n = (Math.random() - 0.5) * 20 + (Math.random() - 0.5) * 10;
                    px[i]     = Math.max(0, Math.min(255, px[i] + n));
                    px[i + 1] = Math.max(0, Math.min(255, px[i + 1] + n));
                    px[i + 2] = Math.max(0, Math.min(255, px[i + 2] + n));
                }
                cx.putImageData(data, 0, 0);

                // Pebbles / small stones scattered across the surface.
                for (let i = 0; i < 950; i++) {
                    const r = 1 + Math.random() * 3.5;
                    const x = Math.random() * S, y = Math.random() * S;
                    const light = Math.random() > 0.5;
                    cx.fillStyle = light
                        ? `rgba(255,235,215,${0.05 + Math.random() * 0.13})`
                        : `rgba(15,8,5,${0.05 + Math.random() * 0.13})`;
                    cx.beginPath();
                    cx.arc(x, y, r, 0, Math.PI * 2);
                    cx.fill();
                }

                // Soft large blotches — patchy regolith tone variation.
                for (let i = 0; i < 34; i++) {
                    const x = Math.random() * S, y = Math.random() * S;
                    const r = 60 + Math.random() * 150;
                    const g = cx.createRadialGradient(x, y, 4, x, y, r);
                    const dark = Math.random() > 0.5;
                    g.addColorStop(0, dark ? "rgba(30,16,8,0.10)" : "rgba(255,240,220,0.07)");
                    g.addColorStop(1, "rgba(0,0,0,0)");
                    cx.fillStyle = g;
                    cx.beginPath();
                    cx.arc(x, y, r, 0, Math.PI * 2);
                    cx.fill();
                }

                tex.image = cv;
            } catch (e) {
                console.warn("[echoes] terrain grain pass failed — using raw texture.", e);
            }

            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            // High repeat = fine texel density = no visible stretching,
            // even with the camera close to the vehicle.
            const R = planet === "mars" ? 42 : 48;
            tex.repeat.set(R, R);
            tex.offset.set(0.5, 0.5);  // shift so the origin maps to a tile center
            tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.needsUpdate = true;
        }
    );
    terrainTextureCache[planet] = texture;
    return texture;
}


// ========================================
// 8. LOAD CELESTIAL BODY MODELS
// ========================================

const loader = new GLTFLoader();

// ---------------------------------------------------------------
// COMPRESSED MODEL SUPPORT (Draco / Meshopt / KTX2)
// ---------------------------------------------------------------
// Many downloaded vehicle models (Sketchfab-style GLB files) are
// Draco- or Meshopt-compressed. Without a decoder the GLTFLoader
// rejects them and the vehicle silently disappears from the site.
// The decoder files ship with the project under
//   vendor/three/addons/libs/...
// If they are missing we fall back to the unpkg CDN copies
// (needs internet), and if that fails too the site keeps working
// for all uncompressed models.

const DRACO_LOCAL_PATH = "./vendor/three/addons/libs/draco/gltf/";
const DRACO_CDN_PATH  = "https://unpkg.com/three@0.170.0/examples/jsm/libs/draco/gltf/";
const BASIS_LOCAL_PATH = "./vendor/three/addons/libs/basis/";
const BASIS_CDN_PATH  = "https://unpkg.com/three@0.170.0/examples/jsm/libs/basis/";
const MESHOPT_LOCAL_URL = new URL(
    "../vendor/three/addons/libs/meshopt_decoder.module.js",
    import.meta.url
).href; // dynamic import() resolves relative to THIS module (js/), not the page
const MESHOPT_CDN_URL   = "https://unpkg.com/three@0.170.0/examples/jsm/libs/meshopt_decoder.module.js";

// Returns the first base path whose probe file actually answers —
// local folder first (works offline), CDN second.
async function resolveAssetPath(localBase, cdnBase, probeFile) {
    try {
        const res = await fetch(localBase + probeFile, { method: "HEAD" });
        if (res.ok) return localBase;
    } catch (e) { /* offline / file:// — fall through to CDN */ }
    console.warn("[echoes] local decoders not found at", localBase, "— trying CDN copy (needs internet).");
    return cdnBase;
}

async function setupModelDecoders() {

    // ---- DRACO ----
    try {
        const { DRACOLoader } = await import("three/addons/loaders/DRACOLoader.js");
        const dracoPath = await resolveAssetPath(
            DRACO_LOCAL_PATH, DRACO_CDN_PATH, "draco_wasm_wrapper.js"
        );
        const dracoLoader = new DRACOLoader();
        dracoLoader.setDecoderPath(dracoPath);
        dracoLoader.preload();
        loader.setDRACOLoader(dracoLoader);
        console.info("[echoes] Draco decoder ready:", dracoPath);
    } catch (e) {
        console.warn("[echoes] DRACOLoader unavailable — Draco-compressed GLB models will not load.", e?.message || e);
    }

    // ---- MESHOPT ----
    try {
        let meshoptModule = null;
        try {
            meshoptModule = await import(MESHOPT_LOCAL_URL);
        } catch (localErr) {
            meshoptModule = await import(MESHOPT_CDN_URL);
        }
        loader.setMeshoptDecoder(meshoptModule.MeshoptDecoder);
        console.info("[echoes] Meshopt decoder ready.");
    } catch (e) {
        console.warn("[echoes] Meshopt decoder unavailable — Meshopt-compressed models will not load.", e?.message || e);
    }

    // ---- KTX2 (Basis) textures ----
    try {
        const { KTX2Loader } = await import("three/addons/loaders/KTX2Loader.js");
        const basisPath = await resolveAssetPath(
            BASIS_LOCAL_PATH, BASIS_CDN_PATH, "basis_transcoder.js"
        );
        const ktx2Loader = new KTX2Loader()
            .setTranscoderPath(basisPath)
            .detectSupport(renderer);
        loader.setKTX2Loader(ktx2Loader);
        console.info("[echoes] KTX2/Basis decoder ready:", basisPath);
    } catch (e) {
        console.warn("[echoes] KTX2Loader unavailable — models with Basis textures will not load.", e?.message || e);
    }
}

await setupModelDecoders();
const bodies = {};
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

let selectedBody = null;
let selectedVehicle = null;
let surfaceMode = false;
let vehicleMode = false;
let autoOrbit = true; // intro cinematic

const loadingScreen = document.getElementById("loading-screen");
const loadingProgress = document.getElementById("loading-progress");
const loadingMessage = document.getElementById("loading-message");

function updateLoading(progress) {
    loadingProgress.style.width = `${Math.round(progress * 100)}%`;
}

function loadModel(key, config) {
    return new Promise((resolve) => {
        loader.load(
            encodePath(config.path),
            (gltf) => {
                const model = gltf.scene;
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                const sphere = box.getBoundingSphere(new THREE.Sphere());
                const originalRadius = Math.max(sphere.radius, 0.001);

                const scale = config.visualRadius / originalRadius;
                model.scale.setScalar(scale);

                model.position.set(
                    config.position[0] - center.x * scale,
                    config.position[1] - center.y * scale,
                    config.position[2] - center.z * scale
                );

                model.traverse((child) => {
                    if (child.isMesh) {
                        child.userData.bodyKey = key;
                        child.castShadow = false;
                        child.receiveShadow = false;
                    }
                });

                model.userData.bodyKey = key;
                model.name = key;
                scene.add(model);

                bodies[key] = {
                    key,
                    config,
                    object: model,
                    radius: config.visualRadius,
                    center: new THREE.Vector3(...config.position)
                };

                resolve(bodies[key]);
            },
            (progress) => {
                if (progress.total > 0) {
                    loadingMessage.textContent = `Loading ${config.name}...`;
                }
            },
            (error) => {
                console.warn(`Fallback sphere for ${config.name}:`, error?.message);
                const geometry = new THREE.SphereGeometry(config.visualRadius, 48, 32);
                const material = new THREE.MeshStandardMaterial({
                    color: config.color,
                    roughness: 0.9,
                    emissive: key === "sun" ? config.color : 0x000000,
                    emissiveIntensity: 0.6
                });
                const fallback = new THREE.Mesh(geometry, material);
                fallback.position.set(...config.position);
                fallback.userData.bodyKey = key;
                scene.add(fallback);

                bodies[key] = {
                    key,
                    config,
                    object: fallback,
                    radius: config.visualRadius,
                    center: new THREE.Vector3(...config.position),
                    fallback: true
                };
                resolve(bodies[key]);
            }
        );
    });
}


// ========================================
// 9. VEHICLE MODELS + DOTS
// ========================================

const vehicles = {};        // id -> vehicle state
const vehicleDots = [];     // array of dot meshes for raycasting
const vehicleModels = [];   // array of vehicle model roots (for hide/show)
const labelsLayer = document.getElementById("labels-layer");

// R5: global visibility switch for the glowing vehicle markers
// (toggled by the HIDE MARKERS button in the planet panel).
let markersVisible = true;

// ----------------------------------------
// R5/R9/R10 — UPRIGHT POSES
// Each vehicle's GLB carries its own upright orientation now (Yutu 2 /
// Apollo 15 LRV / Phoenix were fixed INSIDE the model files), so the
// code applies no extra rotation by default. A `rot: [x, y, z]`
// (degrees) can still be set per vehicle in config.js, AND inside the
// vehicle view the keys Q/E (roll) and Z/C (pitch) rotate the model in
// 90° steps; the corrected pose is saved to localStorage automatically
// and wins over the config value. R resets to the saved/config pose.
// R10: storage key bumped v4 → v5 AND every pose saved under an older
// key is PURGED below — those poses were saved while the models were
// still rotated by the old code, so they must never override the
// corrected models (this is what kept flipping Phoenix on machines
// that had already installed the fix). The GLB URLs are also
// re-fetched with the build version (?v=R11, see loadVehicle) so a stale cached model
// file can not survive the update either.
// ----------------------------------------
const ROT_STORAGE_KEY = "echoes_vehicle_pose_v5";

// Purge every pose saved by older builds (any echoes_vehicle_pose* key
// that is not the current one). Runs once per load — the current key is
// never touched, so poses fixed with Q/E/Z/C in THIS build survive.
try {
    Object.keys(localStorage).forEach((k) => {
        if (k.indexOf("echoes_vehicle_pose") === 0 && k !== ROT_STORAGE_KEY) {
            localStorage.removeItem(k);
        }
    });
} catch (e) { /* storage unavailable — ignore */ }

function loadAllSavedPoses() {
    try { return JSON.parse(localStorage.getItem(ROT_STORAGE_KEY) || "{}") || {}; }
    catch (e) { return {}; }
}

function loadStoredRot(vehicleId) {
    const rot = loadAllSavedPoses()[vehicleId];
    return Array.isArray(rot) ? rot : null;
}

function saveStoredRot(vehicleId, rotDeg) {
    const all = loadAllSavedPoses();
    all[vehicleId] = rotDeg.map(v => Math.round(v * 10) / 10);
    try { localStorage.setItem(ROT_STORAGE_KEY, JSON.stringify(all)); } catch (e) { /* ignore */ }
}

function normalizeDeg(d) {
    return ((d % 360) + 540) % 360 - 180;
}

function rotToRadians(rotDeg) {
    return [
        THREE.MathUtils.degToRad(rotDeg[0] || 0),
        THREE.MathUtils.degToRad(rotDeg[1] || 0),
        THREE.MathUtils.degToRad(rotDeg[2] || 0)
    ];
}

function loadVehicle(vehicle) {
    return new Promise((resolve) => {
        loader.load(
            // R10: re-fetch the GLB with the build version — ?v=R11 makes
            // the browser treat the corrected model files as NEW URLs, so
            // an old cached (flipped) Phoenix.glb can never be served
            // again after the update. Static servers ignore the query.
            encodePath(vehicle.path) + "?v=" + CONFIG.build,
            (gltf) => {
                const model = gltf.scene;
                const box = new THREE.Box3().setFromObject(model);
                const sphere = box.getBoundingSphere(new THREE.Sphere());
                const originalRadius = Math.max(sphere.radius, 0.001);

                const targetRadius = vehicle.visualRadius;
                const scale = targetRadius / originalRadius;
                model.scale.setScalar(scale);

                // Apply the upright pose (saved manual fix first, then the
                // per-vehicle config value — usually [0,0,0] in R9 since
                // the model files ship pre-upright). Degrees -> radians.
                const pose = loadStoredRot(vehicle.id) || vehicle.rot || [0, 0, 0];
                model.rotation.set(...rotToRadians(pose));

                // Center the model on its own origin so it sits on the surface.
                model.position.set(0, 0, 0);
                model.traverse((child) => {
                    if (child.isMesh) {
                        child.userData.vehicleId = vehicle.id;
                    }
                });
                model.userData.vehicleId = vehicle.id;
                model.visible = false; // only show when focused
                scene.add(model);

                vehicles[vehicle.id] = {
                    config: vehicle,
                    model,
                    targetRadius,
                    modelScale: scale
                };

                vehicleModels.push(model);

                createVehicleDot(vehicle);

                resolve(vehicles[vehicle.id]);
            },
            undefined,
            (error) => {
                // If the model can't load, skip this vehicle entirely
                // (no dot, no label) but report it loudly.
                console.warn(`[vehicle] MODEL FAILED — skipping "${vehicle.name}"`);
                console.warn("  Path:     ", vehicle.path);
                console.warn("  Tried URL:", encodePath(vehicle.path));
                console.warn("  Error:    ", error?.message || error);
                if (String(error?.message || "").includes("DRACO")) {
                    console.warn("  Hint: this model is Draco-compressed. Make sure vendor/three/addons/libs/draco/ was copied into the project.");
                }
                resolve(null);
            }
        );
    });
}

// Create a glowing dot marker on the planet surface for a vehicle.
function createVehicleDot(vehicle) {
    const body = bodies[vehicle.planet];
    if (!body) return;

    const dotRadius = Math.max(body.radius * 0.025, 0.018);
    const surfaceOffset = body.radius * 1.005;

    const surfacePos = latLonToVector3(vehicle.lat, vehicle.lon, surfaceOffset);
    surfacePos.add(body.center);

    // The dot itself — a small glowing sphere.
    const dotGeo = new THREE.SphereGeometry(dotRadius, 16, 16);
    const dotMat = new THREE.MeshBasicMaterial({
        color: 0x7af0b7,
        transparent: true,
        opacity: 0.95
    });
    const dot = new THREE.Mesh(dotGeo, dotMat);
    dot.position.copy(surfacePos);
    dot.userData.vehicleId = vehicle.id;
    dot.userData.planetKey = vehicle.planet;
    scene.add(dot);

    // Larger invisible click target around the dot for easy raycasting.
    const hitGeo = new THREE.SphereGeometry(dotRadius * 4, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.position.copy(surfacePos);
    hitMesh.userData.vehicleId = vehicle.id;
    hitMesh.userData.isHitTarget = true;
    scene.add(hitMesh);

    // Halo sprite for visibility from far away.
    const haloCanvas = document.createElement("canvas");
    haloCanvas.width = 64;
    haloCanvas.height = 64;
    const haloCtx = haloCanvas.getContext("2d");
    const haloGrad = haloCtx.createRadialGradient(32, 32, 1, 32, 32, 32);
    haloGrad.addColorStop(0,   "rgba(122,240,183,.9)");
    haloGrad.addColorStop(0.3, "rgba(122,240,183,.45)");
    haloGrad.addColorStop(1,   "rgba(122,240,183,0)");
    haloCtx.fillStyle = haloGrad;
    haloCtx.fillRect(0, 0, 64, 64);

    const haloTexture = new THREE.CanvasTexture(haloCanvas);
    const haloMat = new THREE.SpriteMaterial({
        map: haloTexture,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(dotRadius * 8, dotRadius * 8, 1);
    halo.position.copy(surfacePos);
    scene.add(halo);

    // R5: respect the global markers toggle from the very first frame.
    dot.visible = markersVisible;
    hitMesh.visible = markersVisible;
    halo.visible = markersVisible;

    // HTML label element.
    const labelEl = document.createElement("div");
    labelEl.className = "vehicle-label";
    labelEl.textContent = vehicle.name.toUpperCase();
    labelsLayer.appendChild(labelEl);

    vehicleDots.push({
        dot,
        hitMesh,
        halo,
        label: labelEl,
        vehicle,
        body
    });
}

// Update label positions every frame.
function updateLabels() {
    const tempV = new THREE.Vector3();
    for (const entry of vehicleDots) {
        const dot = entry.dot;
        const body = entry.body;

        // Hide labels if the body isn't focused, dot is on the far side,
        // or the markers/labels are toggled off (R5).
        const shouldShow = selectedBody && selectedBody.key === body.key
            && !vehicleMode && !surfaceMode && markersVisible;
        if (!shouldShow) {
            entry.label.classList.remove("visible");
            continue;
        }

        // Determine if the dot is on the visible hemisphere.
        const centerToDot = dot.position.clone().sub(body.center).normalize();
        const cameraDir = camera.position.clone().sub(body.center).normalize();
        const dotVisible = centerToDot.dot(cameraDir) > 0.05;

        if (!dotVisible) {
            entry.label.classList.remove("visible");
            continue;
        }

        tempV.copy(dot.position).project(camera);
        const x = (tempV.x + 1) * 0.5 * window.innerWidth;
        const y = (-tempV.y + 1) * 0.5 * window.innerHeight;

        entry.label.style.left = `${x}px`;
        entry.label.style.top  = `${y}px`;
        entry.label.classList.add("visible");
    }
}


// ========================================
// 10. INITIALIZE EVERYTHING
// ========================================

async function initializeSolarSystem() {
    const bodyEntries = Object.entries(CONFIG.models);
    // Skip vehicles marked as hidden so the loading bar reflects only visible vehicles.
    const visibleVehicles = CONFIG.vehicles.filter(v => !v.hidden);
    const totalSteps = bodyEntries.length + visibleVehicles.length;
    let completed = 0;

    // Bodies first.
    for (const [key, config] of bodyEntries) {
        loadingMessage.textContent = `Loading ${config.name}...`;
        await loadModel(key, config);
        completed++;
        updateLoading(completed / totalSteps);
    }

    // Orbits and sun glow. R5: the radii derive from the config
    // positions so the rings always match the (closer) layout.
    const earthPos = CONFIG.models.earth.position;
    const moonPos  = CONFIG.models.moon.position;
    const marsPos  = CONFIG.models.mars.position;
    createOrbit(new THREE.Vector3(0, 0, 0), earthPos[0]);
    createOrbit(new THREE.Vector3(0, 0, 0), marsPos[0]);
    createOrbit(
        new THREE.Vector3(...earthPos),
        Math.hypot(moonPos[0] - earthPos[0], moonPos[1] - earthPos[1], moonPos[2] - earthPos[2]),
        0x6384a5
    );
    createSunGlow();

    // Vehicles next.
    const failedVehicles = [];
    for (const vehicle of visibleVehicles) {
        loadingMessage.textContent = `Loading ${vehicle.name}...`;
        const entry = await loadVehicle(vehicle);
        if (!entry) failedVehicles.push(vehicle);
        completed++;
        updateLoading(completed / totalSteps);
    }

    if (failedVehicles.length) {
        const names = failedVehicles.map(v => v.name).join(", ");
        console.warn(`[echoes] ${failedVehicles.length} vehicle model(s) failed to load: ${names}`);
        setTimeout(() => {
            showToast(
                `${failedVehicles.length} vehicle model${failedVehicles.length > 1 ? "s" : ""} failed to load — press F12 for details`
            );
        }, 1800);
    }

    setTimeout(() => {
        loadingScreen.classList.add("done");
        document.getElementById("hud").classList.add("visible");
    }, 500);
}

await initializeSolarSystem();


// ========================================
// 11. PLANET SELECTION
// ========================================

function showBodyInfo(body) {
    selectedBody = body;
    // R7: picking a world from the home screen also starts the
    // exploration — the gallery button moves to its floating top-left spot.
    setGalleryButtonState("explore");
    const config = body.config;
    const index = Object.keys(CONFIG.models).indexOf(body.key) + 1;

    document.getElementById("panel-kicker").textContent = `CELESTIAL BODY / 0${index}`;
    document.getElementById("panel-title").textContent = config.name;
    document.getElementById("panel-subtitle").textContent = config.subtitle;
    document.getElementById("panel-description").textContent = config.description;
    document.getElementById("panel-type").textContent = config.type;
    document.getElementById("panel-number").textContent = `0${index} / 04`;

    const vehicleCount = CONFIG.vehicles.filter(v => v.planet === body.key).length;
    document.getElementById("panel-vehicle-count").textContent = String(vehicleCount).padStart(2, "0");
    document.getElementById("panel-surface-status").textContent =
        body.config.surface ? "Available" : "N/A";

    // R6 — on the Moon and Mars the EXPLORE SURFACE button is replaced by
    // a blue HIDE/SHOW MARKERS button (same style the old explore button
    // had). Sun/Earth keep the surface button and get no markers button.
    const surfaceButton = document.getElementById("surface-button");
    const markersButton = document.getElementById("markers-button");
    const hasMarkers = CONFIG.vehicles.some(v => v.planet === body.key && !v.hidden);

    surfaceButton.hidden = hasMarkers;
    surfaceButton.disabled = !config.surface;
    surfaceButton.style.opacity = config.surface ? "1" : "0.4";
    markersButton.hidden = !hasMarkers;
    if (hasMarkers) {
        markersButton.innerHTML =
            (markersVisible ? "HIDE MARKERS" : "SHOW MARKERS") + " <span>◉</span>";
    }

    document.getElementById("planet-panel").classList.remove("hidden");
    document.getElementById("scene-label").textContent = config.name.toUpperCase() + " / SELECTED";
    document.getElementById("intro").classList.add("dismissed");
}

function hideBodyInfo() {
    selectedBody = null;
    document.getElementById("planet-panel").classList.add("hidden");
    document.getElementById("scene-label").textContent = "SOLAR SYSTEM OVERVIEW";
}

function focusBody(body) {
    if (!body) return;
    selectedBody = body;
    orbitControls.target.copy(body.center);

    const direction = camera.position.clone().sub(body.center).normalize();
    camera.position.copy(body.center).add(
        direction.multiplyScalar(Math.max(body.radius * 3.5, 5))
    );

    orbitControls.minDistance = Math.max(body.radius * 1.08, 0.6);
    orbitControls.maxDistance = Math.max(body.radius * 45, 60);
    orbitControls.update();
    showBodyInfo(body);
}


// ========================================
// 12. VEHICLE EXPERIENCE (separate scene)
// ========================================
// When the user clicks a dot, we leave the solar system view and
// switch to a dedicated scene that shows the vehicle on simulated
// terrain (Mars dust or lunar regolith), inspired by the
// NASA InSight experience.

let transitionTimer = null;
let vehicleScene = null;
let vehicleCamera = null;
let vehicleControls = null;
let vehicleExperienceObjects = []; // objects added to vehicleScene (cleared on exit)
let currentVehicleClone = null;   // R5: the clone currently on display
let currentVehicleId = null;

function transitionCamera(endCamPos, endTarget, duration, onDone) {
    if (transitionTimer) cancelAnimationFrame(transitionTimer);
    orbitControls.enabled = false;

    const startCamPos = camera.position.clone();
    const startTarget = orbitControls.target.clone();
    const startTime = performance.now();

    function step() {
        const now = performance.now();
        const t = Math.min((now - startTime) / (duration * 1000), 1);
        const e = easeInOutCubic(t);

        camera.position.lerpVectors(startCamPos, endCamPos, e);
        orbitControls.target.lerpVectors(startTarget, endTarget, e);
        camera.lookAt(orbitControls.target);

        if (t < 1) {
            transitionTimer = requestAnimationFrame(step);
        } else {
            transitionTimer = null;
            orbitControls.enabled = true;
            orbitControls.update();
            if (onDone) onDone();
        }
    }
    step();
}

// Build the orbit camera + controls for the vehicle experience (lazy init).
function setupVehicleExperienceScene() {
    if (vehicleScene) return;

    vehicleScene = new THREE.Scene();

    vehicleCamera = new THREE.PerspectiveCamera(
        45,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    vehicleControls = new OrbitControls(vehicleCamera, renderer.domElement);
    vehicleControls.enableDamping = true;
    vehicleControls.dampingFactor = 0.08;
    vehicleControls.enablePan = false;       // pan would let the vehicle drift off-screen
    vehicleControls.enableZoom = true;       // scroll to zoom in/out
    vehicleControls.rotateSpeed = 0.7;       // comfortable orbit speed
    vehicleControls.zoomSpeed = 0.9;
    vehicleControls.minPolarAngle = 0.1;     // allow looking from above
    vehicleControls.maxPolarAngle = Math.PI * 0.49; // don't dip below the terrain
    vehicleControls.target.set(0, 0.5, 0);
    vehicleControls.enabled = false; // only enabled when in vehicle mode
}

// Enter the vehicle experience: hide the solar system, build terrain + sky + vehicle.
function enterVehicleExperience(vehicleEntry) {
    const vehicle = vehicleEntry.config;
    const body = bodies[vehicle.planet];
    if (!body) return;

    selectedVehicle = vehicleEntry;
    vehicleMode = true;
    autoOrbit = false;

    setupVehicleExperienceScene();

    // Hide solar system UI (the intro text can still be on screen if the
    // user jumped straight to a dot from the landing view).
    document.getElementById("planet-panel").classList.add("hidden");
    document.getElementById("intro").classList.add("dismissed");
    document.getElementById("hud").classList.remove("visible");

    // R11: inside the vehicle experience (equipment on the Moon/Mars
    // surface) the RESET VIEW / ORBITS / LABELS buttons are HIDDEN
    // COMPLETELY — no control column floats over the scene at all, so
    // nothing can ever appear behind Echo either (body.in-vehicle +
    // css/style.css R11 block: .bottom-right display:none, and Echo is
    // raised back up to the vertical middle of the screen). The GALLERY
    // button stays hidden here too. We only remember the layout we came
    // from so exit can restore it exactly (home row or explore column).
    galleryBtnStateBeforeVehicle = galleryBtnState;
    setGalleryButtonVisible(false);
    document.body.classList.add("in-vehicle");

    // Clear any previous vehicle-experience objects.
    vehicleExperienceObjects.forEach(o => vehicleScene.remove(o));
    vehicleExperienceObjects = [];

    // Hide solar system UI + vehicle labels (prevents label leak from
    // previously focused vehicles bleeding into the experience view).
    document.getElementById("planet-panel").classList.add("hidden");
    document.getElementById("hud").classList.remove("visible");
    labelsLayer.style.display = "none";
    // Force-remove any visible labels right now.
    vehicleDots.forEach(entry => entry.label.classList.remove("visible"));

    const isMars = vehicle.planet === "mars";

    // ---------- SKY + FOG ----------
    // Mars: warm pink/orange sky, fading to darker brown up high (atmosphere).
    // Moon: pure black space (no atmosphere) with stars covering the whole sky.
    const skyTop    = isMars ? new THREE.Color(0x4a1a08) : new THREE.Color(0x000000);
    const skyBottom = isMars ? new THREE.Color(0xd68b62) : new THREE.Color(0x000000);

    vehicleScene.background = skyTop.clone();
    // Mars: gentle fog dissolves the distant terrain into the warm sky
    // at the horizon, like an atmospheric haze.
    // Moon: very subtle dark fog just to fade the terrain edge into space
    // without an obvious line — keeps the look of pure black space.
    if (isMars) {
        // R5: slightly tighter haze — at the new max zoom-out distance the
        // far terrain dissolves into the sky before the texture tiling or
        // the disc edge can ever show.
        vehicleScene.fog = new THREE.Fog(skyBottom, 10, 44);
    } else {
        vehicleScene.fog = new THREE.Fog(new THREE.Color(0x000000), 18, 52);
    }

    // ---------- CINEMATIC LIGHTING ----------
    // Strong ambient + hemisphere + multiple directional lights so the
    // equipment is evenly lit and shows all its details — bright,
    // cinematic studio lighting. No hard shadows on the model itself
    // (model castShadow is disabled separately).

    // Strong ambient to fill every face of the equipment evenly.
    const ambient = new THREE.AmbientLight(
        isMars ? 0xffe8c8 : 0xeaf0ff,
        1.0
    );
    vehicleScene.add(ambient);
    vehicleExperienceObjects.push(ambient);

    // Hemisphere light — sky color on top, ground color on bottom,
    // mimics natural bounce light and fills shadowed faces.
    const hemi = new THREE.HemisphereLight(
        isMars ? 0xffd0a8 : 0xc0d0ff,   // sky color
        isMars ? 0x6a3520 : 0x404040,    // ground color
        0.7
    );
    vehicleScene.add(hemi);
    vehicleExperienceObjects.push(hemi);

    // Key light (the sun) — strong, illuminates the terrain + the model.
    const sun = new THREE.DirectionalLight(
        isMars ? 0xfff0d0 : 0xfff8e8,
        2.0
    );
    sun.position.set(8, 12, 5);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 60;
    sun.shadow.camera.left = -15;
    sun.shadow.camera.right = 15;
    sun.shadow.camera.top = 15;
    sun.shadow.camera.bottom = -15;
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    vehicleScene.add(sun);
    vehicleScene.add(sun.target);
    vehicleExperienceObjects.push(sun, sun.target);

    // Fill light — opposite the sun, softens any dark areas.
    const fill = new THREE.DirectionalLight(
        isMars ? 0xffc888 : 0xc8d8ff,
        1.0
    );
    fill.position.set(-7, 6, -5);
    vehicleScene.add(fill);
    vehicleExperienceObjects.push(fill);

    // Back fill — lifts the silhouette from behind.
    const backFill = new THREE.DirectionalLight(
        isMars ? 0xffaa66 : 0x88a0c8,
        0.6
    );
    backFill.position.set(0, 5, -10);
    vehicleScene.add(backFill);
    vehicleExperienceObjects.push(backFill);

    // Side fill — adds dimensionality so equipment details read clearly.
    const sideFill = new THREE.DirectionalLight(
        isMars ? 0xffd8a8 : 0xd0e0ff,
        0.5
    );
    sideFill.position.set(6, 3, 8);
    vehicleScene.add(sideFill);
    vehicleExperienceObjects.push(sideFill);

    // ---------- SKY DOME ----------
    const skyGeo = new THREE.SphereGeometry(80, 32, 16);
    const skyMat = new THREE.ShaderMaterial({
        side: THREE.BackSide,
        uniforms: {
            topColor:    { value: skyTop },
            bottomColor: { value: skyBottom },
            offset:      { value: 5 },
            exponent:   { value: 0.6 }
        },
        vertexShader: `
            varying vec3 vWorldPosition;
            void main() {
                vec4 worldPosition = modelMatrix * vec4(position, 1.0);
                vWorldPosition = worldPosition.xyz;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform vec3 topColor;
            uniform vec3 bottomColor;
            uniform float offset;
            uniform float exponent;
            varying vec3 vWorldPosition;
            void main() {
                float h = normalize(vWorldPosition + offset).y;
                gl_FragColor = vec4(mix(bottomColor, topColor,
                    max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
            }
        `
    });
    const sky = new THREE.Mesh(skyGeo, skyMat);
    vehicleScene.add(sky);
    vehicleExperienceObjects.push(sky);

    // ---------- STARS ----------
    // Visible above the horizon haze on both Mars and Moon.
    // Moon: stars cover the WHOLE sky (no atmosphere to block them).
    // Mars: only the upper sky shows faint stars through the haze.
    {
        const starCount = isMars ? 400 : 2500;
        const starPositions = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            const r = 70;
            const theta = Math.random() * Math.PI * 2;
            // For Mars, only place stars in the upper hemisphere so the
            // hazy pink lower sky stays clean. For the Moon, stars go
            // everywhere (full sphere).
            const phi = isMars
                ? Math.acos(0.25 + Math.random() * 0.75)
                : Math.acos(Math.random() * 2 - 1);
            starPositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
            starPositions[i * 3 + 1] = r * Math.cos(phi);
            starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        }
        const starGeo = new THREE.BufferGeometry();
        starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
        const starMat = new THREE.PointsMaterial({
            size: 0.4,
            color: 0xffffff,
            transparent: true,
            opacity: isMars ? 0.55 : 0.95,
            depthWrite: false
        });
        const stars = new THREE.Points(starGeo, starMat);
        vehicleScene.add(stars);
        vehicleExperienceObjects.push(stars);
    }

    // ---------- DISTANT SUN SPRITE (Mars only) ----------
    if (isMars) {
        const sunCanvas = document.createElement("canvas");
        sunCanvas.width = 128;
        sunCanvas.height = 128;
        const sctx = sunCanvas.getContext("2d");
        const sg = sctx.createRadialGradient(64, 64, 2, 64, 64, 64);
        sg.addColorStop(0,    "rgba(255,238,200,1)");
        sg.addColorStop(0.15, "rgba(255,210,160,.75)");
        sg.addColorStop(0.5,  "rgba(255,180,130,.2)");
        sg.addColorStop(1,    "rgba(255,150,100,0)");
        sctx.fillStyle = sg;
        sctx.fillRect(0, 0, 128, 128);

        const sunTex = new THREE.CanvasTexture(sunCanvas);
        const sunSpriteMat = new THREE.SpriteMaterial({
            map: sunTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
        const sunSprite = new THREE.Sprite(sunSpriteMat);
        sunSprite.scale.set(7, 7, 1);
        sunSprite.position.set(-25, 18, -40);
        vehicleScene.add(sunSprite);
        vehicleExperienceObjects.push(sunSprite);
    }

    // ---------- TERRAIN ----------
    // Plain flat ground — just a large disc, no bumps, no rocks.
    // It receives the vehicle's shadow. If a surface texture is available
    // at Data/Textures/<planet>_surface.jpg, we apply it; otherwise we
    // fall back to a flat color.
    const terrainRadius = 100;
    const terrainGeo = new THREE.CircleGeometry(terrainRadius, 96);
    const terrainColor = isMars ? 0x8b3e22 : 0x4a4a52;

    // Try to load the planet's surface texture. TextureLoader fires
    // onError asynchronously if the file is missing, but we still hand
    // the texture to the material — Three.js will just render black until
    // the texture loads (or stays black if it never does). To avoid that,
    // we set a base color *and* the map: if the map loads, it overrides
    // the color; if
    const surfaceTexture = loadTerrainTexture(vehicle.planet);

    const terrainMat = new THREE.MeshStandardMaterial({
        color: terrainColor,
        roughness: 1.0,
        metalness: 0,
        map: surfaceTexture
    });

    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.rotation.x = -Math.PI / 2;
    terrain.position.y = 0;
    terrain.receiveShadow = true;
    vehicleScene.add(terrain);
    vehicleExperienceObjects.push(terrain);

    // If the texture fails to load (404), remove it from the material so
    // we cleanly fall back to the flat color instead of a black ground.
    const checkTexture = new Image();
    checkTexture.onload = () => { /* texture is valid, nothing to do */ };
    checkTexture.onerror = () => {
        console.warn(`Surface texture not found, using flat color instead: ${vehicle.planet}_surface.jpg`);
        terrainMat.map = null;
        terrainMat.needsUpdate = true;
    };
    checkTexture.src = encodePath(`./Data/Textures/${vehicle.planet}_surface.jpg`);

    // ---------- THE VEHICLE ----------
    // Clone the loaded model so we don't disturb the one in orbit. The
    // clone KEEPS its upright pose rotation (R9: pre-upright GLBs, or a
    // pose the user saved with Q/E/Z/C) — that is exactly what we want.
    const vehicleModel = vehicleEntry.model.clone();
    vehicleModel.visible = true;

    // Reset position only — rotation (the upright pose) stays as loaded.
    vehicleModel.position.set(0, 0, 0);
    vehicleModel.updateMatrixWorld(true);

    // Lighting override for the model:
    // - castShadow = false → the equipment does NOT cast a shadow on the
    //   ground or on itself. This keeps the equipment evenly lit and shows
    //   all its details — like presenting it in a clean studio light.
    // - receiveShadow = false → the equipment doesn't pick up shadows
    //   from itself or the ground either.
    vehicleModel.traverse(child => {
        if (child.isMesh) {
            child.castShadow = false;
            child.receiveShadow = false;
        }
    });

    const modelBox = new THREE.Box3().setFromObject(vehicleModel);
    const modelSize = new THREE.Vector3();
    modelBox.getSize(modelSize);

    // Lift the model so its bottom rests at y=0 (ground level).
    const liftY = Math.max(-modelBox.min.y, 0);
    vehicleModel.position.set(0, liftY, 0);
    vehicleModel.updateMatrixWorld(true);
    vehicleScene.add(vehicleModel);
    vehicleExperienceObjects.push(vehicleModel);

    // R5: remember the clone so Q/E/Z/C can rotate it live.
    currentVehicleClone = vehicleModel;
    currentVehicleId = vehicle.id;

    // Frame the camera AROUND the model — open CLOSE, so the equipment
    // dominates the view from the very first frame (no manual zoom-in
    // needed). The user can then scroll-zoom OUT for the landing-site view.
    const maxDim = Math.max(modelSize.x, modelSize.y, modelSize.z);
    // Avoid degenerate scale (modelSize might be 0 if the model failed to load).
    const safeDim = Math.max(maxDim, 0.05);
    // R5: opens a bit farther than R4 did — a comfortable, personal view.
    const camDist = Math.max(safeDim * 1.45, 0.2);
    // Slight 3/4 angle + a touch above the model reads naturally.
    vehicleCamera.position.set(
        camDist * 0.95,
        modelSize.y * 0.55 + liftY + Math.max(modelSize.y * 0.12, 0.02),
        camDist * 0.84
    );
    // Target the center of the model (not the base) so orbit feels natural.
    vehicleControls.target.set(0, modelSize.y * 0.45 + liftY, 0);
    // R5 ZOOM LIMITS: close enough to inspect rivets, far enough that the
    // camera can never clip inside the model or fly out to the terrain tiles.
    vehicleControls.minDistance = Math.max(safeDim * 0.45, 0.06);
    vehicleControls.maxDistance = Math.max(Math.min(safeDim * 14, 30), 8);
    vehicleControls.update();
    vehicleControls.enabled = true;

    // Disable solar-system orbit controls while in this mode.
    orbitControls.enabled = false;

    // Show the vehicle info panel.
    showVehicleInfo(vehicle, body);

    // Wake Echo — she narrates this vehicle's story (voice + captions).
    echoNarrator.show(vehicle);

    document.getElementById("scene-label").textContent =
        vehicle.name.toUpperCase() + " / " + vehicle.site.toUpperCase();
    document.getElementById("view-status").innerHTML =
        `VIEW MODE <b>·</b> ${body.config.name.toUpperCase()} EXPERIENCE`;
}

function showVehicleInfo(vehicle, body) {
    document.getElementById("vehicle-kicker-text").textContent =
        `${body.config.name.toUpperCase()} · ${vehicle.type.toUpperCase()}`;
    document.getElementById("vehicle-title").textContent = vehicle.name;
    document.getElementById("vehicle-site").textContent =
        `${vehicle.site} · ${formatLatLon(vehicle.lat, vehicle.lon)}`;
    document.getElementById("vehicle-description").textContent = vehicle.description;
    document.getElementById("vehicle-agency").textContent = vehicle.agency;
    document.getElementById("vehicle-launch").textContent = String(vehicle.launchYear);
    document.getElementById("vehicle-landing").textContent = String(vehicle.landingYear);
    document.getElementById("vehicle-status").textContent = vehicle.status;

    const statusDot = document.getElementById("vehicle-status-dot");
    statusDot.classList.toggle("ended", vehicle.status.toLowerCase().includes("ended"));

    // Live data
    const isMars = vehicle.planet === "mars";
    document.getElementById("live-label-1").textContent = isMars ? "SOL DAY" : "LUNATION";
    document.getElementById("live-label-2").textContent = "DISTANCE";
    document.getElementById("live-sol").textContent =
        isMars ? `${vehicle.sols} SOLS` : `${vehicle.sols} D`;
    document.getElementById("live-distance").textContent =
        `${vehicle.distanceKm.toFixed(vehicle.distanceKm < 1 ? 3 : 2)} km`;
    document.getElementById("live-temp").textContent = `${vehicle.temperatureC} °C`;

    // Mission imagery — vehicle photo + landing site photo.
    updateVehicleMedia(vehicle);

    document.getElementById("vehicle-panel").classList.remove("hidden");
}

// ----------------------------------------
// POSE HELPERS (R5/R9)
// The pose lives on the orbit model's rotation; the vehicle-experience
// clone and the gallery clone mirror it so every view agrees.
// ----------------------------------------

function currentPoseDeg(entry) {
    const r = entry.model.rotation;
    return [
        normalizeDeg(THREE.MathUtils.radToDeg(r.x)),
        normalizeDeg(THREE.MathUtils.radToDeg(r.y)),
        normalizeDeg(THREE.MathUtils.radToDeg(r.z))
    ];
}

function applyPoseDeg(entry, poseDeg) {
    const r = rotToRadians(poseDeg);
    entry.model.rotation.set(r[0], r[1], r[2]);
    if (currentVehicleId === entry.config.id && currentVehicleClone) {
        currentVehicleClone.rotation.set(r[0], r[1], r[2]);
        currentVehicleClone.updateMatrixWorld(true);
    }
}

// Rotate the focused vehicle by a delta (degrees per axis), auto-save it.
function adjustVehiclePose(deltaDeg) {
    if (!selectedVehicle) return;
    const entry = selectedVehicle;
    const pose = currentPoseDeg(entry).map((v, i) => normalizeDeg(v + (deltaDeg[i] || 0)));
    saveStoredRot(entry.config.id, pose);
    applyPoseDeg(entry, pose);
    showToast(`Pose ${pose.map(v => Math.round(v)).join("° / ")}° — saved`);
}

// R: back to the config pose (in R9 usually the pre-upright model as-is).
function resetVehiclePose() {
    if (!selectedVehicle) return;
    const entry = selectedVehicle;
    const pose = Array.isArray(entry.config.rot) && entry.config.rot.length === 3
        ? entry.config.rot.slice()
        : [0, 0, 0];
    saveStoredRot(entry.config.id, pose);
    applyPoseDeg(entry, pose);
    showToast("Vehicle pose reset");
}

// Fill the vehicle photo + landing site photo in the vehicle panel.
// Photos are optional per vehicle. Both figures start hidden and are
// only revealed after an image ACTUALLY loads, so a broken-image icon
// or alt text can never appear. If a configured path fails we
// automatically probe the sibling extensions (jpg/jpeg/png/webp) and
// the vehicle folder root (in case the photos are not in imgs/).

// Build the list of URLs to try for one photo, most likely first.
function buildImageCandidates(path) {
    if (!path) return [];
    const candidates = [path];
    const match = path.match(/^(.*\/)([^/]+)\.([A-Za-z0-9]+)$/);
    if (!match) return candidates;
    const [, dir, base, ext] = match;
    const lowerExt = ext.toLowerCase();

    // Same folder, sibling extensions (covers jpg/png/jpeg/webp mixes).
    for (const e of ["jpg", "jpeg", "png", "webp"]) {
        if (e !== lowerExt) candidates.push(`${dir}${base}.${e}`);
    }

    // If the photos are expected in an imgs/ subfolder but actually sit
    // next to the model (or vice versa), try the other location too.
    const otherDir = /\/imgs\/$/i.test(dir)
        ? dir.replace(/\/imgs\/$/i, "/")
        : `${dir}imgs/`;
    candidates.push(`${otherDir}${base}.${ext}`);
    for (const e of ["jpg", "jpeg", "png", "webp"]) {
        if (e !== lowerExt) candidates.push(`${otherDir}${base}.${e}`);
    }
    return candidates;
}

function updateVehicleMedia(vehicle) {
    const mediaWrap  = document.getElementById("vehicle-media");
    const vehicleFig = document.getElementById("media-vehicle");
    const landingFig = document.getElementById("media-landing");
    const vehicleImg = document.getElementById("vehicle-image");
    const landingImg = document.getElementById("landing-image");

    // The whole block stays hidden while nothing has loaded yet.
    const syncWrap = () => {
        mediaWrap.hidden = vehicleFig.hidden && landingFig.hidden;
    };

    const fill = (img, fig, src, alt, label) => {
        fig.hidden = true;
        const candidates = buildImageCandidates(src);
        if (!candidates.length) { syncWrap(); return; }

        let index = 0;
        img.onload = () => {
            fig.hidden = false;
            syncWrap();
        };
        img.onclick = () => openImageLightbox(img.currentSrc || img.src, alt);
        img.onerror = () => {
            index++;
            if (index < candidates.length) {
                img.src = encodePath(candidates[index]);
            } else {
                fig.hidden = true;
                syncWrap();
                console.warn(`[media] no ${label} photo found for "${vehicle.name}" — tried:`, candidates.join(" | "));
            }
        };
        img.alt = alt;
        img.src = encodePath(candidates[0]);
    };

    fill(vehicleImg, vehicleFig, vehicle.image, `${vehicle.name} photo`, "vehicle");
    fill(landingImg, landingFig, vehicle.landingImage, `${vehicle.site} landing site`, "landing");
    syncWrap();
}

// ----------------------------------------
// IMAGE LIGHTBOX — click any mission photo to enlarge it fullscreen.
// ----------------------------------------
let lightboxEl = null;

function ensureLightbox() {
    if (lightboxEl) return lightboxEl;
    lightboxEl = document.createElement("div");
    lightboxEl.className = "img-lightbox";
    lightboxEl.innerHTML = '<img alt="">';
    lightboxEl.addEventListener("click", () => lightboxEl.classList.remove("open"));
    document.body.appendChild(lightboxEl);
    return lightboxEl;
}

function openImageLightbox(src, alt) {
    const lb = ensureLightbox();
    const img = lb.querySelector("img");
    img.src = src;
    img.alt = alt || "";
    lb.classList.add("open");
}

function formatLatLon(lat, lon) {
    const ns = lat >= 0 ? "N" : "S";
    const ew = lon >= 0 ? "E" : "W";
    const normLon = ((lon + 180) % 360 + 360) % 360 - 180;
    const ewFinal = normLon >= 0 ? "E" : "W";
    return `${Math.abs(lat).toFixed(2)}°${ns} · ${Math.abs(normLon).toFixed(2)}°${ewFinal}`;
}

function exitVehicleExperience() {
    if (!vehicleMode) return;
    vehicleMode = false;
    selectedVehicle = null;
    currentVehicleClone = null;
    currentVehicleId = null;

    // Disable vehicle controls.
    if (vehicleControls) vehicleControls.enabled = false;

    // Clear the vehicle scene.
    vehicleExperienceObjects.forEach(o => vehicleScene.remove(o));
    vehicleExperienceObjects = [];

    // Hide vehicle panel + stop Echo's narration.
    document.getElementById("vehicle-panel").classList.add("hidden");
    echoNarrator.hide();

    // Re-enable solar system controls + HUD + labels.
    orbitControls.enabled = true;
    document.getElementById("hud").classList.add("visible");
    labelsLayer.style.display = labelsVisible ? "" : "none";

    // R7: the floating GALLERY button comes back with the orbit view.
    // R11: restore the LAYOUT the user came from — the home screen keeps
    // its docked gallery button + bottom-right row, the exploration view
    // gets the floating gallery button + column under it again (the
    // RESET VIEW / ORBITS / LABELS buttons were completely hidden inside
    // the vehicle view and come back exactly where they were). The
    // "in-vehicle" body class is dropped so Echo leaves the centered
    // spot and everything returns to its normal place.
    setGalleryButtonState(galleryBtnStateBeforeVehicle === "home" ? "home" : "explore");
    galleryBtnStateBeforeVehicle = null;
    setGalleryButtonVisible(true);
    document.body.classList.remove("in-vehicle");

    // Refocus the planet we were on (if any).
    const planet = selectedBody;
    if (planet) focusBody(planet);
    else {
        document.getElementById("view-status").innerHTML =
            "VIEW MODE <b>·</b> SOLAR SYSTEM";
    }
}


// ========================================
// 13. RAYCAST CLICK HANDLING
// ========================================

let pointerStart = null;

renderer.domElement.addEventListener("pointerdown", (event) => {
    if (surfaceMode || vehicleMode || event.button !== 0) return;
    pointerStart = { x: event.clientX, y: event.clientY };
});

renderer.domElement.addEventListener("pointerup", (event) => {
    if (!pointerStart || surfaceMode || vehicleMode) return;
    const distance = Math.hypot(
        event.clientX - pointerStart.x,
        event.clientY - pointerStart.y
    );
    pointerStart = null;
    if (distance > 5) return;

    mouse.x =  (event.clientX / window.innerWidth)  * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);

    // Check vehicle hit targets FIRST (they have priority over planet body).
    if (vehicleDots.length) {
        const hitTargets = vehicleDots
            .map(d => d.hitMesh)
            .filter(m => m !== undefined);
        const dotHits = raycaster.intersectObjects(hitTargets, false);
        if (dotHits.length > 0) {
            const hit = dotHits[0].object;
            const vehicleId = hit.userData.vehicleId;
            const entry = vehicles[vehicleId];
            if (entry) {
                enterVehicleExperience(entry);
                return;
            }
        }
    }

    // Otherwise check planet bodies.
    const objects = Object.values(bodies).map(b => b.object);
    const hits = raycaster.intersectObjects(objects, true);

    if (hits.length > 0) {
        let node = hits[0].object;
        while (node && !node.userData.bodyKey) {
            node = node.parent;
        }
        const key = node?.userData.bodyKey;
        if (key && bodies[key]) {
            focusBody(bodies[key]);
        }
    }
});


// ========================================
// 14. FIRST-PERSON SURFACE MODE (kept for Sun/Earth)
// ========================================

const surfaceOverlay = document.getElementById("surface-overlay");
const surfaceStart   = document.getElementById("surface-start");
const surfaceName    = document.getElementById("surface-name");

const keys = {};
let yaw = 0;
let pitch = 0;
const movementSpeed = 0.13;
const surfaceHeight = 1.035;

function surfaceLook() {
    if (!selectedBody) return;
    const center = selectedBody.center;
    const normal = camera.position.clone().sub(center).normalize();

    let east = new THREE.Vector3()
        .crossVectors(new THREE.Vector3(0, 1, 0), normal).normalize();
    if (east.lengthSq() < 0.001) east.set(1, 0, 0);
    const north = new THREE.Vector3().crossVectors(normal, east).normalize();

    const forward = new THREE.Vector3()
        .addScaledVector(north, Math.cos(yaw) * Math.cos(pitch))
        .addScaledVector(east,  Math.sin(yaw) * Math.cos(pitch))
        .addScaledVector(normal, Math.sin(pitch))
        .normalize();

    camera.up.copy(normal);
    camera.lookAt(camera.position.clone().add(forward));
}

function enterSurface() {
    if (!selectedBody) return;
    if (!selectedBody.config.surface) {
        showToast("Surface exploration is unavailable for the Sun.");
        return;
    }

    surfaceMode = true;
    vehicleMode = false;
    orbitControls.enabled = false;

    const center = selectedBody.center;
    const radius = selectedBody.radius * surfaceHeight;
    const normal = new THREE.Vector3(0, 0, 1);
    camera.position.copy(center).addScaledVector(normal, radius);
    camera.up.copy(normal);
    yaw = 0;
    pitch = 0;
    surfaceLook();

    surfaceName.textContent =
        selectedBody.config.name.toUpperCase() + " / SURFACE";
    document.getElementById("surface-start-title").textContent =
        `Explore ${selectedBody.config.name}`;

    surfaceOverlay.classList.remove("hidden");
    surfaceStart.classList.remove("hidden");
    document.getElementById("view-status").innerHTML =
        "VIEW MODE <b>·</b> SURFACE EXPLORATION";
}

function startFirstPerson() {
    if (!surfaceMode) return;
    surfaceStart.classList.add("hidden");
    renderer.domElement.requestPointerLock?.();
}

function updateSurfaceMovement() {
    if (!surfaceMode || !selectedBody) return;
    const center = selectedBody.center;
    const radius = selectedBody.radius * surfaceHeight;

    let normal = camera.position.clone().sub(center).normalize();
    let east = new THREE.Vector3()
        .crossVectors(new THREE.Vector3(0, 1, 0), normal).normalize();
    if (east.lengthSq() < 0.001) east.set(1, 0, 0);
    const north = new THREE.Vector3().crossVectors(normal, east).normalize();

    const movement = new THREE.Vector3();
    if (keys.KeyW) movement.add(north);
    if (keys.KeyS) movement.sub(north);
    if (keys.KeyD) movement.add(east);
    if (keys.KeyA) movement.sub(east);

    if (movement.lengthSq() > 0) {
        movement.normalize().multiplyScalar(movementSpeed);
        const next = camera.position.clone().add(movement);
        normal = next.sub(center).normalize();
        camera.position.copy(center).addScaledVector(normal, radius);
    }
    surfaceLook();
}

function exitSurface() {
    if (!surfaceMode) return;
    surfaceMode = false;
    if (document.pointerLockElement) document.exitPointerLock();
    surfaceOverlay.classList.add("hidden");
    surfaceStart.classList.remove("hidden");
    orbitControls.enabled = true;
    if (selectedBody) focusBody(selectedBody);
    document.getElementById("view-status").innerHTML =
        "VIEW MODE <b>·</b> SOLAR SYSTEM";
}


// ========================================
// 15. VEHICLE GALLERY (R5 → R9)
// ========================================
// Full-screen < vehicle > browser: the fleet floats in deep space,
// MARS / MOON tabs, ‹ › steps through the machines, clicking the
// floating model visits its landing site. R9: every model shows its
// upright pose (the GLB files ship pre-upright now — no code rotation).
// R7: stars visible again (big round sprites, still far), no spotlight,
// bright even studio lighting; models sit low with clear air below the
// tabs (R6) and per-vehicle galleryLift / galleryScale nudges (R8).

let galleryScene = null;
let galleryCamera = null;
let galleryRenderer = null;
let galleryModel = null;      // the spinning pivot currently on display
let galleryOpen = false;
let galleryTab = "mars";
let galleryIndex = 0;

function galleryVehicles(tab) {
    return CONFIG.vehicles.filter(v => v.planet === tab && !v.hidden && vehicles[v.id]);
}

function setupGalleryScene() {
    if (galleryScene) return;

    const holder = document.getElementById("gallery");
    galleryScene = new THREE.Scene();
    galleryScene.background = new THREE.Color(CONFIG.scene.background);

    galleryRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    galleryRenderer.setSize(window.innerWidth, window.innerHeight);
    galleryRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    galleryRenderer.outputColorSpace = THREE.SRGBColorSpace;
    galleryRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    galleryRenderer.toneMappingExposure = 1.15;
    galleryRenderer.domElement.className = "gallery-canvas";
    holder.insertBefore(galleryRenderer.domElement, holder.firstChild);

    galleryCamera = new THREE.PerspectiveCamera(
        40,
        window.innerWidth / window.innerHeight,
        0.05,
        900
    );
    // R6: lower framing — the model sits low with clear air above it.
    galleryCamera.position.set(0, 0.55, CONFIG.gallery.cameraDistance);
    galleryCamera.lookAt(0, 0.1, 0);

    // Bright, even studio lighting — the cinematic top spotlight is
    // gone since R7, so nothing blinds the model from above.
    galleryScene.add(new THREE.AmbientLight(0x9ab9dc, 0.95));
    const key = new THREE.DirectionalLight(0xfff1e0, 2.2);
    key.position.set(4, 6, 6);
    galleryScene.add(key);
    const rim = new THREE.DirectionalLight(0x7ea6ff, 1.0);
    rim.position.set(-5, 3, -5);
    galleryScene.add(rim);
    const fill = new THREE.DirectionalLight(0xc8d8ff, 0.7);
    fill.position.set(-3, 2, 5);
    galleryScene.add(fill);

    // Stars — visible again (R7): big soft round sprites, still far away.
    const starCount = 2400;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const color = new THREE.Color();
    for (let i = 0; i < starCount; i++) {
        const radius = THREE.MathUtils.randFloat(120, 420);
        const theta = Math.random() * Math.PI * 2;
        const u = Math.random() * 2 - 1;
        const s = Math.sqrt(1 - u * u);
        positions[i * 3]     = radius * s * Math.cos(theta);
        positions[i * 3 + 1] = radius * u;
        positions[i * 3 + 2] = radius * s * Math.sin(theta);
        color.setHSL(0.54 + Math.random() * 0.12, 0.25 + Math.random() * 0.35, 0.68 + Math.random() * 0.28);
        colors[i * 3]     = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const starMat = new THREE.PointsMaterial({
        size: 1.4,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
        map: makeStarSprite(),
        alphaMap: makeStarSprite()
    });
    galleryScene.add(new THREE.Points(starGeo, starMat));
}

function showGalleryVehicle() {
    const list = galleryVehicles(galleryTab);
    if (!list.length) {
        document.getElementById("gallery-name").textContent = "—";
        document.getElementById("gallery-count").textContent = "—";
        return;
    }
    if (galleryIndex >= list.length) galleryIndex = 0;
    if (galleryIndex < 0) galleryIndex = list.length - 1;

    const vehicle = list[galleryIndex];
    const entry = vehicles[vehicle.id];

    if (galleryModel) {
        galleryScene.remove(galleryModel);
        galleryModel = null;
    }

    // Clone the loaded model — it carries the upright pose already.
    const clone = entry.model.clone(true);
    clone.visible = true;
    clone.position.set(0, 0, 0);
    clone.updateMatrixWorld(true);

    // Normalize the clone to the gallery radius so every machine reads
    // the same size, then apply the per-vehicle galleryScale (R8).
    const sphere = new THREE.Box3().setFromObject(clone).getBoundingSphere(new THREE.Sphere());
    const currentRadius = Math.max(sphere.radius, 0.001);
    const scaleFactor = (CONFIG.gallery.modelRadius * (vehicle.galleryScale || 1)) / currentRadius;
    clone.scale.multiplyScalar(scaleFactor);
    clone.updateMatrixWorld(true);

    // Center the clone inside a pivot group (so the spin turns around the
    // machine's own axis), then sit it LOW in the frame (R6) and apply
    // the per-vehicle galleryLift nudge (R8).
    // R10: CONFIG.gallery.baseLift RAISES the whole fleet a bit in the
    // frame (per feedback the machines sat too low / got cut at the
    // bottom) — per-vehicle galleryLift still applies on top of it, so
    // Yutu 2 (galleryLift: -0.10) ends up LOWER while everyone else ends
    // up HIGHER than before.
    const box = new THREE.Box3().setFromObject(clone);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());

    const pivot = new THREE.Group();
    clone.position.set(-center.x, -center.y, -center.z);
    pivot.add(clone);
    pivot.position.set(
        0,
        -size.y * 0.18 + (CONFIG.gallery.baseLift || 0) + (vehicle.galleryLift || 0),
        0
    );
    pivot.rotation.y = 0;
    galleryModel = pivot;
    galleryScene.add(pivot);

    // R6: the vehicle's name is the ONLY caption, plus the counter.
    document.getElementById("gallery-name").textContent = vehicle.name;
    document.getElementById("gallery-count").textContent =
        `${galleryIndex + 1} / ${list.length}`;
}

function openGallery() {
    if (galleryOpen) return;
    setupGalleryScene();
    galleryOpen = true;
    galleryIndex = 0;
    document.getElementById("gallery").classList.remove("hidden");
    requestAnimationFrame(() =>
        document.getElementById("gallery").classList.add("open")
    );
    showGalleryVehicle();
    showToast("Vehicle gallery — use the tabs and the ‹ › arrows");
}

function closeGallery() {
    if (!galleryOpen) return;
    galleryOpen = false;
    document.getElementById("gallery").classList.remove("open");
    setTimeout(() => {
        if (!galleryOpen) {
            document.getElementById("gallery").classList.add("hidden");
        }
    }, 380);
}

// Tabs (MARS / MOON).
document.getElementById("gallery-tabs").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-tab]");
    if (!btn) return;
    galleryTab = btn.dataset.tab;
    document.querySelectorAll("#gallery-tabs button").forEach(b =>
        b.classList.toggle("active", b === btn)
    );
    galleryIndex = 0;
    showGalleryVehicle();
});

// Arrows.
document.getElementById("gallery-prev").addEventListener("click", () => {
    galleryIndex--;
    showGalleryVehicle();
});
document.getElementById("gallery-next").addEventListener("click", () => {
    galleryIndex++;
    showGalleryVehicle();
});
document.getElementById("gallery-close").addEventListener("click", closeGallery);

// Click the floating model → visit its landing site.
function ensureGalleryClick() {
    if (!galleryRenderer) return;
    galleryRenderer.domElement.addEventListener("click", (event) => {
        if (!galleryOpen || !galleryModel) return;
        const list = galleryVehicles(galleryTab);
        const vehicle = list[galleryIndex];
        if (!vehicle) return;

        const nx =  (event.clientX / window.innerWidth)  * 2 - 1;
        const ny = -(event.clientY / window.innerHeight) * 2 + 1;
        const rc = new THREE.Raycaster();
        rc.setFromCamera(new THREE.Vector2(nx, ny), galleryCamera);
        const hits = rc.intersectObject(galleryModel, true);
        if (hits.length) {
            closeGallery();
            enterVehicleExperience(vehicles[vehicle.id]);
        }
    });
}


// ========================================
// 16. GALLERY BUTTON STATES + SIDE CONTROLS (R7 → R10)
// ========================================
// HOME screen: the gallery button is DOCKED in the bottom-right row next
// to RESET VIEW, styled as a plain .small-control (unchanged).
// EXPLORATION (after BEGIN EXPLORATION): the gallery button floats
// top-left (blue, as wide as the mission-clock box) and the RESET VIEW /
// ORBITS / LABELS buttons stack in a vertical column DIRECTLY UNDER it,
// same width, same colors, same glow, so they are actually visible.
// R10 — VEHICLE EXPERIENCE: entering a vehicle (equipment on the Moon/
// Mars surface) now FORCES the explore layout — the gallery button
// hides, and the RESET VIEW / ORBITS / LABELS column STAYS VISIBLE,
// parked in the free top-left slot above Echo's widget (the mission
// clock is hidden in the vehicle view, so that slot is empty). On exit
// the layout you came from (home row or explore column) is restored.

let galleryBtnState = "home";   // "home" | "explore"
let galleryBtnVisible = true;
let galleryBtnStateBeforeVehicle = null;   // R10: layout to restore on exit

// Position the stacked control column right under the floating gallery
// button and give it the same width. Called on every state change,
// resize, and font load.
function positionSideControls() {
    if (galleryBtnState !== "explore") return;
    const gb = document.getElementById("gallery-button");
    const br = document.querySelector(".bottom-right");
    if (!gb || !br) return;

    // R11: inside the VEHICLE EXPERIENCE the whole control column is
    // HIDDEN (body.in-vehicle + CSS) — there is nothing to position, so
    // leave the layout exactly as it was before entering; on exit the
    // regular explore/home repositioning runs again.
    if (vehicleMode) return;

    // R7: the floating gallery button is exactly as wide as the
    // mission-clock box — re-copy the width on every reposition too
    // (breakpoint changes shrink the clock box on mobile).
    const clock = document.querySelector(".hud-top-left");
    if (clock && clock.offsetWidth > 0) {
        gb.style.width = `${clock.offsetWidth}px`;
    }
    // If the gallery button is temporarily hidden, keep the last measured
    // position — don't collapse the column.
    const w = gb.offsetWidth;
    const h = gb.offsetHeight;
    if (w > 0 && h > 0) {
        br.style.width = `${w}px`;
        br.style.top = `${gb.offsetTop + h + 10}px`;
    }
}

function setGalleryButtonState(state) {
    galleryBtnState = state === "explore" ? "explore" : "home";
    const gb = document.getElementById("gallery-button");
    const bottomRight = document.querySelector(".bottom-right");
    const app = document.getElementById("app");
    if (!gb || !bottomRight || !app) return;

    if (galleryBtnState === "explore") {
        // Float top-left: plain .gallery-button CSS applies (absolute).
        if (gb.parentElement !== app) app.appendChild(gb);
        gb.classList.remove("docked");
        gb.classList.remove("hidden");
        gb.style.width = "";
        // R7: exactly as wide as the mission-clock box.
        const clock = document.querySelector(".hud-top-left");
        if (clock && clock.offsetWidth > 0) {
            gb.style.width = `${clock.offsetWidth}px`;
        }
        document.body.classList.add("exploring");
    } else {
        // HOME: dock into the bottom-right row as a plain control.
        if (gb.parentElement !== bottomRight) {
            bottomRight.insertBefore(gb, bottomRight.firstChild);
        }
        gb.classList.add("docked");
        gb.classList.remove("hidden");
        gb.style.width = "";
        // R10: also clear the column's inline position/width — the row
        // must fall back to its plain stylesheet spot (bottom-right).
        bottomRight.style.top = "";
        bottomRight.style.width = "";
        document.body.classList.remove("exploring");
    }

    // Apply after layout so the measurements are correct.
    requestAnimationFrame(positionSideControls);
}

function setGalleryButtonVisible(visible) {
    galleryBtnVisible = !!visible;
    const gb = document.getElementById("gallery-button");
    if (gb) gb.classList.toggle("hidden", !galleryBtnVisible);
}

document.getElementById("gallery-button").addEventListener("click", openGallery);


// ========================================
// 17. UI EVENTS
// ========================================

// BEGIN EXPLORATION — glide to the closer exploration view (R5: the
// begin camera also opens on the SUNLIT side) and switch the HUD to the
// exploration layout (floating gallery + stacked controls, R9).
document.getElementById("begin-button").addEventListener("click", () => {
    document.getElementById("intro").classList.add("dismissed");
    autoOrbit = false;
    setGalleryButtonState("explore");
    transitionCamera(
        new THREE.Vector3(...CONFIG.camera.beginPosition),
        new THREE.Vector3(0, 0, 0),
        1.8
    );
});

document.getElementById("home-button").addEventListener("click", (event) => {
    event.preventDefault();
    if (galleryOpen) closeGallery();
    if (surfaceMode) exitSurface();
    if (vehicleMode) exitVehicleExperience();
    hideBodyInfo();
    setGalleryButtonState("home");
    camera.position.set(...CONFIG.camera.initialPosition);
    orbitControls.target.set(0, 0, 0);
    orbitControls.minDistance = CONFIG.controls.minDistance;
    orbitControls.maxDistance = CONFIG.controls.maxDistance;
    orbitControls.update();
    document.getElementById("view-status").innerHTML =
        "VIEW MODE <b>·</b> SOLAR SYSTEM";
});

document.getElementById("panel-close").addEventListener("click", hideBodyInfo);

document.getElementById("focus-button").addEventListener("click", () => {
    if (selectedBody) focusBody(selectedBody);
});

// R6: on Moon/Mars this is replaced by the markers toggle — see
// showBodyInfo; the click handler handles both states.
document.getElementById("markers-button").addEventListener("click", () => {
    markersVisible = !markersVisible;
    vehicleDots.forEach(entry => {
        entry.dot.visible = markersVisible;
        entry.hitMesh.visible = markersVisible;
        entry.halo.visible = markersVisible;
        if (!markersVisible) entry.label.classList.remove("visible");
    });
    const btn = document.getElementById("markers-button");
    btn.innerHTML = (markersVisible ? "HIDE MARKERS" : "SHOW MARKERS") + " <span>◉</span>";
    showToast(markersVisible ? "Vehicle markers visible" : "Vehicle markers hidden");
});

document.getElementById("surface-button").addEventListener("click", enterSurface);

document.getElementById("enter-surface").addEventListener("click", startFirstPerson);
document.getElementById("exit-surface").addEventListener("click", exitSurface);

document.getElementById("vehicle-close").addEventListener("click", exitVehicleExperience);
document.getElementById("vehicle-exit").addEventListener("click", exitVehicleExperience);

// RESET VIEW — R9: this button is one of the stacked controls now. It
// resets the camera but we STAY in the exploration layout (the gallery
// button keeps floating, the column stays under it). Only the HOME
// button returns to the docked home screen.
document.getElementById("reset-view").addEventListener("click", () => {
    if (galleryOpen) closeGallery();
    if (surfaceMode) exitSurface();
    if (vehicleMode) exitVehicleExperience();
    hideBodyInfo();
    camera.position.set(...CONFIG.camera.beginPosition);
    orbitControls.target.set(0, 0, 0);
    orbitControls.minDistance = CONFIG.controls.minDistance;
    orbitControls.maxDistance = CONFIG.controls.maxDistance;
    orbitControls.update();
    document.getElementById("view-status").innerHTML =
        "VIEW MODE <b>·</b> SOLAR SYSTEM";
});

document.getElementById("toggle-orbits").addEventListener("click", (e) => {
    const visible = orbitObjects.length ? !orbitObjects[0].visible : true;
    orbitObjects.forEach(orbit => orbit.visible = visible);
    e.currentTarget.classList.toggle("active", visible);
    showToast(visible ? "Orbital paths visible" : "Orbital paths hidden");
});

// R5: vehicle labels start OFF.
let labelsVisible = false;
labelsLayer.style.display = "none";

document.getElementById("toggle-labels").addEventListener("click", (e) => {
    labelsVisible = !labelsVisible;
    labelsLayer.style.display = labelsVisible ? "" : "none";
    e.currentTarget.classList.toggle("active", labelsVisible);
    showToast(labelsVisible ? "Vehicle labels visible" : "Vehicle labels hidden");
});

document.getElementById("help-button").addEventListener("click", () => {
    document.getElementById("help-modal").classList.remove("hidden");
});

document.getElementById("help-close").addEventListener("click", () => {
    document.getElementById("help-modal").classList.add("hidden");
});

document.getElementById("help-modal").addEventListener("click", (event) => {
    if (event.target.id === "help-modal") {
        event.currentTarget.classList.add("hidden");
    }
});

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2400);
}


// ========================================
// 18. KEYBOARD (FP movement + vehicle pose fixes)
// ========================================

document.addEventListener("keydown", (event) => {
    // Escape closes overlays in order: lightbox → gallery → surface → vehicle.
    if (event.key === "Escape") {
        if (lightboxEl && lightboxEl.classList.contains("open")) {
            lightboxEl.classList.remove("open");
            return;
        }
        if (galleryOpen) { closeGallery(); return; }
        if (surfaceMode) { exitSurface(); return; }
        if (vehicleMode) { exitVehicleExperience(); return; }
    }

    if (["KeyW", "KeyA", "KeyS", "KeyD"].includes(event.code) && surfaceMode) {
        keys[event.code] = true;
    }

    // R5: manual pose fixes inside the vehicle view.
    // Q/E = roll ±90°, Z/C = pitch ±90°, R = reset to the config pose.
    if (vehicleMode && selectedVehicle) {
        const STEP = 90;
        if (event.code === "KeyQ")      adjustVehiclePose([0, 0, +STEP]);
        else if (event.code === "KeyE") adjustVehiclePose([0, 0, -STEP]);
        else if (event.code === "KeyZ") adjustVehiclePose([+STEP, 0, 0]);
        else if (event.code === "KeyC") adjustVehiclePose([-STEP, 0, 0]);
        else if (event.code === "KeyR") resetVehiclePose();
    }
});

document.addEventListener("keyup", (event) => {
    keys[event.code] = false;
});

document.addEventListener("mousemove", (event) => {
    if (!surfaceMode || document.pointerLockElement !== renderer.domElement) return;
    yaw   -= event.movementX * 0.0022;
    pitch -= event.movementY * 0.0022;
    pitch = THREE.MathUtils.clamp(pitch, -1.35, 1.35);
});

document.addEventListener("pointerlockchange", () => {
    if (surfaceMode && document.pointerLockElement !== renderer.domElement) {
        surfaceStart.classList.remove("hidden");
    }
});


// ========================================
// 19. HUD UPDATES
// ========================================

const missionStartDate = new Date(CONFIG.hud.missionClockStart).getTime();

function updateHUD() {
    // Mission clock — whole years since the first lunar landing.
    const now = Date.now();
    const years = (now - missionStartDate) / (365.25 * 24 * 3600 * 1000);
    document.getElementById("hud-clock").textContent =
        `T+ ${Math.floor(years)} YEARS`;

    // Velocity + altitude are derived from camera distance to current target.
    const target = orbitControls.target;
    const dist = camera.position.distanceTo(target);

    let altText, velPct, altPct;
    if (vehicleMode && selectedVehicle) {
        const vehicleSize = Math.max(selectedVehicle.config.visualRadius, 0.1);
        altText = `${(dist * 1000).toFixed(0)} m`;
        velPct = THREE.MathUtils.clamp((dist / (vehicleSize * 8)) * 100, 0, 100);
        altPct = THREE.MathUtils.clamp((1 - dist / (vehicleSize * 8)) * 100, 0, 100);
    } else if (selectedBody) {
        altText = `${(dist * 100).toFixed(0)} u`;
        velPct = THREE.MathUtils.clamp((dist / (selectedBody.radius * 10)) * 100, 0, 100);
        altPct = THREE.MathUtils.clamp((1 - dist / (selectedBody.radius * 10)) * 100, 0, 100);
    } else {
        altText = `${dist.toFixed(1)} u`;
        velPct = THREE.MathUtils.clamp((dist / 180) * 100, 0, 100);
        altPct = THREE.MathUtils.clamp((1 - dist / 180) * 100, 0, 100);
    }

    document.getElementById("hud-velocity").style.width = `${velPct}%`;
    document.getElementById("hud-altitude").style.width  = `${altPct}%`;
    document.getElementById("hud-velocity-num").textContent = `${(velPct / 10).toFixed(2)} km/s`;
    document.getElementById("hud-altitude-num").textContent = altText;
}


// ========================================
// 20. INTRO SWAY (R5)
// ========================================
// Instead of circling the whole system (which crosses the dark side),
// the intro camera gently SWAYS around the sunlit angle.

const appClock = new THREE.Clock();
let swayT = 0;

function updateIntroSway(dt) {
    swayT += dt * CONFIG.intro.swaySpeed;
    const base = Math.atan2(
        CONFIG.camera.initialPosition[2],
        CONFIG.camera.initialPosition[0]
    );
    const angle = base + Math.sin(swayT) * CONFIG.intro.swayAmp;
    const r = CONFIG.intro.autoOrbitRadius;
    camera.position.set(
        Math.cos(angle) * r,
        CONFIG.intro.autoOrbitHeight + Math.sin(swayT * 0.8) * 2.2,
        Math.sin(angle) * r
    );
    camera.lookAt(0, 0, 0);
    orbitControls.target.set(0, 0, 0);
}


// ========================================
// 21. ANIMATION LOOP
// ========================================

function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, appClock.getDelta());

    // The gallery is a modal full-screen scene — render it instead.
    if (galleryOpen && galleryScene && galleryRenderer) {
        if (galleryModel) {
            galleryModel.rotation.y += CONFIG.gallery.spinSpeed * dt;
        }
        galleryRenderer.render(galleryScene, galleryCamera);
        return;
    }

    // Vehicle experience mode renders its own scene, skipping the solar system.
    if (vehicleMode && vehicleScene && vehicleCamera) {
        vehicleControls.update();
        renderer.render(vehicleScene, vehicleCamera);
        return;
    }

    if (surfaceMode) {
        updateSurfaceMovement();
    } else if (autoOrbit && !selectedBody) {
        updateIntroSway(dt);
    } else {
        orbitControls.update();
    }

    // Dust drift.
    if (dustPoints && CONFIG.intro.dustFlow) {
        const positions = dustPoints.geometry.attributes.position.array;
        const velocities = dustPoints.userData.velocities;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i]     += velocities[i];
            positions[i + 1] += velocities[i + 1];
            positions[i + 2] += velocities[i + 2];

            // Wrap dust particles around the scene bounds.
            if (Math.abs(positions[i]) > 100) positions[i] *= -0.95;
            if (Math.abs(positions[i + 1]) > 75) positions[i + 1] *= -0.95;
            if (Math.abs(positions[i + 2]) > 100) positions[i + 2] *= -0.95;
        }
        dustPoints.geometry.attributes.position.needsUpdate = true;
    }

    // Pulsing dots (slight scale animation).
    const t = performance.now() * 0.001;
    vehicleDots.forEach((entry, i) => {
        const phase = Math.sin(t * 1.4 + i * 0.5) * 0.15 + 1.0;
        entry.halo.scale.set(
            entry.dot.geometry.parameters.radius * 8 * phase,
            entry.dot.geometry.parameters.radius * 8 * phase,
            1
        );
    });

    updateLabels();
    updateHUD();

    renderer.render(scene, camera);
}


// ========================================
// 22. INITIAL UI STATE + RESPONSIVE RESIZE
// ========================================

// HOME state: the gallery button starts docked next to RESET VIEW.
setGalleryButtonState("home");

// The gallery renderer needs its click handler once the scene exists —
// call after setup; safe to call repeatedly.
const galleryClickGuard = setInterval(() => {
    if (galleryRenderer) { ensureGalleryClick(); clearInterval(galleryClickGuard); }
}, 300);

window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (vehicleCamera) {
        vehicleCamera.aspect = window.innerWidth / window.innerHeight;
        vehicleCamera.updateProjectionMatrix();
    }
    if (galleryCamera && galleryRenderer) {
        galleryCamera.aspect = window.innerWidth / window.innerHeight;
        galleryCamera.updateProjectionMatrix();
        galleryRenderer.setSize(window.innerWidth, window.innerHeight);
    }
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    positionSideControls();
});

// Font metrics can change the mission-clock width after load — re-measure.
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionSideControls());
}


// ========================================
// DEBUG / SUPPORT HOOK
// ========================================
// Small console API — also used by automated tests.
//   ECHOES_DEBUG.enterVehicle("phoenix")
//   ECHOES_DEBUG.exitVehicle()
//   ECHOES_DEBUG.openGallery()
//   ECHOES_DEBUG.state()  → UI state summary
window.ECHOES_DEBUG = {
    enterVehicle: (id) => {
        const entry = vehicles[id];
        if (entry) enterVehicleExperience(entry);
        else console.warn("[echoes] no vehicle with id:", id);
    },
    exitVehicle: () => exitVehicleExperience(),
    openGallery: () => openGallery(),
    closeGallery: () => closeGallery(),
    pose: (id) => {
        const entry = vehicles[id || (selectedVehicle && selectedVehicle.config.id)];
        return entry ? currentPoseDeg(entry) : null;
    },
    state: () => ({
        vehicleMode,
        surfaceMode,
        galleryOpen,
        galleryBtnState,
        galleryBtnVisible,
        exploringClass: document.body.classList.contains("exploring"),
        vehicles: Object.keys(vehicles)
    }),
    echo: echoNarrator
};

animate();
