/**
 * 3D LUNAR OFFROAD CITY & MOUNTAIN EXPERIENCE PORTFOLIO GAME
 * Built with Three.js (WebGL) + Web Audio API
 * Author: Sami Khan
 */

// ==========================================================================
// 1. 6-CITY MAP & RESUME MAPPING DATA
// ==========================================================================
const STATIONS_DATA = {
    city_1_hub: {
        category: "CITY 1: THE CENTRAL HUB",
        title: "City Hall (About Me & Contact)",
        subtitle: "The Glowing Epicenter & Holographic Plaza",
        desc: "The central skyscraper and identity plaza housing Sami Khan's core profile as a Computer Science Engineering student focused on AI, Data Science, and Software Development.",
        bullets: [
            "Core Focus: B.Tech Computer Science Engineering student at VIT Bhopal specializing in AI, Machine Learning models, Computer Vision, and scalable Web Architecture.",
            "Contact Billboard Phone: 7505021350",
            "Contact Billboard Email: ksami6978@gmail.com",
            "Location: Etawah, Uttar Pradesh | VIT Bhopal Campus",
            "Direct Comms Channels: Email, LinkedIn, GitHub, and Interactive 3D Portfolio."
        ],
        links: [
            { text: "Email Sami", icon: "fas fa-envelope", url: "mailto:ksami6978@gmail.com" },
            { text: "LinkedIn Profile", icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/itssamikhan" },
            { text: "GitHub Profile", icon: "fab fa-github", url: "https://github.com/its-SamiKhan" },
            { text: "Call Phone", icon: "fas fa-phone", url: "tel:7505021350" }
        ]
    },
    city_2_academic: {
        category: "CITY 2: ACADEMIC DISTRICT",
        title: "The Academic District (Education)",
        subtitle: "VIT Bhopal Campus & Gyan Sthali Schooling",
        desc: "Structured university campus environment featuring the main academic building surrounded by foundational school modules.",
        bullets: [
            "Main University Campus: B-Tech in Computer Science and Technology at Vellore Institute of Technology (VIT), Bhopal Campus (2023 - Present) | CGPA: 8.43",
            "Senior Secondary School Module (2022): Gyan Sthali Residential School (CBSE) | 78%",
            "Secondary School Module (2020): Gyan Sthali Residential School (CBSE) | 91.2%",
            "Core Subjects: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, Machine Learning."
        ],
        links: [
            { text: "VIT Bhopal Campus Official", icon: "fas fa-graduation-cap", url: "https://vitbhopal.ac.in" }
        ]
    },
    city_3_techpark: {
        category: "CITY 3: INDUSTRIAL TECH PARK",
        title: "The Industrial Tech Park (Skills Toolkit)",
        subtitle: "Manufacturing Plants & Data Processing Cores",
        desc: "Grid of specialized manufacturing sectors powering Sami Khan's technical engineering and soft skills toolkit.",
        bullets: [
            "Core Logic Plant: Java, Python, C, C++, SQL, Data Structures & Algorithms (DSA), OOPs, and DBMS.",
            "Frontend Design Studio: HTML5, CSS3, JavaScript (ES6+), Responsive UI/UX Design, and WebGL.",
            "AI/Vision Data Center: Machine Learning, YOLO Model, OpenCV, NumPy, Pandas, and TensorFlow.",
            "Management Office: Problem-solving, Analytical Thinking, Team Collaboration, and Frontend Leadership."
        ],
        links: [
            { text: "View GitHub Repositories", icon: "fab fa-github", url: "https://github.com/its-SamiKhan" }
        ]
    },
    city_4_experience: {
        category: "CITY 4: MOUNTAIN PEAK (EXPERIENCE)",
        title: "Corporate & Aerospace Sector",
        subtitle: "High Mountain Plateau • The AI Signal & India Space Lab",
        desc: "Perched high on the northern mountain summit overlooking the lunar continent, featuring a corporate high-rise and specialized spaceport.",
        bullets: [
            "The AI Signal Tower (June–Sept 2026): AI Full Stack Developer Intern & Frontend Lead. Led frontend architecture and UI design across 2 production web apps.",
            "India Space Lab Port (Feb–Mar 2026): Winter Intern (Technical Training Program). Worked on drone technology, CanSat/CubeSat satellite systems, and OpenRocket flight simulations.",
            "Aerospace Highlight: Designed and simulated high-altitude rocket flight stability, trajectory metrics, and aerodynamic parameters."
        ],
        links: [
            { text: "India Space Lab Folder", icon: "fas fa-folder-open", url: "https://drive.google.com/drive/folders/1FbdC63xGnWewDU1hpxzvVM1ROMQG4wkl?usp=sharing" },
            { text: "The AI Signal Folder", icon: "fas fa-folder-open", url: "https://drive.google.com/drive/folders/1ixVTESqwE7jGZkhi-AEZMTAxFQzAUjCa?usp=sharing" },
            { text: "Official ISL Certificate", icon: "fas fa-certificate", url: "../Images/ISL_Certificate.png" }
        ]
    },
    city_5_rnd: {
        category: "CITY 5: R&D DISTRICT",
        title: "Innovation & R&D District (Projects)",
        subtitle: "Futuristic Research Domes & Software Solutions",
        desc: "A cluster of four specialized research domes housing major production software systems.",
        bullets: [
            "Health & Security Dome: Hand Hygiene Portal — Native PWA for WHO clinical audits using Supabase, OAuth, REST APIs, and GPS tracking.",
            "Data Archival Center: College Discovery Platform — Search and compare Indian universities side-by-side (Next.js, React, Tailwind, PostgreSQL).",
            "Cyber Defense Grid: SecurNet — Real-time DDoS attack detection in Software-Defined Networks using Deep Learning & Python.",
            "Surveillance Post: Footfall Tracker & Smart Attendance — Real-time traffic density heatmaps & facial recognition via YOLO, OpenCV, and Pandas.",
            "Arcade Module: Honeywell Eco Loop (Sustainable circular economy) & Buzz n' Play (Retro gaming hub)."
        ],
        links: [
            { text: "SecurNet Demo", icon: "fas fa-play-circle", url: "https://drive.google.com/file/d/1nGNgf3wkwDgLCScQYzqnBBQ7Wzws5P6D/view?usp=sharing" },
            { text: "Footfall Tracker Demo", icon: "fas fa-play-circle", url: "https://drive.google.com/file/d/1nqTAGe4ZUuVEfL-Zfgz_vKFU6F07WPfJ/view?usp=sharing" },
            { text: "Honeywell Eco Loop Demo", icon: "fas fa-play-circle", url: "https://drive.google.com/file/d/1zNfTXd6ydpAj4GZm4kKVPIf26n7iUfr5/view?usp=sharing" },
            { text: "College Discovery Demo", icon: "fas fa-play-circle", url: "https://drive.google.com/file/d/1tKo9rcgyCW_kzaavP_d_llD9SnBDj0FJ/view?usp=sharing" },
            { text: "Play Buzz n' Play Live", icon: "fas fa-gamepad", url: "https://buzz-n-play.netlify.app" }
        ]
    },
    city_6_certifications: {
        category: "CITY 6: CERTIFICATION ARCHIVE",
        title: "The Certification Archive (Credentials)",
        subtitle: "Glowing Digital Library & Achievement Vault",
        desc: "Digital vault storing verified certificates, technical badges, and extra credentials.",
        bullets: [
            "Google Cloud Generative AI Certificate: Generative AI fundamentals and model prompt engineering.",
            "IBM AI Engineering (Coursera): Deep Learning, Neural Networks, and AI pipeline deployment.",
            "NPTEL Certifications: Machine Learning & Marketing Analytics.",
            "Coursera Credentials: Bits and Bytes Networking, C for Beginners, Python Essentials."
        ],
        links: [
            { text: "View Credentials on LinkedIn", icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/itssamikhan" }
        ]
    }
};

// ==========================================================================
// 2. WORLD CONSTANTS, COLLIDERS & VEHICLE STATE
// ==========================================================================
let scene, camera, renderer, clock;
let sunLight = null;
let rover, wheels = [], wheelPivots = [], shocks = [], controlArms = [];
let roverSpotLights = [], headlightCones = [], thrusterFlames = [];
let rearLightMat = null;
let stationBeacons = [];
let rotatingElements = [];
let pulsingPads = [];
let clickableTargets = [];
let keys = {};
let activeStationNear = null;

// Interactive HUD, Waypoint, Camera & Exploration State
let isModalOpen = false;
let currentModalStationId = null;
let isSectorDrawerOpen = false;
let activeWaypointId = null;
let radarSweepAngle = 0;
let lastSpeedText = '';
let lastZoneId = '';
let lastRadarStatus = '';
const visitedStations = new Set();

const CAMERA_MODES = ['CHASE', 'CLOSE', 'DRONE'];
let cameraModeIndex = 0;
let headlightsEnabled = true;

const cameraOrbit = {
    dragging: false,
    moved: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastY: 0,
    yawOffset: 0,
    pitchOffset: 0,
    zoom: 1.0,
    idleTimer: 0
};

const hudRefs = {};

// Dust particle pool
const dustParticles = [];
let dustTimer = 0;

// Audio Synthesizer State
let audioCtx = null;
let engineOsc = null;
let engineGain = null;
let soundEnabled = true;

// City Layout & Ground Pad Heights (Ensures every city rests 100% flush)
const CITIES_CONFIG = [
    { id: 'city_1_hub', name: 'City 1: City Hall (Central Hub)', short: 'CENTRAL HUB', x: 0, z: 0, color: 0x00f0ff, hex: '#00f0ff', type: 'city_hall', radius: 95, padH: 0.0 },
    { id: 'city_2_academic', name: 'City 2: Academic District', short: 'ACADEMIC DIST', x: 300, z: 260, color: 0xffb700, hex: '#ffb700', type: 'university', radius: 90, padH: 3.5 },
    { id: 'city_3_techpark', name: 'City 3: Industrial Tech Park', short: 'TECH PARK', x: 420, z: -100, color: 0x4bb76e, hex: '#4bb76e', type: 'tech_park', radius: 90, padH: 2.0 },
    { id: 'city_4_experience', name: 'City 4: Mountain Experience Peak', short: 'MOUNTAIN PEAK', x: 0, z: -480, color: 0xef4444, hex: '#ef4444', type: 'mountain_experience', radius: 95, padH: 40.0 },
    { id: 'city_5_rnd', name: 'City 5: Innovation R&D District', short: 'R&D DISTRICT', x: -420, z: -100, color: 0x38bdf8, hex: '#38bdf8', type: 'rnd_domes', radius: 90, padH: 2.0 },
    { id: 'city_6_certifications', name: 'City 6: Certification Archive', short: 'CERT ARCHIVE', x: -300, z: 260, color: 0xb74b9f, hex: '#b74b9f', type: 'cert_vault', radius: 90, padH: 3.5 }
];

// Real Impact Crater Coordinates across 1600x1600 Map (Outside City Pads)
const LUNAR_CRATERS = [
    { x: -165, z: -125, radius: 44, depth: 7.5 },
    { x: 185, z: 155, radius: 48, depth: 8.0 },
    { x: -310, z: 120, radius: 38, depth: 6.0 },
    { x: 260, z: -260, radius: 55, depth: 9.0 },
    { x: -430, z: -340, radius: 46, depth: 6.8 },
    { x: 470, z: 310, radius: 42, depth: 6.2 },
    { x: 145, z: -165, radius: 36, depth: 5.5 }
];

const gameColliders = {
    circles: [],     // { x, z, radius }
    boxes: [],       // { x, z, hw, hd }
    cityBorders: []  // { x, z, radius, gates: [] }
};

// Delta-Time Normalized Physics State (speeds in world-units / second)
const vehicle = {
    x: 0,
    z: 45,
    y: 1.32,
    vy: 0,
    speed: 0,           // forward velocity (units/sec)
    lateralSpeed: 0,    // drift/slip velocity (units/sec)
    angle: Math.PI,     // facing North (-Z) along central boulevard toward Mountain Peak
    pitch: 0,
    roll: 0,
    steerAngle: 0,
    visualRollBias: 0,
    maxSpeed: 76.0,     // corresponds to 118 KM/H
    boostSpeed: 98.0,   // corresponds to ~152 KM/H with Shift boost
    acceleration: 44.0, // units/s^2
    brakeForce: 68.0,
    coastDrag: 14.0,
    reverseMax: -26.0,
    maxSteering: 2.35,  // rad/sec at cruising speed
    boostEnergy: 1.0,   // 0..1 turbo gauge
    isBoosting: false,
    grounded: true
};

// ==========================================================================
// 3. PROCEDURAL TEXTURES (NO EXTERNAL IMAGE REQUESTS, ZERO LAG)
// ==========================================================================
function createBuildingTexture(accentHex, style = 'grid') {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0c1322';
    ctx.fillRect(0, 0, 256, 512);

    // Metallic cladding horizontal seams
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 512; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
    }

    if (style === 'strips') {
        // Server / Tech vertical data strips
        for (let x = 22; x < 240; x += 36) {
            ctx.fillStyle = 'rgba(255,255,255,0.04)';
            ctx.fillRect(x, 12, 16, 488);
            for (let y = 20; y < 492; y += 18) {
                if (Math.random() > 0.28) {
                    ctx.fillStyle = accentHex;
                    ctx.globalAlpha = 0.45 + Math.random() * 0.5;
                    ctx.fillRect(x + 3, y, 10, 8);
                }
            }
        }
    } else {
        // Clean architectural skyscraper window grids
        for (let y = 18; y < 490; y += 28) {
            for (let x = 18; x < 238; x += 26) {
                const lit = Math.random();
                if (lit > 0.32) {
                    ctx.fillStyle = lit > 0.82 ? accentHex : '#cbd5e1';
                    ctx.globalAlpha = lit > 0.82 ? 0.88 : 0.35 + Math.random() * 0.35;
                    ctx.fillRect(x, y, 14, 15);
                } else {
                    ctx.fillStyle = '#070b14';
                    ctx.globalAlpha = 0.9;
                    ctx.fillRect(x, y, 14, 15);
                }
            }
        }
    }
    ctx.globalAlpha = 1.0;

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
}

function createAsphaltTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Deep lunar basalt asphalt
    ctx.fillStyle = '#151b26';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle aggregate grit
    for (let i = 0; i < 1800; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const v = 22 + Math.floor(Math.random() * 24);
        ctx.fillStyle = `rgb(${v},${v + 4},${v + 12})`;
        ctx.fillRect(x, y, 2, 2);
    }

    // Crisp outer shoulder lines (Amber)
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(8, 0, 5, 256);
    ctx.fillRect(243, 0, 5, 256);

    // Subtle edge curb lines
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(22, 0, 2, 256);
    ctx.fillRect(232, 0, 2, 256);

    // Dashed glowing cyan centerline
    ctx.fillStyle = '#00f0ff';
    ctx.fillRect(125, 16, 6, 92);
    ctx.fillRect(125, 144, 6, 92);

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
}

function createHelipadTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#141a24';
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = '#ef4444';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(128, 128, 100, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(82, 70, 18, 116);
    ctx.fillRect(156, 70, 18, 116);
    ctx.fillRect(82, 119, 92, 18);

    const tex = new THREE.CanvasTexture(canvas);
    return tex;
}

function createEarthTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    // Deep ocean gradient
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#0c4a6e');
    grad.addColorStop(0.5, '#0369a1');
    grad.addColorStop(1, '#0c4a6e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Stylized continental landmasses
    ctx.fillStyle = '#15803d';
    const blobs = [
        [90, 95, 42, 24], [125, 130, 28, 35], [240, 82, 55, 28],
        [270, 128, 36, 40], [360, 92, 65, 32], [410, 155, 30, 20]
    ];
    blobs.forEach(([bx, by, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(bx, by, rx, ry, 0.25, 0, Math.PI * 2);
        ctx.fill();
    });

    // Swirling atmospheric cloud bands
    ctx.fillStyle = 'rgba(248, 250, 252, 0.35)';
    for (let i = 0; i < 24; i++) {
        const cx = Math.random() * 512;
        const cy = 24 + Math.random() * 208;
        ctx.beginPath();
        ctx.ellipse(cx, cy, 22 + Math.random() * 48, 4 + Math.random() * 7, 0.1, 0, Math.PI * 2);
        ctx.fill();
    }

    return new THREE.CanvasTexture(canvas);
}

function createCityLabelSprite(title, subtitle, accentHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, 512, 128);

    // Glass pill backing
    ctx.fillStyle = 'rgba(6, 10, 20, 0.78)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(16, 16, 480, 96, 22);
    } else {
        ctx.rect(16, 16, 480, 96);
    }
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(subtitle, 256, 52);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 30px "Inter", sans-serif';
    ctx.fillText(title, 256, 90);

    const tex = new THREE.CanvasTexture(canvas);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sprite = new THREE.Sprite(mat);
    sprite.scale.set(42, 10.5, 1);
    return sprite;
}

// ==========================================================================
// 4. COLLISION SOLVER WITH SMOOTH SLIDING & BORDER GATES
// ==========================================================================
function resolveCollisions(nextX, nextZ, carRadius = 2.3) {
    let resolvedX = nextX;
    let resolvedZ = nextZ;
    let collided = false;
    const checkRadius = 50.0;

    for (let iter = 0; iter < 2; iter++) {
        // 1. Circle Colliders (Boulder Rocks, Domes, Rocket, Vaults)
        for (let i = 0; i < gameColliders.circles.length; i++) {
            const c = gameColliders.circles[i];
            if (Math.abs(resolvedX - c.x) > checkRadius || Math.abs(resolvedZ - c.z) > checkRadius) continue;

            const dx = resolvedX - c.x;
            const dz = resolvedZ - c.z;
            const distSq = dx * dx + dz * dz;
            const minDist = carRadius + c.radius;

            if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq) || 0.001;
                const overlap = minDist - dist;
                resolvedX += (dx / dist) * overlap;
                resolvedZ += (dz / dist) * overlap;
                collided = true;
            }
        }

        // 2. Box Colliders (Buildings & Gate Pylons)
        for (let i = 0; i < gameColliders.boxes.length; i++) {
            const b = gameColliders.boxes[i];
            if (Math.abs(resolvedX - b.x) > checkRadius + b.hw || Math.abs(resolvedZ - b.z) > checkRadius + b.hd) continue;

            const closestX = Math.max(b.x - b.hw, Math.min(b.x + b.hw, resolvedX));
            const closestZ = Math.max(b.z - b.hd, Math.min(b.z + b.hd, resolvedZ));

            const dx = resolvedX - closestX;
            const dz = resolvedZ - closestZ;
            const distSq = dx * dx + dz * dz;
            const minDist = carRadius;

            if (distSq < minDist * minDist) {
                const dist = Math.sqrt(distSq);
                if (dist > 0.0001) {
                    const overlap = minDist - dist;
                    resolvedX += (dx / dist) * overlap;
                    resolvedZ += (dz / dist) * overlap;
                } else {
                    const distLeft = Math.abs(resolvedX - (b.x - b.hw));
                    const distRight = Math.abs((b.x + b.hw) - resolvedX);
                    const distTop = Math.abs(resolvedZ - (b.z - b.hd));
                    const distBottom = Math.abs((b.z + b.hd) - resolvedZ);

                    const minEdge = Math.min(distLeft, distRight, distTop, distBottom);
                    if (minEdge === distLeft) resolvedX = b.x - b.hw - minDist;
                    else if (minEdge === distRight) resolvedX = b.x + b.hw + minDist;
                    else if (minEdge === distTop) resolvedZ = b.z - b.hd - minDist;
                    else resolvedZ = b.z + b.hd + minDist;
                }
                collided = true;
            }
        }

        // 3. City Border Laser Wall Colliders (Open at Road Gates)
        for (let i = 0; i < gameColliders.cityBorders.length; i++) {
            const cb = gameColliders.cityBorders[i];
            const dx = resolvedX - cb.x;
            const dz = resolvedZ - cb.z;
            const dist = Math.hypot(dx, dz);
            const radDiff = Math.abs(dist - cb.radius);

            if (radDiff < carRadius + 0.8) {
                const angle = Math.atan2(dz, dx);
                const normAngle = (angle + Math.PI * 2) % (Math.PI * 2);

                let isAtOpenGate = false;
                const gateOpenHalf = cb.gateHalfWidth || 0.15;
                for (let g = 0; g < cb.gates.length; g++) {
                    const normG = (cb.gates[g] + Math.PI * 2) % (Math.PI * 2);
                    let diff = Math.abs(normAngle - normG);
                    if (diff > Math.PI) diff = Math.PI * 2 - diff;
                    if (diff < gateOpenHalf) {
                        isAtOpenGate = true;
                        break;
                    }
                }

                if (!isAtOpenGate) {
                    collided = true;
                    const dirX = dist > 0.001 ? dx / dist : 1;
                    const dirZ = dist > 0.001 ? dz / dist : 0;
                    if (dist < cb.radius) {
                        const targetDist = cb.radius - carRadius - 0.8;
                        resolvedX = cb.x + dirX * targetDist;
                        resolvedZ = cb.z + dirZ * targetDist;
                    } else {
                        const targetDist = cb.radius + carRadius + 0.8;
                        resolvedX = cb.x + dirX * targetDist;
                        resolvedZ = cb.z + dirZ * targetDist;
                    }
                }
            }
        }
    }

    return { x: resolvedX, z: resolvedZ, collided: collided };
}

// ==========================================================================
// 5. PROCEDURAL LUNAR TERRAIN HEIGHT EQUATION: Y = f(X, Z)
//    Includes smooth flat city pads & graded highway roadbeds (zero floating!)
// ==========================================================================
const HIGHWAY_SEGMENTS = (() => {
    const segs = [];
    const hub = CITIES_CONFIG[0];
    const outer = CITIES_CONFIG.slice(1);

    function addSeg(cA, cB, halfW) {
        const dx = cB.x - cA.x;
        const dz = cB.z - cA.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 1) return;
        const ux = dx / dist;
        const uz = dz / dist;
        const sOff = cA.radius - 16;
        const eOff = cB.radius - 16;
        if (dist <= sOff + eOff) return;
        const x1 = cA.x + ux * sOff;
        const z1 = cA.z + uz * sOff;
        const x2 = cB.x - ux * eOff;
        const z2 = cB.z - uz * eOff;
        const segDx = x2 - x1;
        const segDz = z2 - z1;
        segs.push({
            x1, z1, x2, z2,
            dx: segDx, dz: segDz,
            lenSq: segDx * segDx + segDz * segDz,
            halfW
        });
    }

    outer.forEach(t => addSeg(hub, t, 7.5));
    for (let i = 0; i < outer.length; i++) {
        addSeg(outer[i], outer[(i + 1) % outer.length], 7.0);
    }
    return segs;
})();

function getRawSurfaceHeight(x, z, includeCraters = true) {
    let h = Math.sin(x * 0.011) * Math.cos(z * 0.011) * 4.8
          + Math.sin(x * 0.032 + 1.2) * Math.sin(z * 0.032) * 2.6
          + Math.cos(x * 0.005 - z * 0.006) * 2.4;

    if (includeCraters) {
        for (let i = 0; i < LUNAR_CRATERS.length; i++) {
            const c = LUNAR_CRATERS[i];
            const dx = x - c.x;
            const dz = z - c.z;
            const dist = Math.sqrt(dx * dx + dz * dz);

            if (dist < c.radius) {
                const normDist = dist / c.radius;
                if (normDist < 0.72) {
                    h -= (1 - Math.pow(normDist / 0.72, 2)) * c.depth;
                } else {
                    const rimFactor = (normDist - 0.72) / 0.28;
                    h += Math.sin(rimFactor * Math.PI) * (c.depth * 0.42);
                }
            }
        }
    }

    // Northern Mountain Uplift centered around City 4 (0, -480)
    const mDist = Math.hypot(x, z + 480);
    if (mDist < 280) {
        const t = Math.max(0, Math.min(1, (mDist - 98) / (280 - 98)));
        const hillLift = (0.5 + 0.5 * Math.cos(t * Math.PI)) * 40.0;
        h += mDist <= 98 ? 40.0 : hillLift;
    }

    // Smoothly level every city pad inside its perimeter + 40-unit apron
    for (let i = 0; i < CITIES_CONFIG.length; i++) {
        const pad = CITIES_CONFIG[i];
        const dist = Math.hypot(x - pad.x, z - pad.z);
        const flatR = pad.radius + 4;
        const apronR = flatR + 40;
        if (dist <= flatR) {
            return pad.padH;
        } else if (dist < apronR) {
            const t = (dist - flatR) / (apronR - flatR);
            const blend = 0.5 - 0.5 * Math.cos(t * Math.PI);
            h = pad.padH + (h - pad.padH) * blend;
        }
    }

    return h;
}

function getTerrainHeight(x, z) {
    // Fast exact return inside any flat city pad
    for (let i = 0; i < CITIES_CONFIG.length; i++) {
        const pad = CITIES_CONFIG[i];
        if (Math.hypot(x - pad.x, z - pad.z) <= pad.radius + 4) {
            return pad.padH;
        }
    }

    let h = getRawSurfaceHeight(x, z, true);

    // Grade smooth cross-level roadbeds under every inter-city highway
    let totalW = 0;
    let weightedH = 0;
    let maxBlend = 0;
    const apronWidth = 14.0;

    for (let i = 0; i < HIGHWAY_SEGMENTS.length; i++) {
        const seg = HIGHWAY_SEGMENTS[i];
        const t = Math.max(0, Math.min(1, ((x - seg.x1) * seg.dx + (z - seg.z1) * seg.dz) / seg.lenSq));
        const px = seg.x1 + seg.dx * t;
        const pz = seg.z1 + seg.dz * t;
        const dist = Math.hypot(x - px, z - pz);
        const outerR = seg.halfW + apronWidth;

        if (dist < outerR) {
            const w = dist <= seg.halfW
                ? 1.0
                : 0.5 + 0.5 * Math.cos(((dist - seg.halfW) / apronWidth) * Math.PI);
            const roadH = getRawSurfaceHeight(px, pz, false);
            weightedH += roadH * w;
            totalW += w;
            if (w > maxBlend) maxBlend = w;
        }
    }

    if (totalW > 0) {
        const targetRoadH = weightedH / totalW;
        h = h + (targetRoadH - h) * maxBlend;
    }

    return h;
}

// ==========================================================================
// 6. INITIALIZATION
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    clock = new THREE.Clock();
    initScene();
    createRealisticMoonSurface();
    create6CitiesMap();
    createLunarRoadways();
    createOffroadCybertruck();
    createDustPool();
    initHUD();
    setupEventListeners();
    animate();

    const fill = document.getElementById('progress-fill');
    const percentEl = document.getElementById('loading-percentage');
    let pct = 0;
    const interval = setInterval(() => {
        pct += 4;
        if (pct > 100) pct = 100;
        if (fill) fill.style.width = pct + '%';
        if (percentEl) percentEl.innerText = pct + '%';
        if (pct === 100) {
            clearInterval(interval);
            setTimeout(() => {
                const loader = document.getElementById('loading-screen') || document.getElementById('loader-screen');
                if (loader) loader.classList.add('fade-out');
            }, 350);
        }
    }, 22);
});

// ==========================================================================
// 7. SCENE, ATMOSPHERE & LIGHTING SETUP
// ==========================================================================
function initScene() {
    const canvas = document.getElementById('game-canvas');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02040a);
    scene.fog = new THREE.FogExp2(0x050812, 0.00072);

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.2, 2600);

    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    // Deep-Space Balanced Lighting (Realistic Lunar Contrast, Zero Cyan Wash)
    const hemiLight = new THREE.HemisphereLight(0x8da2bc, 0x090d16, 0.62);
    scene.add(hemiLight);

    sunLight = new THREE.DirectionalLight(0xfff6e5, 2.05);
    sunLight.position.set(150, 220, 120);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    const d = 165;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.camera.near = 20;
    sunLight.shadow.camera.far = 650;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);
    scene.add(sunLight.target);

    // Subtle cool Earthshine rim fill
    const earthshine = new THREE.DirectionalLight(0x38bdf8, 0.44);
    earthshine.position.set(-280, 180, -240);
    scene.add(earthshine);

    // Distant Textured Planet Earth in the Northern Sky
    const earthGroup = new THREE.Group();
    earthGroup.position.set(-520, 340, -1100);
    const earthMesh = new THREE.Mesh(
        new THREE.SphereGeometry(95, 36, 28),
        new THREE.MeshStandardMaterial({ map: createEarthTexture(), roughness: 0.7, metalness: 0.05, emissive: 0x082f49, emissiveIntensity: 0.35 })
    );
    const earthAtmo = new THREE.Mesh(
        new THREE.SphereGeometry(102, 32, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2, side: THREE.BackSide })
    );
    earthGroup.add(earthMesh, earthAtmo);
    scene.add(earthGroup);
    rotatingElements.push({ mesh: earthMesh, speed: 0.03 });
}

