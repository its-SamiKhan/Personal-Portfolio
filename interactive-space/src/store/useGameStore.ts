import { create } from 'zustand';
import { StationData } from '../types/game';

export const STATIONS_DATA: Record<string, StationData> = {
  city_1_hub: {
    id: 'city_1_hub',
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
    id: 'city_2_academic',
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
    id: 'city_3_techpark',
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
    id: 'city_4_experience',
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
    id: 'city_5_rnd',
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
    id: 'city_6_certifications',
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

interface GameState {
  speed: number;
  activeSector: string;
  activeStationId: string | null;
  isModalOpen: boolean;
  soundEnabled: boolean;
  isLoading: boolean;
  setSpeed: (speed: number) => void;
  setActiveSector: (sector: string) => void;
  setActiveStationId: (id: string | null) => void;
  setIsModalOpen: (isOpen: boolean) => void;
  toggleSound: () => void;
  setIsLoading: (loading: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  speed: 0,
  activeSector: 'SURFACE 01',
  activeStationId: null,
  isModalOpen: false,
  soundEnabled: true,
  isLoading: true,
  setSpeed: (speed) => set({ speed }),
  setActiveSector: (activeSector) => set({ activeSector }),
  setActiveStationId: (activeStationId) => set({ activeStationId }),
  setIsModalOpen: (isModalOpen) => set({ isModalOpen }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setIsLoading: (isLoading) => set({ isLoading })
}));
