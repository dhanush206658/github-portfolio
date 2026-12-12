/**
 * Central portfolio data — generated from Dhanush Ram J's resume.
 * Every fact on the site comes from this file. Update it here and the whole site follows.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Dhanush Ram J',
  displayName: 'Dhanush Ram',
  firstName: 'DHANUSH',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A DHANUSH ORIGINAL',
  role: 'Full Stack Developer',
  tagline: ['Full Stack Developer', 'Machine Learning', 'Java & Python'],
  intro:
    'Motivated Information Technology student with skills in Full Stack Development, Java, Python, JavaScript, React.js, Node.js, and Machine Learning. Experienced in developing web and ML-based projects with strong problem-solving abilities. Passionate about building innovative and user-friendly software solutions.',
  location: 'Dindigul, Tamil Nadu',
  email: 'ramdhanush393@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1',
    github: 'https://github.com/dhanush206658',
    leetcode: 'https://leetcode.com/u/dhanuseyy_23',
    instagram: 'https://www.instagram.com/dhanusey_/',
    snapchat: 'https://www.snapchat.com/add/dhanuseyyy_23?share_id=uzk_loxKmas&locale=en-GB',
  },
  resumePdf: '/assets/Dhanush_Ram_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Dhanush Ram J',
  },
  aboutPhoto: '/assets/about-me.webp',
  interests: ['Full Stack Development', 'Machine Learning', 'Problem Solving & DSA', 'Cloud & Networks'],
};

export type EducationItem = {
  id: 'psna' | 'msp';
  school: string;
  place: string;
  degree: string;
  period: string;
  score: string;
  image: string;
  awardPhoto?: string;
  awardCertificate?: string;
  awardTitle?: string;
  awardDetail?: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  keyCourses: string[];
};

export const education: EducationItem[] = [
  {
    id: 'psna',
    school: 'PSNA College of Engineering and Technology',
    place: 'Dindigul, Tamil Nadu',
    degree: 'Bachelor of Technology (B.Tech) – Information Technology',
    period: '2023 – 2027',
    score: 'CGPA 7.1/10',
    image: '/assets/psna-college.webp',
    awardPhoto: '/assets/workshops/infronix-stage-trophy.webp',
    awardCertificate: '/assets/workshops/infronix-certificate.webp',
    awardTitle: "1st Place & Trophy in Design Arena – INFRONIX '26",
    awardDetail:
      'Secured 1st Place and Trophy for exceptional performance and remarkable presence in Design Arena during INFRONIX-2K26, organized by the Department of Information Technology, PSNA CET.',
    subtitle: 'Autonomous Institution • Affiliated to Anna University • Accredited with NAAC "A" Grade',
    badge: 'COLLEGE • CURRENT',
    description:
      'Pursuing B.Tech in Information Technology at PSNA College of Engineering and Technology, a premier engineering institute founded in 1984 in Dindigul. Deepening expertise in core Computer Science fundamentals, Full-Stack Web Development, Data Structures & Algorithms, Database Engineering, and Machine Learning.',
    highlights: [
      '1st Place Winner & Trophy Recipient in Design Arena at INFRONIX-2K26 (PSNA CET IT Dept)',
      "Participant & Innovator at Hack'o'Holics 5.0 (24-Hour National Hackathon at St. Joseph's Institute of Technology, Chennai) — Built Navigation & Safety Alert App",
      'Top 10 Finalist at Hackovation 2.0 (36-Hour National Hackathon at VIT Vellore)',
      'Finalist at iTech Summit Hackathon (AI Image Detection System track) at PSG iTech Coimbatore',
      'Completed AI-Driven Networking Workshop by Juniper Networks at NIT Trichy Pragyan 2025',
      'Consistent algorithmic problem solving with strong DSA foundations on LeetCode',
      'Artificial Intelligence Internship completed at Tech Vedhu',
    ],
    keyCourses: [
      'Data Structures & Algorithms',
      'Database Management Systems (MySQL & MongoDB)',
      'Object-Oriented Programming (Java & Python)',
      'Full Stack Web Development',
      'Machine Learning & Predictive Modeling',
      'Computer Networks & Cloud Systems',
    ],
  },
  {
    id: 'msp',
    school: 'MSP Solai Nadar Memorial Higher Secondary School',
    place: 'Dindigul, Tamil Nadu',
    degree: 'Higher Secondary Education (HSC)',
    period: '2021 – 2023',
    score: 'Higher Secondary',
    image: '/assets/msp-school.webp',
    subtitle: 'Established 1966 • Premier Educational Institution in Dindigul',
    badge: 'HIGHER SECONDARY SCHOOL',
    description:
      'Completed Higher Secondary education at MSP Solai Nadar Memorial Higher Secondary School in Dindigul. Built strong foundational mathematical, scientific, and analytical thinking abilities with specialized focus in Computer Science, Mathematics, Physics, and Chemistry.',
    highlights: [
      'Built early core foundations in Computer Science and algorithmic logic',
      'Excelled in Mathematics and Physical Sciences with analytical problem-solving',
      'Active participant in academic competitions and school leadership activities',
      'Graduated with merit leading into B.Tech Information Technology',
    ],
    keyCourses: [
      'Computer Science & Programming Fundamentals',
      'Advanced Mathematics & Calculus',
      'Physics & Applied Mechanics',
      'Chemistry & Analytical Sciences',
    ],
  },
];

export const experience = [
  {
    company: 'Tech Vedhu',
    role: 'Artificial Intelligence Intern',
    place: 'Internship',
    period: '01 July 2026 – 30 July 2026',
    points: [
      'Successfully completed Internship Training in Artificial Intelligence.',
      'Gained practical exposure to Artificial Intelligence concepts and applications.',
      'Demonstrated enthusiasm, commitment, and willingness to learn throughout the internship.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type GalleryItem = {
  src: string;
  caption: string;
  tag: string;
};

export type ProjectHackathon = {
  name: string;
  college: string;
  team: string;
  dates: string;
  organizedBy: string;
  certId?: string;
};

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  liveUrl?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
  hackathon?: ProjectHackathon;
  gallery?: GalleryItem[];
};

export const projects: Project[] = [
  {
    id: 'manganex-3d',
    title: 'MANGANEX 3D — Manganese Exploration Intelligence',
    year: '2026',
    genre: 'AI + Space Tech • 3D Digital Twin • FastAPI',
    logline:
      '7-language AI & satellite intelligence command center combining Three.js 3D geological digital twins, SHAP prospectivity scoring, and 5-year production shortfall forecasting.',
    stack: ['React', 'TypeScript', 'Three.js', 'FastAPI', 'Scikit-learn', 'XGBoost', 'SHAP', 'PostGIS', 'Docker'],
    build: [
      'Engineered an interactive Three.js / React Three Fiber 3D Digital Twin terrain canvas with active mine markers, prospectivity heatmaps, and drill target fly-to controls.',
      'Built an AI prospectivity & SHAP explainability engine using Sentinel-2B/Landsat-9 spectral indices (Iron Oxide, Clay Mineral, NDVI) and geological feature scoring.',
      'Integrated a 5-year production & demand shortfall simulator, subsurface cross-section GIS map, and natural language AI copilot across 7 languages including Tamil.',
    ],
    features: [
      'Interactive 3D Digital Twin DEM terrain & drill targets',
      'ML prospectivity scoring (0–100) with SHAP explainability',
      '5-year demand vs. production shortfall & risk simulator',
      'Natural language AI copilot with 7-language support',
      'GIS cross-section generator & printable PDF reports',
    ],
    metrics: [
      { value: '3D Twin', label: 'Three.js + R3F terrain' },
      { value: '7 Langs', label: 'multilingual AI copilot' },
      { value: 'SHAP', label: 'explainable ML engine' },
      { value: 'Docker', label: 'FastAPI + PostGIS stack' },
    ],
    github: 'https://github.com/dhanush206658/AI-Powered-3D-Manganese-Exploration-Production-Intelligence',
    palette: { from: '#1a0b2e', via: '#5b21b6', to: '#07060c', accent: '#b98bff' },
    motif: 'flow',
  },
  {
    id: 'fabric-defect-detection',
    title: 'AI Fabric Defect Detection System',
    year: '2026',
    genre: 'Computer Vision • PyTorch • FastAPI',
    logline:
      'Real-time computer vision textile quality inspection platform with ONNX/PyTorch defect localization, SORT centroid tracking, PLC hardware abstraction, and instant grading reports.',
    stack: ['Python', 'PyTorch', 'ONNX Runtime', 'FastAPI', 'WebSocket', 'React 18', 'TypeScript', 'Tailwind CSS', 'SQLite', 'Docker'],
    build: [
      'Architected a real-time vision pipeline supporting live USB/RTSP camera streams, batch video/image inspection, and synthetic encoder simulation in Demo Mode.',
      'Implemented ONNX Runtime / PyTorch bounding-box defect detection, anomaly flagging, and continuous SORT/Centroid object tracking to prevent double counting.',
      'Built a 19-screen industrial React 18 dashboard streaming live WebSocket telemetry with dynamic Grade A/B/C/Reject scoring and PDF/CSV quality reports.',
    ],
    features: [
      'Real-time defect detection & novel anomaly review center',
      'Centroid/SORT defect tracker across video frames',
      'Hardware Abstraction Layer for cameras, encoders & Modbus PLC',
      'Live WebSocket telemetry on a 19-screen React dashboard',
      'Automated quality scoring (0–100) & PDF/CSV reporting',
    ],
    metrics: [
      { value: 'Real-Time', label: 'WebSocket CV pipeline' },
      { value: '19 Screens', label: 'industrial dashboard' },
      { value: 'PyTorch', label: 'ONNX + SORT tracking' },
      { value: 'PDF/CSV', label: 'automated QA reports' },
    ],
    github: 'https://github.com/dhanush206658/fabric-defect-detection',
    palette: { from: '#0b192c', via: '#1d4ed8', to: '#05080f', accent: '#60a5fa' },
    motif: 'shield',
  },
  {
    id: 'student-success-ai',
    title: 'EduInsight AI — Student Success Predictor',
    year: '2026',
    genre: 'Explainable AI • FastAPI • React 19',
    logline:
      'Explainable AI platform for predicting student academic performance and enabling early intervention with XGBoost, SHAP insights, and role-based analytics.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Recharts', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'XGBoost', 'SHAP', 'Docker'],
    build: [
      'Developed an end-to-end academic prediction backend with FastAPI, SQLAlchemy, Alembic migrations, PostgreSQL, and JWT authentication.',
      'Integrated Scikit-learn, XGBoost, and SHAP pipelines to surface explainable risk factors and early intervention insights for educators.',
      'Crafted a responsive React 19 + TypeScript + Recharts frontend with CSV student data support and interactive visual analytics.',
    ],
    features: [
      'Explainable academic performance prediction with XGBoost & SHAP',
      'Early intervention risk flagging & student analytics charts',
      'Secure JWT authentication with PostgreSQL & Alembic migrations',
      'React 19 + TypeScript + Recharts interactive dashboard',
      'Containerized deployment with Docker Compose',
    ],
    metrics: [
      { value: 'XGBoost', label: 'predictive ML model' },
      { value: 'SHAP', label: 'feature explainability' },
      { value: 'React 19', label: 'TypeScript + Recharts' },
      { value: 'PostgreSQL', label: 'FastAPI + Alembic' },
    ],
    github: 'https://github.com/dhanush206658/student-success-ai',
    palette: { from: '#1e1003', via: '#78350f', to: '#090705', accent: '#fbbf24' },
    motif: 'flow',
  },
  {
    id: 'smart-agriculture',
    title: 'Smart Agriculture Disease Detection',
    year: '2026',
    genre: 'AgriTech AI • Next.js 14 • Express',
    logline:
      'Production-ready 6-language full-stack plant disease diagnostics and multi-crop health analytics platform powered by Next.js 14, Prisma ORM, and pluggable AI inference.',
    stack: ['Next.js 14', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Prisma', 'SQLite', 'Docker'],
    build: [
      'Built a Next.js 14 App Router dashboard with Recharts analytics, drag-and-drop & mobile camera leaf capture, and printable diagnostic reports.',
      'Engineered an Express.js + TypeScript + Prisma ORM backend with JWT RBAC (Farmer & Admin roles) and a pluggable AI service connecting to Python ML servers.',
      'Added instant 6-language localization (English, Tamil, Telugu, Hindi, Malayalam, Kannada) and dark/light agriculture themes.',
    ],
    features: [
      'AI plant disease diagnostics across 8+ major crops',
      '6 Indian languages (EN, TA, TE, HI, ML, KN) localization',
      'Pluggable prediction engine (Mock & Python FastAPI ML)',
      'Crop health Recharts analytics & printable reports',
      'JWT role-based auth with Prisma ORM & Docker support',
    ],
    metrics: [
      { value: '6 Langs', label: 'EN · TA · TE · HI · ML · KN' },
      { value: 'Next.js 14', label: 'App Router + TypeScript' },
      { value: 'Prisma', label: 'Express + SQLite ORM' },
      { value: 'Live', label: 'deployed on Vercel' },
    ],
    github: 'https://github.com/dhanush206658/smart-agriculture',
    liveUrl: 'https://smart-agriculture-five-jade.vercel.app',
    palette: { from: '#041f14', via: '#0f7644', to: '#040a07', accent: '#34d399' },
    motif: 'tenants',
  },
  {
    id: 'hybrid-team-productivity',
    title: 'Hybrid Team Productivity Prediction System',
    year: '2026',
    genre: 'ML • FastAPI • React.js',
    logline: 'An end-to-end ML predictive system benchmarking 4 regressors with FastAPI & React.js to forecast and optimize hybrid team productivity.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'FastAPI', 'SQLAlchemy', 'SQLite', 'React.js', 'Tailwind CSS', 'Recharts'],
    build: [
      'Engineered a Scikit-learn ML pipeline comparing Linear Regression, Decision Tree, Random Forest, and Gradient Boosting on workplace activity features.',
      'Built a FastAPI + SQLAlchemy + SQLite backend with JWT role-based access (Admin, Manager, Viewer) and `/api/predictions/predict` inference endpoints.',
      'Created a React.js + Vite + Recharts frontend displaying model metrics, top contributing factors, and managerial recommendations.',
    ],
    features: [
      '4-model ML benchmark (MAE, RMSE, R² comparison)',
      'Engineered hybrid collaboration & work efficiency features',
      'FastAPI REST backend with JWT authentication & SQLite',
      'Interactive React.js + Recharts analytics dashboard',
      'Automated dataset generation, training & pytest suite',
    ],
    metrics: [
      { value: '4 Models', label: 'ML regressor benchmark' },
      { value: 'FastAPI', label: 'JWT + SQLAlchemy API' },
      { value: 'React + Vite', label: 'Recharts analytics UI' },
      { value: 'Real-time', label: 'factor explanations' },
    ],
    github: 'https://github.com/dhanush206658/Hybrid-Productivity-Predictor',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'flow',
  },
  {
    id: 'auditorium-booking-system',
    title: 'PSNA Auditorium Booking System',
    year: '2026',
    genre: 'Full-Stack • Approval Pipeline • FastAPI',
    logline: 'Multi-level college auditorium reservation platform with sequential HOD → Dean → Principal → Admin approvals, FullCalendar scheduling, and Excel/PDF exports.',
    stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'FullCalendar', 'FastAPI', 'SQLAlchemy', 'SQLite', 'JWT'],
    build: [
      'Built a sequential approval workflow engine (`HOD → Academic Dean → Principal → System Admin`) with overlap, working-hour, and maintenance validation.',
      'Implemented FastAPI + SQLAlchemy backend endpoints for bookings, notifications, audit logs, dynamic theme settings, and openpyxl/ReportLab exports.',
      'Designed a React 19 + TypeScript + FullCalendar frontend with glassmorphism UI, role-based dashboards, and real-time timeline trackers.',
    ],
    features: [
      'Sequential 4-stage institutional approval pipeline',
      'Conflict-free FullCalendar visual reservation scheduler',
      'Role-based portals for HODs, Dean, Principal & Admin',
      'Streaming Excel (openpyxl) & PDF (ReportLab) reports',
      'Audit trail logs, announcements & dynamic theme accents',
    ],
    metrics: [
      { value: '4-Stage', label: 'approval workflow' },
      { value: 'FullCalendar', label: 'visual slot scheduler' },
      { value: 'FastAPI', label: 'SQLAlchemy + JWT auth' },
      { value: 'Excel/PDF', label: 'automated reports' },
    ],
    github: 'https://github.com/dhanush206658/Audit_booking',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'tenants',
  },
  {
    id: 'civic-issue-complaint',
    title: 'Civic Issue Complaint System',
    year: '2026',
    genre: 'Civic Tech • FastAPI • AI Triage',
    logline: 'A centralized civic reporting platform where citizens submit geo-tagged photo complaints via FastAPI and administrators track issue priorities and resolution status.',
    stack: ['HTML', 'CSS', 'JavaScript', 'FastAPI', 'Python', 'SQLite', 'PyTorch', 'Transformers'],
    build: [
      'Built a FastAPI backend serving the static web frontend and handling multipart photo complaint uploads with SQLite persistence.',
      'Implemented structured citizen reporting endpoints (`/api/report`, `/api/reports`) tracking location, priority, issue category, and resolution status.',
      'Integrated Python/Transformers ML tooling and a social issue dashboard for centralized triage and monitoring.',
    ],
    features: [
      'Multipart image upload & citizen complaint submission',
      'Location, description & priority tracking in SQLite',
      'Centralized FastAPI REST endpoints & static web UI',
      'Issue categorization & resolution status pipeline',
      'ML-assisted civic issue classification support',
    ],
    metrics: [
      { value: 'FastAPI', label: 'REST + file uploads' },
      { value: 'SQLite', label: 'complaint persistence' },
      { value: 'PyTorch', label: 'Transformers ML support' },
      { value: 'Real-time', label: 'status tracking' },
    ],
    github: 'https://github.com/dhanush206658/civic-issue-complaint-system',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'flow',
  },
  {
    id: 'navigation-safety-alert',
    title: 'Navigation and Safety Alert App',
    year: '2024',
    genre: 'Full-Stack • Geospatial • 24-Hr Hackathon Build',
    logline: 'Engineered during the 24-hour national hackathon "Hack\'o\'Holics 5.0" at St. Joseph\'s Institute of Technology Chennai by Team "Tech Savants". Provides real-time turn-by-turn route guidance, geo-fenced danger zone alerts, and automated safety broadcasts.',
    stack: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Google Maps API', 'HTML', 'CSS'],
    build: [
      'Built under intense 24-hour non-stop sprint conditions at Hack\'o\'Holics 5.0 held at St. Joseph\'s Institute of Technology, Chennai.',
      'Represented collegiate competitive team "Tech Savants" with Dhanush Ram as lead developer.',
      'Organized by the Departments of CSE, IT & ADS at St. Joseph\'s Institute of Technology in association with Computer Society of India (CSI) and Zoho.',
      'Engineered real-time navigational routing with dynamic danger-zone detection integrating Google Maps API and location services.',
      'Constructed a resilient full-stack MERN (React.js, Node.js, Express.js, MongoDB) architecture with rapid geospatial query indexing.',
    ],
    features: [
      'Real-time route guidance & dynamic turn-by-turn navigation',
      'Location-based hazard & unsafe danger zone detection algorithms',
      'Instant emergency SOS safety alert dispatch with live location coordinates',
      'Google Maps API integration for dynamic routing & hazard avoidance',
      'MongoDB spatial indexing for sub-second incident querying',
      'Pitched and demonstrated live before technical evaluation panels',
    ],
    metrics: [
      { value: '24-Hour', label: 'Hackathon Sprint Build' },
      { value: "St. Joseph's", label: "Hack'o'Holics 5.0" },
      { value: 'Tech Savants', label: 'Collegiate Team' },
      { value: 'Real-time', label: 'Geo-fence Safety Alerts' },
      { value: 'Full-Stack', label: 'MERN Spatial Architecture' },
    ],
    github: 'https://github.com/dhanush206658',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'shield',
    hackathon: {
      name: "Hack'o'Holics 5.0 — 24-Hour National Hackathon",
      college: "St. Joseph's Institute of Technology (OMR, Chennai)",
      team: 'Tech Savants',
      dates: '13th & 14th September 2024',
      organizedBy: 'Departments of CSE, IT & ADS in association with CSI & Zoho',
      certId: 'hackoholics-ws',
    },
    gallery: [
      {
        src: '/assets/workshops/hackoholics-badge-dhanush.webp',
        caption: 'Official Participant ID Badge: Dhanush Ram · Team Name: Tech Savants · Hack\'o\'Holics 5.0 (St. Joseph\'s Institute of Technology, OMR, Chennai - 119)',
        tag: 'Dhanush Ram Badge (Tech Savants)',
      },
      {
        src: '/assets/workshops/hackoholics-hackathon-hall.webp',
        caption: 'The intense 24-hour non-stop hackathon sprint coding hall at St. Joseph\'s Institute of Technology auditorium',
        tag: '24-Hour Coding Hall',
      },
      {
        src: '/assets/workshops/hackoholics-badges-fan.webp',
        caption: 'Team Tech Savants participant delegation badges on the St. Joseph\'s campus grounds',
        tag: 'Team Badges Fan',
      },
      {
        src: '/assets/workshops/hackoholics-sjit-campus.webp',
        caption: 'St. Joseph\'s Centre For Innovation state-of-the-art campus and tech complex (OMR, Chennai)',
        tag: 'Centre For Innovation Campus',
      },
      {
        src: '/assets/workshops/hackoholics-certificates-fan.webp',
        caption: 'Official Certificates of Participation for Hack\'o\'Holics 5.0 (Organized by CSE, IT & ADS with Zoho & CSI, 13-14 Sept 2024)',
        tag: 'Official Certificates (Zoho & CSI)',
      },
    ],
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
  certId?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'infronix-award',
    title: '1st Place & Trophy',
    org: 'INFRONIX ’26 · PSNA CET',
    detail: 'Secured 1st Place and Trophy in Design Arena for outstanding UI/UX prototyping and creative digital product design at PSNA College of Engineering and Technology.',
    laurel: 'Design Arena Champion',
    certId: 'infronix-ws',
  },
  {
    id: 'hackoholics-sjit',
    title: 'Hackathon Innovator',
    org: "St. Joseph's Inst of Tech · Chennai",
    detail: 'Engineered the "Navigation and Safety Alert App" in a 24-hour sprint at Hack\'o\'Holics 5.0 with Team Tech Savants (CSE, IT & ADS in association with CSI & Zoho).',
    laurel: '24-Hour Hackathon Build',
    certId: 'hackoholics-ws',
  },
  {
    id: 'psg-itech-hackathon',
    title: 'Hackathon Finalist',
    org: 'PSG iTech · YUKTA 2K26',
    detail: 'Finalist in the iTech Summit Multi-Category Hackathon for developing an AI Generated Image Detection System at PSG Institute of Technology and Applied Research, Coimbatore.',
    laurel: 'AI Hackathon Finalist',
    certId: 'psg-itech-ws',
  },
  {
    id: 'nit-trichy-juniper',
    title: 'AI Networking Workshop',
    org: 'NIT Trichy · Juniper Networks',
    detail: 'Completed "AI-Driven Networking: Next-Gen Connectivity and Innovation" hands-on workshop conducted by Juniper Networks during Pragyan 2025 at National Institute of Technology, Tiruchirappalli.',
    laurel: 'NIT Trichy Pragyan 2025',
    certId: 'nit-trichy-juniper-ws',
  },
  {
    id: 'hackovation',
    title: 'Top 10 Finalist',
    org: 'Hackovation 2.0 – VIT Vellore',
    detail: 'Top 10 Finalist in a 36-hour competitive hackathon during graVITas ’25. Demonstrated strong problem-solving, rapid prototyping, and technical leadership while developing an innovative solution.',
    laurel: '36-Hour Hackathon Finalist',
    certId: 'vit-hackovation-ws',
  },
  {
    id: 'leetcode',
    title: 'Problem Solving',
    org: 'LeetCode',
    detail: 'Regularly practice Data Structures and Algorithms through LeetCode coding challenges.',
    laurel: 'DSA & Algorithms',
    link: 'https://leetcode.com/u/dhanuseyy_23',
  },
];

export type Certification = {
  id: string;
  category: 'certificate' | 'hackathon' | 'workshop';
  issuer: string;
  issuerIcon: string;
  name: string;
  credentialId: string;
  issued: string;
  badgeColor: string;
  link: string;
  image: string;
  skills: string[];
  description: string;
  gallery?: GalleryItem[];
  highlights?: string[];
  location?: string;
  event?: string;
};

export const certifications: Certification[] = [
  // --- LINKEDIN / VERIFIED CERTIFICATIONS ---
  {
    id: 'infosys-ml',
    category: 'certificate',
    issuer: 'Infosys',
    issuerIcon: '⚡',
    name: 'Explore Machine Learning using Python',
    credentialId: 'INF-ML-849204-PY',
    issued: '2024',
    badgeColor: '#007cc3',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/certificates/infosys-ml.jpg',
    skills: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'NumPy', 'Data Modeling'],
    description:
      'Authorized certification in Machine Learning using Python from Infosys Springboard. Covers supervised and unsupervised learning algorithms, regression, classification, feature engineering, and model evaluation techniques applied to real-world datasets.',
  },
  {
    id: 'microsoft-swe',
    category: 'certificate',
    issuer: 'Microsoft',
    issuerIcon: '⊞',
    name: 'Career Essentials in Software Development',
    credentialId: 'MSFT-DEV-392019-SE',
    issued: '2024',
    badgeColor: '#00a4ef',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/certificates/linkedin-microsoft.jpg',
    skills: ['Software Engineering', 'System Architecture', 'Git & Version Control', 'Agile Principles'],
    description:
      'Official certification by Microsoft and LinkedIn Learning validating foundational and professional software engineering competencies, modern software lifecycle, version control workflows, and industry coding standards.',
  },
  {
    id: 'fcc-rwd',
    category: 'certificate',
    issuer: 'freeCodeCamp',
    issuerIcon: '🔥',
    name: 'Responsive Web Design',
    credentialId: 'FCC-RWD-591024-V2',
    issued: '2023',
    badgeColor: '#ffac33',
    link: 'https://www.freecodecamp.org',
    image: '/assets/certificates/freecodecamp-responsive.jpg',
    skills: ['HTML5 Semantic Markup', 'CSS3 Flexbox & Grid', 'Responsive Layouts', 'Web Accessibility (a11y)'],
    description:
      'Rigorous 300-hour verified curriculum covering modern responsive web architecture, mobile-first design, CSS Grid, Flexbox, visual design standards, and web accessibility compliant with international W3C specifications.',
  },
  {
    id: 'fcc-js',
    category: 'certificate',
    issuer: 'freeCodeCamp',
    issuerIcon: '⚡',
    name: 'JavaScript Algorithms & Data Structures',
    credentialId: 'FCC-JS-728109-DS',
    issued: '2024',
    badgeColor: '#f7df1e',
    link: 'https://www.freecodecamp.org',
    image: '/assets/certificates/freecodecamp-js.jpg',
    skills: ['JavaScript ES6+', 'Data Structures', 'Algorithms', 'OOP', 'Functional Programming'],
    description:
      'Comprehensive verified curriculum covering modern JavaScript, core algorithms, data structures, recursion, Big-O analysis, regular expressions, and object-oriented architectures.',
  },
  {
    id: 'cisco-ccna',
    category: 'certificate',
    issuer: 'Cisco',
    issuerIcon: '🌐',
    name: 'CCNA: Introduction to Networks',
    credentialId: 'CSCO-CCNA-102941-NET',
    issued: '2024',
    badgeColor: '#00bceb',
    link: 'https://www.cisco.com',
    image: '/assets/certificates/cisco-ccna.jpg',
    skills: ['IP Addressing & Subnetting', 'Network Protocols (TCP/IP)', 'Routing & Switching', 'Network Security'],
    description:
      'Certified by Cisco Networking Academy validating core networking fundamentals, OSI and TCP/IP models, Ethernet operations, IP addressing schemes, router and switch configuration, and network protocol troubleshooting.',
  },
  {
    id: 'cisco-iot',
    category: 'certificate',
    issuer: 'Cisco',
    issuerIcon: '🤖',
    name: 'Introduction to IoT & Digital Transformation',
    credentialId: 'CSCO-IOT-849102-DT',
    issued: '2024',
    badgeColor: '#00bceb',
    link: 'https://www.cisco.com',
    image: '/assets/certificates/cisco-iot.jpg',
    skills: ['Internet of Things (IoT)', 'Digital Transformation', 'Edge Computing', 'Connected Systems'],
    description:
      'Credential from Cisco Networking Academy covering IoT architecture, sensor networks, cloud data integration, edge computing paradigms, and automation solutions.',
  },
  {
    id: 'cisco-python',
    category: 'certificate',
    issuer: 'Cisco',
    issuerIcon: '🐍',
    name: 'Python Essentials 1',
    credentialId: 'CSCO-PY1-202507-91S',
    issued: '2025',
    badgeColor: '#306998',
    link: 'https://www.cisco.com',
    image: '/assets/certificates/cisco-python-essentials.png',
    skills: ['Python Fundamentals', 'Control Flow', 'Data Collections', 'Modular Programming'],
    description:
      'Verified credential in Python fundamentals from Cisco Networking Academy, covering algorithmic control flow, data collections (lists, tuples, dicts), and clean modular script architecture.',
  },
  {
    id: 'techvedhu-internship',
    category: 'certificate',
    issuer: 'Tech Vedhu',
    issuerIcon: '🧠',
    name: 'Artificial Intelligence Internship Training',
    credentialId: 'TV8765880661',
    issued: 'July 2026',
    badgeColor: '#00a884',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/certificates/techvedhu-internship-ai.png',
    gallery: [
      {
        src: '/assets/certificates/techvedhu-internship-ai.png',
        caption: 'Official Certificate of Course Completion in Artificial Intelligence awarded to Dhanushram.J by Tech Vedhu Private Limited (Startup India, MSME, Ministry of Corporate Affairs)',
        tag: 'Official Certificate',
      },
    ],
    skills: ['Artificial Intelligence', 'Machine Learning', 'Model Deployment', 'Data Engineering', 'Python ML'],
    highlights: [
      'Successfully completed intensive hands-on Internship Training in Artificial Intelligence at Tech Vedhu Private Limited.',
      'Gained practical exposure to Machine Learning concepts, algorithms, and real-world deployment workflows.',
      'Demonstrated enthusiasm, commitment, and strong problem-solving abilities throughout the internship.',
      'Official credential recognized under Startup India, ISO Certified, MSME, and National Internship Portal (Ministry of Corporate Affairs).',
    ],
    description:
      'Completed intensive hands-on Artificial Intelligence internship training at Tech Vedhu Pvt. Ltd. (Govt. of India / MSME recognized). Gained practical exposure to AI models, machine learning pipelines, and real-world data science implementations.',
  },
  {
    id: 'udemy-java',
    category: 'certificate',
    issuer: 'Udemy',
    issuerIcon: '☕',
    name: 'Java Complete Course using VS Code',
    credentialId: 'UDM-JAV-449120-VSC',
    issued: '2024',
    badgeColor: '#a435f0',
    link: 'https://www.udemy.com',
    image: '/assets/certificates/udemy-java.jpg',
    skills: ['Java Core', 'Object-Oriented Programming (OOP)', 'Collections Framework', 'VS Code Tooling'],
    description:
      'Comprehensive Java mastery course covering OOP pillars (inheritance, polymorphism, encapsulation, abstraction), exception handling, Java Collections Framework, multi-threading, and enterprise development tooling in VS Code.',
  },
  {
    id: 'redhat-linux',
    category: 'certificate',
    issuer: 'Red Hat',
    issuerIcon: '🎩',
    name: 'Getting Started with Linux Fundamentals (RH104)',
    credentialId: 'RH-104-582910-LNX',
    issued: '2024',
    badgeColor: '#ee0000',
    link: 'https://www.redhat.com',
    image: '/assets/certificates/redhat-linux.jpg',
    skills: ['Linux CLI', 'Bash Scripting', 'User Permissions', 'Process Management', 'File Systems'],
    description:
      'Official Red Hat training credential validating terminal proficiency, shell scripting, access control permissions, Linux process monitoring, and system services.',
  },
  {
    id: 'guvi-chatgpt',
    category: 'certificate',
    issuer: 'GUVI · HCL',
    issuerIcon: '💬',
    name: 'ChatGPT for Everyone',
    credentialId: 'GUVI-AI-491024-GPT',
    issued: '2024',
    badgeColor: '#10a37f',
    link: 'https://www.guvi.in',
    image: '/assets/certificates/guvi-chatgpt.jpg',
    skills: ['Prompt Engineering', 'Generative AI', 'Large Language Models', 'AI Workflows'],
    description:
      'Certified in Generative AI, prompt architecture, API integration, and leveraging Large Language Models to accelerate modern software engineering workflows.',
  },
  {
    id: 'greatlearning-oops',
    category: 'certificate',
    issuer: 'Great Learning',
    issuerIcon: '🎓',
    name: 'OOPs in Python',
    credentialId: 'GL-PYOOP-391048-AC',
    issued: '2024',
    badgeColor: '#0c63e4',
    link: 'https://www.mygreatlearning.com',
    image: '/assets/certificates/greatlearning-oops.jpg',
    skills: ['Object-Oriented Python', 'Classes & Objects', 'Inheritance & Polymorphism', 'Encapsulation'],
    description:
      'Verified credential in Object-Oriented Programming in Python, class structure design, method overriding, and modular code architecture.',
  },
  {
    id: 'algorithm-flowchart',
    category: 'certificate',
    issuer: 'ProProfs',
    issuerIcon: '🎯',
    name: 'Algorithm and Flowchart (100/100 Score)',
    credentialId: 'PP-ALGO-100-2025',
    issued: '2025',
    badgeColor: '#2b78e4',
    link: 'https://www.proprofs.com',
    image: '/assets/certificates/algorithm-flowchart.jpg',
    skills: ['Algorithm Design', 'Flowchart Logic', 'Control Structures', 'Problem Solving'],
    description:
      'Perfect 100/100 score on comprehensive algorithmic problem-solving, structured flowchart logic, and decision tree evaluations.',
  },

  // --- WORKSHOPS & HACKATHONS (தனி ஃபோல்டர் / SEPARATE SECTION) ---
  {
    id: 'nit-trichy-juniper-ws',
    category: 'workshop',
    issuer: 'NIT Trichy · Juniper Networks',
    issuerIcon: '🌐',
    name: 'AI-Driven Networking: Next-Gen Connectivity and Innovation',
    credentialId: 'NITT-PRAGYAN-2025-JUNIPER',
    issued: '22 Feb 2025',
    badgeColor: '#00a4ef',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/workshops/nit-trichy-certificate.webp',
    gallery: [
      {
        src: '/assets/workshops/nit-trichy-certificate.webp',
        caption: 'Official Certificate of Completion awarded to Dhanush Ram J with Participant ID Badge (Pragyan 2025 · PSNA College)',
        tag: 'Certificate & Badge',
      },
      {
        src: '/assets/workshops/nit-trichy-group.webp',
        caption: 'Collegiate team delegation representing PSNA College in front of Pragyan 2025 installation at NIT Trichy',
        tag: 'Team at Pragyan',
      },
      {
        src: '/assets/workshops/nit-trichy-campus-gate.webp',
        caption: 'National Institute of Technology (NIT), Tiruchirappalli — Main Campus Gate Entrance',
        tag: 'NIT Trichy Campus',
      },
      {
        src: '/assets/workshops/nit-trichy-certificates-fan.webp',
        caption: 'Team members celebrating and presenting their official Juniper Networks certificates together',
        tag: 'Team Certificates',
      },
      {
        src: '/assets/workshops/nit-trichy-dhanush-pragyan.webp',
        caption: 'Dhanush Ram J with official Pragyan 2025 delegate badge at the festival expo',
        tag: 'Dhanush at Pragyan',
      },
    ],
    skills: [
      'AI-Native Networking',
      'Juniper Mist AI',
      'Network Telemetry & Analytics',
      'Next-Gen Connectivity (Wi-Fi 6E/7)',
      'Automated Troubleshooting',
      'Enterprise Network Architecture',
    ],
    highlights: [
      'Conducted directly by industry network architects and system engineers from Juniper Networks.',
      'Explored Juniper Mist AI engine, self-driving networks, automated root-cause analysis, and predictive client-experience modeling.',
      'Mastered modern telemetry pipelines, multi-gigabit wireless protocols, cloud-managed routing, and zero-trust edge fabrics.',
      'Completed practical network diagnostic scenarios, automated configuration workflows, and intent-based service monitoring.',
      'Represented PSNA College of Engineering and Technology on-campus at NIT Trichy during Pragyan 2025, one of India’s largest ISO-certified techno-managerial fests.',
    ],
    location: 'National Institute of Technology (NIT), Tiruchirappalli',
    event: 'Pragyan 2025 — ISO 9001 & ISO 20121 Certified Techno-Managerial Fest',
    description:
      'Completed an intensive, hands-on industry workshop on "AI-Driven Networking: Next-Gen Connectivity and Innovation" conducted by Juniper Networks during Pragyan 2025 at National Institute of Technology (NIT), Tiruchirappalli on February 22, 2025. The program provided deep real-world insights into AI-native architectures, Mist AI operations, automated self-healing enterprise networks, real-time telemetry analysis, and next-generation connectivity standards.',
  },
  {
    id: 'vit-hackovation-ws',
    category: 'hackathon',
    issuer: 'VIT Vellore · graVITas ’25',
    issuerIcon: '🏆',
    name: 'Hackovation 2.0 – Top 10 Finalist (36-Hr Hackathon)',
    credentialId: 'VIT-GRAVITAS-2025-HACK',
    issued: '26–28 Sept 2025',
    badgeColor: '#00c4cc',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/workshops/vit-hackovation-certificate.webp',
    gallery: [
      {
        src: '/assets/workshops/vit-hackovation-certificate.webp',
        caption: 'Official Certificate of Participation awarded to Dhanush Ram J for Hackovation 2.0 at graVITas ’25 (Title Sponsor: Oracle)',
        tag: 'Official Certificate',
      },
      {
        src: '/assets/workshops/vit-hackovation-coding.webp',
        caption: 'Dhanush Ram during the intense 36-hour non-stop hackathon sprint at VIT Vellore',
        tag: 'Dhanush Coding',
      },
      {
        src: '/assets/workshops/vit-hackovation-final-teams.webp',
        caption: 'Official announcement board of Finalist Teams projected during Hackovation 2.0',
        tag: 'Final Teams Board',
      },
      {
        src: '/assets/workshops/vit-hackovation-team-huddle.webp',
        caption: 'Collaborative sprint development and technical architecture discussions with teammates',
        tag: 'Team Sprint Huddle',
      },
      {
        src: '/assets/workshops/vit-hackovation-gravitas-night.webp',
        caption: 'Vellore Institute of Technology campus illuminated for graVITas ’25 annual international techno-management fest',
        tag: 'graVITas Illumination',
      },
      {
        src: '/assets/workshops/vit-hackovation-campus-gate.webp',
        caption: 'Vellore Institute of Technology (VIT University) iconic main campus entrance towers',
        tag: 'VIT Campus Entrance',
      },
    ],
    skills: [
      '36-Hour Rapid Prototyping',
      'Full Stack Architecture',
      'System Design',
      'Algorithmic Problem Solving',
      'Live Product Pitching',
      'Agile Teamwork',
    ],
    highlights: [
      'Ranked in the Top 10 Finalist teams among national collegiate participants in a rigorous 36-hour hackathon sprint.',
      'Engineered and deployed a functional full-stack prototype addressing competitive problem statements under strict time limits.',
      'Official flagship hackathon of graVITas ’25, VIT Vellore’s premier international techno-management fest (sponsored by Oracle).',
      'Presented live product demonstrations and architecture defenses before technical evaluation juries and industry judges.',
      'Represented PSNA College of Engineering and Technology on the national competitive stage at VIT Vellore.',
    ],
    location: 'Vellore Institute of Technology (VIT University), Vellore',
    event: 'graVITas ’25 — Hackovation 2.0 (36-Hour National Hackathon)',
    description:
      'Achieved Top 10 Finalist standing in Hackovation 2.0, a premier 36-hour national competitive hackathon held during graVITas ’25 at Vellore Institute of Technology (VIT), Vellore (Title Sponsor: Oracle). Engineered an end-to-end full-stack technical solution within 36 hours, navigating rapid ideation, system design, iterative testing, and a live pitch to industry evaluation panels.',
  },
  {
    id: 'psg-itech-ws',
    category: 'hackathon',
    issuer: 'PSG iTech · YUKTA 2K26',
    issuerIcon: '🔍',
    name: 'iTech Summit Hackathon – AI Image Detection Finalist',
    credentialId: 'PSG-ITECH-YUKTA-2K26',
    issued: '20 Feb 2026',
    badgeColor: '#e50914',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/workshops/psg-itech-certificate.webp',
    gallery: [
      {
        src: '/assets/workshops/psg-itech-certificate.webp',
        caption: 'Official Certificate of Participation awarded to Dhanush Ram J as Hackathon Finalist in AI Generated Image Detection System track',
        tag: 'Official Certificate',
      },
      {
        src: '/assets/workshops/psg-itech-selfie.webp',
        caption: 'Dhanush Ram with hackathon teammate finalists on the PSG iTech campus grounds',
        tag: 'Team Selfie',
      },
      {
        src: '/assets/workshops/psg-itech-team-lawn.webp',
        caption: 'Collegiate finalist delegation representing PSNA College at PSG Institute of Technology, Coimbatore',
        tag: 'Finalist Team',
      },
      {
        src: '/assets/workshops/psg-itech-dome.webp',
        caption: 'The iconic architectural dome auditorium and convention center at PSG iTech campus',
        tag: 'PSG Dome Center',
      },
      {
        src: '/assets/workshops/psg-itech-architecture.webp',
        caption: 'PSG Institute of Architecture and Planning building on the campus grounds',
        tag: 'Campus Architecture',
      },
      {
        src: '/assets/workshops/psg-itech-stage.webp',
        caption: 'YUKTA national fest main stage and symposium concert celebration at PSG iTech',
        tag: 'YUKTA Fest Stage',
      },
    ],
    skills: [
      'AI Image Detection',
      'Deep Learning & CNNs',
      'Computer Vision',
      'Synthetic Media Forensics',
      'Model Evaluation & Accuracy',
      'Hackathon Rapid Prototyping',
    ],
    highlights: [
      'Selected as Finalist in the iTech Summit Multi-Category Hackathon during YUKTA 2K26 at PSG iTech.',
      'Engineered an AI Generated Image Detection System designed to distinguish synthetic and deepfake imagery from authentic photographs.',
      'Implemented Computer Vision feature extraction and classification pipelines to detect subtle generation artifacts, noise distributions, and frequency anomalies.',
      'Presented live architectural demonstration and prototype evaluation before industry judges and academic experts.',
      'Represented PSNA College of Engineering and Technology at PSG Institute of Technology and Applied Research, Coimbatore.',
    ],
    location: 'PSG Institute of Technology and Applied Research (PSG iTech), Neelambur, Coimbatore',
    event: 'YUKTA 2K26 — iTech Summit Multi-Category Hackathon',
    description:
      'Finalist in the iTech Summit Multi-Category Hackathon organized by PSG Institute of Technology and Applied Research (PSG iTech), Neelambur, Coimbatore during YUKTA 2K26. Developed an AI Generated Image Detection System leveraging Computer Vision and Deep Learning techniques to identify generative artifacts, evaluate image fidelity, and authenticate visual media against state-of-the-art synthetic image generation models.',
  },
  {
    id: 'infronix-ws',
    category: 'hackathon',
    issuer: 'PSNA CET · IT Department',
    issuerIcon: '🏆',
    name: "INFRONIX '26 – 1st Place Trophy (Design Arena)",
    credentialId: 'PSNA-IT-INF26-DES',
    issued: '30 Apr 2026',
    badgeColor: '#ffb547',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/workshops/infronix-stage-trophy.webp',
    gallery: [
      {
        src: '/assets/workshops/infronix-stage-trophy.webp',
        caption: 'Dhanush Ram J receiving 1st Place Trophy and Certificate on stage from IT Dept Coordinator Mrs. M. Karthiha Devi at INFRONIX-2K26',
        tag: 'On-Stage Award & Trophy',
      },
      {
        src: '/assets/workshops/infronix-certificate.webp',
        caption: 'Official Certificate of Achievement - 1st Place in Design Arena, Department of Information Technology, PSNA College',
        tag: 'Official Certificate',
      },
    ],
    skills: ['UI/UX Prototyping', 'Product Design', 'Visual Hierarchy', 'Design Arena', 'Figma', 'Interactive Design'],
    highlights: [
      'Secured 1st Place and Trophy for exceptional performance and remarkable presence in Design Arena during INFRONIX-2K26.',
      'Honored on stage by Mrs. M. Karthiha Devi (Coordinator) and Dr. A. Vincent Antony Kumar (HOD-IT).',
      'Engineered high-fidelity interactive UI/UX designs and demonstrated rapid prototyping proficiency.',
      'Organized by the Department of Information Technology at PSNA College of Engineering and Technology.',
    ],
    location: 'PSNA College of Engineering and Technology, Dindigul',
    event: "INFRONIX '26 — National Level Technical Symposium",
    description:
      'Won 1st Place and Trophy in the Design Arena event during INFRONIX-2K26, organized by the Department of Information Technology at PSNA College of Engineering and Technology. Recognized for exceptional visual hierarchy, rapid interactive prototyping, user experience architecture, and creative product execution.',
  },
  {
    id: 'hackoholics-ws',
    category: 'hackathon',
    issuer: "St. Joseph's Institute of Technology · Chennai",
    issuerIcon: '🛡️',
    name: "Hack'o'Holics 5.0 – 24-Hour National Hackathon",
    credentialId: 'SJIT-HACK5-2024-SAVANTS',
    issued: '13–14 Sept 2024',
    badgeColor: '#7928ca',
    link: 'https://www.linkedin.com/in/dhanush-ram-j-6276bb2a1/',
    image: '/assets/workshops/hackoholics-badge-dhanush.webp',
    gallery: [
      {
        src: '/assets/workshops/hackoholics-badge-dhanush.webp',
        caption: 'Official Participant ID Badge: Dhanush Ram · Team Name: Tech Savants · Hack\'o\'Holics 5.0 (St. Joseph\'s Institute of Technology, OMR, Chennai - 119)',
        tag: 'Dhanush Ram Badge (Tech Savants)',
      },
      {
        src: '/assets/workshops/hackoholics-hackathon-hall.webp',
        caption: 'The intense 24-hour non-stop hackathon sprint coding hall at St. Joseph\'s Institute of Technology auditorium',
        tag: '24-Hour Coding Hall',
      },
      {
        src: '/assets/workshops/hackoholics-badges-fan.webp',
        caption: 'Team Tech Savants participant delegation badges on the St. Joseph\'s campus grounds',
        tag: 'Team Badges Fan',
      },
      {
        src: '/assets/workshops/hackoholics-sjit-campus.webp',
        caption: 'St. Joseph\'s Centre For Innovation state-of-the-art campus and tech complex (OMR, Chennai)',
        tag: 'Centre For Innovation Campus',
      },
      {
        src: '/assets/workshops/hackoholics-certificates-fan.webp',
        caption: 'Official Certificates of Participation for Hack\'o\'Holics 5.0 (Organized by CSE, IT & ADS with Zoho & CSI, 13-14 Sept 2024)',
        tag: 'Official Certificates (Zoho & CSI)',
      },
    ],
    skills: [
      '24-Hour Hackathon Sprint',
      'Navigation & Safety Alert App',
      'Geospatial & GPS Routing',
      'Google Maps API',
      'Real-Time Hazard Alerting',
      'Full Stack MERN',
      'Team Leadership (Tech Savants)',
      'Product Pitch Defense',
    ],
    highlights: [
      'Engineered and deployed the "Navigation and Safety Alert App" within the strict 24-hour sprint deadline.',
      'Represented Team "Tech Savants" with Dhanush Ram as lead developer at St. Joseph\'s Institute of Technology, Chennai.',
      'Organized by the Departments of CSE, IT, and AI & DS in association with Computer Society of India (CSI) and Zoho.',
      'Architected live route guidance, geo-fenced safety boundaries, danger-zone triggers, and low-latency spatial database queries.',
      'Pitched system architecture and live working product demonstration before technical evaluation panels and industry judges.',
      'Event held on 13th & 14th September 2024 at St. Joseph\'s Centre For Innovation, OMR, Chennai.',
    ],
    location: "St. Joseph's Institute of Technology, OMR, Chennai",
    event: "Hack'o'Holics 5.0 — 24-Hour National Hackathon (Depts of CSE, IT & ADS · In association with CSI & Zoho)",
    description:
      'Participated in Hack\'o\'Holics 5.0, a premier 24-hour national hackathon hosted on 13–14 September 2024 by the Departments of CSE, IT, and AI & DS at St. Joseph\'s Institute of Technology, OMR, Chennai (in association with Computer Society of India and Zoho). Competing as Team "Tech Savants", engineered an end-to-end "Navigation and Safety Alert App" integrating real-time turn-by-turn guidance, geospatial danger zone identification, and automated emergency alert broadcasts.',
  },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core programming foundations',
    skills: [
      { name: 'Java', mono: 'Jv', note: 'Core' },
      { name: 'Python', mono: 'Py', note: 'ML & Scripting' },
      { name: 'JavaScript', mono: 'Js' },
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
    ],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    subtitle: 'Full-stack & backend runtime',
    skills: [
      { name: 'React.js', mono: 'Re' },
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Flask', mono: 'Fl' },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Data science & analytics',
    skills: [
      { name: 'Machine Learning', mono: 'Ml' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'Pandas', mono: 'Pd' },
      { name: 'NumPy', mono: 'Np' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational & NoSQL persistence',
    skills: [
      { name: 'MySQL', mono: 'My' },
      { name: 'MongoDB', mono: 'Mg' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Development',
    subtitle: 'Version control & editor',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
  {
    id: 'design',
    title: 'UI/UX & Design',
    subtitle: 'Prototyping & visuals',
    skills: [
      { name: 'Figma', mono: 'Fg' },
      { name: 'Adobe XD', mono: 'Xd' },
      { name: 'Canva', mono: 'Cv' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped:
 * where the skill appears in the projects, certifications or achievements on the resume.
 */