// ==========================================================================
// 8. REALISTIC SHADED LUNAR REGOLITH SURFACE & BASALT BOULDERS
// ==========================================================================
function createRealisticMoonSurface() {
    // Crisp Starfield
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2400;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
        starPositions[i] = (Math.random() - 0.5) * 2600;
        starPositions[i + 1] = Math.random() * 820 + 35;
        starPositions[i + 2] = (Math.random() - 0.5) * 2600;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 1.5, transparent: true, opacity: 0.9 });
    scene.add(new THREE.Points(starGeo, starMat));

    // Lunar Surface with Vertex Colors (Dark Crater Bowls, Slate Plains, Dusty Highlands)
    const terrainGeo = new THREE.PlaneGeometry(1600, 1600, 220, 220);
    terrainGeo.rotateX(-Math.PI / 2);

    const pos = terrainGeo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const col = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        const vy = getTerrainHeight(vx, vz);
        pos.setY(i, vy);

        // Natural mineral shade variation by elevation
        const n = (Math.sin(vx * 0.08) * Math.cos(vz * 0.08)) * 0.03;
        if (vy < -2.0) {
            col.setRGB(0.14 + n, 0.16 + n, 0.20 + n); // Dark basalt crater interior
        } else if (vy > 14.0) {
            const lift = Math.min(0.18, (vy - 14) * 0.006);
            col.setRGB(0.32 + lift + n, 0.35 + lift + n, 0.40 + lift + n); // Highlands
        } else {
            col.setRGB(0.24 + n, 0.27 + n, 0.32 + n); // Regolith grey plains
        }
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
    }

    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.94,
        metalness: 0.06,
        flatShading: true
    });

    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.receiveShadow = true;
    scene.add(terrain);

    // Scattered Multi-Faceted Basalt Lunar Boulders (Skipped Inside City Pads)
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x3b424d, roughness: 0.92, metalness: 0.08, flatShading: true });

    for (let r = 0; r < 95; r++) {
        const rx = (Math.random() - 0.5) * 1240;
        const rz = (Math.random() - 0.5) * 1240;

        let insideCity = false;
        for (let c of CITIES_CONFIG) {
            if (Math.hypot(rx - c.x, rz - c.z) < c.radius + 24) {
                insideCity = true;
                break;
            }
        }
        // Keep highways & main approaches clear of boulders
        let onHighway = false;
        for (let i = 0; i < HIGHWAY_SEGMENTS.length; i++) {
            const seg = HIGHWAY_SEGMENTS[i];
            const t = Math.max(0, Math.min(1, ((rx - seg.x1) * seg.dx + (rz - seg.z1) * seg.dz) / seg.lenSq));
            if (Math.hypot(rx - (seg.x1 + seg.dx * t), rz - (seg.z1 + seg.dz * t)) < seg.halfW + 6) {
                onHighway = true;
                break;
            }
        }
        if (insideCity || onHighway || (Math.abs(rx) < 16 && rz < 40 && rz > -500)) continue;

        const ry = getTerrainHeight(rx, rz);
        const rock = new THREE.Mesh(rockGeo, rockMat);
        const scale = Math.random() * 2.1 + 0.85;
        rock.scale.set(scale * (0.85 + Math.random() * 0.4), scale * (0.55 + Math.random() * 0.35), scale * (0.85 + Math.random() * 0.4));
        rock.position.set(rx, ry + scale * 0.35, rz);
        rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        rock.castShadow = true;
        rock.receiveShadow = true;
        scene.add(rock);

        gameColliders.circles.push({ x: rx, z: rz, radius: scale * 0.9 });
    }
}

// ==========================================================================
// 9. CITY BORDERS WITH OVERHEAD HIGHWAY GATE ARCHES
// ==========================================================================
function getCityConnectedNeighbors(cityId) {
    const hub = CITIES_CONFIG[0];
    const outer = CITIES_CONFIG.slice(1);
    if (cityId === hub.id) return outer;

    const idx = outer.findIndex(o => o.id === cityId);
    if (idx === -1) return [];
    const prev = outer[(idx - 1 + outer.length) % outer.length];
    const next = outer[(idx + 1) % outer.length];
    return [hub, prev, next];
}

function buildPerimeterArcGeometry(radius, yBottom, yTop, startAngle, endAngle, segs) {
    const positions = [];
    const indices = [];

    for (let s = 0; s <= segs; s++) {
        const a = startAngle + (endAngle - startAngle) * (s / segs);
        const x = Math.cos(a) * radius;
        const z = Math.sin(a) * radius;
        positions.push(x, yBottom, z);
        positions.push(x, yTop, z);

        if (s < segs) {
            const i0 = s * 2;
            const i1 = i0 + 1;
            const i2 = i0 + 2;
            const i3 = i0 + 3;
            indices.push(i0, i2, i1);
            indices.push(i1, i2, i3);
        }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
}

function buildCityBorderWithRoadGates(group, c) {
    const neighbors = getCityConnectedNeighbors(c.id);
    const normGates = neighbors
        .map(nb => (Math.atan2(nb.z - c.z, nb.x - c.x) + Math.PI * 2) % (Math.PI * 2))
        .sort((a, b) => a - b);

    const radius = c.radius - 0.2;
    const gateHalfWidth = 0.16; // ~29 units clear span at r=90..95 (road is 15 units wide)

    gameColliders.cityBorders.push({
        x: c.x,
        z: c.z,
        radius: radius,
        gates: normGates,
        gateHalfWidth: gateHalfWidth - 0.015
    });

    const barrierMat = new THREE.MeshBasicMaterial({
        color: c.color,
        transparent: true,
        opacity: 0.34,
        side: THREE.DoubleSide,
        depthWrite: false
    });
    const topRailMat = new THREE.MeshBasicMaterial({ color: c.color });
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 });

    // Build Perimeter Wall & Laser Rails strictly BETWEEN gates using exact (cos, sin) angles
    for (let i = 0; i < normGates.length; i++) {
        const currentGate = normGates[i];
        const nextGate = normGates[(i + 1) % normGates.length];

        let startAngle = currentGate + gateHalfWidth;
        let endAngle = nextGate - gateHalfWidth;
        if (endAngle <= startAngle) endAngle += Math.PI * 2;

        const thetaLength = endAngle - startAngle;
        if (thetaLength < 0.05) continue;

        const segs = Math.max(8, Math.ceil(thetaLength * 18));

        // Translucent force-field barrier between gates (zero wall across any gate!)
        const wallMesh = new THREE.Mesh(
            buildPerimeterArcGeometry(radius, 0.0, 3.2, startAngle, endAngle, segs),
            barrierMat
        );
        group.add(wallMesh);

        // Crisp glowing top & bottom laser rails
        const topRail = new THREE.Mesh(
            buildPerimeterArcGeometry(radius, 3.12, 3.42, startAngle, endAngle, segs),
            topRailMat
        );
        group.add(topRail);

        const bottomRail = new THREE.Mesh(
            buildPerimeterArcGeometry(radius, 0.05, 0.28, startAngle, endAngle, segs),
            topRailMat
        );
        group.add(bottomRail);
    }

    // Architectural Gate Portals Framing Each Connected Highway
    const pylonGeo = new THREE.BoxGeometry(2.0, 9.5, 2.0);
    const capGeo = new THREE.BoxGeometry(2.4, 0.6, 2.4);

    normGates.forEach(gAngle => {
        const p1Angle = gAngle - gateHalfWidth;
        const p2Angle = gAngle + gateHalfWidth;

        const x1 = Math.cos(p1Angle) * radius;
        const z1 = Math.sin(p1Angle) * radius;
        const x2 = Math.cos(p2Angle) * radius;
        const z2 = Math.sin(p2Angle) * radius;

        [[x1, z1], [x2, z2]].forEach(([px, pz]) => {
            const pylon = new THREE.Mesh(pylonGeo, pylonMat);
            pylon.position.set(px, 4.75, pz);
            pylon.castShadow = true;
            group.add(pylon);

            const cap = new THREE.Mesh(capGeo, topRailMat);
            cap.position.set(px, 9.6, pz);
            group.add(cap);

            // Solid pylon collider
            gameColliders.circles.push({ x: c.x + px, z: c.z + pz, radius: 1.25 });
        });

        // Overhead Gate Arch Crossbeam
        const span = Math.hypot(x2 - x1, z2 - z1);
        const beamGeo = new THREE.BoxGeometry(span + 1.8, 0.9, 1.4);
        const beam = new THREE.Mesh(beamGeo, pylonMat);
        beam.position.set((x1 + x2) * 0.5, 9.2, (z1 + z2) * 0.5);
        beam.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
        group.add(beam);

        const stripGeo = new THREE.BoxGeometry(span - 1.2, 0.3, 1.5);
        const strip = new THREE.Mesh(stripGeo, topRailMat);
        strip.position.copy(beam.position);
        strip.position.y -= 0.4;
        strip.rotation.copy(beam.rotation);
        group.add(strip);
    });
}

