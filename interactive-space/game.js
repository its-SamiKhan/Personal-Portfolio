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
// 2. THREE.JS & REALISTIC LUNAR TERRAIN PHYSICS VARS
// ==========================================================================
let scene, camera, renderer;
let rover, wheels = [], wheelPivots = [], headlights = [], shocks = [];
let stationBeacons = [];
let keys = {};
let activeStationNear = null;

// Audio Synthesizer State
let audioCtx = null;
let engineOsc = null;
let engineGain = null;
let soundEnabled = true;

// Offroad Cybertruck Vehicle Physics State & Collision Registry
const gameColliders = {
    circles: [],     // { x, z, radius }
    boxes: [],       // { x, z, hw, hd }
    cityBorders: []  // { x, z, radius, gates: [] }
};

const vehicle = {
    x: 0,
    z: 40,
    y: 0,
    speed: 0,
    angle: 0,
    pitch: 0,
    roll: 0,
    steerAngle: 0,
    maxSpeed: 1.31, // Top speed fixed to 118 KM/H
    acceleration: 0.042,
    deceleration: 0.022,
    reverseMax: -0.45,
    steering: 0,
    maxSteering: 0.048
};

// Solid Collision Resolution Solver with Fast Spatial Distance Filtering
function resolveCollisions(nextX, nextZ, carRadius = 2.2) {
    let resolvedX = nextX;
    let resolvedZ = nextZ;
    let collided = false;
    const checkRadius = 45.0; // Only test objects within 45 units of vehicle

    for (let iter = 0; iter < 2; iter++) {
        // 1. Circle Colliders (Boulder Rocks, R&D Domes, Vault, Rocket)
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

        // 2. Box Colliders (Central Skyscraper, University, Schools, Tech Plants, Corporate Tower)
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

        // 3. City Border Laser Wall Colliders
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
                    if (diff < 0.24) { // Open road gate width (~24 units wide)
                        isAtOpenGate = true;
                        break;
                    }
                }

                if (!isAtOpenGate) {
                    collided = true;
                    if (dist < cb.radius) {
                        const targetDist = cb.radius - carRadius - 0.8;
                        resolvedX = cb.x + (dx / dist) * targetDist;
                        resolvedZ = cb.z + (dz / dist) * targetDist;
                    } else {
                        const targetDist = cb.radius + carRadius + 0.8;
                        resolvedX = cb.x + (dx / dist) * targetDist;
                        resolvedZ = cb.z + (dz / dist) * targetDist;
                    }
                }
            }
        }
    }

    return { x: resolvedX, z: resolvedZ, collided: collided };
}


// Real Impact Crater Coordinates across 1600x1600 Map
const LUNAR_CRATERS = [
    { x: -160, z: -120, radius: 45, depth: 6.8 },
    { x: 180, z: 160, radius: 50, depth: 7.5 },
    { x: -320, z: 220, radius: 40, depth: 5.5 },
    { x: 280, z: -280, radius: 60, depth: 8.5 },
    { x: -450, z: -350, radius: 48, depth: 6.2 },
    { x: 480, z: 320, radius: 42, depth: 5.8 }
];

// ==========================================================================
// 3. PROCEDURAL LUNAR TERRAIN HEIGHT EQUATION: Y = f(X, Z)
// ==========================================================================
function getTerrainHeight(x, z) {
    let h = Math.sin(x * 0.012) * Math.cos(z * 0.012) * 5.2 + Math.sin(x * 0.035 + 1.2) * Math.sin(z * 0.035) * 3.2;

    LUNAR_CRATERS.forEach(c => {
        const dx = x - c.x;
        const dz = z - c.z;
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist < c.radius) {
            const normDist = dist / c.radius;
            if (normDist < 0.72) {
                h -= (1 - Math.pow(normDist / 0.72, 2)) * c.depth;
            } else {
                const rimFactor = (normDist - 0.72) / 0.28;
                h += Math.sin(rimFactor * Math.PI) * (c.depth * 0.38);
            }
        }
    });

    // Mountain Peak Plateau Elevation for City 4 at (0, -480)
    const mDist = Math.hypot(x, z - (-480));
    if (mDist < 98) {
        // Flat summit plateau under City 4 foundation
        h += 38.0;
    } else if (mDist < 260) {
        // Smooth gradual mountain slope climbing from plain up to summit plateau
        const slopeFactor = (mDist - 98) / (260 - 98);
        h += Math.cos(slopeFactor * (Math.PI / 2)) * 38.0;
    }

    return h;
}

// ==========================================================================
// 4. INITIALIZATION
// ==========================================================================
window.addEventListener('DOMContentLoaded', () => {
    initScene();
    createRealisticMoonSurface();
    create6CitiesMap();
    createLunarRoadways();
    createOffroadCybertruck();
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
    }, 25);
});

// ==========================================================================
// 5. SCENE SETUP
// ==========================================================================
function initScene() {
    const canvas = document.getElementById('game-canvas');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02040a);
    scene.fog = new THREE.FogExp2(0x040711, 0.0009); // Low density fog for distant city visibility

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2800);

    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.BasicShadowMap;

    const ambientLight = new THREE.AmbientLight(0x1a2332, 1.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xf8fafc, 2.2);
    sunLight.position.set(300, 500, 250);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    const d = 800;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    scene.add(sunLight);

    const earthshine = new THREE.DirectionalLight(0x00f0ff, 0.6);
    earthshine.position.set(-300, 200, -200);
    scene.add(earthshine);
}