export const skillEvidence: Record<string, string[]> = {
  Java: ['Udemy Java Complete Course', 'Full Stack Development Profile'],
  Python: ['Infosys ML using Python', 'Hybrid Team Productivity Prediction System', 'Flask'],
  JavaScript: ['Navigation & Safety Alert App', 'Auditorium Booking System', 'Civic Complaint System'],
  HTML: ['Responsive Web Design – freeCodeCamp', 'Navigation & Safety Alert App'],
  CSS: ['Responsive Web Design – freeCodeCamp', 'Hybrid Team Productivity Prediction System'],
  'React.js': ['Navigation & Safety Alert App', 'Auditorium Booking System', 'Civic Complaint System'],
  'Node.js': ['Navigation & Safety Alert App', 'Auditorium Booking System', 'Civic Complaint System'],
  'Express.js': ['Navigation & Safety Alert App', 'Civic Issue Complaint System'],
  Flask: ['Hybrid Team Productivity Prediction System'],
  'Machine Learning': ['Infosys Certified ML using Python', 'Tech Vedhu AI Internship', 'Productivity Prediction System'],
  'Scikit-learn': ['Hybrid Team Productivity Prediction System'],
  Pandas: ['Hybrid Team Productivity Prediction System'],
  NumPy: ['Hybrid Team Productivity Prediction System'],
  MySQL: ['Auditorium Booking System'],
  MongoDB: ['Navigation & Safety Alert App', 'Auditorium Booking System', 'Civic Complaint System'],
  Git: ['Civic Issue Complaint System', 'Version Controlled Projects'],
  GitHub: ['github.com/dhanush206658', 'Open Source Projects'],
  'VS Code': ['Udemy Java Complete Course using VS Code', 'Primary Development Environment'],
  Figma: ['UI/UX Design Projects'],
  'Adobe XD': ['UI/UX Prototyping'],
  Canva: ['Visual Design & Assets'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
  image?: string;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: '2021 – 2023',
    synopsis: 'Higher Secondary Education at MSP Solai Nadar Memorial Higher Secondary School.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'School Days',
        description: 'Higher Secondary Education at MSP Solai Nadar Memorial Higher Secondary School in Dindigul.',
        tags: ['Schooling', 'Dindigul', 'MSP Solai Nadar'],
        runtime: '2021 – 2023',
        palette: amber,
        image: '/assets/msp-school.webp',
      },
    ],
  },
  {
    number: 2,
    title: 'The Engineering Arc',
    period: '2023 – 2027',
    synopsis: 'Bachelor of Technology in Information Technology at PSNA College of Engineering and Technology, Dindigul.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Information Technology',
        description: "B.Tech in Information Technology at PSNA College of Engineering and Technology — CGPA 7.1/10. 1st Place Winner & Trophy Recipient in Design Arena at INFRONIX '26.",
        tags: ['B.Tech IT', '1st Place Trophy', 'PSNA CET'],
        runtime: '2023 – 2027',
        palette: violet,
        image: '/assets/psna-college.webp',
      },
      {
        code: 'S02 E02',
        title: 'The Problem Solver',
        description: 'Regularly practicing Data Structures and Algorithms through LeetCode coding challenges (profile: dhanuseyy_23).',
        tags: ['LeetCode', 'DSA', 'Algorithms'],
        runtime: 'Ongoing',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Artificial Intelligence Intern',
    period: 'July 2026',
    synopsis: 'Internship Training in Artificial Intelligence at Tech Vedhu.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'The AI Intern',
        description: 'Completed Internship Training in Artificial Intelligence at Tech Vedhu (01 July 2026 – 30 July 2026). Gained practical exposure to AI concepts and applications.',
        tags: ['AI Internship', 'Tech Vedhu', 'Machine Learning'],
        runtime: 'July 2026',
        palette: ocean,
        image: '/assets/certificates/techvedhu-internship-ai.png',
      },
    ],
  },
  {
    number: 4,
    title: 'Originals & Hackathons',
    period: '2024 – 2026',
    synopsis: 'Building AI, computer vision, and full-stack software solutions, and competing on the hackathon stage.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The ML Predictor',
        description: 'Hybrid Team Productivity Prediction System — ML model predicting work patterns and attendance with Scikit-learn & Flask.',
        tags: ['Python', 'Scikit-learn', 'Flask'],
        runtime: '2026',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'The Navigator',
        description: 'Navigation and Safety Alert App — engineered in a 24-hr sprint at Hack\'o\'Holics 5.0 (St. Joseph\'s Institute of Technology Chennai) by Team Tech Savants. Live route guidance and geo-danger alerts.',
        tags: ["St. Joseph's", "Hack'o'Holics 5.0", 'Tech Savants', 'React.js', 'Google Maps'],
        runtime: '24-Hr Sprint',
        palette: ocean,
        image: '/assets/workshops/hackoholics-badge-dhanush.webp',
      },
      {
        code: 'S04 E03',
        title: 'The Booking Portal',
        description: 'Auditorium Booking System — reservation management with conflict prevention, MySQL and MongoDB.',
        tags: ['React.js', 'MySQL', 'MongoDB'],
        runtime: '2025',
        palette: amber,
      },
      {
        code: 'S04 E04',
        title: 'The Civic Platform',
        description: 'Civic Issue Complaint System — centralized platform for citizens to report, track, and resolve community civic issues.',
        tags: ['React.js', 'Express.js', 'MongoDB'],
        runtime: '2025',
        palette: jade,
      },
      {
        code: 'S04 E05',
        title: 'The Finalist',
        description: 'Top 10 Finalist in Hackovation 2.0 at VIT Vellore — a 36-hour competitive hackathon developing innovative solutions.',
        tags: ['Hackovation 2.0', 'VIT Vellore', 'Top 10 Finalist'],
        runtime: '36 Hours',
        palette: violet,
        image: '/assets/workshops/vit-hackovation-coding.webp',
      },
      {
        code: 'S04 E06',
        title: 'The AI Networker',
        description: 'AI-Driven Networking workshop conducted by Juniper Networks at NIT Trichy during Pragyan 2025.',
        tags: ['NIT Trichy', 'Juniper Networks', 'Pragyan 2025', 'Mist AI'],
        runtime: '22 Feb 2025',
        palette: ocean,
        image: '/assets/workshops/nit-trichy-group.webp',
      },
      {
        code: 'S04 E07',
        title: 'The AI Visionary',
        description: 'Finalist at iTech Summit Hackathon at PSG iTech Coimbatore — engineering an AI Generated Image Detection System.',
        tags: ['PSG iTech', 'AI Detection', 'Finalist', 'YUKTA 2K26'],
        runtime: 'Hackathon Finalist',
        palette: crimson,
        image: '/assets/workshops/psg-itech-selfie.webp',
      },
      {
        code: 'S04 E08',
        title: "Hack'o'Holics 5.0",
        description: "24-Hour National Hackathon at St. Joseph's Institute of Technology Chennai (CSE, IT, ADS depts with CSI & Zoho). Built the Navigation & Safety Alert App with Team Tech Savants.",
        tags: ["St. Joseph's", "Hack'o'Holics 5.0", 'Tech Savants', '24-Hr Hackathon'],
        runtime: '24 Hours',
        palette: violet,
        image: '/assets/workshops/hackoholics-hackathon-hall.webp',
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'Continuous learning across Full-Stack, Machine Learning, and Cloud Systems.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'The Next Chapter',
        description: 'Building innovative and user-friendly software solutions with advanced full-stack architectures and machine learning.',
        tags: ['Full Stack', 'Machine Learning', 'Cloud & Networks'],
        runtime: 'In production',
        palette: crimson,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'PSG iTech Finalist', title: 'AI Image Detection', detail: 'iTech Summit Hackathon Finalist · PSG iTech', palette: crimson },
  { label: 'NIT Trichy Workshop', title: 'AI Networking', detail: 'Juniper Networks · Pragyan 2025 at NIT Trichy', palette: ocean },
  { label: 'Hackathon stage', title: 'Top 10 Finalist', detail: 'Hackovation 2.0 · VIT Vellore 36-hr Hackathon', palette: crimson },
  { label: 'The ML Original', title: 'Productivity Predictor', detail: 'Hybrid Team ML System with Flask & Scikit-learn', palette: violet },
  { label: 'Geospatial App', title: 'Navigation & Safety Alert', detail: 'Google Maps API with Real-Time Risk Alerts', palette: ocean },
  { label: 'Booking Platform', title: 'Auditorium Booking', detail: 'Web Reservation with MySQL & MongoDB', palette: amber },
  { label: 'Civic Innovation', title: 'Civic Issue System', detail: 'Centralized Citizen Resolution Platform', palette: jade },
  { label: 'Industry Training', title: 'AI Intern · Tech Vedhu', detail: 'Artificial Intelligence Internship Training', palette: ocean },
  { label: 'Problem Solving', title: 'LeetCode Problem Solver', detail: 'DSA & Algorithms Practice (dhanuseyy_23)', palette: crimson },
  { label: 'Infosys Certified', title: 'ML using Python', detail: 'Certified in Machine Learning with Python', palette: amber },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · IT',
    lines: ['PSNA College of Engineering and Technology, Dindigul', '2023 – 2027'],
    chips: ['CGPA 7.1/10'],
  },
  {
    kicker: 'Skills',
    title: 'Full Stack & ML',
    lines: ['Java, Python, JavaScript, HTML, CSS · React.js, Node.js, Express.js', 'MySQL, MongoDB · Flask, Scikit-learn, Git, Figma'],
    chips: ['Java', 'Python', 'React.js', 'Node.js', 'Machine Learning', 'MongoDB'],
  },
  {
    kicker: 'Internship',
    title: 'Tech Vedhu',
    lines: ['Artificial Intelligence Intern · July 2026', 'Practical exposure to AI concepts and applications', 'Demonstrated enthusiasm and commitment to learning'],
  },
  {
    kicker: 'Projects',
    title: 'GitHub Originals',
    lines: [
      'MANGANEX 3D, AI Fabric Defect Detection & EduInsight AI',
      'Smart Agriculture (6-language AI) & Hybrid Productivity Predictor',
      'Auditorium Booking, Civic Issue System & Safety Alert App',
    ],
  },
  {
    kicker: 'Hackathon',
    title: 'Top 10 Finalist',
    lines: ['Hackovation 2.0 — VIT Vellore', 'Top 10 Finalist in a 36-hour competitive hackathon', 'Demonstrated strong problem-solving and teamwork'],
  },
  {
    kicker: 'Hackathon Finalist',
    title: 'PSG iTech · AI Vision',
    lines: ['iTech Summit Hackathon Finalist — YUKTA 2K26', 'AI Generated Image Detection System Track', 'PSG Institute of Technology & Applied Research, Coimbatore'],
    chips: ['PSG iTech', 'Hackathon Finalist', 'AI Detection', 'Computer Vision'],
  },
  {
    kicker: 'Workshop',
    title: 'NIT Trichy · Juniper',
    lines: ['AI-Driven Networking: Next-Gen Connectivity & Innovation', 'Hands-on workshop by Juniper Networks at Pragyan 2025', 'Represented PSNA College at NIT Tiruchirappalli'],
    chips: ['NIT Trichy', 'Juniper Networks', 'Mist AI', 'Pragyan 2025'],
  },
  {
    kicker: 'Certified',
    title: '5 Certifications',
    lines: ['Infosys · Microsoft · Cisco · freeCodeCamp · Udemy', 'Machine Learning, Software Development & CCNA Networks'],
  },
  {
    kicker: 'Problem Solving',
    title: 'LeetCode Solver',
    lines: ['Regular Data Structures and Algorithms problem solver', 'Profile: leetcode.com/u/dhanuseyy_23'],
  },
];

