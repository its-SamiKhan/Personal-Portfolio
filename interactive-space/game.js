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
let rover, wheels = [], wheelPivots = [], shocks = [], controlArms = [];
let rearLightMat = null;
let stationBeacons = [];
let rotatingElements = [];
let keys = {};
let activeStationNear = null;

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
    acceleration: 44.0, // units/s^2
    brakeForce: 68.0,
    coastDrag: 14.0,
    reverseMax: -26.0,
    maxSteering: 2.35,  // rad/sec at cruising speed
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
                for (let g = 0; g < cb.gates.length; g++) {
                    const normG = (cb.gates[g] + Math.PI * 2) % (Math.PI * 2);
                    let diff = Math.abs(normAngle - normG);
                    if (diff > Math.PI) diff = Math.PI * 2 - diff;
                    if (diff < 0.23) {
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
//    Includes smooth flat city pads so walls, roads & buildings never float
// ==========================================================================
function getTerrainHeight(x, z) {
    let h = Math.sin(x * 0.011) * Math.cos(z * 0.011) * 4.8
          + Math.sin(x * 0.032 + 1.2) * Math.sin(z * 0.032) * 2.6
          + Math.cos(x * 0.005 - z * 0.006) * 2.4;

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
    const hemiLight = new THREE.HemisphereLight(0x7c8ea6, 0x0b0f19, 0.65);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff6e5, 1.95);
    sunLight.position.set(320, 460, 260);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    const d = 420;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    // Subtle cool Earthshine rim fill
    const earthshine = new THREE.DirectionalLight(0x38bdf8, 0.42);
    earthshine.position.set(-280, 180, -240);
    scene.add(earthshine);

    // Distant Glowing Planet Earth in the Northern Sky
    const earthGroup = new THREE.Group();
    earthGroup.position.set(-520, 340, -1100);
    const earthMesh = new THREE.Mesh(
        new THREE.SphereGeometry(95, 32, 24),
        new THREE.MeshBasicMaterial({ color: 0x0c4a6e })
    );
    const earthAtmo = new THREE.Mesh(
        new THREE.SphereGeometry(101, 32, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22, side: THREE.BackSide })
    );
    earthGroup.add(earthMesh, earthAtmo);
    scene.add(earthGroup);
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
    const terrainGeo = new THREE.PlaneGeometry(1600, 1600, 128, 128);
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
        // Also keep main North-South & East-West approaches clear of rocks
        if (insideCity || (Math.abs(rx) < 16 && rz < 40 && rz > -500)) continue;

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
function buildCityBorderWithRoadGates(group, c) {
    let rawGates = [];
    if (c.id === 'city_1_hub') {
        rawGates = [
            Math.atan2(260, 300), Math.atan2(-100, 420), Math.atan2(-480, 0),
            Math.atan2(-100, -420), Math.atan2(260, -300),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    } else if (c.id === 'city_2_academic') {
        rawGates = [
            Math.atan2(-260, -300), Math.atan2(-360, 120), Math.atan2(0, -600),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    } else if (c.id === 'city_3_techpark') {
        rawGates = [
            Math.atan2(100, -420), Math.atan2(360, -120), Math.atan2(-380, -420),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    } else if (c.id === 'city_4_experience') {
        rawGates = [
            Math.atan2(480, 0), Math.atan2(380, 420), Math.atan2(380, -420),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    } else if (c.id === 'city_5_rnd') {
        rawGates = [
            Math.atan2(100, 420), Math.atan2(-380, 420), Math.atan2(360, 120),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    } else {
        rawGates = [
            Math.atan2(-260, 300), Math.atan2(-360, -120), Math.atan2(0, 600),
            0, Math.PI / 2, Math.PI, -Math.PI / 2
        ];
    }

    const normGates = [];
    rawGates.forEach(g => {
        const angle = (g + Math.PI * 2) % (Math.PI * 2);
        if (!normGates.some(existing => {
            let diff = Math.abs(existing - angle);
            if (diff > Math.PI) diff = Math.PI * 2 - diff;
            return diff < 0.35;
        })) {
            normGates.push(angle);
        }
    });
    normGates.sort((a, b) => a - b);

    const radius = c.radius - 0.2;
    gameColliders.cityBorders.push({
        x: c.x,
        z: c.z,
        radius: radius,
        gates: normGates
    });

    const gateHalfWidth = 0.21;
    const barrierMat = new THREE.MeshBasicMaterial({
        color: c.color,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide
    });
    const topRailMat = new THREE.MeshBasicMaterial({ color: c.color });
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 });

    for (let i = 0; i < normGates.length; i++) {
        const currentGate = normGates[i];
        const nextGate = normGates[(i + 1) % normGates.length];

        let startAngle = currentGate + gateHalfWidth;
        let endAngle = nextGate - gateHalfWidth;
        if (endAngle < startAngle) endAngle += Math.PI * 2;

        const thetaLength = endAngle - startAngle;
        if (thetaLength < 0.08) continue;

        const segs = Math.max(6, Math.floor(thetaLength * 12));

        // Translucent force-field fence
        const wallGeo = new THREE.CylinderGeometry(radius, radius, 3.2, segs, 1, true, startAngle, thetaLength);
        const wallMesh = new THREE.Mesh(wallGeo, barrierMat);
        wallMesh.position.y = 1.6;
        group.add(wallMesh);

        // Crisp glowing top & bottom perimeter laser rails
        const railGeo = new THREE.CylinderGeometry(radius, radius, 0.28, segs, 1, true, startAngle, thetaLength);
        const topRail = new THREE.Mesh(railGeo, topRailMat);
        topRail.position.y = 3.25;
        group.add(topRail);
    }

    // Architectural Gate Portals with Overhead Span Beam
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
        });

        // Overhead Gate Arch Crossbeam
        const span = Math.hypot(x2 - x1, z2 - z1);
        const beamGeo = new THREE.BoxGeometry(span + 1.5, 0.9, 1.4);
        const beam = new THREE.Mesh(beamGeo, pylonMat);
        beam.position.set((x1 + x2) * 0.5, 9.2, (z1 + z2) * 0.5);
        beam.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
        group.add(beam);

        const stripGeo = new THREE.BoxGeometry(span - 1.5, 0.3, 1.5);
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
    rotatingElements = [];

    const helipadTex = createHelipadTexture();

    CITIES_CONFIG.forEach(c => {
        const terrainY = getTerrainHeight(c.x, c.z);
        const group = new THREE.Group();
        group.position.set(c.x, terrainY, c.z);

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

            // Lattice Gantry Tower Next to Rocket
            const gantry = new THREE.Mesh(new THREE.BoxGeometry(4.5, 36, 4.5), new THREE.MeshStandardMaterial({ color: 0xef4444, wireframe: true }));
            gantry.position.set(46, 19, -38);
            group.add(gantry);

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

                const core = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.5, 6.5, 12), trimMat);
                core.position.set(dp.x, 5.0, dp.z);
                group.add(core);

                gameColliders.circles.push({ x: c.x + dp.x, z: c.z + dp.z, radius: 11.2 });
            });

            // Elevated Pressurized Connector Sky-Tubes Between Domes
            const tubeX = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 52, 12), darkMetal);
            tubeX.rotation.z = Math.PI / 2;
            tubeX.position.set(0, 4.5, -35);
            group.add(tubeX);

            const tubeX2 = tubeX.clone();
            tubeX2.position.set(0, 4.5, 35);
            group.add(tubeX2);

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

        // High-Altitude Hologram City Beacon
        const beacon = new THREE.Mesh(
            new THREE.OctahedronGeometry(3.8),
            new THREE.MeshBasicMaterial({ color: c.color, wireframe: true })
        );
        beacon.position.set(0, 58, 0);
        group.add(beacon);

        // Soft Overhead Accent Light
        const pLight = new THREE.PointLight(c.color, 1.4, 85);
        pLight.position.set(0, 48, 0);
        group.add(pLight);

        scene.add(group);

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
    const armGeo = new THREE.BoxGeometry(2.2, 0.22, 0.25);
    const headGeo = new THREE.BoxGeometry(1.1, 0.28, 0.55);

    function buildWorldRoadSegment(x1, z1, x2, z2, width = 15, addLights = true) {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const length = Math.hypot(dx, dz);
        if (length < 1) return;

        const steps = Math.max(12, Math.ceil(length / 6.0));
        const dirX = dx / length;
        const dirZ = dz / length;
        const px = dirZ;
        const pz = -dirX;
        const halfW = width * 0.5;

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

            const hL = getTerrainHeight(lx, lz);
            const hC = getTerrainHeight(cx, cz);
            const hR = getTerrainHeight(rx, rz);
            const maxSliceH = Math.max(hL, hC, hR);

            // Elevate slightly above local terrain chords so convex slopes never clip the asphalt
            const ly = Math.max(hL + 0.28, maxSliceH + 0.14);
            const cy = Math.max(hC + 0.32, maxSliceH + 0.20);
            const ry = Math.max(hR + 0.28, maxSliceH + 0.14);

            positions.push(lx, ly, lz, cx, cy, cz, rx, ry, rz);
            const vCoord = t * (length / 18.0);
            uvs.push(0, vCoord, 0.5, vCoord, 1, vCoord);

            if (s < steps) {
                const i0 = s * 3;
                const i1 = i0 + 1;
                const i2 = i0 + 2;
                const i3 = i0 + 3;
                const i4 = i0 + 4;
                const i5 = i0 + 5;
                // Left half quad (CCW +Y upward normal)
                indices.push(i0, i3, i1);
                indices.push(i1, i3, i4);
                // Right half quad (CCW +Y upward normal)
                indices.push(i1, i4, i2);
                indices.push(i2, i4, i5);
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

                const pole = new THREE.Mesh(poleGeo, lightPostMat);
                pole.position.y = 3.75;
                post.add(pole);

                const arm = new THREE.Mesh(armGeo, lightPostMat);
                arm.position.set(-side * 1.0, 7.4, 0);
                post.add(arm);

                const head = new THREE.Mesh(headGeo, lightGlowMat);
                head.position.set(-side * 1.8, 7.25, 0);
                post.add(head);

                roadsGroup.add(post);
            }
        }
    }

    const hub = CITIES_CONFIG[0];
    const outerCities = CITIES_CONFIG.slice(1);

    // 5 Radial Inter-City Highways from Central Hub
    outerCities.forEach(target => {
        buildWorldRoadSegment(hub.x, hub.z, target.x, target.z, 15, true);
    });

    // Outer Orbital Ring Highway
    for (let i = 0; i < outerCities.length; i++) {
        const startCity = outerCities[i];
        const endCity = outerCities[(i + 1) % outerCities.length];
        buildWorldRoadSegment(startCity.x, startCity.z, endCity.x, endCity.z, 14, true);
    }

    // Intra-City Boulevards & Rotary Plazas
    const centerRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const rotaryMat = new THREE.MeshStandardMaterial({ color: 0x151b26, roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });

    CITIES_CONFIG.forEach(c => {
        const r = c.radius - 2;
        buildWorldRoadSegment(c.x, c.z - r, c.x, c.z + r, 15, false);
        buildWorldRoadSegment(c.x - r, c.z, c.x + r, c.z, 15, false);

        const padY = getTerrainHeight(c.x, c.z);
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

    // Forward Dual Headlight Spotlights
    [-1.05, 1.05].forEach(dir => {
        const spot = new THREE.SpotLight(0xf8fafc, 1.75, 42, Math.PI / 5.5, 0.45);
        spot.position.set(dir, 1.35, 3.2);
        spot.target.position.set(dir, -0.5, 24);
        rover.add(spot);
        rover.add(spot.target);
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
// 14. LIVE MINIMAP RADAR RENDERER
// ==========================================================================
function updateRadarMinimap() {
    const canvas = document.getElementById('radar-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const mapScale = (w * 0.42) / 560; // Map [-560, 560] nicely inside radar disc

    ctx.clearRect(0, 0, w, h);

    // Concentric range rings
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.16)';
    ctx.lineWidth = 1;
    [16, 30, 44].forEach(r => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
    });

    // Highway lines on radar
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx.lineWidth = 1;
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

    // City dots
    CITIES_CONFIG.forEach(c => {
        ctx.fillStyle = c.hex;
        ctx.beginPath();
        ctx.arc(cx + c.x * mapScale, cy + c.z * mapScale, 3.2, 0, Math.PI * 2);
        ctx.fill();
    });

    // Player Rover Marker & Heading Arrow
    const px = cx + vehicle.x * mapScale;
    const pz = cy + vehicle.z * mapScale;
    ctx.save();
    ctx.translate(px, pz);
    ctx.rotate(-vehicle.angle + Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.lineTo(3.5, 4);
    ctx.lineTo(0, 2);
    ctx.lineTo(-3.5, 4);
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
// 16. EVENT LISTENERS & CONTROLS
// ==========================================================================
function setupEventListeners() {
    window.addEventListener('resize', onWindowResize);

    window.addEventListener('keydown', (e) => {
        initAudio();
        keys[e.key.toLowerCase()] = true;
        keys[e.code] = true;

        if (e.key.toLowerCase() === 'e') {
            triggerInspection();
        } else if (e.key === 'Escape') {
            closeModal();
        }
    });

    window.addEventListener('keyup', (e) => {
        keys[e.key.toLowerCase()] = false;
        keys[e.code] = false;
    });

    const audioToggleBtn = document.getElementById('audio-toggle');
    if (audioToggleBtn) {
        audioToggleBtn.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            audioToggleBtn.style.opacity = soundEnabled ? '1' : '0.45';
            if (!soundEnabled && engineGain && audioCtx) {
                engineGain.gain.setValueAtTime(0, audioCtx.currentTime);
            }
        });
    }

    const modalClose = document.getElementById('modal-close');
    const modalExit = document.getElementById('modal-exit-btn');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalExit) modalExit.addEventListener('click', closeModal);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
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

    const prompt = document.getElementById('proximity-prompt');
    const targetTitle = document.getElementById('prompt-target-title');
    const zoneEl = document.getElementById('current-zone');
    const radarStatusEl = document.getElementById('radar-status');

    if (closestStation) {
        activeStationNear = closestStation.id;
        if (targetTitle) targetTitle.innerText = closestStation.name;
        if (prompt) prompt.classList.remove('hidden');
        if (zoneEl) {
            zoneEl.innerText = closestStation.short;
            zoneEl.style.color = closestStation.color;
        }
        if (radarStatusEl) radarStatusEl.innerText = 'LOCKED';
    } else {
        activeStationNear = null;
        if (prompt) prompt.classList.add('hidden');
        if (zoneEl) {
            zoneEl.innerText = 'LUNAR HIGHWAYS';
            zoneEl.style.color = '#00f0ff';
        }
        if (radarStatusEl) radarStatusEl.innerText = 'SCANNING';
    }
}

function triggerInspection() {
    if (!activeStationNear) return;
    const data = STATIONS_DATA[activeStationNear];
    if (!data) return;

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
        linksHTML += `<a href="${l.url}" target="_blank" class="modal-link-btn"><i class="${l.icon}"></i> ${l.text}</a>`;
    });
    document.getElementById('modal-links').innerHTML = linksHTML;

    const modal = document.getElementById('inspection-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeModal() {
    const modal = document.getElementById('inspection-modal');
    if (modal) modal.classList.add('hidden');
}

// ==========================================================================
// 18. DELTA-TIME OFFROAD PHYSICS, SUSPENSION & CHASE CAMERA LOOP
// ==========================================================================
function animate() {
    requestAnimationFrame(animate);

    const dt = Math.min(clock.getDelta(), 0.05);
    if (dt <= 0) return;

    const throttle = (keys['w'] || keys['arrowup']) ? 1 : ((keys['s'] || keys['arrowdown']) ? -1 : 0);
    const steerInput = (keys['a'] || keys['arrowleft'] ? 1 : 0) - (keys['d'] || keys['arrowright'] ? 1 : 0);
    const handbrake = !!keys[' '];

    // 1. Longitudinal Acceleration, Braking & Coast Drag
    if (handbrake) {
        const drop = vehicle.brakeForce * dt;
        if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - drop);
        else vehicle.speed = Math.min(0, vehicle.speed + drop);
    } else if (throttle > 0) {
        vehicle.speed = Math.min(vehicle.speed + vehicle.acceleration * dt, vehicle.maxSpeed);
    } else if (throttle < 0) {
        const decel = vehicle.speed > 0 ? vehicle.brakeForce : vehicle.acceleration * 0.75;
        vehicle.speed = Math.max(vehicle.speed - decel * dt, vehicle.reverseMax);
    } else {
        const drag = vehicle.coastDrag * dt;
        if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - drag);
        else if (vehicle.speed < 0) vehicle.speed = Math.min(0, vehicle.speed + drag);
    }

    // Reactive Taillight Glow on Brake / Reverse
    if (rearLightMat) {
        const brakingOrReverse = handbrake || throttle < 0;
        rearLightMat.color.setHex(brakingOrReverse ? 0xff1e38 : 0x7f1d1d);
    }

    // 2. Speed-Dependent Ackermann Steering & Subtle Handbrake Drift Slip
    const absSpeed = Math.abs(vehicle.speed);
    const speedNorm = Math.min(1, absSpeed / vehicle.maxSpeed);
    const turnAuthority = Math.min(1, absSpeed / 12.0) * (1.0 - speedNorm * 0.36); // Zero tank-spinning at standstill!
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
            playImpactSound(speedNorm);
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
    const minusXAvg = (groundY[0] + groundY[2]) * 0.5; // Car Right side (-X when facing +Z)
    const plusXAvg = (groundY[1] + groundY[3]) * 0.5;  // Car Left side (+X when facing +Z)
    const avgGroundY = (groundY[0] + groundY[1] + groundY[2] + groundY[3]) * 0.25;

    const rideHeight = 1.18;
    const targetChassisY = avgGroundY + rideHeight;
    const compression = targetChassisY - vehicle.y;

    if (compression > -0.15) {
        // Grounded: Spring-Damper suspension support
        vehicle.grounded = true;
        const springForce = compression * 95.0 - vehicle.vy * 14.0;
        vehicle.vy += springForce * dt;
        vehicle.y += vehicle.vy * dt;
        if (vehicle.y < avgGroundY + 0.72) {
            vehicle.y = avgGroundY + 0.72;
            if (vehicle.vy < 0) vehicle.vy = 0;
        }
    } else {
        // Airborne off crater rims / hill crests!
        vehicle.grounded = false;
        vehicle.vy -= 26.0 * dt; // Gravity
        vehicle.y += vehicle.vy * dt;
    }

    // Correct 'YXZ' Pitch, Terrain Roll & Dynamic Cornering Body Lean
    const targetPitch = -Math.atan2(frontAvg - rearAvg, 3.9);
    const targetTerrainRoll = Math.atan2(plusXAvg - minusXAvg, 4.1);
    const cornerLean = steerInput * speedNorm * 0.065;
    const accelSquat = (throttle > 0 ? -0.035 : (handbrake || throttle < 0 ? 0.045 : 0)) * (vehicle.grounded ? 1 : 0);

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

    // 6. Regolith Dust Trail Behind Rear Tires
    dustTimer += dt;
    if (vehicle.grounded && absSpeed > 14 && dustTimer > 0.045) {
        dustTimer = 0;
        [-1.95, 1.95].forEach(sideX => {
            const wx = vehicle.x + (sideX * cosA - 2.3 * sinA);
            const wz = vehicle.z + (-sideX * sinA - 2.3 * cosA);
            spawnDust(wx, vehicle.y - 1.0, wz, sinA, cosA, speedNorm);
        });
    }
    updateDust(dt);

    // 7. Dynamic Velocity-Reactive 3rd-Person Chase Camera
    const targetFov = 58 + speedNorm * 9.5;
    camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-6 * dt));
    camera.updateProjectionMatrix();

    const camBack = 16.5 + speedNorm * 3.5;
    const camHeight = 7.4 + speedNorm * 1.4;
    const idealCamPos = new THREE.Vector3(
        vehicle.x - sinA * camBack,
        Math.max(avgGroundY + 3.5, vehicle.y + camHeight),
        vehicle.z - cosA * camBack
    );
    camera.position.lerp(idealCamPos, 1 - Math.exp(-7.5 * dt));

    const lookAhead = 7.5 + speedNorm * 6.0;
    camera.lookAt(
        vehicle.x + sinA * lookAhead,
        vehicle.y + 1.85,
        vehicle.z + cosA * lookAhead
    );

    // 8. Animate City Beacons, Radar Dishes & Update HUD + Audio
    for (let i = 0; i < stationBeacons.length; i++) {
        if (stationBeacons[i].beaconMesh) stationBeacons[i].beaconMesh.rotation.y += 1.5 * dt;
    }
    for (let i = 0; i < rotatingElements.length; i++) {
        rotatingElements[i].mesh.rotation.y += rotatingElements[i].speed * dt;
    }

    const speedUI = document.getElementById('speed-val');
    if (speedUI) speedUI.innerText = `${Math.round(speedNorm * 118)}`;

    updateEngineAudio(speedNorm);
    updateRadarMinimap();
    checkProximity();

    renderer.render(scene, camera);
}