// ==========================================================================
// 6. REALISTIC MOON SURFACE & BOULDER ROCKS GENERATION
// ==========================================================================
function createRealisticMoonSurface() {
    const starGeo = new THREE.BufferGeometry();
    const starCount = 2000;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
        starPositions[i] = (Math.random() - 0.5) * 2600;
        starPositions[i + 1] = Math.random() * 800 + 20;
        starPositions[i + 2] = (Math.random() - 0.5) * 2600;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, transparent: true, opacity: 0.9 });
    scene.add(new THREE.Points(starGeo, starMat));

    const terrainGeo = new THREE.PlaneGeometry(1600, 1600, 90, 90);
    terrainGeo.rotateX(-Math.PI / 2);

    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        pos.setY(i, getTerrainHeight(vx, vz));
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
        color: 0x47515c,
        roughness: 0.96,
        metalness: 0.04,
        flatShading: true
    });

    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.receiveShadow = true;
    scene.add(terrain);

    const gridGeo = new THREE.PlaneGeometry(1600, 1600, 45, 45);
    gridGeo.rotateX(-Math.PI / 2);
    const gridPos = gridGeo.attributes.position;
    for (let i = 0; i < gridPos.count; i++) {
        gridPos.setY(i, getTerrainHeight(gridPos.getX(i), gridPos.getZ(i)));
    }
    gridGeo.computeVertexNormals();

    const gridMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.08 });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.position.y += 0.06;
    scene.add(gridMesh);

    const rockGeo = new THREE.IcosahedronGeometry(1, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x2e353e, roughness: 0.95 });

    const cityCheckList = [
        { x: 0, z: 0 }, { x: 300, z: 260 }, { x: 420, z: -100 },
        { x: 0, z: -480 }, { x: -420, z: -100 }, { x: -300, z: 260 }
    ];

    for (let r = 0; r < 85; r++) {
        const rx = (Math.random() - 0.5) * 1250;
        const rz = (Math.random() - 0.5) * 1250;
        
        // Skip boulders inside city districts or center roads
        let insideCity = false;
        for (let c of cityCheckList) {
            if (Math.hypot(rx - c.x, rz - c.z) < 115) {
                insideCity = true;
                break;
            }
        }
        if (insideCity) continue;

        const ry = getTerrainHeight(rx, rz);
        const rock = new THREE.Mesh(rockGeo, rockMat);
        const scale = Math.random() * 2.2 + 0.8;
        rock.scale.set(scale, scale * (Math.random() * 0.5 + 0.7), scale);
        rock.position.set(rx, ry + scale * 0.4, rz);
        rock.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        rock.castShadow = true;
        rock.receiveShadow = true;
        scene.add(rock);

        // Register Rock Boulder Collider
        gameColliders.circles.push({
            x: rx,
            z: rz,
            radius: scale * 0.9
        });
    }
}

// Helper: Build City Border Laser Walls with Open Gates at Road Entrance Points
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
    } else { // city_6_certifications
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

    // Register city border colliders in gameColliders
    gameColliders.cityBorders.push({
        x: c.x,
        z: c.z,
        radius: c.radius - 0.2,
        gates: normGates
    });

    const radius = c.radius - 0.2;
    const gateHalfWidth = 0.22; // ~22 unit wide open gate gap

    for (let i = 0; i < normGates.length; i++) {
        const currentGate = normGates[i];
        const nextGate = normGates[(i + 1) % normGates.length];

        let startAngle = currentGate + gateHalfWidth;
        let endAngle = nextGate - gateHalfWidth;

        if (endAngle < startAngle) {
            endAngle += Math.PI * 2;
        }

        const thetaLength = endAngle - startAngle;
        if (thetaLength < 0.08) continue;

        const wallGeo = new THREE.CylinderGeometry(radius, radius, 4.5, Math.max(6, Math.floor(thetaLength * 12)), 1, true, startAngle, thetaLength);
        const wallMat = new THREE.MeshBasicMaterial({
            color: c.color,
            transparent: true,
            opacity: 0.55,
            side: THREE.DoubleSide
        });
        const wallMesh = new THREE.Mesh(wallGeo, wallMat);
        wallMesh.position.y = 2.25;
        group.add(wallMesh);
    }

    normGates.forEach(gAngle => {
        [-gateHalfWidth, gateHalfWidth].forEach(sideOffset => {
            const pAngle = gAngle + sideOffset;
            const px = Math.cos(pAngle) * radius;
            const pz = Math.sin(pAngle) * radius;
            const pillarGeo = new THREE.BoxGeometry(2.2, 8.5, 2.2);
            const pillarMat = new THREE.MeshBasicMaterial({ color: c.color });
            const pillar = new THREE.Mesh(pillarGeo, pillarMat);
            pillar.position.set(px, 4.25, pz);
            group.add(pillar);
        });
    });
}