// ==========================================================================
// 10. BUILD 6 ARCHITECTURALLY DETAILED LUNAR CITIES
// ==========================================================================
function create6CitiesMap() {
    gameColliders.boxes = [];
    gameColliders.cityBorders = [];
    stationBeacons = [];
    pulsingPads = [];
    clickableTargets = [];

    const helipadTex = createHelipadTexture();

    CITIES_CONFIG.forEach((c, cityIdx) => {
        const terrainY = getTerrainHeight(c.x, c.z);
        const group = new THREE.Group();
        group.position.set(c.x, terrainY, c.z);
        group.userData.cityId = c.id;

        buildCityBorderWithRoadGates(group, c);

        const winTex = createBuildingTexture(c.hex, c.type === 'tech_park' ? 'strips' : 'grid');
        const trimMat = new THREE.MeshBasicMaterial({ color: c.color });
        const darkMetal = new THREE.MeshStandardMaterial({ color: 0x182234, metalness: 0.85, roughness: 0.25 });
        const accentMetal = new THREE.MeshStandardMaterial({ color: c.color, metalness: 0.65, roughness: 0.3 });
        const facadeMat = new THREE.MeshStandardMaterial({ map: winTex, metalness: 0.7, roughness: 0.25, emissive: 0xffffff, emissiveMap: winTex, emissiveIntensity: 0.45 });

        function addTower(lx, lz, w, h, d, bodyMat = facadeMat) {
            // Stepped Podium Base
            const podium = new THREE.Mesh(new THREE.BoxGeometry(w + 3, 2.2, d + 3), darkMetal);
            podium.position.set(lx, 1.1, lz);
            podium.receiveShadow = true;
            podium.castShadow = true;
            group.add(podium);

            // Main Tower Shaft
            const shaft = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyMat);
            shaft.position.set(lx, h * 0.5 + 2.2, lz);
            shaft.castShadow = true;
            shaft.receiveShadow = true;
            group.add(shaft);

            // Glowing Crown Trim
            const crown = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.7, d + 0.6), trimMat);
            crown.position.set(lx, h + 2.2, lz);
            group.add(crown);

            // Rooftop Upper Penthouse
            const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 0.65, 3.2, d * 0.65), darkMetal);
            roof.position.set(lx, h + 4.1, lz);
            group.add(roof);

            gameColliders.boxes.push({ x: c.x + lx, z: c.z + lz, hw: (w + 3) * 0.5, hd: (d + 3) * 0.5 });
        }

        if (c.type === 'city_hall') {
            // 1. Central Skyscraper Spire + Halo Ring + Rotating Radar
            addTower(-38, -38, 14, 42, 14);
            const halo = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.45, 8, 32), trimMat);
            halo.rotation.x = Math.PI / 2;
            halo.position.set(-38, 34, -38);
            group.add(halo);

            const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.6, 12, 8), darkMetal);
            spire.position.set(-38, 53, -38);
            group.add(spire);

            const radarBar = new THREE.Mesh(new THREE.BoxGeometry(7, 0.8, 0.8), trimMat);
            radarBar.position.set(-38, 56, -38);
            group.add(radarBar);
            rotatingElements.push({ mesh: radarBar, speed: 1.8 });

            // 2. Identity Plaza Atrium (Stepped Glass Wing)
            addTower(38, -38, 13, 22, 13);

            // 3. Comms Hub + Angled Parabolic Dish
            addTower(-38, 38, 12, 18, 12);
            const dish = new THREE.Mesh(new THREE.SphereGeometry(4.5, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.35), darkMetal);
            dish.position.set(-38, 25, 38);
            dish.rotation.x = -Math.PI / 3;
            group.add(dish);

            // 4. Media Pavilion + Angled Solar Wing Arrays
            addTower(38, 38, 12, 15, 12);
            const wing = new THREE.Mesh(new THREE.BoxGeometry(18, 0.4, 6), accentMetal);
            wing.position.set(38, 20, 38);
            wing.rotation.z = 0.25;
            group.add(wing);

        } else if (c.type === 'university') {
            // 1. VIT Bhopal Campus Twin Towers + Skybridge
            addTower(-35, -35, 16, 26, 14);
            const bridge = new THREE.Mesh(new THREE.BoxGeometry(16, 3.2, 4.5), trimMat);
            bridge.position.set(-22, 18, -35);
            group.add(bridge);

            // 2. Senior Secondary Hall
            addTower(35, -35, 14, 17, 14);

            // 3. Secondary Academic Hall
            addTower(-35, 35, 14, 16, 14);

            // 4. CS Academic Library + Astronomical Observatory Dome
            addTower(35, 35, 14, 15, 14);
            const obsDome = new THREE.Mesh(new THREE.SphereGeometry(6.2, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), darkMetal);
            obsDome.position.set(35, 20.5, 35);
            group.add(obsDome);
            const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, 6, 10), trimMat);
            scope.position.set(35, 24.5, 39);
            scope.rotation.x = Math.PI / 3;
            group.add(scope);

        } else if (c.type === 'tech_park') {
            // 1. Core Logic Plant + Twin Reactor Silos
            addTower(-35, -35, 14, 20, 14);
            const silo = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.5, 18, 16), darkMetal);
            silo.position.set(-45, 9, -24);
            group.add(silo);
            gameColliders.circles.push({ x: c.x - 45, z: c.z - 24, radius: 3.6 });
            const siloRing = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.3, 8, 20), trimMat);
            siloRing.rotation.x = Math.PI / 2;
            siloRing.position.set(-45, 14, -24);
            group.add(siloRing);

            // 2. Web Architectures Studio
            addTower(35, -35, 15, 18, 15);

            // 3. AI & Deep Learning Data Center Monolith
            addTower(-35, 35, 16, 28, 16);

            // 4. Software Leadership Office + Solar Array
            addTower(35, 35, 14, 16, 14);

        } else if (c.type === 'mountain_experience') {
            // 1. The AI Signal Corporate Skyscraper + Rooftop Helipad
            addTower(-38, -38, 16, 46, 16);
            const padMesh = new THREE.Mesh(
                new THREE.PlaneGeometry(11, 11),
                new THREE.MeshBasicMaterial({ map: helipadTex })
            );
            padMesh.rotation.x = -Math.PI / 2;
            padMesh.position.set(-38, 51.4, -38);
            group.add(padMesh);

            // 2. India Space Lab Rocket + Launch Gantry Pad
            const launchPad = new THREE.Mesh(new THREE.CylinderGeometry(11, 13, 2.5, 8), darkMetal);
            launchPad.position.set(38, 1.25, -38);
            launchPad.receiveShadow = true;
            group.add(launchPad);

            // Multi-Stage Launch Vehicle
            const rocketWhite = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.75, roughness: 0.2 });
            const rocketCore = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.9, 28, 16), rocketWhite);
            rocketCore.position.set(38, 18, -38);
            rocketCore.castShadow = true;
            group.add(rocketCore);

            const stageBand = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 3.5, 16), darkMetal);
            stageBand.position.set(38, 24, -38);
            group.add(stageBand);

            const noseCone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8, 16), trimMat);
            noseCone.position.set(38, 36, -38);
            group.add(noseCone);

            const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.4, 3.5, 12), darkMetal);
            nozzle.position.set(38, 3.5, -38);
            group.add(nozzle);

            // Rocket Thruster Plasma Glow Under Nozzle
            const thrusterGlow = new THREE.Mesh(
                new THREE.ConeGeometry(2.2, 4.2, 14),
                new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.75 })
            );
            thrusterGlow.rotation.x = Math.PI;
            thrusterGlow.position.set(38, 1.8, -38);
            group.add(thrusterGlow);

            // Lattice Gantry Tower Next to Rocket
            const gantry = new THREE.Mesh(new THREE.BoxGeometry(4.5, 36, 4.5), new THREE.MeshStandardMaterial({ color: 0xef4444, wireframe: true }));
            gantry.position.set(46, 19, -38);
            group.add(gantry);
            gameColliders.boxes.push({ x: c.x + 46, z: c.z - 38, hw: 2.4, hd: 2.4 });

            gameColliders.circles.push({ x: c.x + 38, z: c.z - 38, radius: 11.5 });

            // 3. CanSat & CubeSat Testing Hangar
            addTower(-38, 38, 16, 15, 16);

            // 4. Satellite Comms Dome + Deep Space Dish
            const domeBase = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 10.5, 2.5, 24), darkMetal);
            domeBase.position.set(38, 1.25, 38);
            group.add(domeBase);

            const m4 = new THREE.Mesh(
                new THREE.SphereGeometry(8.5, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshStandardMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.55, metalness: 0.4, roughness: 0.1 })
            );
            m4.position.set(38, 2.5, 38);
            group.add(m4);

            const domeCage = new THREE.Mesh(
                new THREE.SphereGeometry(8.8, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
                new THREE.MeshBasicMaterial({ color: c.color, wireframe: true, transparent: true, opacity: 0.45 })
            );
            domeCage.position.set(38, 2.5, 38);
            group.add(domeCage);

            const dishMount = new THREE.Group();
            dishMount.position.set(38, 11.4, 38);
            const deepDish = new THREE.Mesh(new THREE.SphereGeometry(3.8, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.38), trimMat);
            deepDish.rotation.x = Math.PI * 0.72;
            dishMount.add(deepDish);
            group.add(dishMount);
            rotatingElements.push({ mesh: dishMount, speed: 0.75 });

            gameColliders.circles.push({ x: c.x + 38, z: c.z + 38, radius: 10.5 });

        } else if (c.type === 'rnd_domes') {
            // 4 Geodesic Bio-Tech Research Domes Linked by Pressurized Sky-Tubes
            const domePos = [
                { x: -35, z: -35 },
                { x: 35, z: -35 },
                { x: -35, z: 35 },
                { x: 35, z: 35 }
            ];

            const shellMat = new THREE.MeshStandardMaterial({ color: c.color, transparent: true, opacity: 0.48, roughness: 0.1, metalness: 0.3 });
            const cageMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true, transparent: true, opacity: 0.4 });

            domePos.forEach(dp => {
                const pad = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 11.5, 2.0, 24), darkMetal);
                pad.position.set(dp.x, 1.0, dp.z);
                pad.receiveShadow = true;
                group.add(pad);

                const dome = new THREE.Mesh(new THREE.SphereGeometry(9.2, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2), shellMat);
                dome.position.set(dp.x, 2.0, dp.z);
                group.add(dome);

                const cage = new THREE.Mesh(new THREE.SphereGeometry(9.5, 10, 7, 0, Math.PI * 2, 0, Math.PI / 2), cageMat);
                cage.position.set(dp.x, 2.0, dp.z);
                group.add(cage);

                const core = new THREE.Mesh(new THREE.OctahedronGeometry(2.6), trimMat);
                core.position.set(dp.x, 5.5, dp.z);
                group.add(core);
                rotatingElements.push({ mesh: core, speed: 1.4 });

                gameColliders.circles.push({ x: c.x + dp.x, z: c.z + dp.z, radius: 11.2 });
            });

            // Complete 4-Way Elevated Pressurized Connector Sky-Tubes Between All 4 Domes
            const tubeX = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 52, 12), darkMetal);
            tubeX.rotation.z = Math.PI / 2;
            tubeX.position.set(0, 4.5, -35);
            group.add(tubeX);

            const tubeX2 = tubeX.clone();
            tubeX2.position.set(0, 4.5, 35);
            group.add(tubeX2);

            const tubeZ = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 52, 12), darkMetal);
            tubeZ.rotation.x = Math.PI / 2;
            tubeZ.position.set(-35, 4.5, 0);
            group.add(tubeZ);

            const tubeZ2 = tubeZ.clone();
            tubeZ2.position.set(35, 4.5, 0);
            group.add(tubeZ2);

        } else { // cert_vault
            // 4 Hexagonal Security Data Vaults + Orbiting Gyro Ring
            const vaultCoords = [
                { x: -35, z: -35, h: 22, r: 7.5 },
                { x: 35, z: -35, h: 20, r: 7.5 },
                { x: -35, z: 35, h: 18, r: 7.5 },
                { x: 35, z: 35, h: 28, r: 8.8 }
            ];

            vaultCoords.forEach((vc, vIdx) => {
                const base = new THREE.Mesh(new THREE.CylinderGeometry(vc.r + 1.5, vc.r + 2.2, 2.2, 6), darkMetal);
                base.position.set(vc.x, 1.1, vc.z);
                group.add(base);

                const hexBody = new THREE.Mesh(new THREE.CylinderGeometry(vc.r * 0.72, vc.r, vc.h, 6), facadeMat);
                hexBody.position.set(vc.x, vc.h * 0.5 + 2.2, vc.z);
                hexBody.castShadow = true;
                group.add(hexBody);

                const hexCage = new THREE.Mesh(new THREE.CylinderGeometry(vc.r * 0.78, vc.r + 0.5, vc.h + 0.5, 6), new THREE.MeshBasicMaterial({ color: c.color, wireframe: true }));
                hexCage.position.copy(hexBody.position);
                group.add(hexCage);

                if (vIdx === 3) {
                    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(11.5, 0.4, 8, 36), trimMat);
                    orbitRing.position.set(vc.x, vc.h + 4, vc.z);
                    orbitRing.rotation.x = Math.PI / 3;
                    group.add(orbitRing);
                    rotatingElements.push({ mesh: orbitRing, speed: 1.2 });
                }

                gameColliders.circles.push({ x: c.x + vc.x, z: c.z + vc.z, radius: vc.r + 1.8 });
            });
        }

        // Central Plaza Pulsing Hologram Inspection Pad
        const holoPad = new THREE.Mesh(
            new THREE.RingGeometry(8.5, 10.8, 36),
            new THREE.MeshBasicMaterial({ color: c.color, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
        );
        holoPad.rotation.x = -Math.PI / 2;
        holoPad.position.set(0, 0.28, 0);
        group.add(holoPad);
        pulsingPads.push(holoPad);

        // High-Altitude Hologram City Beacon + Gyro Ring + Floating 3D Title Banner
        const beacon = new THREE.Mesh(
            new THREE.OctahedronGeometry(3.8),
            new THREE.MeshBasicMaterial({ color: c.color, wireframe: true })
        );
        beacon.position.set(0, 58, 0);
        group.add(beacon);

        const beaconRing = new THREE.Mesh(
            new THREE.TorusGeometry(6.5, 0.28, 8, 32),
            new THREE.MeshBasicMaterial({ color: c.color, transparent: true, opacity: 0.65 })
        );
        beaconRing.position.set(0, 58, 0);
        beaconRing.rotation.x = Math.PI / 3;
        group.add(beaconRing);
        rotatingElements.push({ mesh: beaconRing, speed: -1.1 });

        const labelSprite = createCityLabelSprite(c.short, `SECTOR 0${cityIdx + 1}`, c.hex);
        labelSprite.position.set(0, 71, 0);
        group.add(labelSprite);

        // Soft Overhead Accent Light
        const pLight = new THREE.PointLight(c.color, 1.5, 90);
        pLight.position.set(0, 48, 0);
        group.add(pLight);

        scene.add(group);
        clickableTargets.push(group);

        stationBeacons.push({
            id: c.id,
            name: c.name,
            short: c.short,
            color: c.hex,
            x: c.x,
            z: c.z,
            beaconMesh: beacon,
            radius: c.radius + 14
        });
    });
}

