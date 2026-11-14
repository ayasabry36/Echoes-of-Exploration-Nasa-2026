// ========================================
// ECHO — BEACON-77 · THE FLOATING STORYTELLER (R8)
// ========================================
// A small floating widget (upper-LEFT of the vehicle experience) that
// renders the Echo character in its own transparent WebGL scene and
// narrates each vehicle's story in English.
//
// R8 changes:
// - More air between her and the speech bubble: the widget gap grew AND
//   she sits a touch lower inside her canvas (open sky above her head,
//   the bubble tail no longer brushes her antenna).
// R7 changes:
// - Echo sits a bit LOWER on screen and is rendered BIGGER
//   (larger canvas + slightly tighter camera framing).
// - Clear air between her and the speech bubble (they no longer touch).
//
// R6 changes:
// - Echo now FACES THE VIEWER (she looks at us while she talks).
// - Calm, smooth body language: the bob/sway phase is integrated over
//   time (no more violent shaking when the mood changes), smaller
//   amplitudes, softer lamp flicker, slower expression blending.
// - The camera frames her with open air UNDER her feet — she floats
//   clearly above the ground, never planted in it.
// - The bubble is a THREE-line window now (a bit bigger, still tight).
//
// R5 changes:
// - The widget floats mid-left (raised), clearly ABOVE the scene — no
//   ground glow, soft drop shadow instead. The speech bubble hovers
//   well above her head.
// - THEME follows the planet: warm orange on Mars, SILVER × BLUE on
//   the Moon (bubble, glow light, CRT screen, ring & tip lamps).
// - Captions advance line-by-line: each spoken sentence appears as a
//   highlighted line and rises as the story continues.
//
// - Voice: browser speechSynthesis, auto-picking the smoothest most
//   "human" English voice available. No server, no API key needed.
// - Captions are also shown while muted; unmuting resumes narration.
//
// Only the vehicle experience touches this widget:
//   echoNarrator.show(vehicleConfig)  on enter
//   echoNarrator.hide()               on exit

import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { STORIES } from "./stories.js?v=R10";

const ECHO_MODEL_PATH = "./Data/Echo/echo.glb";
const LS_MUTE_KEY = "echoes_echo_muted";

// Color themes — Mars keeps her warm beacon orange; the Moon switches
// her to a silver × blue outfit so nothing clashes with lunar regolith.
const THEMES = {
    mars: {
        glow: 0xff8a3c,
        ring: 0xff7a2a,
        tip: 0xffa04c,
        screenBg: "#0e0804",
        screenGrid: "rgba(90,45,18,0.35)",
        waveHalo: "rgba(255,110,36,0.35)",
        waveLine: "rgba(255,176,92,0.95)",
        waveHaloDim: "rgba(220,80,30,0.30)",
        waveLineDim: "rgba(235,130,70,0.8)",
        waveHaloBright: "rgba(255,140,50,0.45)",
        waveLineBright: "rgba(255,200,120,1)"
    },
    moon: {
        glow: 0x7cc4ff,
        ring: 0x5aa8ff,
        tip: 0x9fd4ff,
        screenBg: "#050b16",
        screenGrid: "rgba(55,95,155,0.35)",
        waveHalo: "rgba(110,170,255,0.35)",
        waveLine: "rgba(185,220,255,0.95)",
        waveHaloDim: "rgba(90,130,210,0.30)",
        waveLineDim: "rgba(150,185,235,0.8)",
        waveHaloBright: "rgba(130,190,255,0.50)",
        waveLineBright: "rgba(215,240,255,1)"
    }
};

export class EchoNarrator {