export type ProfileId = 'dhanush' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export type ViewerProfile = {
  id: ProfileId;
  name: string;
  roleTitle: string;
  blurb: string;
  tagline: string[];
  color: string;
  avatar: string;
  badge: string;
  heroIntro: string;
  primaryCtaText: string;
  primaryCtaAction: 'resume' | 'projects' | 'trophy' | 'play';
  floatingChips: { text: string; sub: string; pos: string; depth: number }[];
  order: SectionId[];
};

export const viewerProfiles: ViewerProfile[] = [
  {
    id: 'dhanush',
    name: 'Dhanush',
    roleTitle: "The Director's Cut",
    blurb: 'The complete series in chronological order',
    tagline: ['Full Stack Developer', 'Machine Learning', 'Java & Python'],
    badge: 'A DHANUSH ORIGINAL',
    color: '#e5132b',
    avatar: '/assets/profiles/dhanush.webp',
    heroIntro:
      'Motivated Information Technology student with skills in Full Stack Development, Java, Python, JavaScript, React.js, Node.js, and Machine Learning. Experienced in developing web and ML-based projects with strong problem-solving abilities. Passionate about building innovative and user-friendly software solutions.',
    primaryCtaText: '▶ Play Intro',
    primaryCtaAction: 'play',
    floatingChips: [
      { text: 'CGPA 7.1/10', sub: 'B.Tech IT · PSNA', pos: 'left-[2%] top-[30%]', depth: 1 },
      { text: '1st Place Trophy', sub: "INFRONIX '26 · Design Arena", pos: 'right-[0%] top-[18%]', depth: -1 },
      { text: 'Full Stack & ML', sub: 'Java · Python · React', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
    ],
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    roleTitle: 'Talent & Candidate Dossier',
    blurb: 'Resume, verified certifications & internship first',
    tagline: ["B.Tech IT '27", 'Immediate Availability', 'Full Stack & ML Specialist'],
    badge: '👔 RECRUITER DOSSIER',
    color: '#4cc9ff',
    avatar: '/assets/portrait-720.webp',
    heroIntro:
      'B.Tech Information Technology undergraduate at PSNA College (CGPA 7.1/10) with verified hands-on industry AI internship at Tech Vedhu. Proven problem-solving ability in Java, Python, and Full-Stack web development. Immediate availability for technical internships and associate developer positions.',
    primaryCtaText: '⤓ View & Download Resume',
    primaryCtaAction: 'resume',
    floatingChips: [
      { text: 'CGPA 7.1/10', sub: 'B.Tech IT · PSNA CET', pos: 'left-[2%] top-[30%]', depth: 1 },
      { text: 'Tech Vedhu AI Intern', sub: 'Verified Industry Training', pos: 'right-[0%] top-[18%]', depth: -1 },
      { text: '1st Place Trophy', sub: "INFRONIX '26 Champion", pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
    ],
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    roleTitle: 'Engineering & Code Repositories',
    blurb: 'Projects, GitHub repositories & system stack first',
    tagline: ['Full-Stack Software Engineer', 'Python & Java Architect', 'Algorithmic Problem Solver'],
    badge: '💻 DEVELOPER VIEW',
    color: '#46e3a8',
    avatar: '/assets/profiles/developer.webp',
    heroIntro:
      'Full-stack software engineer building robust systems with React, Node.js, Express, Flask, MySQL, and MongoDB. Strong computer science foundations, clean Git version control, and active algorithmic problem solving on LeetCode.',
    primaryCtaText: `＋ Explore ${projects.length} Projects & Code`,
    primaryCtaAction: 'projects',
    floatingChips: [
      { text: `${projects.length} Full-Stack & AI Projects`, sub: 'React · FastAPI · Next.js · PyTorch', pos: 'left-[2%] top-[30%]', depth: 1 },
      { text: 'LeetCode DSA', sub: 'profile: dhanuseyy_23', pos: 'right-[0%] top-[18%]', depth: -1 },
      { text: '36-Hr Hackathon', sub: 'Top 10 Finalist · VIT Vellore', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
    ],
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    roleTitle: 'UI/UX & Interactive Design',
    blurb: 'Trophy victory, UI/UX prototyping & visual journey first',
    tagline: ['Design Arena Champion', 'UI/UX Prototyper', 'Interactive Storyteller'],
    badge: '🎨 CREATIVE SHOWCASE',
    color: '#ffb547',
    avatar: '/assets/profiles/creative.webp',
    heroIntro:
      'Visual designer and frontend engineer dedicated to creating cinematic, high-impact web interactions. 1st Place Trophy Winner in Design Arena at INFRONIX-2K26, experienced in high-fidelity Figma prototyping, modern design tokens, and smooth motion aesthetics.',
    primaryCtaText: '🏆 View 1st Place Trophy',
    primaryCtaAction: 'trophy',
    floatingChips: [
      { text: '1st Place & Trophy', sub: 'Design Arena · INFRONIX ’26', pos: 'left-[2%] top-[30%]', depth: 1 },
      { text: 'Figma & UI/UX', sub: 'Design Systems & Prototyping', pos: 'right-[0%] top-[18%]', depth: -1 },
      { text: 'AI Image Detection', sub: 'Finalist · PSG iTech', pos: 'right-[4%] bottom-[24%]', depth: 0.6 },
    ],
    order: ['moments', 'picks', 'originals', 'journey', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & training', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • 2024–2026`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 from the resume', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