// ==========================================================================
// 11. BUILD EXACT WORLD-SPACE TERRAIN-HUGGING LUNAR ROADWAYS
// ==========================================================================
function createLunarRoadways() {
    const roadsGroup = new THREE.Group();
    const asphaltTex = createAsphaltTexture();

    const roadMat = new THREE.MeshStandardMaterial({
        map: asphaltTex,
        roughness: 0.85,
        metalness: 0.15,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
    });

    const lightPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.9, roughness: 0.25 });
    const lightGlowMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const poleGeo = new THREE.CylinderGeometry(0.18, 0.28, 7.5, 6);
    const poleBaseGeo = new THREE.CylinderGeometry(0.45, 0.58, 0.45, 8);
    const armGeo = new THREE.BoxGeometry(2.2, 0.22, 0.25);
    const headGeo = new THREE.BoxGeometry(1.1, 0.28, 0.55);

    function buildWorldRoadSegment(x1, z1, x2, z2, width = 15, addLights = true) {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const length = Math.hypot(dx, dz);
        if (length < 1) return;

        const steps = Math.max(16, Math.ceil(length / 4.0));
        const dirX = dx / length;
        const dirZ = dz / length;
        const px = dirZ;
        const pz = -dirX;
        const halfW = width * 0.5;
        const skirtOffset = 0.55;

        const positions = [];
        const uvs = [];
        const indices = [];

        for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            const cx = x1 + dx * t;
            const cz = z1 + dz * t;

            const lx = cx - px * halfW;
            const lz = cz - pz * halfW;
            const rx = cx + px * halfW;
            const rz = cz + pz * halfW;

            const lox = cx - px * (halfW + skirtOffset);
            const loz = cz - pz * (halfW + skirtOffset);
            const rox = cx + px * (halfW + skirtOffset);
            const roz = cz + pz * (halfW + skirtOffset);

            const hL = getTerrainHeight(lx, lz);
            const hC = getTerrainHeight(cx, cz);
            const hR = getTerrainHeight(rx, rz);

            // Road deck rests cleanly on the graded roadbed + tucked curb skirts
            const ly = hL + 0.14;
            const cy = hC + 0.17;
            const ry = hR + 0.14;
            const loy = hL - 0.35;
            const roy = hR - 0.35;

            positions.push(
                lox, loy, loz,
                lx, ly, lz,
                cx, cy, cz,
                rx, ry, rz,
                rox, roy, roz
            );
            const vCoord = t * (length / 18.0);
            uvs.push(0, vCoord, 0.02, vCoord, 0.5, vCoord, 0.98, vCoord, 1, vCoord);

            if (s < steps) {
                const a = s * 5;
                const b = a + 5;
                for (let k = 0; k < 4; k++) {
                    indices.push(a + k, b + k, a + k + 1);
                    indices.push(a + k + 1, b + k, b + k + 1);
                }
            }
        }

        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();

        const roadMesh = new THREE.Mesh(geo, roadMat);
        roadMesh.receiveShadow = true;
        roadsGroup.add(roadMesh);

        // Highway Light Poles Along Outer Edge
        if (addLights && length > 80) {
            const lightSpacing = 70;
            const lightSteps = Math.floor(length / lightSpacing);
            const roadYaw = Math.atan2(dx, dz);

            for (let s = 1; s < lightSteps; s++) {
                const distAlong = s * lightSpacing;
                const side = s % 2 === 0 ? 1 : -1;
                const lx = x1 + dirX * distAlong + px * side * (halfW + 1.8);
                const lz = z1 + dirZ * distAlong + pz * side * (halfW + 1.8);

                // Skip inside city pads
                let insidePad = false;
                for (let c of CITIES_CONFIG) {
                    if (Math.hypot(lx - c.x, lz - c.z) < c.radius + 4) {
                        insidePad = true;
                        break;
                    }
                }
                if (insidePad) continue;

                const ly = getTerrainHeight(lx, lz);
                const post = new THREE.Group();
                post.position.set(lx, ly, lz);
                post.rotation.y = roadYaw;

                const poleBase = new THREE.Mesh(poleBaseGeo, lightPostMat);
                poleBase.position.y = 0.22;
                poleBase.castShadow = true;
                post.add(poleBase);

                const pole = new THREE.Mesh(poleGeo, lightPostMat);
                pole.position.y = 3.75;
                pole.castShadow = true;
                post.add(pole);

                const arm = new THREE.Mesh(armGeo, lightPostMat);
                arm.position.set(-side * 1.0, 7.4, 0);
                post.add(arm);

                const head = new THREE.Mesh(headGeo, lightGlowMat);
                head.position.set(-side * 1.8, 7.25, 0);
                post.add(head);

                roadsGroup.add(post);

                // Register solid collision radius for each highway light pole
                gameColliders.circles.push({ x: lx, z: lz, radius: 0.65 });
            }
        }
    }

    // Build all radial & orbital inter-city highways directly from HIGHWAY_SEGMENTS
    HIGHWAY_SEGMENTS.forEach(seg => {
        buildWorldRoadSegment(seg.x1, seg.z1, seg.x2, seg.z2, seg.halfW * 2, true);
    });

    // Intra-City Ring Boulevards, Cross-Avenues & Rotary Plazas
    const centerRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const rotaryMat = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const innerRingMat = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.86, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });

    CITIES_CONFIG.forEach(c => {
        const ringR = c.radius - 16; // 74..79 — clear of all buildings (~61) and inside gates (90..95)
        const padY = getTerrainHeight(c.x, c.z);

        // Cross-avenues connecting the inner ring road through the central rotary
        buildWorldRoadSegment(c.x, c.z - ringR, c.x, c.z + ringR, 15, false);
        buildWorldRoadSegment(c.x - ringR, c.z, c.x + ringR, c.z, 15, false);

        // Circular Ring Boulevard inside city perimeter
        const ringRoad = new THREE.Mesh(new THREE.RingGeometry(ringR - 7.5, ringR + 7.5, 64), innerRingMat);
        ringRoad.rotation.x = -Math.PI / 2;
        ringRoad.position.set(c.x, padY + 0.17, c.z);
        ringRoad.receiveShadow = true;
        roadsGroup.add(ringRoad);

        const ringDash = new THREE.Mesh(new THREE.RingGeometry(ringR - 0.35, ringR + 0.35, 64), centerRingMat);
        ringDash.rotation.x = -Math.PI / 2;
        ringDash.position.set(c.x, padY + 0.21, c.z);
        roadsGroup.add(ringDash);

        const rotary = new THREE.Mesh(new THREE.RingGeometry(11, 21, 32), rotaryMat);
        rotary.rotation.x = -Math.PI / 2;
        rotary.position.set(c.x, padY + 0.19, c.z);
        roadsGroup.add(rotary);

        const glowRing = new THREE.Mesh(new THREE.RingGeometry(15.6, 16.2, 32), centerRingMat);
        glowRing.rotation.x = -Math.PI / 2;
        glowRing.position.set(c.x, padY + 0.22, c.z);
        roadsGroup.add(glowRing);
    });

    scene.add(roadsGroup);
}

// ==========================================================================
// 12. SCULPTED OFF-ROAD CYBERTRUCK WITH SUSPENSION A-ARMS & LED LIGHTING
// ==========================================================================
function createOffroadCybertruck() {
    rover = new THREE.Group();
    rover.rotation.order = 'YXZ'; // Essential: Yaw first, then local Pitch & Roll!

    wheels = [];
    wheelPivots = [];
    shocks = [];
    controlArms = [];

    const steelMat = new THREE.MeshStandardMaterial({
        color: 0xd0d7e2,
        metalness: 0.92,
        roughness: 0.22
    });

    const darkBodyMat = new THREE.MeshStandardMaterial({
        color: 0x161d29,
        metalness: 0.75,
        roughness: 0.45
    });

    const steelArmorMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.85,
        roughness: 0.35
    });

    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x09111a,
        metalness: 0.95,
        roughness: 0.08
    });

    // 1. Sculpted Angular Cybertruck Wedge Exoskeleton (Facing +Z!)
    // Shape in X-Y before rotation.y = Math.PI / 2 (Wait: rotation.y = -Math.PI/2 maps Shape +X -> World +Z!)
    const profile = new THREE.Shape();
    profile.moveTo(-3.15, 0.0);  // Rear bottom
    profile.lineTo(3.15, 0.0);   // Front bottom
    profile.lineTo(3.25, 0.85);  // Front bumper nose
    profile.lineTo(0.35, 1.92);  // Windshield peak apex
    profile.lineTo(-3.15, 1.05); // Tailgate vault top
    profile.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(profile, {
        depth: 3.1,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.08,
        bevelThickness: 0.08
    });
    bodyGeo.translate(0, 0, -1.55); // Center along Z before rotating
    bodyGeo.rotateY(-Math.PI / 2);  // Shape +X now points cleanly along World +Z (Forward)!

    const bodyMesh = new THREE.Mesh(bodyGeo, steelMat);
    bodyMesh.position.y = 0.52;
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    rover.add(bodyMesh);

    // Lower Dark Armored Skid Underbody
    const skidMesh = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.38, 5.8), darkBodyMat);
    skidMesh.position.set(0, 0.45, 0);
    skidMesh.castShadow = true;
    rover.add(skidMesh);

    // Sleek Flush Sloped Windshield & Panoramic Canopy Glass
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.05, 1.62);
    glassShape.lineTo(0.32, 1.96);
    glassShape.lineTo(2.15, 1.28);
    glassShape.lineTo(-1.05, 1.28);
    glassShape.closePath();

    const glassGeo = new THREE.ExtrudeGeometry(glassShape, { depth: 2.75, bevelEnabled: false });
    glassGeo.translate(0, 0, -1.375);
    glassGeo.rotateY(-Math.PI / 2);
    const glassCabin = new THREE.Mesh(glassGeo, glassMat);
    glassCabin.position.y = 0.54;
    rover.add(glassCabin);

    // Side Window Glass Inserts
    const sideWin = new THREE.Mesh(new THREE.BoxGeometry(3.28, 0.42, 2.0), glassMat);
    sideWin.position.set(0, 1.95, 0.25);
    rover.add(sideWin);

    // 2. Heavy-Duty Tubular Steel Rock Sliders & Off-Road Front/Rear Bumpers
    [-1.78, 1.78].forEach(sideX => {
        const sliderGeo = new THREE.CylinderGeometry(0.11, 0.11, 3.3, 10);
        sliderGeo.rotateX(Math.PI / 2);
        const slider = new THREE.Mesh(sliderGeo, steelArmorMat);
        slider.position.set(sideX, 0.58, 0);
        rover.add(slider);
    });

    // Front Steel Skid Bumper + Amber Fog Cubes
    const frontBumper = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.42, 0.55), steelArmorMat);
    frontBumper.position.set(0, 0.72, 3.22);
    frontBumper.castShadow = true;
    rover.add(frontBumper);

    const fogMat = new THREE.MeshBasicMaterial({ color: 0xffb700 });
    [-1.25, 1.25].forEach(fx => {
        const fog = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.1), fogMat);
        fog.position.set(fx, 0.74, 3.5);
        rover.add(fog);
    });

    // Rear Steel Bumper
    const rearBumper = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.42, 0.5), steelArmorMat);
    rearBumper.position.set(0, 0.75, -3.18);
    rover.add(rearBumper);

    // Signature Cybertruck Full-Width Front White LED Lightbar
    const frontBar = new THREE.Mesh(
        new THREE.BoxGeometry(3.05, 0.12, 0.12),
        new THREE.MeshBasicMaterial({ color: 0xeff6ff })
    );
    frontBar.position.set(0, 1.36, 3.25);
    rover.add(frontBar);

    // Signature Cybertruck Full-Width Rear Red LED Taillight Bar (Reactive to Braking!)
    rearLightMat = new THREE.MeshBasicMaterial({ color: 0xb91c1c });
    const rearBar = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.14, 0.12), rearLightMat);
    rearBar.position.set(0, 1.52, -3.2);
    rover.add(rearBar);

    // Angular Trapezoidal Fender Arches
    [-1.75, 1.75].forEach(sideX => {
        [-1.95, 1.95].forEach(posZ => {
            const archTop = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 1.45), darkBodyMat);
            archTop.position.set(sideX, 1.35, posZ);
            rover.add(archTop);
        });
    });

    // 3. Flush Modular Overlanding Bed Rack + Compact Angled Spare Tire & Orange Traction Boards
    const rackFrame = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.22, 2.2), darkBodyMat);
    rackFrame.position.set(0, 1.88, -1.75);
    rover.add(rackFrame);

    // Recessed Angled Spare Tire Mounted Low on Rear Vault
    const spareGroup = new THREE.Group();
    spareGroup.position.set(0, 2.22, -1.75);
    spareGroup.rotation.x = -0.32;
    const spareTire = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.55, 18), new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.9 }));
    const spareRim = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.57, 12), steelArmorMat);
    spareGroup.add(spareTire, spareRim);
    rover.add(spareGroup);

    // Orange Recovery Traction Boards Mounted Flush on Rack Sides
    const boardMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.55 });
    [-1.42, 1.42].forEach(bx => {
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 1.65), boardMat);
        board.position.set(bx, 1.92, -1.75);
        rover.add(board);
    });

    // 4. Roof Brow Amber Rally Pods
    const amberMat = new THREE.MeshBasicMaterial({ color: 0xffb700 });
    const housingMat = darkBodyMat;
    [-0.9, -0.3, 0.3, 0.9].forEach(px => {
        const housing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.28), housingMat);
        housing.position.set(px, 2.52, 0.38);
        rover.add(housing);

        const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 10), amberMat);
        lens.rotation.x = Math.PI / 2;
        lens.position.set(px, 2.52, 0.53);
        rover.add(lens);
    });

    roverSpotLights = [];
    headlightCones = [];
    thrusterFlames = [];

    // Forward Dual Headlight Spotlights + Soft Volumetric Light Cones (+Z Forward!)
    const coneGeo = new THREE.ConeGeometry(2.4, 16, 16, 1, true);
    coneGeo.translate(0, -8, 0);
    coneGeo.rotateX(-Math.PI / 2); // Tip at z=0, wide flare at z=+16 forward
    const coneMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.06,
        side: THREE.DoubleSide,
        depthWrite: false
    });

    [-1.05, 1.05].forEach(dir => {
        const spot = new THREE.SpotLight(0xf8fafc, 1.85, 48, Math.PI / 5.5, 0.45);
        spot.position.set(dir, 1.35, 3.2);
        spot.target.position.set(dir, -0.5, 26);
        rover.add(spot);
        rover.add(spot.target);
        roverSpotLights.push(spot);

        const cone = new THREE.Mesh(coneGeo, coneMat);
        cone.position.set(dir, 1.34, 3.35);
        cone.rotation.x = 0.08;
        rover.add(cone);
        headlightCones.push(cone);
    });

    // Dual Rear Turbo Thruster Glow Cones (Flare when Shift Boost is active)
    const flameGeo = new THREE.ConeGeometry(0.32, 1.6, 10);
    flameGeo.rotateX(-Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.85,
        depthWrite: false
    });
    [-0.75, 0.75].forEach(fx => {
        const flame = new THREE.Mesh(flameGeo, flameMat);
        flame.position.set(fx, 0.78, -3.7);
        flame.visible = false;
        rover.add(flame);
        thrusterFlames.push(flame);
    });

    // 5. 37-Inch Offroad Tires, 6-Spoke Beadlock Rims, Red Coilovers & Articulated A-Arms
    const shockMat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.75, roughness: 0.3 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x16191f, roughness: 0.92, metalness: 0.05 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x263142, metalness: 0.9, roughness: 0.25 });
    const beadMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });

    const tireGeo = new THREE.CylinderGeometry(1.18, 1.18, 0.95, 24);
    tireGeo.rotateZ(Math.PI / 2);

    const rimGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.98, 16);
    rimGeo.rotateZ(Math.PI / 2);

    const beadGeo = new THREE.TorusGeometry(0.66, 0.04, 6, 16);
    beadGeo.rotateY(Math.PI / 2);

    const lugGeo = new THREE.BoxGeometry(1.0, 0.16, 0.24);
    const spokeGeo = new THREE.BoxGeometry(1.01, 1.24, 0.14);

    const wheelCoords = [
        { x: -2.05, z: 1.95 },  // 0: Front Left
        { x: 2.05, z: 1.95 },   // 1: Front Right
        { x: -2.05, z: -1.95 }, // 2: Rear Left
        { x: 2.05, z: -1.95 }   // 3: Rear Right
    ];

    wheelCoords.forEach((wc, idx) => {
        // Red Coilover Shock
        const shock = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.05, 10), shockMat);
        shock.position.set(wc.x * 0.72, 0.72, wc.z);
        shock.rotation.z = wc.x < 0 ? 0.28 : -0.28;
        rover.add(shock);
        shocks.push(shock);

        // Articulated Lower Suspension A-Arm connecting Chassis to Hub
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.22), steelArmorMat);
        arm.position.set(wc.x * 0.58, 0.25, wc.z);
        rover.add(arm);
        controlArms.push({ mesh: arm, side: wc.x < 0 ? -1 : 1, baseX: wc.x * 0.58 });

        // Steering Pivot
        const pivot = new THREE.Group();
        pivot.position.set(wc.x, 0, wc.z);
        rover.add(pivot);
        wheelPivots.push(pivot);

        // Rolling Wheel Group
        const wGroup = new THREE.Group();
        const tire = new THREE.Mesh(tireGeo, tireMat);
        tire.castShadow = true;
        wGroup.add(tire);

        const rim = new THREE.Mesh(rimGeo, rimMat);
        wGroup.add(rim);

        // Outer & Inner Beadlock Rings
        const outerBead = new THREE.Mesh(beadGeo, beadMat);
        outerBead.position.x = wc.x < 0 ? -0.49 : 0.49;
        wGroup.add(outerBead);

        // 3 Cross-Spokes on Rim
        for (let s = 0; s < 3; s++) {
            const spoke = new THREE.Mesh(spokeGeo, steelMat);
            spoke.rotation.x = (s * Math.PI) / 3;
            wGroup.add(spoke);
        }

        // Chunky Radial Off-Road Tread Lugs (So rolling motion is unmistakably visible!)
        for (let t = 0; t < 10; t++) {
            const angle = (t / 10) * Math.PI * 2;
            const lug = new THREE.Mesh(lugGeo, tireMat);
            lug.position.set(0, Math.cos(angle) * 1.18, Math.sin(angle) * 1.18);
            lug.rotation.x = -angle;
            wGroup.add(lug);
        }

        pivot.add(wGroup);
        wheels.push(wGroup);
    });

    rover.position.set(vehicle.x, vehicle.y, vehicle.z);
    scene.add(rover);
}