    constructor() {

        // ---------- state ----------
        this._visible = false;
        this._raf = null;
        this._startTimer = null;
        this._muteTimer = null;
        this._uttWatchdog = null;
        this._gen = 0;               // story generation counter (cancels stale callbacks)
        this._segments = [];
        this._segIndex = 0;
        this._speaking = false;      // story running (spoken OR silent-caption mode)
        this._muted = false;
        this._voice = null;
        this._speechOK = !!(window.speechSynthesis);
        this._levelSm = 0;
        this._theme = THEMES.mars;
        this._currentPlanet = "mars";

        try {
            this._muted = localStorage.getItem(LS_MUTE_KEY) === "1";
        } catch (e) { /* private mode */ }

        this._buildDom();
        this._initThree();
        this._loadCharacter();
        this._initSpeech();
        this._updateMuteUI();

        // Stop the voice if the user leaves the page.
        window.addEventListener("beforeunload", () => this._cancelSpeech());
    }

    // ======================================================
    // DOM
    // ======================================================

    _buildDom() {
        const el = document.createElement("div");
        el.id = "echo-widget";
        el.className = "echo-widget hidden";
        el.innerHTML = `
            <div class="echo-bubble">
                <div class="echo-bubble-head">
                    <span>ECHO · BEACON-77</span>
                    <em id="echo-story-title">THE STORY</em>
                </div>
                <div class="echo-caption" id="echo-caption"></div>
            </div>
            <div class="echo-stage">
                <div class="echo-stage-inner" id="echo-stage-inner"></div>
            </div>
            <div class="echo-controls">
                <button id="echo-mute" type="button" title="Mute / unmute Echo's voice">MUTE</button>
                <button id="echo-replay" type="button" title="Replay this story from the beginning">&#8635; REPLAY</button>
            </div>
        `;
        document.body.appendChild(el);

        this._el = el;
        this._captionEl = el.querySelector("#echo-caption");
        this._titleEl = el.querySelector("#echo-story-title");
        this._muteBtn = el.querySelector("#echo-mute");
        this._replayBtn = el.querySelector("#echo-replay");

        this._muteBtn.addEventListener("click", () => this.setMuted(!this._muted));
        this._replayBtn.addEventListener("click", () => this.replay());
    }

    // ---------- captions: line-by-line teleprompter ----------

    // Each spoken sentence becomes its own line. The current line is
    // highlighted; older lines dim and rise upward. The bubble is a
    // fixed two-line window that smoothly scrolls as she talks.
    _pushCaption(text) {
        const cap = this._captionEl;
        Array.from(cap.children).forEach((el) => {
            el.classList.remove("active");
            el.classList.add("past");
        });

        const line = document.createElement("div");
        line.className = "line active";
        line.textContent = text || "";
        cap.appendChild(line);

        // Keep the DOM tiny — old lines are dropped once far above.
        // R6: the bubble shows three lines, so a few more are buffered.
        while (cap.children.length > 5) cap.removeChild(cap.firstChild);

        requestAnimationFrame(() => {
            cap.scrollTo({ top: cap.scrollHeight, behavior: "smooth" });
        });
    }

    _clearCaption() {
        this._captionEl.innerHTML = "";
        this._captionEl.scrollTop = 0;
    }

    _updateMuteUI() {
        if (this._muted) {
            this._muteBtn.textContent = "MUTED";
            this._muteBtn.classList.add("muted");
            this._el.classList.add("is-muted");
        } else {
            this._muteBtn.textContent = "MUTE";
            this._muteBtn.classList.remove("muted");
            this._el.classList.remove("is-muted");
        }
    }

    // ======================================================
    // THEME (Mars orange / Moon silver × blue)
    // ======================================================

    _setTheme(planet) {
        this._currentPlanet = planet === "moon" ? "moon" : "mars";
        this._theme = THEMES[this._currentPlanet];
        this._el.classList.toggle("moon-theme", this._currentPlanet === "moon");

        if (this._glowLight) this._glowLight.color.setHex(this._theme.glow);
        if (this._ringMat) this._ringMat.emissive.setHex(this._theme.ring);
        if (this._tipMat) this._tipMat.emissive.setHex(this._theme.tip);

        // Repaint the CRT screen in the new palette right away.
        if (this._screenCx) {
            this._drawScreen(this._clock ? this._clock.elapsedTime : 0, 0, this._exprName || "neutral");
        }
    }

    // ======================================================
    // 3D — transparent mini-scene with the character
    // ======================================================

