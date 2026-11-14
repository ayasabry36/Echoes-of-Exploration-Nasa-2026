// ========================================
// ECHOES OF EXPLORATION — CONFIGURATION (BUILD R11)
// ========================================
// R11: CLEAN VEHICLE VIEW — NO BUTTONS AT ALL + ECHO BACK UP IN THE MIDDLE.
// 1) VEHICLE VIEW: the RESET VIEW / ORBITS / LABELS buttons are now
//    HIDDEN COMPLETELY inside the vehicle experience (equipment on the
//    Moon/Mars surface) — nothing floats over the equipment and nothing
//    appears behind Echo. Exiting restores the layout you came from.
//    Home screen unchanged.
// 2) ECHO: inside the vehicle view she is raised back up and sits
//    VERTICALLY CENTERED on the screen (css/style.css R11 block).
// R10: GALLERY FRAMING + BUTTONS IN THE VEHICLE VIEW + PHOENIX ENFORCED.
// 1) GALLERY: every machine sits a bit HIGHER in the gallery frame
//    (CONFIG.gallery.baseLift) so nothing is cut by the bottom of the
//    frame — except Yutu 2, which sat the highest of all, so its own
//    galleryLift was LOWERED instead.
// 2) VEHICLE VIEW: the RESET VIEW / ORBITS / LABELS column now also
//    appears INSIDE the vehicle experience (equipment on the Moon/Mars
//    surface), no matter whether you came from the home screen or from
//    the exploration view. Home screen unchanged.
// 3) PHOENIX: kept upright BY CODE — pose storage bumped v4 → v5, every
//    pose saved by older builds is purged on startup, and all vehicle
//    GLB URLs are re-fetched with a build version (?v=R10) so a stale
//    cached Phoenix.glb can never come back flipped.
// R9: THE FLIPPED-EQUIPMENT FIX, DONE PROPERLY.
// Yutu 2 / Apollo 15 LRV / Phoenix ship as PRE-UPRIGHT GLB files now
// (the upright rotation is baked INTO the model files themselves), so
// the code must NOT rotate them again: the old `rot: [0, 90, -90]`
// values were REMOVED — that code rotation was rolling the already
// fixed models over, which is why they still looked flipped.
// The pose storage key was bumped to v4 so any pose saved by an older
// build can never override the corrected models either.
// R8: Apollo 15 / Yutu 2 / Phoenix yawed the full 90° CCW on top of the
// upright roll (and the pose storage was bumped to v3 so an old saved
// pose in the browser can NEVER override these values again).
// Per-vehicle GALLERY framing added: `galleryLift` raises/lowers a model
// in the gallery frame, `galleryScale` makes it bigger there.
// R7: gallery tuning per feedback — stars visible again (bigger, still
// far), cinematic top spotlight REMOVED, gallery models bigger.
// R6: gallery tuning (smaller far model, lower camera framing),
// re-measured upright rotations for Apollo 15 / Yutu 2 / Phoenix.
// R5: closer system layout, camera opens on the SUNLIT side, per-vehicle
// upright-pose key (`rot`), vehicle gallery settings, zoom limits.
// All celestial bodies + all robotic vehicles (real landing site coordinates).