// ==========================================================================
// 13. LUNAR REGOLITH DUST PARTICLE POOL
// ==========================================================================
function createDustPool() {
    const dustGeo = new THREE.DodecahedronGeometry(0.45, 0);
    const dustMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.45 });

    for (let i = 0; i < 60; i++) {
        const mesh = new THREE.Mesh(dustGeo, dustMat.clone());
        mesh.visible = false;
        scene.add(mesh);
        dustParticles.push({
            mesh: mesh,
            vx: 0, vy: 0, vz: 0,
            life: 0, maxLife: 0.7
        });
    }
}

function spawnDust(wx, wy, wz, dirX, dirZ, intensity) {
    for (let i = 0; i < dustParticles.length; i++) {
        const p = dustParticles[i];
        if (p.life <= 0) {
            p.mesh.position.set(wx + (Math.random() - 0.5) * 0.6, wy + 0.35, wz + (Math.random() - 0.5) * 0.6);
            p.vx = -dirX * (4 + Math.random() * 6) + (Math.random() - 0.5) * 3;
            p.vy = 1.6 + Math.random() * 2.5 * intensity;
            p.vz = -dirZ * (4 + Math.random() * 6) + (Math.random() - 0.5) * 3;
            p.life = 0.55 + Math.random() * 0.35;
            p.maxLife = p.life;
            p.mesh.scale.setScalar(0.6 + intensity * 0.6);
            p.mesh.visible = true;
            break;
        }
    }
}

function updateDust(dt) {
    for (let i = 0; i < dustParticles.length; i++) {
        const p = dustParticles[i];
        if (p.life > 0) {
            p.life -= dt;
            if (p.life <= 0) {
                p.mesh.visible = false;
                continue;
            }
            p.mesh.position.x += p.vx * dt;
            p.mesh.position.y += p.vy * dt;
            p.mesh.position.z += p.vz * dt;
            p.vy -= 3.2 * dt; // Low lunar gravity settling
            const ratio = p.life / p.maxLife;
            p.mesh.scale.setScalar(1.8 - ratio * 0.9);
            p.mesh.material.opacity = ratio * 0.38;
        }
    }
}

// ==========================================================================
// 14. HUD CACHE, SECTOR DIRECTORY, WAYPOINT COMPASS & LIVE RADAR RENDERER
// ==========================================================================
function initHUD() {
    hudRefs.speedVal = document.getElementById('speed-val');
    hudRefs.boostFill = document.getElementById('boost-fill');
    hudRefs.zoneEl = document.getElementById('current-zone');
    hudRefs.radarStatusEl = document.getElementById('radar-status');
    hudRefs.radarCanvas = document.getElementById('radar-canvas');
    hudRefs.prompt = document.getElementById('proximity-prompt');
    hudRefs.promptTitle = document.getElementById('prompt-target-title');
    hudRefs.mobileInteract = document.getElementById('mobile-interact-btn');
    hudRefs.exploredCount = document.getElementById('explored-count');
    hudRefs.sectorDrawer = document.getElementById('sector-drawer');
    hudRefs.sectorList = document.getElementById('sector-list');
    hudRefs.sectorMapToggle = document.getElementById('sector-map-toggle');
    hudRefs.waypointBanner = document.getElementById('waypoint-banner');
    hudRefs.waypointDot = document.getElementById('waypoint-dot');
    hudRefs.waypointName = document.getElementById('waypoint-name');
    hudRefs.waypointArrow = document.getElementById('waypoint-arrow');
    hudRefs.waypointDist = document.getElementById('waypoint-dist');
    hudRefs.cameraModeLabel = document.getElementById('camera-mode-label');
    hudRefs.headlightToggle = document.getElementById('headlight-toggle');
    hudRefs.audioToggle = document.getElementById('audio-toggle');
    hudRefs.audioIconOn = document.getElementById('audio-icon-on');
    hudRefs.audioIconOff = document.getElementById('audio-icon-off');
    hudRefs.modal = document.getElementById('inspection-modal');

    // Load previously visited sectors safely
    try {
        const saved = JSON.parse(localStorage.getItem('lunar_visited_sectors') || '[]');
        if (Array.isArray(saved)) saved.forEach(id => visitedStations.add(id));
    } catch (e) {}

    // Setup HiDPI Radar Canvas
    if (hudRefs.radarCanvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssSize = hudRefs.radarCanvas.clientWidth || 96;
        hudRefs.radarCanvas.width = cssSize * dpr;
        hudRefs.radarCanvas.height = cssSize * dpr;
    }

    renderSectorList();
    updateExploredBadge();
    updateWaypointUI();
}

function markStationVisited(stationId) {
    if (!stationId || visitedStations.has(stationId)) return;
    visitedStations.add(stationId);
    try {
        localStorage.setItem('lunar_visited_sectors', JSON.stringify(Array.from(visitedStations)));
    } catch (e) {}
    updateExploredBadge();
    renderSectorList();
}

function updateExploredBadge() {
    if (hudRefs.exploredCount) {
        hudRefs.exploredCount.innerText = `${visitedStations.size}/${CITIES_CONFIG.length}`;
    }
}

function toggleSectorDrawer(forceState) {
    isSectorDrawerOpen = typeof forceState === 'boolean' ? forceState : !isSectorDrawerOpen;
    if (hudRefs.sectorDrawer) {
        hudRefs.sectorDrawer.classList.toggle('hidden', !isSectorDrawerOpen);
    }
    if (hudRefs.sectorMapToggle) {
        hudRefs.sectorMapToggle.setAttribute('aria-expanded', String(isSectorDrawerOpen));
        hudRefs.sectorMapToggle.classList.toggle('is-active', isSectorDrawerOpen);
    }
    if (isSectorDrawerOpen) renderSectorList();
}

function setWaypoint(cityId) {
    activeWaypointId = cityId;
    updateWaypointUI();
    renderSectorList();
}

function warpToCity(cityId) {
    const city = CITIES_CONFIG.find(c => c.id === cityId);
    if (!city) return;

    // Deploy rover cleanly on the city's clear South cross-boulevard facing the central plaza
    const targetX = city.x;
    const targetZ = city.z + 36;

    vehicle.x = targetX;
    vehicle.z = targetZ;
    vehicle.y = getTerrainHeight(targetX, targetZ) + 1.18;
    vehicle.vy = 0;
    vehicle.speed = 0;
    vehicle.lateralSpeed = 0;
    vehicle.angle = Math.PI; // Facing North (-Z) straight down the central avenue
    vehicle.pitch = 0;
    vehicle.roll = 0;
    cameraOrbit.yawOffset = 0;
    cameraOrbit.pitchOffset = 0;

    if (rover) {
        rover.position.set(vehicle.x, vehicle.y, vehicle.z);
        rover.rotation.set(0, vehicle.angle, 0);
    }

    setWaypoint(null);
    toggleSectorDrawer(false);
    playInspectionChime();
}

function renderSectorList() {
    if (!hudRefs.sectorList) return;
    hudRefs.sectorList.innerHTML = '';

    CITIES_CONFIG.forEach(c => {
        const dist = Math.round(Math.hypot(vehicle.x - c.x, vehicle.z - c.z));
        const visited = visitedStations.has(c.id);
        const isTarget = activeWaypointId === c.id;

        const item = document.createElement('div');
        item.className = `sector-item${isTarget ? ' is-target' : ''}`;
        item.innerHTML = `
            <div class="sector-item-info">
                <span class="sector-swatch" style="background:${c.hex}; box-shadow:0 0 8px ${c.hex}"></span>
                <div style="min-width:0">
                    <div class="sector-item-name">${c.short}</div>
                    <div class="sector-item-meta">
                        <span>${dist}m</span>
                        ${visited ? '<span class="sector-visited-tag">✓ VISITED</span>' : '<span>UNEXPLORED</span>'}
                    </div>
                </div>
            </div>
            <div class="sector-item-actions">
                <button type="button" class="sector-act-btn locate-btn">${isTarget ? 'LOCKED' : 'LOCATE'}</button>
                <button type="button" class="sector-act-btn warp-btn">WARP</button>
            </div>
        `;

        item.querySelector('.locate-btn').addEventListener('click', () => {
            setWaypoint(isTarget ? null : c.id);
        });
        item.querySelector('.warp-btn').addEventListener('click', () => {
            warpToCity(c.id);
        });

        hudRefs.sectorList.appendChild(item);
    });
}

function updateWaypointUI() {
    if (!hudRefs.waypointBanner) return;
    if (!activeWaypointId) {
        hudRefs.waypointBanner.classList.add('hidden');
        return;
    }

    const target = CITIES_CONFIG.find(c => c.id === activeWaypointId);
    if (!target) {
        hudRefs.waypointBanner.classList.add('hidden');
        return;
    }

    const dx = target.x - vehicle.x;
    const dz = target.z - vehicle.z;
    const dist = Math.hypot(dx, dz);

    // Auto-clear waypoint when rover reaches city plaza
    if (dist < target.radius * 0.65) {
        activeWaypointId = null;
        hudRefs.waypointBanner.classList.add('hidden');
        renderSectorList();
        return;
    }

    hudRefs.waypointBanner.classList.remove('hidden');
    if (hudRefs.waypointDot) {
        hudRefs.waypointDot.style.background = target.hex;
        hudRefs.waypointDot.style.color = target.hex;
    }
    if (hudRefs.waypointName) hudRefs.waypointName.innerText = target.short;
    if (hudRefs.waypointDist) hudRefs.waypointDist.innerText = `${Math.round(dist)}m`;

    if (hudRefs.waypointArrow) {
        const targetBearing = Math.atan2(dx, dz);
        const relAngle = vehicle.angle - targetBearing;
        const deg = (relAngle * 180) / Math.PI;
        hudRefs.waypointArrow.style.transform = `rotate(${deg.toFixed(1)}deg)`;
    }
}

function updateRadarMinimap(dt = 0.016) {
    const canvas = hudRefs.radarCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const scaleFactor = w / 96;
    const mapScale = (w * 0.42) / 560; // Map [-560, 560] nicely inside radar disc

    ctx.clearRect(0, 0, w, h);

    // Subtle rotating radar sweep beam
    radarSweepAngle = (radarSweepAngle + dt * 1.45) % (Math.PI * 2);
    const sweepGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, w * 0.48);
    sweepGrad.addColorStop(0, 'rgba(0, 240, 255, 0.02)');
    sweepGrad.addColorStop(1, 'rgba(0, 240, 255, 0.14)');
    ctx.save();
    ctx.fillStyle = sweepGrad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, w * 0.47, radarSweepAngle - 0.55, radarSweepAngle);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Concentric range rings
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.16)';
    ctx.lineWidth = Math.max(1, scaleFactor * 0.75);
    [16, 30, 43].forEach(r => {
        ctx.beginPath();
        ctx.arc(cx, cy, r * scaleFactor, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Highway lines on radar
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = Math.max(1, scaleFactor * 0.75);
    const hub = CITIES_CONFIG[0];
    const outer = CITIES_CONFIG.slice(1);
    outer.forEach(t => {
        ctx.beginPath();
        ctx.moveTo(cx + hub.x * mapScale, cy + hub.z * mapScale);
        ctx.lineTo(cx + t.x * mapScale, cy + t.z * mapScale);
        ctx.stroke();
    });
    for (let i = 0; i < outer.length; i++) {
        const a = outer[i];
        const b = outer[(i + 1) % outer.length];
        ctx.beginPath();
        ctx.moveTo(cx + a.x * mapScale, cy + a.z * mapScale);
        ctx.lineTo(cx + b.x * mapScale, cy + b.z * mapScale);
        ctx.stroke();
    }

    // City dots + visited ring + pulsing active waypoint ring
    const pulse = 0.5 + 0.5 * Math.sin(performance.now() * 0.006);
    CITIES_CONFIG.forEach(c => {
        const dotX = cx + c.x * mapScale;
        const dotY = cy + c.z * mapScale;

        if (activeWaypointId === c.id) {
            ctx.strokeStyle = c.hex;
            ctx.lineWidth = 1.4 * scaleFactor;
            ctx.beginPath();
            ctx.arc(dotX, dotY, (5.0 + pulse * 2.5) * scaleFactor, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = c.hex;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 3.2 * scaleFactor, 0, Math.PI * 2);
        ctx.fill();

        if (visitedStations.has(c.id)) {
            ctx.strokeStyle = '#22c55e';
            ctx.lineWidth = 1.1 * scaleFactor;
            ctx.beginPath();
            ctx.arc(dotX, dotY, 4.6 * scaleFactor, 0, Math.PI * 2);
            ctx.stroke();
        }
    });

    // Player Rover Marker & Heading Arrow
    const px = cx + vehicle.x * mapScale;
    const pz = cy + vehicle.z * mapScale;
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-vehicle.angle + Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -5 * scaleFactor);
    ctx.lineTo(3.5 * scaleFactor, 4 * scaleFactor);
    ctx.lineTo(0, 2 * scaleFactor);
    ctx.lineTo(-3.5 * scaleFactor, 4 * scaleFactor);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

// ==========================================================================
// 15. WEB AUDIO API SYNTHESIZER ENGINE
// ==========================================================================
function initAudio() {
    if (audioCtx) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioCtx();

        engineOsc = audioCtx.createOscillator();
        engineGain = audioCtx.createGain();

        engineOsc.type = 'sawtooth';
        engineOsc.frequency.value = 52;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 210;

        engineGain.gain.value = 0.03;

        engineOsc.connect(filter);
        filter.connect(engineGain);
        engineGain.connect(audioCtx.destination);

        engineOsc.start();
    } catch (e) {
        console.warn('AudioContext not supported:', e);
    }
}

function updateEngineAudio(speedPercent) {
    if (!audioCtx || !engineOsc || !soundEnabled) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const targetFreq = 52 + speedPercent * 175;
    engineOsc.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.08);

    const targetGain = speedPercent > 0.04 ? 0.065 : 0.018;
    engineGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.08);
}