// ==========================================================================
// 7. BUILD 6 DISTINCT CITIES WITH BOUNDARIES & ENTRANCES
// ==========================================================================
function create6CitiesMap() {
    gameColliders.boxes = [];
    gameColliders.cityBorders = [];
    stationBeacons = [];

    const cities = [
        { id: 'city_1_hub', name: 'City 1: City Hall (Central Hub)', x: 0, z: 0, color: 0x00f0ff, type: 'city_hall', radius: 95 },
        { id: 'city_2_academic', name: 'City 2: Academic District', x: 300, z: 260, color: 0xffb700, type: 'university', radius: 90 },
        { id: 'city_3_techpark', name: 'City 3: Industrial Tech Park', x: 420, z: -100, color: 0x4bb76e, type: 'tech_park', radius: 90 },
        { id: 'city_4_experience', name: 'City 4: Mountain Experience Peak', x: 0, z: -480, color: 0xef4444, type: 'mountain_experience', radius: 95 },
        { id: 'city_5_rnd', name: 'City 5: Innovation R&D District', x: -420, z: -100, color: 0x38bdf8, type: 'rnd_domes', radius: 90 },
        { id: 'city_6_certifications', name: 'City 6: Certification Archive', x: -300, z: 260, color: 0xb74b9f, type: 'cert_vault', radius: 90 }
    ];

    cities.forEach(c => {
        const terrainY = getTerrainHeight(c.x, c.z);
        const group = new THREE.Group();
        group.position.set(c.x, terrainY, c.z);

        // Build Border Walls with Open Entrance Gates facing all connecting roads & highways
        buildCityBorderWithRoadGates(group, c);

        // 4 Distinct Architectural Buildings per City placed cleanly in 4 Quadrants
        if (c.type === 'city_hall') {
            // 1. Central Skyscraper Tower
            const t1Geo = new THREE.BoxGeometry(14, 44, 14);
            const t1Mat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.9, roughness: 0.1 });
            const t1 = new THREE.Mesh(t1Geo, t1Mat);
            t1.position.set(-38, 22, -38);
            t1.castShadow = true;
            group.add(t1);

            const boardGeo = new THREE.CylinderGeometry(11, 11, 6, 20, 1, true);
            const boardMat = new THREE.MeshBasicMaterial({ color: c.color, side: THREE.DoubleSide, transparent: true, opacity: 0.65 });
            const board = new THREE.Mesh(boardGeo, boardMat);
            board.position.set(-38, 36, -38);
            group.add(board);

            // 2. Identity Plaza Pavilion (About Me)
            const t2Geo = new THREE.BoxGeometry(13, 22, 13);
            const t2Mat = new THREE.MeshStandardMaterial({ color: 0x0369a1, metalness: 0.7, roughness: 0.2 });
            const t2 = new THREE.Mesh(t2Geo, t2Mat);
            t2.position.set(38, 11, -38);
            t2.castShadow = true;
            group.add(t2);

            // 3. Contact & Comms Hub
            const t3Geo = new THREE.BoxGeometry(12, 18, 12);
            const t3Mat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 });
            const t3 = new THREE.Mesh(t3Geo, t3Mat);
            t3.position.set(-38, 9, 38);
            t3.castShadow = true;
            group.add(t3);

            // 4. Social & Media Pavilion
            const t4Geo = new THREE.BoxGeometry(12, 16, 12);
            const t4Mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8 });
            const t4 = new THREE.Mesh(t4Geo, t4Mat);
            t4.position.set(38, 8, 38);
            t4.castShadow = true;
            group.add(t4);

            // Colliders
            gameColliders.boxes.push({ x: c.x - 38, z: c.z - 38, hw: 7.5, hd: 7.5 });
            gameColliders.boxes.push({ x: c.x + 38, z: c.z - 38, hw: 7.0, hd: 7.0 });
            gameColliders.boxes.push({ x: c.x - 38, z: c.z + 38, hw: 6.5, hd: 6.5 });
            gameColliders.boxes.push({ x: c.x + 38, z: c.z + 38, hw: 6.5, hd: 6.5 });

        } else if (c.type === 'university') {
            // 1. VIT Bhopal Main University Campus Building
            const u1Geo = new THREE.BoxGeometry(18, 24, 16);
            const u1Mat = new THREE.MeshStandardMaterial({ color: 0xffb700, metalness: 0.7 });
            const u1 = new THREE.Mesh(u1Geo, u1Mat);
            u1.position.set(-35, 12, -35);
            u1.castShadow = true;
            group.add(u1);

            // 2. Senior Secondary Gyan Sthali Building
            const u2Geo = new THREE.BoxGeometry(14, 16, 14);
            const u2Mat = new THREE.MeshStandardMaterial({ color: 0x475569 });
            const u2 = new THREE.Mesh(u2Geo, u2Mat);
            u2.position.set(35, 8, -35);
            u2.castShadow = true;
            group.add(u2);

            // 3. Secondary Gyan Sthali Building
            const u3Geo = new THREE.BoxGeometry(14, 16, 14);
            const u3Mat = new THREE.MeshStandardMaterial({ color: 0x334155 });
            const u3 = new THREE.Mesh(u3Geo, u3Mat);
            u3.position.set(-35, 8, 35);
            u3.castShadow = true;
            group.add(u3);

            // 4. CS Academic Library
            const u4Geo = new THREE.BoxGeometry(14, 20, 14);
            const u4Mat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8 });
            const u4 = new THREE.Mesh(u4Geo, u4Mat);
            u4.position.set(35, 10, 35);
            u4.castShadow = true;
            group.add(u4);

            // Colliders
            gameColliders.boxes.push({ x: c.x - 35, z: c.z - 35, hw: 9.5, hd: 8.5 });
            gameColliders.boxes.push({ x: c.x + 35, z: c.z - 35, hw: 7.5, hd: 7.5 });
            gameColliders.boxes.push({ x: c.x - 35, z: c.z + 35, hw: 7.5, hd: 7.5 });
            gameColliders.boxes.push({ x: c.x + 35, z: c.z + 35, hw: 7.5, hd: 7.5 });

        } else if (c.type === 'tech_park') {
            // 1. Core Logic & DSA Plant
            const p1Geo = new THREE.BoxGeometry(15, 20, 15);
            const p1Mat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.8 });
            const p1 = new THREE.Mesh(p1Geo, p1Mat);
            p1.position.set(-35, 10, -35);
            p1.castShadow = true;
            group.add(p1);

            // 2. Web Architectures & Frontend Studio
            const p2Geo = new THREE.BoxGeometry(15, 18, 15);
            const p2Mat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.8 });
            const p2 = new THREE.Mesh(p2Geo, p2Mat);
            p2.position.set(35, 9, -35);
            p2.castShadow = true;
            group.add(p2);

            // 3. AI & Deep Learning Data Center
            const p3Geo = new THREE.BoxGeometry(16, 24, 16);
            const p3Mat = new THREE.MeshStandardMaterial({ color: 0x22c55e, metalness: 0.7 });
            const p3 = new THREE.Mesh(p3Geo, p3Mat);
            p3.position.set(-35, 12, 35);
            p3.castShadow = true;
            group.add(p3);

            // 4. Software Leadership Office
            const p4Geo = new THREE.BoxGeometry(14, 16, 14);
            const p4Mat = new THREE.MeshStandardMaterial({ color: 0x15803d, metalness: 0.8 });
            const p4 = new THREE.Mesh(p4Geo, p4Mat);
            p4.position.set(35, 8, 35);
            p4.castShadow = true;
            group.add(p4);

            // Colliders
            gameColliders.boxes.push({ x: c.x - 35, z: c.z - 35, hw: 8.0, hd: 8.0 });
            gameColliders.boxes.push({ x: c.x + 35, z: c.z - 35, hw: 8.0, hd: 8.0 });
            gameColliders.boxes.push({ x: c.x - 35, z: c.z + 35, hw: 8.5, hd: 8.5 });
            gameColliders.boxes.push({ x: c.x + 35, z: c.z + 35, hw: 7.5, hd: 7.5 });

        } else if (c.type === 'mountain_experience') {
            // 1. The AI Signal Corporate Skyscraper Tower
            const m1Geo = new THREE.BoxGeometry(16, 48, 16);
            const m1Mat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.9, roughness: 0.1 });
            const m1 = new THREE.Mesh(m1Geo, m1Mat);
            m1.position.set(-38, 24, -38);
            m1.castShadow = true;
            group.add(m1);

            // 2. India Space Lab Launch Gantry & Rocket
            const m2Geo = new THREE.CylinderGeometry(3.5, 4.5, 36, 16);
            const m2Mat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.9 });
            const m2 = new THREE.Mesh(m2Geo, m2Mat);
            m2.position.set(38, 18, -38);
            m2.castShadow = true;
            group.add(m2);

            // 3. CanSat & CubeSat Testing Hangar
            const m3Geo = new THREE.BoxGeometry(16, 16, 16);
            const m3Mat = new THREE.MeshStandardMaterial({ color: 0x991b1b, metalness: 0.8 });
            const m3 = new THREE.Mesh(m3Geo, m3Mat);
            m3.position.set(-38, 8, 38);
            m3.castShadow = true;
            group.add(m3);

            // 4. Satellite Comms Ground Station Dome
            const m4Geo = new THREE.SphereGeometry(9.0, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2);
            const m4Mat = new THREE.MeshStandardMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.7 });
            const m4 = new THREE.Mesh(m4Geo, m4Mat);
            m4.position.set(38, 1, 38);
            group.add(m4);

            // Colliders
            gameColliders.boxes.push({ x: c.x - 38, z: c.z - 38, hw: 8.5, hd: 8.5 });
            gameColliders.circles.push({ x: c.x + 38, z: c.z - 38, radius: 5.2 });
            gameColliders.boxes.push({ x: c.x - 38, z: c.z + 38, hw: 8.5, hd: 8.5 });
            gameColliders.circles.push({ x: c.x + 38, z: c.z + 38, radius: 9.5 });

        } else if (c.type === 'rnd_domes') {
            // 4 Futuristic Research Domes
            const domePos = [
                { x: -35, z: -35 },
                { x: 35, z: -35 },
                { x: -35, z: 35 },
                { x: 35, z: 35 }
            ];
            domePos.forEach(dp => {
                const domeGeo = new THREE.SphereGeometry(8.5, 20, 16, 0, Math.PI * 2, 0, Math.PI / 2);
                const domeMat = new THREE.MeshStandardMaterial({ color: c.color, transparent: true, opacity: 0.65, roughness: 0.1 });
                const dome = new THREE.Mesh(domeGeo, domeMat);
                dome.position.set(dp.x, 1, dp.z);
                group.add(dome);

                gameColliders.circles.push({ x: c.x + dp.x, z: c.z + dp.z, radius: 9.0 });
            });

        } else { // cert_vault
            // 1. Google Cloud AI Vault
            const v1Geo = new THREE.CylinderGeometry(7.0, 8.5, 20, 16);
            const v1Mat = new THREE.MeshStandardMaterial({ color: 0xb74b9f, wireframe: true, metalness: 0.9 });
            const v1 = new THREE.Mesh(v1Geo, v1Mat);
            v1.position.set(-35, 10, -35);
            group.add(v1);

            // 2. IBM AI Engineering Credentials Vault
            const v2Geo = new THREE.CylinderGeometry(7.0, 8.5, 20, 16);
            const v2Mat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, metalness: 0.8 });
            const v2 = new THREE.Mesh(v2Geo, v2Mat);
            v2.position.set(35, 10, -35);
            group.add(v2);

            // 3. NPTEL & Coursera Credentials Module
            const v3Geo = new THREE.CylinderGeometry(7.0, 8.5, 18, 16);
            const v3Mat = new THREE.MeshStandardMaterial({ color: 0xec4899, metalness: 0.8 });
            const v3 = new THREE.Mesh(v3Geo, v3Mat);
            v3.position.set(-35, 9, 35);
            group.add(v3);

            // 4. Master Credentials Archive Repository
            const v4Geo = new THREE.CylinderGeometry(8.0, 9.5, 24, 16);
            const v4Mat = new THREE.MeshStandardMaterial({ color: 0xd946ef, metalness: 0.9 });
            const v4 = new THREE.Mesh(v4Geo, v4Mat);
            v4.position.set(35, 12, 35);
            group.add(v4);

            // Colliders
            gameColliders.circles.push({ x: c.x - 35, z: c.z - 35, radius: 8.8 });
            gameColliders.circles.push({ x: c.x + 35, z: c.z - 35, radius: 8.8 });
            gameColliders.circles.push({ x: c.x - 35, z: c.z + 35, radius: 8.8 });
            gameColliders.circles.push({ x: c.x + 35, z: c.z + 35, radius: 9.8 });
        }

        const beaconGeo = new THREE.OctahedronGeometry(3.5);
        const beaconMat = new THREE.MeshBasicMaterial({ color: c.color, wireframe: true });
        const beacon = new THREE.Mesh(beaconGeo, beaconMat);
        beacon.position.set(0, 48, 0);
        group.add(beacon);

        const pLight = new THREE.PointLight(c.color, 1.2, 70);
        pLight.position.set(0, 42, 0);
        group.add(pLight);

        scene.add(group);

        stationBeacons.push({
            id: c.id,
            name: c.name,
            x: c.x,
            z: c.z,
            beaconMesh: beacon,
            radius: c.radius + 15
        });
    });
}