export const CONFIG = {

    // Build marker — must match window.ECHOES_BUILD in index.html.
    // A warning banner appears if the browser is running an old config.js.
    build: "R11",

    // ----------------------------------------
    // CELESTIAL BODIES
    // ----------------------------------------
    models: {

        sun: {
            name: "Sun",
            path: "./Data/Sun/Sun_1_1391000.glb",
            position: [0, 0, 0],
            visualRadius: 4.5,
            color: 0xffb45c,
            type: "G-type main-sequence star",
            subtitle: "The star at the center of our solar system",
            description:
                "The Sun is the star at the center of our solar system. Its gravity holds the planetary system together, and its energy makes life on Earth possible.",
            surface: false,
            hasVehicles: false
        },

        earth: {
            name: "Earth",
            path: "./Data/Earth/Earth_1_12756.glb",
            // R5: the whole system sits closer together now.
            position: [12.5, 0, 0],
            visualRadius: 1.8,
            color: 0x4d9fff,
            type: "Terrestrial planet",
            subtitle: "Our home world",
            description:
                "Earth is the only world known to support life. Its oceans, atmosphere and active geology make it a remarkable place in our solar system.",
            surface: true,
            hasVehicles: false
        },

        moon: {
            name: "Moon",
            path: "./Data/Moon/Moon 3D/moon.glb",
            position: [15.7, 0, 0],
            visualRadius: 0.75,
            color: 0xb7c5d8,
            type: "Natural satellite",
            subtitle: "Earth's natural companion",
            description:
                "Earth's Moon preserves a record of ancient impacts and exploration. Human and robotic missions have left scientific instruments and hardware across its surface.",
            surface: true,
            hasVehicles: true
        },

        mars: {
            name: "Mars",
            path: "./Data/Mars/Mars 3D/24881_Mars_1_6792.glb",
            position: [21.5, 0, 0],
            visualRadius: 1.35,
            color: 0xe17b55,
            type: "Terrestrial planet",
            subtitle: "The red planet",
            description:
                "Mars is a cold desert world with ancient river valleys, volcanoes and polar ice. Robotic explorers have investigated its geology and searched for signs of past habitability.",
            surface: true,
            hasVehicles: true
        }

    },

    // ----------------------------------------
    // ROBOTIC VEHICLES
    // ----------------------------------------
    // Each vehicle is placed at its real landing site coordinates
    // (latitude in degrees, longitude in degrees east, 0..360).
    // visualRadius sets how large the model appears when zoomed in.
    //
    // R10 NOTE ON POSES: Yutu 2, Apollo 15 LRV and Phoenix GLB files are
    // PRE-UPRIGHT (fixed inside the model files), so they need NO `rot`
    // shift. Phoenix carries an explicit rot: [0, 0, 0] below so its
    // upright pose is pinned in the config and R always resets to it.
    // main.js also PURGES every pose saved by older builds (storage key
    // bumped v4 → v5) and re-fetches the GLBs with ?v=R10, so neither an
    // old saved pose nor a stale cached model file can flip Phoenix again.
    // If a vehicle ever needs a manual fix, the Q/E/Z/C keys inside its
    // view still work and R resets to the pose below.

    vehicles: [

        // ---- MARS ----
        {
            id: "curiosity",
            name: "Curiosity Rover",
            planet: "mars",
            path: "./Data/Mars/Curiosity/Curiosity.glb",
            image: "./Data/Mars/Curiosity/imgs/1.jpg",
            landingImage: "./Data/Mars/Curiosity/imgs/landing.png",
            lat: -4.5895,
            lon: 137.4417,
            site: "Gale Crater",
            agency: "NASA / JPL",
            type: "Rover",
            launchYear: 2011,
            landingYear: 2012,
            status: "Active",
            description:
                "Car-sized nuclear-powered rover investigating whether Mars could have supported microbial life. Climbing the layers of Mount Sharp to read billions of years of Martian history.",
            sols: 4400,
            distanceKm: 32.1,
            temperatureC: -60,
            visualRadius: 0.14,
            audioProfile: "rover"
        },
        {
            id: "perseverance",
            name: "Perseverance Rover",
            planet: "mars",
            path: "./Data/Mars/Perseverance/Perseverance.glb",
            image: "./Data/Mars/Perseverance/imgs/1.jpg",
            landingImage: "./Data/Mars/Perseverance/imgs/landing.jpg",
            lat: 18.4447,
            lon: 77.4508,
            site: "Jezero Crater",
            agency: "NASA / JPL",
            type: "Rover",
            launchYear: 2020,
            landingYear: 2021,
            status: "Active",
            description:
                "Searching for signs of ancient microbial life in an old river delta. Collecting rock cores for a future sample-return mission. Carries the Ingenuity helicopter as a technology demo.",
            sols: 1500,
            distanceKm: 28.5,
            temperatureC: -70,
            visualRadius: 0.15,
            audioProfile: "rover"
        },
        {
            id: "ingenuity",
            name: "Ingenuity Helicopter",
            planet: "mars",
            path: "./Data/Mars/Ingenuity/Ingenuity.glb",
            image: "./Data/Mars/Ingenuity/imgs/1.jpg",
            landingImage: "./Data/Mars/Ingenuity/imgs/landing.jpg",
            lat: 18.4487,
            lon: 77.4508,
            site: "Jezero Crater",
            agency: "NASA / JPL",
            type: "Helicopter",
            launchYear: 2020,
            landingYear: 2021,
            status: "Mission Ended",
            description:
                "First aircraft to achieve powered, controlled flight on another planet. Completed 72 flights before rotor damage ended operations. Proved aerial exploration is possible on Mars.",
            sols: 1075,
            distanceKm: 17,
            temperatureC: -78,
            visualRadius: 0.08,
            audioProfile: "rotor",
            // R8 GALLERY: the helicopter reads small next to the rovers —
            // display it bigger in the gallery frame.
            galleryScale: 1.38
        },
        {
            id: "insight",
            name: "InSight Lander",
            planet: "mars",
            path: "./Data/Mars/InSight/InSight.glb",
            image: "./Data/Mars/InSight/imgs/1.jpg",
            landingImage: "./Data/Mars/InSight/imgs/landing.jpg",
            lat: 4.5024,
            lon: 135.6234,
            site: "Elysium Planitia",
            agency: "NASA / JPL",
            type: "Lander",
            launchYear: 2018,
            landingYear: 2018,
            status: "Mission Ended",
            description:
                "Studied Mars's deep interior with a seismometer and a self-hammering heat probe. Detected over 1,300 marsquakes, revealing the planet's core, mantle and crust structure.",
            sols: 1460,
            distanceKm: 0,
            temperatureC: -85,
            visualRadius: 0.13,
            audioProfile: "lander",
            // R8 GALLERY: a bit bigger and a bit higher in the gallery.
            galleryScale: 1.22,
            galleryLift: 0.14
        },
        {
            id: "phoenix",
            name: "Phoenix Lander",
            planet: "mars",
            path: "./Data/Mars/Phoenix/Phoenix.glb",
            image: "./Data/Mars/Phoenix/imgs/1.jpg",
            landingImage: "./Data/Mars/Phoenix/imgs/landing.jpg",
            lat: 68.2188,
            lon: 234.2508,
            site: "Vastitas Borealis",
            agency: "NASA / JPL",
            type: "Lander",
            launchYear: 2007,
            landingYear: 2008,
            status: "Mission Ended",
            // R10 UPRIGHT ENFORCED: Phoenix.glb is the re-exported
            // PRE-UPRIGHT file (verified standing on its legs), so the
            // code pose is pinned to [0, 0, 0] — no rotation, ever.
            // R10 also purges old saved poses (storage v5) and re-fetches
            // this GLB with ?v=R10, so a stale cached file or an old
            // manual Q/E/Z/C pose can NOT flip it again.
            // Inside the vehicle view Q/E (roll) + Z/C (pitch) still allow
            // manual 90° fixes; R resets to this pose.
            rot: [0, 0, 0],
            // R8 GALLERY: lifted a little higher in the gallery frame.
            galleryLift: 0.14,
            description:
                "Touched down in the northern arctic plains to study the history of water and habitability. Confirmed water ice beneath the surface and observed falling snow.",
            sols: 157,
            distanceKm: 0,
            temperatureC: -76,
            visualRadius: 0.12,
            audioProfile: "lander"
        },
        {
            id: "opportunity",
            name: "Opportunity Rover",
            planet: "mars",
            path: "./Data/Mars/Opportunity/Opportunity.glb",
            image: "./Data/Mars/Opportunity/imgs/1.png",
            landingImage: "./Data/Mars/Opportunity/imgs/landing.jpg",
            lat: -1.9462,
            lon: 354.4734,
            site: "Meridiani Planum",
            agency: "NASA / JPL",
            type: "Rover",
            launchYear: 2003,
            landingYear: 2004,
            status: "Mission Ended",
            description:
                "Twin of the Spirit rover (MER-A). Designed for 90 sols, it operated for over 14 years and drove 45 km — a record for off-world driving. Found evidence that Mars once had wet conditions suitable for life.",
            sols: 5111,
            distanceKm: 45.16,
            temperatureC: -50,
            visualRadius: 0.13,
            audioProfile: "rover"
        },
        {
            id: "viking1",
            name: "Viking 1 Lander",
            planet: "mars",
            path: "./Data/Mars/Viking1/Viking1.glb",
            image: "./Data/Mars/Viking1/imgs/1.jpg",
            landingImage: "./Data/Mars/Viking1/imgs/landing.jpg",
            lat: 22.697,
            lon: 311.797,
            site: "Chryse Planitia",
            agency: "NASA / JPL",
            type: "Lander",
            launchYear: 1975,
            landingYear: 1976,
            status: "Mission Ended",
            description:
                "First spacecraft to successfully land on Mars and perform its mission. Returned the first close-up images of the Martian surface and ran biology experiments searching for life.",
            sols: 2245,
            distanceKm: 0,
            temperatureC: -63,
            visualRadius: 0.12,
            audioProfile: "lander"
        },
        {
            id: "pathfinder",
            name: "Mars Pathfinder",
            planet: "mars",
            path: "./Data/Mars/Mars Pathfinder/MarsPathfinder_Lander.glb",
            image: "./Data/Mars/Mars Pathfinder/imgs/1.png",
            landingImage: "./Data/Mars/Mars Pathfinder/imgs/landing.jpg",
            lat: 19.1282,
            lon: 326.7760,
            site: "Ares Vallis",
            agency: "NASA / JPL",
            type: "Lander",
            launchYear: 1996,
            landingYear: 1997,
            status: "Mission Ended",
            description:
                "Delivered NASA's first rover, Sojourner, to an ancient outwash plain. The 1997 mission proved the airbag landing technique, returned over 16,000 images and ran the first chemical analyses of Martian rocks.",
            sols: 83,
            distanceKm: 0.1,
            temperatureC: -60,
            visualRadius: 0.12,
            audioProfile: "lander"
        },
        {
            id: "mars3",
            name: "Mars 3 Lander",
            planet: "mars",
            path: "./Data/Mars/mars3_lander/mars3_lander.glb",
            image: "./Data/Mars/mars3_lander/imgs/1.jpg",
            landingImage: "./Data/Mars/mars3_lander/imgs/landing.jpg",
            lat: -45.0,
            lon: 202.0,
            site: "Ptolemaeus Crater",
            agency: "USSR",
            type: "Lander",
            launchYear: 1971,
            landingYear: 1971,
            status: "Mission Ended",
            description:
                "The first spacecraft to achieve a soft landing on Mars. It transmitted for only about 15 seconds before falling silent, but it still delivered the first data ever returned from the Martian surface.",
            sols: 0,
            distanceKm: 0,
            temperatureC: -70,
            visualRadius: 0.10,
            audioProfile: "lander"
        },

        // ---- MOON ----
        {
            id: "apollo11",
            name: "Apollo Lunar Module",
            planet: "moon",
            path: "./Data/Moon/Apollo 11/Apollo 11.glb",
            image: "./Data/Moon/Apollo 11/imgs/1.jpg",
            landingImage: "./Data/Moon/Apollo 11/imgs/landing.png",
            lat: 0.67416,
            lon: 23.47314,
            site: "Mare Tranquillitatis",
            agency: "NASA",
            type: "Crewed Lander",
            launchYear: 1969,
            landingYear: 1969,
            status: "Mission Ended",
            description:
                "The 'Eagle' lunar module carried Armstrong and Aldrin to the first human landing on another world. 'Tranquility Base here. The Eagle has landed.'",
            sols: 0,
            distanceKm: 0,
            temperatureC: 100,
            visualRadius: 0.18,
            audioProfile: "apollo"
        },
        {
            id: "lunokhod1",
            name: "Lunokhod 1",
            planet: "moon",
            path: "./Data/Moon/Lunokhod 1/lunokhod_1.glb",
            image: "./Data/Moon/Lunokhod 1/imgs/1.jpg",
            landingImage: "./Data/Moon/Lunokhod 1/imgs/landing.png",
            lat: 38.326,
            lon: 335.372,
            site: "Mare Imbrium",
            agency: "USSR",
            type: "Rover",
            launchYear: 1970,
            landingYear: 1970,
            status: "Mission Ended",
            description:
                "First successful rover on another world. Operated for 11 months, drove 10.5 km, returned over 20,000 photos and conducted soil tests. Remote-controlled by Soviet operators on Earth.",
            sols: 0,
            distanceKm: 10.54,
            temperatureC: 120,
            visualRadius: 0.10,
            audioProfile: "rover"
        },
        {
            id: "pragyan",
            name: "Pragyan Rover",
            planet: "moon",
            path: "./Data/Moon/Pragyan/Pragyan.glb",
            image: "./Data/Moon/Pragyan/imgs/1.jpg",
            landingImage: "./Data/Moon/Pragyan/imgs/landing.png",
            lat: -69.3736,
            lon: 32.3178,
            site: "Lunar South Polar Region",
            agency: "ISRO",
            type: "Rover",
            launchYear: 2023,
            landingYear: 2023,
            status: "Mission Ended",
            description:
                "Part of India's Chandrayaan-3 mission. First vehicle to operate near the lunar south pole. Confirmed sulphur, iron and other elements in the polar soil before the lunar night ended its mission.",
            sols: 0,
            distanceKm: 0.103,
            temperatureC: -80,
            visualRadius: 0.10,
            audioProfile: "rover"
        },
        {
            id: "slim",
            name: "SLIM Lander",
            planet: "moon",
            path: "./Data/Moon/SLIM/SLIM.glb",
            image: "./Data/Moon/SLIM/imgs/1.png",
            landingImage: "./Data/Moon/SLIM/imgs/landing.png",
            lat: -13.3118,
            lon: 25.2316,
            site: "Shioli Crater",
            agency: "JAXA",
            type: "Lander",
            launchYear: 2023,
            landingYear: 2024,
            status: "Mission Ended",
            description:
                "Japan's first lunar lander. Demonstrated pinpoint landing technology, touching down within 100 meters of its target. Operated upside-down due to an engine issue but still returned science data.",
            sols: 0,
            distanceKm: 0,
            temperatureC: 100,
            visualRadius: 0.10,
            audioProfile: "lander",
            // R8 GALLERY: lifted a little higher in the gallery frame.
            galleryLift: 0.14
        },
        {
            id: "apollo15",
            name: "Apollo 15 Lunar Rover",
            planet: "moon",
            path: "./Data/Moon/Apollo 15/apollo_lrv.glb",
            image: "./Data/Moon/Apollo 15/imgs/1.jpg",
            landingImage: "./Data/Moon/Apollo 15/imgs/landing.jpg",
            lat: 26.1322,
            lon: 3.6339,
            site: "Hadley-Apennine",
            agency: "NASA",
            type: "Crewed Rover",
            launchYear: 1971,
            landingYear: 1971,
            status: "Mission Ended",
            // R9 UPRIGHT FIX: apollo_lrv.glb is pre-upright now — NO code
            // rotation anymore (the old rot: [0, 90, -90] rolled the fixed
            // model over, so it still looked flipped in R8).
            // R8 GALLERY: lifted a little higher in the gallery frame.
            galleryLift: 0.14,
            description:
                "The first crewed rover driven on another world. Astronauts David Scott and James Irwin drove it on three traverses around Hadley Rille and the Apennine front, covering 27.8 km and returning about 77 kg of lunar samples.",
            sols: 0,
            distanceKm: 27.8,
            temperatureC: 100,
            visualRadius: 0.12,
            audioProfile: "apollo"
        },
        {
            id: "blueghost",
            name: "Blue Ghost M1",
            planet: "moon",
            path: "./Data/Moon/Blue Ghost M1/Blue_Ghost_Mission_1.glb",
            image: "./Data/Moon/Blue Ghost M1/imgs/1.png",
            landingImage: "./Data/Moon/Blue Ghost M1/imgs/landing.png",
            lat: 18.5623,
            lon: 61.8103,
            site: "Mare Crisium",
            agency: "Firefly Aerospace",
            type: "Lander",
            launchYear: 2025,
            landingYear: 2025,
            status: "Mission Ended",
            description:
                "Firefly Aerospace's first lunar lander, flying ten NASA instruments under the CLPS program. It landed safely near Mons Latreille, operated through a full lunar day and captured high-definition footage of a lunar sunset.",
            sols: 0,
            distanceKm: 0,
            temperatureC: 100,
            visualRadius: 0.12,
            audioProfile: "lander"
        },
        {
            id: "change6",
            name: "Chang'e 6 Lander",
            planet: "moon",
            path: "./Data/Moon/Change 6 Lander/ChangE6_Lander.glb",
            image: "./Data/Moon/Change 6 Lander/imgs/1.jpeg",
            landingImage: "./Data/Moon/Change 6 Lander/imgs/landing.png",
            lat: -41.6251,
            lon: 206.0224,
            site: "Apollo Crater",
            agency: "CNSA",
            type: "Sample Return Lander",
            launchYear: 2024,
            landingYear: 2024,
            status: "Mission Ended",
            description:
                "The first mission to return samples from the far side of the Moon. It touched down inside the Apollo crater on the South Pole-Aitken basin floor, collected about 1,935 grams of soil and brought it back to Earth in June 2024.",
            sols: 0,
            distanceKm: 0,
            temperatureC: 80,
            visualRadius: 0.14,
            audioProfile: "lander"
        },
        {
            id: "odysseus",
            name: "Odysseus (IM-1)",
            planet: "moon",
            path: "./Data/Moon/Odysseus nova/Odysseus_Athena.glb",
            image: "./Data/Moon/Odysseus nova/imgs/1.jpg",
            landingImage: "./Data/Moon/Odysseus nova/imgs/landing.jpg",
            lat: -80.13,
            lon: 1.44,
            site: "Malapert-A Region",
            agency: "Intuitive Machines",
            type: "Lander",
            launchYear: 2024,
            landingYear: 2024,
            status: "Mission Ended",
            description:
                "The first commercial spacecraft to soft-land on the Moon, and the first U.S. landing since Apollo 17. It came down on its side near the lunar south pole but still returned science data and images for about a week.",
            sols: 0,
            distanceKm: 0,
            temperatureC: -90,
            visualRadius: 0.14,
            audioProfile: "lander",
            // R8 GALLERY: sat a little lower in the gallery frame.
            galleryLift: -0.14
        },
        {
            id: "surveyor3",
            name: "Surveyor 3",
            planet: "moon",
            path: "./Data/Moon/Surveyor 3/surveyor_lander.glb",
            image: "./Data/Moon/Surveyor 3/imgs/1.jpg",
            landingImage: "./Data/Moon/Surveyor 3/imgs/landing.jpg",
            lat: -2.9460,
            lon: 336.6559,
            site: "Oceanus Procellarum",
            agency: "NASA / JPL",
            type: "Lander",
            launchYear: 1967,
            landingYear: 1967,
            status: "Mission Ended",
            description:
                "Soft-landed in Oceanus Procellarum after an unplanned bounce caused by late engine cutoff. Its robotic arm dug the first trench on the Moon, and Apollo 12 astronauts landed nearby in 1969 and returned parts of it to Earth.",
            sols: 0,
            distanceKm: 0,
            temperatureC: 100,
            visualRadius: 0.10,
            audioProfile: "lander"
        },
        {
            id: "yutu2",
            name: "Yutu 2 Rover",
            planet: "moon",
            path: "./Data/Moon/Yutu 2/yutu.glb",
            image: "./Data/Moon/Yutu 2/imgs/1.jpg",
            landingImage: "./Data/Moon/Yutu 2/imgs/landing.png",
            lat: -45.4642,
            lon: 177.6013,
            site: "Von Karman Crater",
            agency: "CNSA",
            type: "Rover",
            launchYear: 2018,
            landingYear: 2019,
            status: "Mission Ended",
            // R9 UPRIGHT FIX: yutu.glb is pre-upright now — NO code
            // rotation anymore (the old rot: [0, 90, -90] rolled the fixed
            // model over, so it still looked flipped in R8).
            // R10 GALLERY: Yutu 2 sat the HIGHEST of the whole fleet —
            // per feedback it is LOWERED a bit here while every other
            // machine is raised via CONFIG.gallery.baseLift.
            galleryLift: -0.10,
            description:
                "The Chang'e 4 rover and the first vehicle ever to explore the far side of the Moon. It worked for more than five years in Von Karman crater, driving over 1.6 km and studying the shallow subsurface of the region.",
            sols: 0,
            distanceKm: 1.61,
            temperatureC: 120,
            visualRadius: 0.10,
            audioProfile: "rover"
        }

    ],

    // ----------------------------------------
    // SCENE & CAMERA
    // ----------------------------------------
    scene: {
        background: 0x030711,
        starCount: 6500,
        dustCount: 800
    },

    camera: {
        fov: 48,
        near: 0.05,
        far: 2500,
        // R5: the default view now looks at the system from the SUNLIT
        // side (same side as the sun relative to the planets), so planets
        // never open on their dark face. Same for BEGIN EXPLORE.
        initialPosition: [-27, 15, 41],
        beginPosition: [-18, 9, 29]
    },

    controls: {
        minDistance: 2.5,
        maxDistance: 120,
        damping: 0.075
    },

    // ----------------------------------------
    // INTRO ORBIT (calm cinematic before user begins)
    // ----------------------------------------
    // R5: instead of circling the whole system (which crosses the dark
    // side), the intro camera gently SWAYS around the sunlit angle.
    intro: {
        swaySpeed: 0.13,
        swayAmp: 0.42,
        autoOrbitRadius: 47,
        autoOrbitHeight: 15,
        dustFlow: true
    },

    // ----------------------------------------
    // VEHICLE GALLERY (R5/R6/R7/R8)
    // ----------------------------------------
    // < vehicle > browser: every model is normalized to modelRadius,
    // floating in the same star field as the solar system view.
    // R7: models bigger again (1.0) — the fleet reads clearly, still
    // sitting low with clear air around it.
    // R8: per-vehicle fine-tuning via `galleryLift` (world units up/down
    // in the frame) and `galleryScale` (size multiplier) on each vehicle.
    // R10: baseLift RAISES the whole fleet a bit in the frame (nothing
    // gets cut at the bottom anymore); per-vehicle galleryLift still
    // applies on top of it (Yutu 2 uses it to sit lower).
    gallery: {
        modelRadius: 1.0,
        cameraDistance: 4.5,
        spinSpeed: 0.26,
        baseLift: 0.14
    },

    // ----------------------------------------
    // HUD OPTIONS
    // ----------------------------------------
    hud: {
        missionClockStart: "1969-07-20T20:17:40Z" // Apollo 11 landing, used as T=0 for "mission years"
    }

};

// Watchdog handshake — index.html checks this after 7 seconds and shows
// a "replace the files + Ctrl+F5" banner if the loaded config.js is an
// old cached copy (its marker will not match window.ECHOES_BUILD).
window.ECHOES_CONFIG_BUILD = CONFIG.build;