function playInspectionChime() {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) initAudio();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1046.5, audioCtx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.11, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
    } catch (e) {}
}

function playImpactSound(intensity) {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) initAudio();
        if (audioCtx.state === 'suspended') audioCtx.resume();

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(105, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(28, audioCtx.currentTime + 0.14);

        const volume = Math.min(0.2, Math.max(0.04, intensity * 0.22));
        gain.gain.setValueAtTime(volume, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
}

// ==========================================================================
// 16. EVENT LISTENERS, TOUCH CONTROLS, ORBIT CAMERA & RAYCAST CLICK
// ==========================================================================
function cycleCameraMode() {
    cameraModeIndex = (cameraModeIndex + 1) % CAMERA_MODES.length;
    cameraOrbit.yawOffset = 0;
    cameraOrbit.pitchOffset = 0;
    cameraOrbit.zoom = 1.0;
    if (hudRefs.cameraModeLabel) {
        hudRefs.cameraModeLabel.innerText = CAMERA_MODES[cameraModeIndex];
    }
}

function toggleHeadlights() {
    headlightsEnabled = !headlightsEnabled;
    roverSpotLights.forEach(s => {
        s.intensity = headlightsEnabled ? 1.85 : 0;
    });
    headlightCones.forEach(c => {
        c.visible = headlightsEnabled;
    });
    if (hudRefs.headlightToggle) {
        hudRefs.headlightToggle.classList.toggle('is-active', headlightsEnabled);
        hudRefs.headlightToggle.setAttribute('aria-pressed', String(headlightsEnabled));
    }
}

function resetRoverToSafeSpot() {
    vehicle.speed = 0;
    vehicle.lateralSpeed = 0;
    vehicle.vy = 0;
    vehicle.x = 0;
    vehicle.z = 45;
    vehicle.y = getTerrainHeight(0, 45) + 1.25;
    vehicle.angle = Math.PI;
    vehicle.pitch = 0;
    vehicle.roll = 0;
    cameraOrbit.yawOffset = 0;
    cameraOrbit.pitchOffset = 0;
}

function bindHoldButton(btnId, keyName) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const setPressed = (down) => {
        initAudio();
        keys[keyName] = down;
        btn.classList.toggle('is-pressed', down);
    };
    btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture?.(e.pointerId);
        setPressed(true);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => {
        btn.addEventListener(ev, () => setPressed(false));
    });
}

function handleCanvasClickRay(clientX, clientY) {
    if (!camera || clickableTargets.length === 0) return;
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
    );
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects(clickableTargets, true);
    if (hits.length > 0) {
        let obj = hits[0].object;
        while (obj && !obj.userData?.cityId) obj = obj.parent;
        if (obj && obj.userData?.cityId) {
            const cid = obj.userData.cityId;
            if (activeStationNear === cid) {
                triggerInspection(cid);
            } else {
                setWaypoint(cid);
                playInspectionChime();
            }
        }
    }
}

function setupEventListeners() {
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('blur', () => { keys = {}; });

    window.addEventListener('keydown', (e) => {
        const keyLower = e.key.toLowerCase();
        if (keyLower === 'escape') {
            if (isModalOpen) closeModal();
            else if (isSectorDrawerOpen) toggleSectorDrawer(false);
            return;
        }
        if (keyLower === 'm') {
            toggleSectorDrawer();
            return;
        }
        if (isModalOpen) return; // Pause vehicle controls while modal is open

        initAudio();
        keys[keyLower] = true;
        keys[e.code] = true;

        if (keyLower === 'e') {
            triggerInspection();
        } else if (keyLower === 'c') {
            cycleCameraMode();
        } else if (keyLower === 'h') {
            toggleHeadlights();
        } else if (keyLower === 'r') {
            resetRoverToSafeSpot();
        }
    });

    window.addEventListener('keyup', (e) => {
        keys[e.key.toLowerCase()] = false;
        keys[e.code] = false;
    });

    // Pointer Orbit & Click-to-Target on 3D Canvas
    const canvas = renderer.domElement;
    if (canvas) {
        canvas.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            cameraOrbit.dragging = true;
            cameraOrbit.moved = false;
            cameraOrbit.pointerId = e.pointerId;
            cameraOrbit.startX = e.clientX;
            cameraOrbit.startY = e.clientY;
            cameraOrbit.lastX = e.clientX;
            cameraOrbit.lastY = e.clientY;
        });

        window.addEventListener('pointermove', (e) => {
            if (!cameraOrbit.dragging || e.pointerId !== cameraOrbit.pointerId) return;
            const dx = e.clientX - cameraOrbit.lastX;
            const dy = e.clientY - cameraOrbit.lastY;
            cameraOrbit.lastX = e.clientX;
            cameraOrbit.lastY = e.clientY;
            if (Math.hypot(e.clientX - cameraOrbit.startX, e.clientY - cameraOrbit.startY) > 6) {
                cameraOrbit.moved = true;
            }
            cameraOrbit.yawOffset -= dx * 0.0055;
            cameraOrbit.pitchOffset = Math.max(-0.22, Math.min(0.65, cameraOrbit.pitchOffset + dy * 0.004));
            cameraOrbit.idleTimer = 0;
        });

        window.addEventListener('pointerup', (e) => {
            if (!cameraOrbit.dragging || e.pointerId !== cameraOrbit.pointerId) return;
            const wasClick = !cameraOrbit.moved;
            cameraOrbit.dragging = false;
            cameraOrbit.pointerId = null;
            if (wasClick && !isModalOpen) {
                handleCanvasClickRay(e.clientX, e.clientY);
            }
        });

        canvas.addEventListener('wheel', (e) => {
            if (isModalOpen) return;
            e.preventDefault();
            cameraOrbit.zoom = Math.max(0.68, Math.min(1.85, cameraOrbit.zoom + e.deltaY * 0.0008));
        }, { passive: false });
    }

    // Audio toggle button with SVG state switch
    if (hudRefs.audioToggle) {
        hudRefs.audioToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            hudRefs.audioToggle.classList.toggle('is-muted', !soundEnabled);
            hudRefs.audioToggle.setAttribute('aria-pressed', String(soundEnabled));
            if (hudRefs.audioIconOn) hudRefs.audioIconOn.classList.toggle('is-hidden', !soundEnabled);
            if (hudRefs.audioIconOff) hudRefs.audioIconOff.classList.toggle('is-hidden', soundEnabled);
            if (!soundEnabled && engineGain && audioCtx) {
                engineGain.gain.setValueAtTime(0, audioCtx.currentTime);
            }
        });
    }

    // Camera & Headlight HUD buttons
    const camBtn = document.getElementById('camera-toggle');
    if (camBtn) camBtn.addEventListener('click', cycleCameraMode);
    if (hudRefs.headlightToggle) hudRefs.headlightToggle.addEventListener('click', toggleHeadlights);

    // Sector Map Drawer & Radar Click
    if (hudRefs.sectorMapToggle) hudRefs.sectorMapToggle.addEventListener('click', () => toggleSectorDrawer());
    const radarBtn = document.getElementById('radar-widget-btn');
    if (radarBtn) radarBtn.addEventListener('click', () => toggleSectorDrawer());
    const drawerClose = document.getElementById('sector-drawer-close');
    if (drawerClose) drawerClose.addEventListener('click', () => toggleSectorDrawer(false));

    // Waypoint Banner buttons
    const warpBtn = document.getElementById('waypoint-warp-btn');
    if (warpBtn) warpBtn.addEventListener('click', () => { if (activeWaypointId) warpToCity(activeWaypointId); });
    const clearWpBtn = document.getElementById('waypoint-clear-btn');
    if (clearWpBtn) clearWpBtn.addEventListener('click', () => setWaypoint(null));

    // Proximity Prompt & Mobile Interact Click
    if (hudRefs.prompt) {
        hudRefs.prompt.addEventListener('click', () => {
            initAudio();
            triggerInspection();
        });
    }
    if (hudRefs.mobileInteract) {
        hudRefs.mobileInteract.addEventListener('click', () => {
            initAudio();
            triggerInspection();
        });
    }

    // Touch Driving Buttons
    bindHoldButton('touch-left', 'a');
    bindHoldButton('touch-right', 'd');
    bindHoldButton('touch-gas', 'w');
    bindHoldButton('touch-brake', ' ');
    bindHoldButton('touch-boost', 'shift');

    // Modal Actions, Backdrop Close & Prev/Next Sector
    const modalClose = document.getElementById('modal-close');
    const modalExit = document.getElementById('modal-exit-btn');
    const modalPrev = document.getElementById('modal-prev-btn');
    const modalNext = document.getElementById('modal-next-btn');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalExit) modalExit.addEventListener('click', closeModal);
    if (hudRefs.modal) {
        hudRefs.modal.addEventListener('click', (e) => {
            if (e.target === hudRefs.modal) closeModal();
        });
    }
    if (modalPrev) modalPrev.addEventListener('click', () => stepModalStation(-1));
    if (modalNext) modalNext.addEventListener('click', () => stepModalStation(1));
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);

    if (hudRefs.radarCanvas) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const cssSize = hudRefs.radarCanvas.clientWidth || 96;
        hudRefs.radarCanvas.width = cssSize * dpr;
        hudRefs.radarCanvas.height = cssSize * dpr;
    }
}

// ==========================================================================
// 17. PROXIMITY INSPECTION, SECTOR HUD & MODAL HANDLER
// ==========================================================================
function checkProximity() {
    let closestStation = null;
    let minDist = Infinity;

    for (let i = 0; i < stationBeacons.length; i++) {
        const st = stationBeacons[i];
        const dist = Math.hypot(rover.position.x - st.x, rover.position.z - st.z);
        if (dist < st.radius && dist < minDist) {
            minDist = dist;
            closestStation = st;
        }
    }

    const nextZoneId = closestStation ? closestStation.id : (rover.position.z < -260 ? 'mountain_pass' : 'highways');

    if (closestStation) {
        activeStationNear = closestStation.id;
        markStationVisited(closestStation.id);
        if (lastZoneId !== nextZoneId) {
            if (hudRefs.promptTitle) hudRefs.promptTitle.innerText = closestStation.name;
            if (hudRefs.prompt) hudRefs.prompt.classList.remove('hidden');
            if (hudRefs.mobileInteract) hudRefs.mobileInteract.classList.remove('hidden');
            if (hudRefs.zoneEl) {
                hudRefs.zoneEl.innerText = closestStation.short;
                hudRefs.zoneEl.style.color = closestStation.color;
            }
        }
        if (lastRadarStatus !== 'LOCKED' && hudRefs.radarStatusEl) {
            hudRefs.radarStatusEl.innerText = 'LOCKED';
            lastRadarStatus = 'LOCKED';
        }
    } else {
        activeStationNear = null;
        if (lastZoneId !== nextZoneId) {
            if (hudRefs.prompt) hudRefs.prompt.classList.add('hidden');
            if (hudRefs.mobileInteract) hudRefs.mobileInteract.classList.add('hidden');
            if (hudRefs.zoneEl) {
                hudRefs.zoneEl.innerText = nextZoneId === 'mountain_pass' ? 'MOUNTAIN PASS' : 'LUNAR HIGHWAYS';
                hudRefs.zoneEl.style.color = nextZoneId === 'mountain_pass' ? '#fca5a5' : '#00f0ff';
            }
        }
        const targetStatus = activeWaypointId ? 'TRACKING' : 'SCANNING';
        if (lastRadarStatus !== targetStatus && hudRefs.radarStatusEl) {
            hudRefs.radarStatusEl.innerText = targetStatus;
            lastRadarStatus = targetStatus;
        }
    }
    lastZoneId = nextZoneId;
}

function stepModalStation(dir) {
    const ids = CITIES_CONFIG.map(c => c.id);
    const idx = ids.indexOf(currentModalStationId);
    const nextIdx = (idx + dir + ids.length) % ids.length;
    triggerInspection(ids[nextIdx]);
}

function triggerInspection(explicitStationId) {
    const targetId = explicitStationId || activeStationNear;
    if (!targetId) return;
    const data = STATIONS_DATA[targetId];
    if (!data) return;

    currentModalStationId = targetId;
    isModalOpen = true;
    keys = {};
    markStationVisited(targetId);
    playInspectionChime();

    document.getElementById('modal-category').innerText = data.category;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-subtitle').innerText = data.subtitle;

    let bodyHTML = `<p>${data.desc}</p><ul>`;
    data.bullets.forEach(b => { bodyHTML += `<li>${b}</li>`; });
    bodyHTML += `</ul>`;
    document.getElementById('modal-body').innerHTML = bodyHTML;

    let linksHTML = '';
    data.links.forEach(l => {
        linksHTML += `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="modal-link-btn"><i class="${l.icon}"></i> ${l.text}</a>`;
    });
    document.getElementById('modal-links').innerHTML = linksHTML;

    if (hudRefs.modal) hudRefs.modal.classList.remove('hidden');
}