// ==========================================================================
// 7.5 BUILD 3D CONNECTED HIGHWAYS & INTRA-CITY AVENUE BOULEVARDS
// ==========================================================================
function createLunarRoadways() {
    const roadsGroup = new THREE.Group();

    const roadMat = new THREE.MeshStandardMaterial({
        color: 0x1e2638,
        roughness: 0.85,
        metalness: 0.2
    });

    const centerLineMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff
    });

    const shoulderLineMat = new THREE.MeshBasicMaterial({
        color: 0xffb700
    });

    const lightPostMat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        metalness: 0.9,
        roughness: 0.2
    });

    const lightGlowMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff
    });

    function buildRoadSegment(x1, z1, x2, z2, width = 14, addLights = true) {
        const dx = x2 - x1;
        const dz = z2 - z1;
        const length = Math.sqrt(dx * dx + dz * dz);
        if (length < 1) return;

        const numSegments = Math.max(4, Math.floor(length / 14.0));
        const dirX = dx / length;
        const dirZ = dz / length;
        const px = -dirZ;
        const pz = dirX;

        const halfW = width * 0.5;

        const geo = new THREE.PlaneGeometry(width, length, 1, numSegments);
        geo.rotateX(-Math.PI / 2);

        const posAttr = geo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
            const lx = posAttr.getX(i);
            const lz = posAttr.getZ(i);

            const t = (lz + length * 0.5) / length;
            const cx = x1 + dirX * (t * length);
            const cz = z1 + dirZ * (t * length);

            const wx = cx + px * lx;
            const wz = cz + pz * lx;
            const wy = getTerrainHeight(wx, wz) + 0.18;

            posAttr.setXYZ(i, lx, wy, lz);
        }
        geo.computeVertexNormals();

        const midX = (x1 + x2) * 0.5;
        const midZ = (z1 + z2) * 0.5;
        const angle = Math.atan2(dx, dz);

        const roadMesh = new THREE.Mesh(geo, roadMat);
        roadMesh.position.set(midX, 0, midZ);
        roadMesh.rotation.y = angle;
        roadMesh.receiveShadow = true;
        roadsGroup.add(roadMesh);

        // Centerline stripes
        const lineGeo = new THREE.PlaneGeometry(0.8, length, 1, numSegments);
        lineGeo.rotateX(-Math.PI / 2);
        const linePos = lineGeo.attributes.position;
        for (let i = 0; i < linePos.count; i++) {
            const lx = linePos.getX(i);
            const lz = linePos.getZ(i);
            const t = (lz + length * 0.5) / length;
            const cx = x1 + dirX * (t * length);
            const cz = z1 + dirZ * (t * length);
            const wx = cx + px * lx;
            const wz = cz + pz * lx;
            const wy = getTerrainHeight(wx, wz) + 0.22;
            linePos.setXYZ(i, lx, wy, lz);
        }
        const lineMesh = new THREE.Mesh(lineGeo, centerLineMat);
        lineMesh.position.set(midX, 0, midZ);
        lineMesh.rotation.y = angle;
        roadsGroup.add(lineMesh);

        // Shoulder lines
        [-halfW + 0.6, halfW - 0.6].forEach(sideOffset => {
            const sGeo = new THREE.PlaneGeometry(0.4, length, 1, numSegments);
            sGeo.rotateX(-Math.PI / 2);
            const sPos = sGeo.attributes.position;
            for (let i = 0; i < sPos.count; i++) {
                const lx = sPos.getX(i);
                const lz = sPos.getZ(i);
                const t = (lz + length * 0.5) / length;
                const cx = x1 + dirX * (t * length);
                const cz = z1 + dirZ * (t * length);
                const wx = cx + px * (sideOffset + lx);
                const wz = cz + pz * (sideOffset + lx);
                const wy = getTerrainHeight(wx, wz) + 0.21;
                sPos.setXYZ(i, lx, wy, lz);
            }
            const sMesh = new THREE.Mesh(sGeo, shoulderLineMat);
            sMesh.position.set(midX, 0, midZ);
            sMesh.rotation.y = angle;
            roadsGroup.add(sMesh);
        });

        // Street light posts along highways
        if (addLights && length > 60) {
            const lightSpacing = 65;
            const steps = Math.floor(length / lightSpacing);
            for (let s = 1; s < steps; s++) {
                const distAlong = s * lightSpacing;
                const lx = x1 + dirX * distAlong + px * (halfW + 2.0);
                const lz = z1 + dirZ * distAlong + pz * (halfW + 2.0);
                const ly = getTerrainHeight(lx, lz);

                const postGroup = new THREE.Group();
                postGroup.position.set(lx, ly, lz);

                const poleGeo = new THREE.CylinderGeometry(0.2, 0.3, 8, 8);
                const pole = new THREE.Mesh(poleGeo, lightPostMat);
                pole.position.y = 4;
                postGroup.add(pole);

                const headGeo = new THREE.BoxGeometry(1.2, 0.4, 0.6);
                const head = new THREE.Mesh(headGeo, lightGlowMat);
                head.position.set(0, 8.2, 0);
                postGroup.add(head);

                roadsGroup.add(postGroup);
            }
        }
    }

    const hub = { x: 0, z: 0 };
    const outerCities = [
        { x: 300, z: 260 },
        { x: 420, z: -100 },
        { x: 0, z: -480 },
        { x: -420, z: -100 },
        { x: -300, z: 260 }
    ];

    // Inter-city highways from Hub
    outerCities.forEach(target => {
        buildRoadSegment(hub.x, hub.z, target.x, target.z, 15, true);
    });

    // Outer ring highway connecting outer cities
    for (let i = 0; i < outerCities.length; i++) {
        const startCity = outerCities[i];
        const endCity = outerCities[(i + 1) % outerCities.length];
        buildRoadSegment(startCity.x, startCity.z, endCity.x, endCity.z, 14, true);
    }

    // Intra-city boulevards
    const allCityCenters = [
        { x: 0, z: 0, radius: 95 },
        { x: 300, z: 260, radius: 90 },
        { x: 420, z: -100, radius: 90 },
        { x: 0, z: -480, radius: 95 },
        { x: -420, z: -100, radius: 90 },
        { x: -300, z: 260, radius: 90 }
    ];

    allCityCenters.forEach(c => {
        const r = c.radius - 8;
        buildRoadSegment(c.x, c.z - r, c.x, c.z + r, 16, false);
        buildRoadSegment(c.x - r, c.z, c.x + r, c.z, 16, false);

        const ringGeo = new THREE.RingGeometry(16, 20, 32);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshStandardMaterial({ color: 0x1e2638, roughness: 0.8 });
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.set(c.x, getTerrainHeight(c.x, c.z) + 0.20, c.z);
        roadsGroup.add(ringMesh);

        const glowRingGeo = new THREE.RingGeometry(17.8, 18.2, 32);
        glowRingGeo.rotateX(-Math.PI / 2);
        const glowRingMesh = new THREE.Mesh(glowRingGeo, centerLineMat);
        glowRingMesh.position.set(c.x, getTerrainHeight(c.x, c.z) + 0.23, c.z);
        roadsGroup.add(glowRingMesh);
    });

    scene.add(roadsGroup);
}