    _initThree() {
        // R7: a larger stage — Echo herself renders bigger on screen.
        const W = 292, H = 294;

        try {
            this._renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch (e) {
            console.warn("[echo] WebGL unavailable — Echo runs in captions-only mode.", e?.message);
            this._renderer = null;
            return;
        }

        this._renderer.setSize(W, H);
        this._renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this._renderer.outputColorSpace = THREE.SRGBColorSpace;
        this._renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this._renderer.toneMappingExposure = 1.15;
        this._renderer.domElement.className = "echo-canvas";
        document.getElementById("echo-stage-inner").appendChild(this._renderer.domElement);

        this._scene = new THREE.Scene();
        this._scene.background = null; // transparent — floats over the terrain view

        this._camera = new THREE.PerspectiveCamera(34, W / H, 0.1, 60);
        // R5: near-frontal camera, shifted so Echo sits on the LEFT of her
        // canvas looking RIGHT — toward the vehicle she is narrating about.
        this._camBase = new THREE.Vector3(0.35, 1.5, 2.45);
        this._camTgt = new THREE.Vector3(0.3, 1.02, 0);
        this._camera.position.copy(this._camBase);
        this._camera.lookAt(this._camTgt);

        // Lighting tuned for r155+ physical light units (same as main.js).
        this._scene.add(new THREE.HemisphereLight(0x8fa3c8, 0x1c2434, 1.1));
        const key = new THREE.DirectionalLight(0xfff1e0, 2.6);
        key.position.set(3, 4, 4);
        this._scene.add(key);
        const rim = new THREE.DirectionalLight(0x7ea6ff, 1.1);
        rim.position.set(-4, 2.5, -3);
        this._scene.add(rim);
        this._glowLight = new THREE.PointLight(this._theme.glow, 5.5, 9, 2);
        this._glowLight.position.set(0.6, 0.9, 1.6);
        this._scene.add(this._glowLight);

        this._clock = new THREE.Clock();
    }

    _loadCharacter() {
        if (!this._renderer) return;

        const loader = new GLTFLoader();
        loader.load(
            ECHO_MODEL_PATH,
            (gltf) => this._onCharacterLoaded(gltf),
            undefined,
            (err) => {
                console.warn("[echo] character model failed to load:", err?.message || err);
                this._el.classList.add("no-model");
            }
        );
    }

    _onCharacterLoaded(gltf) {
        const model = gltf.scene;
        this._scene.add(model);

        // R6: she now looks straight AT the viewer (rotation 0 = her face
        // toward the camera) instead of turning toward the vehicle.
        model.rotation.y = 0;

        // Animation mixer (Alert clip unused here — everything is procedural).
        this._mixer = new THREE.AnimationMixer(model);

        // Bones + rest pose.
        this._bones = {};
        this._rest = {};
        this._glassMat = null;
        this._ringMat = null;
        this._tipMat = null;

        model.traverse((o) => {
            if (o.isBone) {
                this._bones[o.name] = o;
                this._rest[o.name] = {
                    pos: o.position.clone(),
                    rot: o.rotation.clone(),
                    scl: o.scale.clone()
                };
            }
            if (o.name === "EchoGlass") this._glassMesh = o;
            if (o.isMesh && o.material && o.material.name === "GlowRing") this._ringMat = o.material;
            if (o.isMesh && o.material && o.material.name === "TipLamp") this._tipMat = o.material;
        });

        // Live CRT screen — a canvas texture replaces the emissive map.
        const W = 256, H = 256;
        const cv = document.createElement("canvas");
        cv.width = W; cv.height = H;
        this._screenCv = cv;
        this._screenCx = cv.getContext("2d");

        this._screenTex = new THREE.CanvasTexture(cv);
        this._screenTex.colorSpace = THREE.SRGBColorSpace;

        if (this._glassMesh) {
            const glassMat = this._glassMesh.material;
            glassMat.emissiveMap = this._screenTex;
            glassMat.emissive.setRGB(1, 1, 1);
            if (!glassMat.emissiveIntensity) glassMat.emissiveIntensity = 2.4;
            this._glassMat = glassMat;
        }

        // Frame the camera on the character (portrait framing). R6: a
        // slightly wider framing plus a look-target a touch BELOW her
        // center keeps a margin of open air under her feet — she never
        // touches the bottom edge of her canvas, so she reads as floating
        // ABOVE the ground instead of planted in it.
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const h = Math.max(size.y, 0.001);
        // R7: 0.62 → 0.585 — the camera sits slightly closer so she fills
        // more of her canvas (she reads bigger), while still keeping a
        // margin of open air under her feet.
        // R8: the look-target moved a touch HIGHER (−0.055h → −0.028h) so
        // SHE sits lower in the frame — clear sky above her head between
        // her and the speech bubble above the canvas.
        const dist = (h * 0.585) / Math.tan(THREE.MathUtils.degToRad(34 / 2));
        this._camBase.set(
            center.x + dist * 0.05,
            center.y + h * 0.04,
            center.z + dist * 0.97
        );
        this._camTgt.set(center.x + dist * 0.04, center.y - h * 0.028, center.z);
        this._camera.position.copy(this._camBase);
        this._camera.lookAt(this._camTgt);

        // Apply the current theme to the freshly-found materials.
        this._setTheme(this._currentPlanet);

        this._el.classList.add("model-ready");
    }

    // ---------- expression system (ported from the Echo demo) ----------

    _initExpressions() {
        this.EXPR = {
            neutral: { eyeL: [1, 1],       eyeR: [1, 1],       glow: 1.0,  antSway: 1.0,  antPose: [0, 0, 0, 0, 0, 0],                              bobAmp: 1.0,  bobSpeed: 1.0 },
            happy:   { eyeL: [1.08, 0.70], eyeR: [1.08, 0.70], glow: 1.3,  antSway: 1.4,  antPose: [0.06, 0, -0.05, 0, 0.06, 0],                    bobAmp: 1.25, bobSpeed: 1.3 },
            excited: { eyeL: [1.16, 1.28], eyeR: [1.16, 1.28], glow: 1.65, antSway: 2.0,  antPose: [-0.10, 0, -0.13, 0, -0.15, 0],                  bobAmp: 1.5,  bobSpeed: 1.6 },
            sad:     { eyeL: [0.90, 0.52], eyeR: [0.90, 0.52], glow: 0.45, antSway: 0.45, antPose: [0.20, 0, 0.26, 0, 0.30, 0],                     bobAmp: 0.5,  bobSpeed: 0.65 },
            curious: { eyeL: [1.22, 1.10], eyeR: [0.72, 0.60], glow: 1.1,  antSway: 1.1,  antPose: [0.04, 0.10, -0.06, 0.13, -0.08, 0.16],          bobAmp: 0.85, bobSpeed: 1.0 },
            sleepy:  { eyeL: [1, 0.22],    eyeR: [1, 0.22],    glow: 0.35, antSway: 0.3,  antPose: [0.28, 0, 0.32, 0, 0.36, 0],                     bobAmp: 0.35, bobSpeed: 0.5 },
            alert:   { eyeL: [1.26, 1.34], eyeR: [1.26, 1.34], glow: 1.9,  antSway: 0.9,  antPose: [-0.06, 0, -0.08, 0, -0.09, 0],                  bobAmp: 1.2,  bobSpeed: 1.8 }
        };
        this._exprName = "neutral";
        this._exprTgt = this.EXPR.neutral;
        this._cur = { eyeL: [1, 1], eyeR: [1, 1], glow: 1, antSway: 1, antPose: [0, 0, 0, 0, 0, 0], bobAmp: 1, bobSpeed: 1, tip: 0 };

        this._blinkT = 0;
        this._nextBlink = 2.2;
        this._blinkDur = 0.13;
    }

    _setExpression(name) {
        if (!this.EXPR) this._initExpressions();
        if (!this.EXPR[name]) name = "neutral";
        this._exprName = name;
        this._exprTgt = this.EXPR[name];
    }

    _lerpExpr(k) {
        const cur = this._cur, tgt = this._exprTgt;
        const l = (a, b) => a + (b - a) * k;
        for (let i = 0; i < 2; i++) {
            cur.eyeL[i] = l(cur.eyeL[i], tgt.eyeL[i]);
            cur.eyeR[i] = l(cur.eyeR[i], tgt.eyeR[i]);
        }
        cur.glow = l(cur.glow, tgt.glow);
        cur.antSway = l(cur.antSway, tgt.antSway);
        cur.bobAmp = l(cur.bobAmp, tgt.bobAmp);
        cur.bobSpeed = l(cur.bobSpeed, tgt.bobSpeed);
        for (let j = 0; j < 6; j++) cur.antPose[j] = l(cur.antPose[j], tgt.antPose[j]);
    }

    _blinkValue(dt) {
        this._blinkT += dt;
        if (this._blinkT >= this._nextBlink) {
            this._blinkT = 0;
            this._nextBlink = 2.2 + Math.random() * 3.2;
        }
        if (this._blinkT < this._blinkDur) return 1 - (this._blinkT / this._blinkDur) * 0.93;
        if (this._blinkT < this._blinkDur * 2) return 0.07 + ((this._blinkT - this._blinkDur) / this._blinkDur) * 0.93;
        return 1;
    }

    // ---------- live screen (CRT + voice waveform, themed) ----------

    _drawScreen(t, level, expr) {
        const cx = this._screenCx;
        if (!cx) return;
        const W = 256, H = 256;
        const th = this._theme || THEMES.mars;

        // CRT background + grid + scanlines (palette follows the theme).
        cx.fillStyle = th.screenBg;
        cx.fillRect(0, 0, W, H);
        cx.strokeStyle = th.screenGrid;
        cx.lineWidth = 1;
        for (let gx = 0; gx <= W; gx += 32) { cx.beginPath(); cx.moveTo(gx, 0); cx.lineTo(gx, H); cx.stroke(); }
        for (let gy = 0; gy <= H; gy += 32) { cx.beginPath(); cx.moveTo(0, gy); cx.lineTo(W, gy); cx.stroke(); }
        cx.fillStyle = "rgba(6,6,8,0.42)";
        for (let sy = 0; sy < H; sy += 4) cx.fillRect(0, sy, W, 1);

        // Wave color follows the expression on top of the theme palette.
        let halo = th.waveHalo, line = th.waveLine;
        if (expr === "sad") { halo = th.waveHaloDim; line = th.waveLineDim; }
        if (expr === "excited" || expr === "alert") { halo = th.waveHaloBright; line = th.waveLineBright; }

        const amp = 14 + 40 * level * (expr === "sad" ? 0.55 : 1);
        const speed = (expr === "sad" ? 0.6 : expr === "excited" || expr === "alert" ? 1.7 : 1.0);
        const pts = [];
        for (let x = 0; x <= W; x += 2) {
            // speechSynthesis gives no audio stream — synthesize a lively
            // waveform from layered sine waves driven by the speech level.
            const y = H / 2
                + Math.sin(x * 0.06 + t * 2.2 * speed) * amp * 0.8
                + Math.sin(x * 0.17 - t * 3.1 * speed) * amp * 0.35;
            pts.push([x, Math.max(6, Math.min(H - 6, y))]);
        }
        cx.lineJoin = "round";
        cx.strokeStyle = halo; cx.lineWidth = 6; this._polyline(pts);
        cx.strokeStyle = line; cx.lineWidth = 2.5; this._polyline(pts);
        this._screenTex.needsUpdate = true;
    }

    _polyline(pts) {
        const cx = this._screenCx;
        cx.beginPath();
        cx.moveTo(pts[0][0], pts[0][1]);
        for (let i = 1; i < pts.length; i++) cx.lineTo(pts[i][0], pts[i][1]);
        cx.stroke();
    }

    // ---------- procedural animation layer ----------

    _applyFrame(t, dt, lvl) {
        if (!this._bones || !Object.keys(this._bones).length) return;
        if (!this._cur) this._initExpressions();

        // R6: slower expression blending — no more sudden snapping when
        // the story switches mood; every transition glides.
        this._lerpExpr(Math.min(1, dt * 1.7));

        const rest = this._rest, bones = this._bones, cur = this._cur;

        // R6: the bob/sway phase is INTEGRATED over time instead of being
        // computed as sin(t * speed). The old formula made the whole body
        // whip around violently whenever an expression changed the speed
        // mid-flight (phase jump) — that was the aggressive shaking.
        if (this._bobPhase === undefined) this._bobPhase = 0;
        this._bobPhase += dt * 1.25 * cur.bobSpeed;
        const swayPhase = this._bobPhase * 0.55;

        const B = bones["Body"], R = rest["Body"];
        if (B) {
            const bob = Math.sin(this._bobPhase) * 0.032 * cur.bobAmp;
            B.position.set(R.pos.x, R.pos.y + bob, R.pos.z);
            B.rotation.x = R.rot.x + 0.018 * Math.sin(swayPhase * 0.7) * cur.antSway;
            B.rotation.z = R.rot.z + 0.02 * Math.sin(swayPhase * 0.5) * cur.antSway;
        }

        const A = [bones["Antenna_1"], bones["Antenna_2"], bones["Antenna_3"]];
        for (let i = 0; i < 3; i++) {
            const b = A[i];
            if (!b) continue;
            const r = rest[b.name];
            b.rotation.x = r.rot.x + cur.antPose[i * 2] + 0.038 * Math.sin(this._bobPhase * 1.6 + i * 0.9) * cur.antSway;
            b.rotation.z = r.rot.z + cur.antPose[i * 2 + 1] + 0.026 * Math.sin(this._bobPhase * 1.2 + i * 1.4) * cur.antSway;
        }

        const pulse = cur.glow * (0.94 + 0.05 * Math.sin(this._bobPhase * 1.8) + (this._speaking ? 0.22 * lvl : 0.03 * Math.sin(this._bobPhase * 0.9)));
        const G = bones["GlowRing"];
        if (G) G.scale.set(pulse, pulse, pulse);
        if (this._ringMat) this._ringMat.emissiveIntensity = 3.0 * pulse;
        if (this._glowLight) this._glowLight.intensity = 5.5 * (0.5 + 0.5 * pulse);

        // R6: softer, slower tip flicker — a gentle twinkle, not a strobe.
        const tipF = 1 + (this._speaking ? 0.18 * Math.abs(Math.sin(this._bobPhase * 3.4)) * Math.min(1, lvl * 2) : 0);
        const T = bones["TipLight"];
        if (T) T.scale.set(tipF, tipF, tipF);
        if (this._tipMat) this._tipMat.emissiveIntensity = 5.5 * tipF * tipF;

        const bl = this._blinkValue(dt);
        const L = bones["EyeL"], Rr = bones["EyeR"];
        if (L) { const s = rest["EyeL"].scl; L.scale.set(s.x * cur.eyeL[0], s.y * cur.eyeL[1] * bl, s.z * cur.eyeL[0]); }
        if (Rr) { const s2 = rest["EyeR"].scl; Rr.scale.set(s2.x * cur.eyeR[0], s2.y * cur.eyeR[1] * bl, s2.z * cur.eyeR[0]); }

        this._drawScreen(t, lvl, this._exprName);
    }

    // Simulated speech envelope (speechSynthesis exposes no audio stream).
    _simLevel(t) {
        if (!this._speaking) return 0;
        const env =
            (Math.sin(t * 6.8) * 0.5 + 0.5) * 0.5 +
            (Math.sin(t * 11.3 + 1.7) * 0.5 + 0.5) * 0.3 +
            (Math.sin(t * 2.2 + 0.4) * 0.5 + 0.5) * 0.25;
        const gate = 0.3 + 0.7 * (Math.sin(t * 3.1) * 0.5 + 0.5); // syllable gating
        return Math.min(1, env * gate * 1.5);
    }

    // ---------- render loop (runs only while the widget is visible) ----------

    _tick() {
        if (!this._visible || !this._renderer) { this._raf = null; return; }
        this._raf = requestAnimationFrame(() => this._tick());

        const dt = Math.min(0.05, this._clock.getDelta());
        const t = this._clock.elapsedTime;

        const lvl = this._simLevel(t);
        this._levelSm += (lvl - this._levelSm) * 0.3;

        if (this._mixer) this._mixer.update(dt);
        this._applyFrame(t, dt, this._levelSm);

        // Gentle camera sway keeps the character alive.
        this._camera.position.set(
            this._camBase.x + Math.sin(t * 0.28) * 0.05,
            this._camBase.y + Math.sin(t * 0.22 + 1.0) * 0.03,
            this._camBase.z
        );
        this._camera.lookAt(this._camTgt);

        this._renderer.render(this._scene, this._camera);
    }

    // ======================================================
    // SPEECH ENGINE (speechSynthesis + captions)
    // ======================================================

    _initSpeech() {
        if (!this._speechOK) {
            console.warn("[echo] speechSynthesis unavailable — captions-only mode.");
            return;
        }
        // Voice list may load asynchronously — retry until present.
        const tryRefresh = () => { this._refreshVoices(); };
        tryRefresh();
        if (!this._voice && speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.addEventListener("voiceschanged", tryRefresh, { once: false });
        }
        // A couple of delayed retries for browsers that populate voices late.
        setTimeout(tryRefresh, 400);
        setTimeout(tryRefresh, 1500);
    }

    // Rank available English voices: smooth, human-sounding female voices
    // (Microsoft Natural / Online "Aria", Google, Premium/Enhanced) first.
    _refreshVoices() {
        if (!this._speechOK || !window.speechSynthesis) return false;
        const all = speechSynthesis.getVoices() || [];
        if (!all.length) return false;

        const en = all.filter(v => /^en/i.test(v.lang || ""));
        const pool = en.length ? en : all;
        const female = /(aria|jenny|michelle|ava|allison|samantha|libby|sonia|emma|karen|moira|tessa|fiona|serena|zira|susan|catherine|kate|female)/i;

        const score = (v) => {
            let s = 0;
            const n = (v.name || "").toLowerCase();
            if (/natural|online/.test(n)) s += 60;
            if (/google/.test(n)) s += 48;
            if (/premium|enhanced/.test(n)) s += 32;
            if (female.test(n)) s += 40;
            const lang = (v.lang || "").toLowerCase().replace("_", "-");
            if (lang.startsWith("en-us")) s += 14;
            else if (lang.startsWith("en-gb")) s += 12;
            else if (/^en/.test(lang)) s += 8;
            if (v.localService) s += 3;
            if (v.default) s += 2;
            return s;
        };

        pool.sort((a, b) => score(b) - score(a));
        if (!this._voice || this._voice.voiceURI !== pool[0].voiceURI) {
            this._voice = pool[0];
            console.info("[echo] narration voice:", this._voice.name, `(${this._voice.lang})`);
        }
        return true;
    }

    // ---------- story control ----------

    show(vehicle) {
        this._vehicleId = vehicle.id;
        this._setTheme(vehicle.planet);
        this._el.classList.remove("hidden");
        this._titleEl.textContent = "THE STORY OF " + (vehicle.name || "THIS MACHINE").toUpperCase();
        this._visible = true;
        if (!this._raf) this._tick();

        clearTimeout(this._startTimer);
        this._stopAll(false);
        this._clearCaption();
        this._startTimer = setTimeout(() => this._startStory(vehicle.id), 1200);
    }

    hide() {
        this._el.classList.add("hidden");
        this._visible = false;
        clearTimeout(this._startTimer);
        this._stopAll(true);
        if (this._raf) { cancelAnimationFrame(this._raf); this._raf = null; }
    }

    replay() {
        if (!this._visible || !this._vehicleId) return;
        clearTimeout(this._startTimer);
        this._startStory(this._vehicleId);
    }

    setMuted(v) {
        this._muted = !!v;
        try { localStorage.setItem(LS_MUTE_KEY, this._muted ? "1" : "0"); } catch (e) { /* ignore */ }

        this._gen++; // invalidate pending speech callbacks
        if (this._muted) {
            this._cancelSpeech();
            // Keep the story going silently from the current segment.
            if (this._visible && this._speaking) this._runSilentSegment();
        } else {
            clearTimeout(this._muteTimer);
            // Resume narration from the current segment.
            if (this._visible && this._speaking) {
                const seg = this._segments[this._segIndex];
                if (seg) this._speakSegment(seg, this._gen);
                else this._nextSegment(this._gen);
            }
        }
        this._updateMuteUI();
    }

    // ---------- internals ----------

    _startStory(vehicleId) {
        const story = STORIES[vehicleId];
        if (!story) {
            console.warn("[echo] no story found for vehicle:", vehicleId);
            return;
        }
        this._refreshVoices(); // voices may have finished loading by now
        this._gen++;
        const gen = this._gen;
        this._segments = story;
        this._segIndex = 0;
        this._speaking = true;
        this._setExpression("curious");
        this._nextSegment(gen);
    }

    _nextSegment(gen) {
        if (gen !== this._gen) return;
        if (this._segIndex >= this._segments.length) {
            this._finishStory();
            return;
        }
        const seg = this._segments[this._segIndex];
        this._setExpression(seg.e || "neutral");
        this._pushCaption(seg.t);

        // Silent-caption mode when muted, when speech is unavailable, or
        // when the browser has no voices yet (prevents a flash-through of
        // the whole story in browsers without a real voice).
        if (this._muted || !this._speechOK || !this._voice) {
            this._runSilentSegment();
        } else {
            this._speakSegment(seg, gen);
        }
    }

    // Silent mode: captions advance on an estimated timer, character stays animated.
    _runSilentSegment() {
        clearTimeout(this._muteTimer);
        const seg = this._segments[this._segIndex];
        if (!seg) { this._finishStory(); return; }
        const words = seg.t.split(/\s+/).length;
        const ms = Math.min(11000, Math.max(1800, words * 340));
        const gen = this._gen;
        this._muteTimer = setTimeout(() => {
            if (gen !== this._gen) return;
            this._segIndex++;
            this._nextSegment(gen);
        }, ms);
    }

    _speakSegment(seg, gen) {
        if (gen !== this._gen) return;
        clearTimeout(this._uttWatchdog);
        try {
            const u = new SpeechSynthesisUtterance(seg.t);
            if (this._voice) { u.voice = this._voice; u.lang = this._voice.lang; }
            u.rate = 0.96;
            u.pitch = 1.0;
            u.volume = 1.0;

            let done = false;
            const advance = () => {
                if (done || gen !== this._gen) return;
                done = true;
                clearTimeout(this._uttWatchdog);
                this._segIndex++;
                this._nextSegment(gen);
            };
            u.onend = advance;
            u.onerror = (ev) => {
                // Hard failures switch us to captions-only mode.
                if (["not-allowed", "service-not-allowed", "audio-busy", "audio-hardware"].includes(ev.error)) {
                    this._speechOK = false;
                }
                advance();
            };
            // Watchdog: some browsers occasionally never fire onend.
            this._uttWatchdog = setTimeout(advance, Math.min(16000, Math.max(2600, seg.t.length * 110)));

            speechSynthesis.cancel(); // clear any stale queue, then speak
            speechSynthesis.speak(u);
        } catch (e) {
            console.warn("[echo] speech failed — falling back to captions.", e?.message);
            this._speechOK = false;
            this._runSilentSegment();
        }
    }

    _finishStory() {
        this._speaking = false;
        this._setExpression("happy");
        setTimeout(() => {
            if (!this._speaking) this._setExpression("neutral");
        }, 4000);
    }

    _cancelSpeech() {
        try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    }

    _stopAll(hideCaption) {
        this._gen++;
        clearTimeout(this._muteTimer);
        clearTimeout(this._uttWatchdog);
        this._cancelSpeech();
        this._segments = [];
        this._segIndex = 0;
        this._speaking = false;
        this._levelSm = 0;
        this._setExpression("neutral");
        if (hideCaption) this._clearCaption();
    }
}