function closeModal() {
    isModalOpen = false;
    if (hudRefs.modal) hudRefs.modal.classList.add('hidden');
}

// ==========================================================================
// 18. DELTA-TIME OFFROAD PHYSICS, BOOST, ORBIT CAMERA & RENDER LOOP
// ==========================================================================
function animate() {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);
    if (dt <= 0) return;

    const throttle = isModalOpen ? 0 : ((keys['w'] || keys['arrowup']) ? 1 : ((keys['s'] || keys['arrowdown']) ? -1 : 0));
    const steerInput = isModalOpen ? 0 : ((keys['a'] || keys['arrowleft'] ? 1 : 0) - (keys['d'] || keys['arrowright'] ? 1 : 0));
    const handbrake = !isModalOpen && !!keys[' '];
    const wantsBoost = !isModalOpen && !handbrake && throttle > 0 && (!!keys['shift'] || !!keys['ShiftLeft'] || !!keys['ShiftRight']);

    if (wantsBoost && vehicle.boostEnergy > 0.04) {
        vehicle.isBoosting = true;
        vehicle.boostEnergy = Math.max(0, vehicle.boostEnergy - 0.34 * dt);
    } else {
        vehicle.isBoosting = false;
        vehicle.boostEnergy = Math.min(1, vehicle.boostEnergy + 0.22 * dt);
    }

    if (hudRefs.boostFill) {
        hudRefs.boostFill.style.width = `${Math.round(vehicle.boostEnergy * 100)}%`;
        hudRefs.boostFill.style.background = vehicle.isBoosting
            ? 'linear-gradient(90deg, #f59e0b, #00f0ff)'
            : 'linear-gradient(90deg, #00f0ff, #38bdf8)';
    }

    const activeTopSpeed = vehicle.isBoosting ? vehicle.boostSpeed : vehicle.maxSpeed;
    const activeAccel = vehicle.isBoosting ? vehicle.acceleration * 1.55 : vehicle.acceleration;

    // 1. Longitudinal Acceleration, Braking & Coast Drag
    if (handbrake) {
        const drop = vehicle.brakeForce * dt;
        if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - drop);
        else vehicle.speed = Math.min(0, vehicle.speed + drop);
    } else if (throttle > 0) {
        if (vehicle.speed < activeTopSpeed) {
            vehicle.speed = Math.min(vehicle.speed + activeAccel * dt, activeTopSpeed);
        } else {
            vehicle.speed = Math.max(activeTopSpeed, vehicle.speed - vehicle.coastDrag * 1.6 * dt);
        }
    } else if (throttle < 0) {
        const decel = vehicle.speed > 0 ? vehicle.brakeForce : vehicle.acceleration * 0.75;
        vehicle.speed = Math.max(vehicle.speed - decel * dt, vehicle.reverseMax);
    } else {
        const drag = vehicle.coastDrag * dt;
        if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - drag);
        else if (vehicle.speed < 0) vehicle.speed = Math.min(0, vehicle.speed + drag);
    }

    // Reactive Taillight Glow & Boost Thruster Plumes
    if (rearLightMat) {
        const brakingOrReverse = handbrake || throttle < 0;
        rearLightMat.color.setHex(brakingOrReverse ? 0xff1e38 : 0x7f1d1d);
    }
    for (let i = 0; i < thrusterFlames.length; i++) {
        const f = thrusterFlames[i];
        f.visible = vehicle.isBoosting;
        if (vehicle.isBoosting) {
            const flicker = 0.85 + Math.random() * 0.45;
            f.scale.set(1, 1, flicker);
        }
    }

    // 2. Speed-Dependent Ackermann Steering & Subtle Handbrake Drift Slip
    const absSpeed = Math.abs(vehicle.speed);
    const speedNorm = Math.min(1, absSpeed / vehicle.maxSpeed);
    const turnAuthority = Math.min(1, absSpeed / 12.0) * (1.0 - Math.min(0.4, speedNorm * 0.34));
    const dirSign = vehicle.speed >= 0 ? 1 : -1;

    if (steerInput !== 0 && absSpeed > 0.4) {
        const driftBoost = handbrake ? 1.35 : 1.0;
        vehicle.angle += steerInput * vehicle.maxSteering * turnAuthority * dirSign * driftBoost * dt;
        vehicle.lateralSpeed += steerInput * absSpeed * (handbrake ? 0.42 : 0.14) * dt;
    }

    // Lateral Grip Damping
    vehicle.lateralSpeed *= Math.max(0, 1 - (handbrake ? 3.2 : 8.5) * dt);

    // 3. Move & Resolve Collisions
    const sinA = Math.sin(vehicle.angle);
    const cosA = Math.cos(vehicle.angle);
    const rightX = cosA;
    const rightZ = -sinA;

    const rawNextX = vehicle.x + (sinA * vehicle.speed + rightX * vehicle.lateralSpeed) * dt;
    const rawNextZ = vehicle.z + (cosA * vehicle.speed + rightZ * vehicle.lateralSpeed) * dt;

    const boundedX = Math.max(-650, Math.min(650, rawNextX));
    const boundedZ = Math.max(-650, Math.min(650, rawNextZ));

    const collisionResult = resolveCollisions(boundedX, boundedZ, 2.35);
    if (collisionResult.collided) {
        if (absSpeed > 8.0) {
            playImpactSound(Math.min(1, speedNorm));
            vehicle.speed *= -0.22;
        } else {
            vehicle.speed *= 0.25;
        }
        vehicle.lateralSpeed *= 0.3;
    }

    vehicle.x = collisionResult.x;
    vehicle.z = collisionResult.z;

    // 4. 4-Wheel Raycast Terrain Contact + Vertical Spring-Damper Gravity Physics
    const wheelOffsets = [
        { x: -2.05, z: 1.95 },  // Front Left
        { x: 2.05, z: 1.95 },   // Front Right
        { x: -2.05, z: -1.95 }, // Rear Left
        { x: 2.05, z: -1.95 }   // Rear Right
    ];

    const groundY = wheelOffsets.map(w => {
        const wx = vehicle.x + (w.x * cosA + w.z * sinA);
        const wz = vehicle.z + (-w.x * sinA + w.z * cosA);
        return getTerrainHeight(wx, wz);
    });

    const frontAvg = (groundY[0] + groundY[1]) * 0.5;
    const rearAvg = (groundY[2] + groundY[3]) * 0.5;
    const minusXAvg = (groundY[0] + groundY[2]) * 0.5;
    const plusXAvg = (groundY[1] + groundY[3]) * 0.5;
    const avgGroundY = (groundY[0] + groundY[1] + groundY[2] + groundY[3]) * 0.25;

    const rideHeight = 1.18;
    const targetChassisY = avgGroundY + rideHeight;
    const compression = targetChassisY - vehicle.y;

    if (compression > -0.15) {
        vehicle.grounded = true;
        const springForce = compression * 95.0 - vehicle.vy * 14.0;
        vehicle.vy += springForce * dt;
        vehicle.y += vehicle.vy * dt;
        if (vehicle.y < avgGroundY + 0.72) {
            vehicle.y = avgGroundY + 0.72;
            if (vehicle.vy < 0) vehicle.vy = 0;
        }
    } else {
        vehicle.grounded = false;
        vehicle.vy -= 26.0 * dt;
        vehicle.y += vehicle.vy * dt;
    }

    const targetPitch = -Math.atan2(frontAvg - rearAvg, 3.9);
    const targetTerrainRoll = Math.atan2(plusXAvg - minusXAvg, 4.1);
    const cornerLean = steerInput * Math.min(1, speedNorm) * 0.065;
    const accelSquat = (throttle > 0 ? (vehicle.isBoosting ? -0.055 : -0.035) : (handbrake || throttle < 0 ? 0.045 : 0)) * (vehicle.grounded ? 1 : 0);

    const smoothAttitude = 1 - Math.exp(-10 * dt);
    vehicle.pitch += ((targetPitch + accelSquat) - vehicle.pitch) * smoothAttitude;
    vehicle.visualRollBias += (cornerLean - vehicle.visualRollBias) * (1 - Math.exp(-8 * dt));
    vehicle.roll += ((targetTerrainRoll + vehicle.visualRollBias) - vehicle.roll) * smoothAttitude;

    rover.position.set(vehicle.x, vehicle.y, vehicle.z);
    rover.rotation.set(vehicle.pitch, vehicle.angle, vehicle.roll);

    // 5. Visual Front Steering, Tire Rolling, Shocks & A-Arms
    const targetSteer = steerInput * 0.44;
    vehicle.steerAngle += (targetSteer - vehicle.steerAngle) * (1 - Math.exp(-14 * dt));

    if (wheelPivots[0]) wheelPivots[0].rotation.y = vehicle.steerAngle;
    if (wheelPivots[1]) wheelPivots[1].rotation.y = vehicle.steerAngle;

    const wheelSpinDelta = (vehicle.speed * dt) / 1.18;
    wheels.forEach((wGroup, i) => {
        wGroup.rotation.x += wheelSpinDelta;

        const targetLocalY = Math.max(-0.55, Math.min(0.55, groundY[i] - (vehicle.y - rideHeight)));
        wGroup.position.y += (targetLocalY - wGroup.position.y) * (1 - Math.exp(-18 * dt));

        if (shocks[i]) {
            shocks[i].position.y = 0.72 + wGroup.position.y * 0.48;
            const springRatio = 1.0 - wGroup.position.y * 0.5;
            shocks[i].scale.set(1.0, Math.max(0.45, Math.min(1.45, springRatio)), 1.0);
        }
        if (controlArms[i]) {
            const ca = controlArms[i];
            ca.mesh.position.y = 0.22 + wGroup.position.y * 0.45;
            ca.mesh.rotation.z = ca.side * (-wGroup.position.y * 0.42);
        }
    });

    // 6. Regolith Dust Trail Behind Rear Tires (Extra intense on boost/drift)
    dustTimer += dt;
    const dustInterval = vehicle.isBoosting ? 0.025 : 0.045;
    if (vehicle.grounded && absSpeed > 12 && dustTimer > dustInterval) {
        dustTimer = 0;
        [-1.95, 1.95].forEach(sideX => {
            const wx = vehicle.x + (sideX * cosA - 2.3 * sinA);
            const wz = vehicle.z + (-sideX * sinA - 2.3 * cosA);
            spawnDust(wx, vehicle.y - 1.0, wz, sinA, cosA, Math.min(1.35, speedNorm));
        });
    }
    updateDust(dt);

    // 7. Interactive Multi-Mode Orbit & Velocity-Reactive Camera
    if (!cameraOrbit.dragging) {
        cameraOrbit.idleTimer += dt;
        if (absSpeed > 6 && cameraOrbit.idleTimer > 2.2) {
            const recenter = 1 - Math.exp(-2.8 * dt);
            cameraOrbit.yawOffset += (0 - cameraOrbit.yawOffset) * recenter;
            cameraOrbit.pitchOffset += (0 - cameraOrbit.pitchOffset) * recenter;
        }
    }

    const camMode = CAMERA_MODES[cameraModeIndex];
    let baseBack = 16.5;
    let baseHeight = 7.4;
    let baseFov = 58;
    let lookAhead = 7.5 + speedNorm * 6.0;

    if (camMode === 'CLOSE') {
        baseBack = 11.2;
        baseHeight = 4.6;
        baseFov = 62;
        lookAhead = 9.0 + speedNorm * 6.5;
    } else if (camMode === 'DRONE') {
        baseBack = 32.0;
        baseHeight = 20.5;
        baseFov = 54;
        lookAhead = 4.0;
    }

    const targetFov = baseFov + speedNorm * 9.0 + (vehicle.isBoosting ? 4.5 : 0);
    camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();

    const orbitAngle = vehicle.angle + cameraOrbit.yawOffset;
    const camBack = (baseBack + speedNorm * 3.5) * cameraOrbit.zoom;
    const camHeight = (baseHeight + speedNorm * 1.4 + cameraOrbit.pitchOffset * 18.0) * cameraOrbit.zoom;

    const idealCamPos = new THREE.Vector3(
        vehicle.x - Math.sin(orbitAngle) * camBack,
        Math.max(avgGroundY + 2.8, vehicle.y + camHeight),
        vehicle.z - Math.cos(orbitAngle) * camBack
    );
    camera.position.lerp(idealCamPos, 1 - Math.exp(-8.5 * dt));

    camera.lookAt(
        vehicle.x + sinA * lookAhead,
        vehicle.y + 1.85,
        vehicle.z + cosA * lookAhead
    );

    // Track Directional Sunlight & Shadows Around the Rover Across Entire Map
    if (sunLight) {
        sunLight.position.set(vehicle.x + 150, vehicle.y + 220, vehicle.z + 120);
        sunLight.target.position.set(vehicle.x, vehicle.y, vehicle.z);
        sunLight.target.updateMatrixWorld();
    }

    // 8. Animate City Beacons, Radar Dishes, Pulsing Pads & Update HUD + Audio
    const elapsed = clock.elapsedTime;
    for (let i = 0; i < stationBeacons.length; i++) {
        const st = stationBeacons[i];
        if (st.beaconMesh) {
            st.beaconMesh.rotation.y += 1.5 * dt;
            st.beaconMesh.position.y = 58 + Math.sin(elapsed * 2.2 + i) * 1.6;
        }
    }
    for (let i = 0; i < rotatingElements.length; i++) {
        rotatingElements[i].mesh.rotation.y += rotatingElements[i].speed * dt;
    }
    for (let i = 0; i < pulsingPads.length; i++) {
        const pad = pulsingPads[i];
        const s = 1.0 + 0.12 * Math.sin(elapsed * 3.0 + i);
        pad.scale.set(s, s, 1);
    }

    const kmhText = `${Math.round((absSpeed / vehicle.maxSpeed) * 118)}`;
    if (hudRefs.speedVal && kmhText !== lastSpeedText) {
        hudRefs.speedVal.innerText = kmhText;
        lastSpeedText = kmhText;
    }

    updateEngineAudio(Math.min(1.25, absSpeed / vehicle.maxSpeed));
    updateRadarMinimap(dt);
    updateWaypointUI();
    checkProximity();

    renderer.render(scene, camera);
}