// ==========================================================================
// 8. REALISTIC OFF-ROAD CYBERTRUCK BUILD (VISUAL BLUEPRINT)
// ==========================================================================
function createOffroadCybertruck() {
    rover = new THREE.Group();

    // Materials
    // Raw Stainless Steel Exterior with Trail Dust Detailing
    const steelMat = new THREE.MeshStandardMaterial({
        color: 0xc0c7d1, // Raw stainless steel finish
        metalness: 0.95,
        roughness: 0.18
    });

    // Dark Mud Splatter Fender Material
    const mudFenderMat = new THREE.MeshStandardMaterial({
        color: 0x3d352e, // Earthy trail dust & mud
        roughness: 0.9
    });

    // Heavy-Duty Steel Rock Sliders & Bumper
    const steelArmorMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.85,
        roughness: 0.35
    });

    // Glass Shield
    const glassMat = new THREE.MeshStandardMaterial({
        color: 0x223344,
        transparent: true,
        opacity: 0.65,
        roughness: 0.1
    });

    // 1. Angular Cybertruck Steel Exoskeleton Body
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-3.2, 0.4);
    bodyShape.lineTo(3.2, 0.4);
    bodyShape.lineTo(3.2, 1.3);
    bodyShape.lineTo(0.8, 1.3);
    bodyShape.lineTo(-1.2, 2.5); // Peak angular roofline
    bodyShape.lineTo(-3.2, 1.8);
    bodyShape.closePath();

    const extrudeSettings = { depth: 3.4, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.1, bevelThickness: 0.1 };
    const bodyGeo = new THREE.ExtrudeGeometry(bodyShape, extrudeSettings);
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, steelMat);
    bodyMesh.position.y = 2.4;
    bodyMesh.rotation.y = Math.PI / 2;
    bodyMesh.castShadow = true;
    rover.add(bodyMesh);

    // Angular Windshield Glass
    const windshieldGeo = new THREE.BoxGeometry(3.0, 1.2, 2.2);
    const windshield = new THREE.Mesh(windshieldGeo, glassMat);
    windshield.position.set(0, 2.8, 0.4);
    windshield.rotation.x = -Math.PI / 8;
    rover.add(windshield);

    // 2. Heavy-Duty Tubular Steel Rock Sliders (Protecting Battery Pack)
    [-1.95, 1.95].forEach(sideX => {
        const sliderGeo = new THREE.CylinderGeometry(0.18, 0.18, 5.8, 12);
        sliderGeo.rotateX(Math.PI / 2);
        const slider = new THREE.Mesh(sliderGeo, steelArmorMat);
        slider.position.set(sideX, 1.4, 0);
        slider.castShadow = true;
        rover.add(slider);
    });

    // Low-Profile Steel Front Bumper (Replacing stock plastic fascia)
    const bumperGeo = new THREE.BoxGeometry(3.8, 0.6, 0.8);
    const bumper = new THREE.Mesh(bumperGeo, steelArmorMat);
    bumper.position.set(0, 1.5, 3.1);
    bumper.castShadow = true;
    rover.add(bumper);

    // Mud-Splattered Fender Flares
    [-2.0, 2.0].forEach(sideX => {
        [-1.8, 1.8].forEach(posZ => {
            const flareGeo = new THREE.BoxGeometry(0.4, 0.5, 1.8);
            const flare = new THREE.Mesh(flareGeo, mudFenderMat);
            flare.position.set(sideX, 2.0, posZ);
            rover.add(flare);
        });
    });

    // 3. Modular Matte Black Overlanding Utility Bed Rack & Spare Tire
    const rackMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8, metalness: 0.7 });

    // Bed Rack Framework (Flush with angular roofline)
    const rackGeo = new THREE.BoxGeometry(3.2, 1.1, 2.6);
    const rackMesh = new THREE.Mesh(rackGeo, rackMat);
    rackMesh.position.set(0, 2.9, -1.6);
    rover.add(rackMesh);

    // Full-Size 37-Inch Spare Tire Mounted on Utility Rack
    const spareGeo = new THREE.CylinderGeometry(1.25, 1.25, 1.1, 18);
    const spareMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 });
    const spareTire = new THREE.Mesh(spareGeo, spareMat);
    spareTire.rotation.x = Math.PI / 2;
    spareTire.position.set(0, 3.7, -1.6);
    spareTire.castShadow = true;
    rover.add(spareTire);

    // Rugged Orange Offroad Traction Recovery Boards Mounted to Side
    const boardMat = new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.6 }); // Bright recovery orange
    const boardGeo = new THREE.BoxGeometry(0.15, 0.6, 1.8);
    const boardLeft = new THREE.Mesh(boardGeo, boardMat);
    boardLeft.position.set(-1.75, 2.9, -1.6);
    rover.add(boardLeft);

    // 4. Baja-Style 6-Inch Lifted Suspension & Exposed Heavy-Duty Shocks
    const shockMat = new THREE.MeshStandardMaterial({ color: 0xef4444, metalness: 0.8 }); // Red racing shocks
    const shaftMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95 }); // Chrome damper shafts

    // 5. 37-Inch Chunky Mud-Terrain Tires & 18-Inch Matte Black Beadlock Rims (Wide Stance)
    const tireGeo = new THREE.CylinderGeometry(1.25, 1.25, 1.1, 20);
    tireGeo.rotateZ(Math.PI / 2);
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.92 }); // Mud-terrain rubber

    const rimGeo = new THREE.CylinderGeometry(0.75, 0.75, 1.12, 16);
    rimGeo.rotateZ(Math.PI / 2);
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.3 }); // Matte black beadlock

    const wheelPos = [
        { x: -2.25, y: 1.25, z: 2.0 },  // Front Left (Protruding wide stance)
        { x: 2.25, y: 1.25, z: 2.0 },   // Front Right
        { x: -2.25, y: 1.25, z: -2.0 }, // Rear Left
        { x: 2.25, y: 1.25, z: -2.0 }   // Rear Right
    ];

    wheelPos.forEach((p, idx) => {
        // Exposed Shocks
        const shockSpring = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.2, 12), shockMat);
        shockSpring.position.set(p.x * 0.7, 1.75, p.z);
        rover.add(shockSpring);
        shocks.push(shockSpring);

        const shockShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.4, 12), shaftMat);
        shockShaft.position.set(p.x * 0.7, 1.25, p.z);
        rover.add(shockShaft);

        // Steering Pivot Group (handles Y-axis steering for front wheels)
        const pivot = new THREE.Group();
        pivot.position.set(p.x, 0, p.z);
        rover.add(pivot);
        wheelPivots.push(pivot);

        // Wheel Mesh Group (handles Y suspension travel & X rolling)
        const wGroup = new THREE.Group();
        const tire = new THREE.Mesh(tireGeo, tireMat);
        const rim = new THREE.Mesh(rimGeo, rimMat);
        wGroup.add(tire);
        wGroup.add(rim);
        wGroup.position.set(0, 0, 0); // Base local Y
        wGroup.castShadow = true;

        pivot.add(wGroup);
        wheels.push(wGroup);
    });

    // 6. Amber LED Rally Light Pods & Windshield Light Bar
    // Stock White LED Light Bar
    const lightBarGeo = new THREE.BoxGeometry(2.4, 0.15, 0.15);
    const lightBarMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const lightBar = new THREE.Mesh(lightBarGeo, lightBarMat);
    lightBar.position.set(0, 3.4, 0.8);
    rover.add(lightBar);

    // Row of 4 High-Intensity Amber LED Rally Pods Above Windshield (Glowing Emissive Caps)
    const amberPodMat = new THREE.MeshBasicMaterial({ color: 0xffb700 });
    [-0.9, -0.3, 0.3, 0.9].forEach(posX => {
        const podGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.25, 12);
        podGeo.rotateX(Math.PI / 2);
        const pod = new THREE.Mesh(podGeo, amberPodMat);
        pod.position.set(posX, 3.6, 0.85);
        rover.add(pod);
    });

    // Clean Dual Front Headlights (Soft Forward Illumination)
    [-1.0, 1.0].forEach(dir => {
        const spot = new THREE.SpotLight(0xffffff, 1.6, 32, Math.PI / 6, 0.4);
        spot.position.set(dir, 2.0, 3.0);
        spot.target.position.set(dir, 0, 22);
        rover.add(spot);
        rover.add(spot.target);
    });

    rover.position.set(0, getTerrainHeight(0, 0), 0);
    scene.add(rover);
}

// ==========================================================================
// 9. WEB AUDIO API SYNTHESIZER ENGINE
// ==========================================================================
function initAudio() {
    if (audioCtx) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioCtx();

        engineOsc = audioCtx.createOscillator();
        engineGain = audioCtx.createGain();

        engineOsc.type = 'sawtooth';
        engineOsc.frequency.value = 55;

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 240;

        engineGain.gain.value = 0.04;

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
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const baseFreq = 55;
    const targetFreq = baseFreq + (speedPercent * 180);
    engineOsc.frequency.setTargetAtTime(targetFreq, audioCtx.currentTime, 0.1);

    const targetGain = Math.abs(speedPercent) > 0.05 ? 0.07 : 0.02;
    engineGain.gain.setTargetAtTime(targetGain, audioCtx.currentTime, 0.1);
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
        osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.15);

        gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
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
        osc.frequency.setValueAtTime(110, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, audioCtx.currentTime + 0.12);

        const volume = Math.min(0.2, Math.max(0.04, intensity * 0.25));
        gain.gain.setValueAtTime(volume, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.14);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.14);
    } catch (e) {}
}

// ==========================================================================
// 10. EVENT LISTENERS & CONTROLS
// ==========================================================================
function setupEventListeners() {
    window.addEventListener('resize', onWindowResize);

    window.addEventListener('keydown', (e) => {
        initAudio();
        keys[e.key.toLowerCase()] = true;
        keys[e.code] = true;

        if (e.key.toLowerCase() === 'e' || e.key === 'E') {
            triggerInspection();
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
            const icon = audioToggleBtn.querySelector('i');
            if (icon) {
                icon.className = soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
            }
            if (!soundEnabled && engineGain) {
                engineGain.gain.setValueAtTime(0, audioCtx.currentTime);
            }
        });
    }

    const modalClose = document.getElementById('modal-close');
    const modalExit = document.getElementById('modal-exit-btn');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalExit) modalExit.addEventListener('click', closeModal);

    const mobileInteract = document.getElementById('mobile-interact-btn');
    if (mobileInteract) {
        mobileInteract.addEventListener('click', () => {
            initAudio();
            triggerInspection();
        });
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ==========================================================================
// 11. PROXIMITY INSPECTION & MODAL HANDLER
// ==========================================================================
function checkProximity() {
    let closestStation = null;
    let minDist = Infinity;

    stationBeacons.forEach(st => {
        const dx = rover.position.x - st.x;
        const dz = rover.position.z - st.z;
        const dist = Math.sqrt(dx * dx + dz * dz);

        if (dist < st.radius && dist < minDist) {
            minDist = dist;
            closestStation = st;
        }
    });

    const prompt = document.getElementById('proximity-prompt');
    const targetTitle = document.getElementById('prompt-target-title');

    if (closestStation) {
        activeStationNear = closestStation.id;
        if (targetTitle) targetTitle.innerText = closestStation.name;
        if (prompt) prompt.classList.remove('hidden');
    } else {
        activeStationNear = null;
        if (prompt) prompt.classList.add('hidden');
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
    data.bullets.forEach(b => {
        bodyHTML += `<li>${b}</li>`;
    });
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
// 12. GAME LOOP & MOUNTAIN OFFROAD DRIVING ENGINE
// ==========================================================================
function animate() {
    requestAnimationFrame(animate);

    // Driving Controls Physics
    if (keys['w'] || keys['arrowup']) {
        vehicle.speed = Math.min(vehicle.speed + vehicle.acceleration, vehicle.maxSpeed);
    } else if (keys['s'] || keys['arrowdown']) {
        vehicle.speed = Math.max(vehicle.speed - vehicle.acceleration, vehicle.reverseMax);
    } else {
        if (vehicle.speed > 0) vehicle.speed = Math.max(0, vehicle.speed - vehicle.deceleration);
        if (vehicle.speed < 0) vehicle.speed = Math.min(0, vehicle.speed + vehicle.deceleration);
    }

    // Steering
    if (keys['a'] || keys['arrowleft']) {
        vehicle.angle += vehicle.maxSteering * (vehicle.speed >= 0 ? 1 : -1);
    }
    if (keys['d'] || keys['arrowright']) {
        vehicle.angle -= vehicle.maxSteering * (vehicle.speed >= 0 ? 1 : -1);
    }

    // Handbrake
    if (keys[' ']) {
        vehicle.speed *= 0.82;
    }

    // Calculate Raw Position Step Coordinates (X, Z)
    const rawNextX = vehicle.x + Math.sin(vehicle.angle) * vehicle.speed;
    const rawNextZ = vehicle.z + Math.cos(vehicle.angle) * vehicle.speed;

    // Apply Boundaries (-650 to 650)
    const boundedX = Math.max(-650, Math.min(650, rawNextX));
    const boundedZ = Math.max(-650, Math.min(650, rawNextZ));

    // Solid Physics Collision Resolution Solver for Buildings & Boulder Rocks
    const collisionResult = resolveCollisions(boundedX, boundedZ, 2.2);

    if (collisionResult.collided) {
        if (Math.abs(vehicle.speed) > 0.15) {
            playImpactSound(Math.abs(vehicle.speed));
            vehicle.speed *= -0.25; // Bounce back on impact
        } else {
            vehicle.speed *= 0.05;
        }
    }

    vehicle.x = collisionResult.x;
    vehicle.z = collisionResult.z;

    // 4-Wheel Raycast Suspension & Terrain Contact Physics (Zero Clipping)
    const cosA = Math.cos(vehicle.angle);
    const sinA = Math.sin(vehicle.angle);

    const wheelOffsets = [
        { x: -2.25, z: 2.0 },  // Front Left
        { x: 2.25, z: 2.0 },   // Front Right
        { x: -2.25, z: -2.0 }, // Rear Left
        { x: 2.25, z: -2.0 }   // Rear Right
    ];

    // Sample Terrain Height at All 4 Wheel Contact Locations
    const groundY = wheelOffsets.map(w => {
        const wx = vehicle.x + (w.x * cosA + w.z * sinA);
        const wz = vehicle.z + (-w.x * sinA + w.z * cosA);
        return getTerrainHeight(wx, wz);
    });

    const groundY_FL = groundY[0];
    const groundY_FR = groundY[1];
    const groundY_RL = groundY[2];
    const groundY_RR = groundY[3];

    // Pitch & Roll Tilting derived from 4 Ground Contact Heights
    const frontAvg = (groundY_FL + groundY_FR) * 0.5;
    const rearAvg = (groundY_RL + groundY_RR) * 0.5;
    const leftAvg = (groundY_FL + groundY_RL) * 0.5;
    const rightAvg = (groundY_FR + groundY_RR) * 0.5;

    const targetPitch = Math.atan2(frontAvg - rearAvg, 4.0);
    const targetRoll = Math.atan2(rightAvg - leftAvg, 4.5);

    vehicle.pitch += (targetPitch - vehicle.pitch) * 0.22;
    vehicle.roll += (targetRoll - vehicle.roll) * 0.22;

    // Chassis Base Altitude (exact height of chassis base above average ground height)
    const avgGroundY = (groundY_FL + groundY_FR + groundY_RL + groundY_RR) * 0.25;
    const targetChassisY = avgGroundY + 1.25;
    vehicle.y += (targetChassisY - vehicle.y) * 0.3;

    // Apply Offroad Transform to Rover Exoskeleton
    rover.position.set(vehicle.x, vehicle.y, vehicle.z);
    rover.rotation.set(0, vehicle.angle, 0);
    rover.rotation.x = vehicle.pitch;
    rover.rotation.z = -vehicle.roll;

    // Visual Front Wheel Steering Angle (Turning Left / Right)
    let targetSteer = 0;
    if (keys['a'] || keys['arrowleft']) targetSteer = 0.45; // Turn Left (~25 deg)
    if (keys['d'] || keys['arrowright']) targetSteer = -0.45; // Turn Right (~25 deg)
    vehicle.steerAngle += (targetSteer - vehicle.steerAngle) * 0.25;

    if (wheelPivots[0]) wheelPivots[0].rotation.y = vehicle.steerAngle;
    if (wheelPivots[1]) wheelPivots[1].rotation.y = vehicle.steerAngle;

    // Wheel Axle Rolling & 4-Wheel Terrain Contact Suspension (Zero Floating Gap)
    wheels.forEach((wGroup, i) => {
        // Spin wheel mesh on axle when moving
        wGroup.rotation.x += vehicle.speed * 0.8;

        // Exact local Y offset so bottom of tire touches groundY[i] with zero gap & zero floating!
        const exactLocalY = groundY[i] - avgGroundY;
        const clampedLocalY = Math.max(-0.65, Math.min(0.65, exactLocalY));

        // Smoothly position wheel Y for suspension travel
        wGroup.position.y += (clampedLocalY - wGroup.position.y) * 0.35;

        // Animate Red Shock Springs (compressing/stretching relative to wheel Y)
        if (shocks[i]) {
            shocks[i].position.y = 1.75 + wGroup.position.y * 0.5;
            const springRatio = 1.0 - (wGroup.position.y * 0.4);
            shocks[i].scale.set(1.0, Math.max(0.4, Math.min(1.4, springRatio)), 1.0);
        }
    });

    // Smooth 3rd Person Follow Camera
    const cameraOffset = new THREE.Vector3(
        vehicle.x - Math.sin(vehicle.angle) * 26,
        vehicle.y + 16,
        vehicle.z - Math.cos(vehicle.angle) * 26
    );
    camera.position.lerp(cameraOffset, 0.1);
    camera.lookAt(rover.position.x, rover.position.y + 3, rover.position.z);

    // Rotate Hologram Beacons
    stationBeacons.forEach(st => {
        if (st.beaconMesh) st.beaconMesh.rotation.y += 0.025;
    });

    // Telemetry Speedometer (Max speed capped at 118 KM/H)
    const speedUI = document.getElementById('speed-val');
    if (speedUI) speedUI.innerText = `${Math.round((Math.abs(vehicle.speed) / vehicle.maxSpeed) * 118)}`;

    // Dynamic Vehicle Audio Pitch Synthesis
    updateEngineAudio(Math.abs(vehicle.speed) / vehicle.maxSpeed);

    checkProximity();
    renderer.render(scene, camera);
}
