export interface Project {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  type: string;
}

export const personalInfo = {
  name: "Lamine NDONG",
  role: "Développeur Full-Stack & Génie Logiciel",
  location: "Dakar, Sénégal",
  bio: "Étudiant en double cursus Licence 3 (Génie Logiciel & Développement Web). Passionné par la conception d'architectures applicatives modernes, de l'UI/UX soignée jusqu'au déploiement cloud performant.",
  email: "laminendong087@gmail.com",
  github: "https://github.com/youngcoder221",
  linkedin: "https://www.linkedin.com/in/lamine-ndong7",
  resumePath: "/resume.pdf",
};

export const skills = {
  frontend: [
    "React.js",
    "Next.js 16",
    "React Native",
    "Expo",
    "Tailwind CSS v4",
    "Framer Motion",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5/CSS3",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "API REST",
    "Java",
    "C/C++",
    "Python (Bases)",
  ],
  databases: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "SQLite",
    "Modélisation UML / Merise",
  ],
  cloudDevops: [
    "Git / GitHub",
    "Vercel (CI/CD)",
    "EAS Build",
    "Render",
    "Railway",
    "Aiven",
    "Linux (Ubuntu/Debian)",
  ],
};

export const projects: Project[] = [
  {
    title: "SORA — Sanctuaire Atlantique",
    tagline: "Plateforme hôtelière Quiet Luxury & billetterie immersive",
    description:
      "Plateforme hôtelière d'exception (v1.0) combinant design éditorial adaptatif sous Tailwind CSS v4, explorateur panoramique inertiel avec Framer Motion/Lenis, et synthèse sonore océanique procédurale via Web Audio API. Conçue sous Next.js 16 et React 19 avec architecture découplée prête pour une extension v2.0 PostgreSQL et paiements transactionnels.",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "Web Audio API",
      "v1.0",
    ],
    githubUrl: "https://github.com/youngcoder221/sora-hotel",
    liveUrl: "https://sora-hotel.vercel.app",
    featured: true,
  },
  {
    title: "ATS Intelligent - Analyseur de CV par IA",
    tagline: "Projet de fin d'études Licence 3 — Génie Logiciel",
    description:
      "Solution d'évaluation et de matching de candidatures automatisé basée sur la stack MERN couplée à un modèle d'Intelligence Artificielle pour l'extraction de compétences et l'aide à la décision de recrutement.",
    tags: ["React.js", "Node.js", "Express", "MongoDB", "AI API", "Tailwind CSS"],
    githubUrl: "https://github.com/youngcoder221/PFC-ATS-ICAGI",
    liveUrl: "",
    featured: true,
  },
  {
    title: "<DevQuiz /> — Mobile App",
    tagline: "Application mobile offline-first pour développeurs",
    description:
      "Application mobile (v1.0) sous React Native et Expo Router proposant 6 thèmes techniques, rendu natif de blocs de code monospace et persistance locale des records via AsyncStorage. Architecture isolant données et présentation, compilée en APK Android via EAS Build et préparée pour une v2.0 connectée avec mode défi en ligne.",
    tags: [
      "React Native",
      "Expo Router",
      "TypeScript",
      "AsyncStorage",
      "EAS Build",
      "v1.0",
    ],
    githubUrl: "https://github.com/youngcoder221/devquiz-app",
    liveUrl: "https://expo.dev/accounts/young_dev/projects/devquiz-app/builds/edbfa479-398e-4087-8277-7cb55c743de2",
    featured: true,
  },
  {
    title: "Application Web de Gestion Scolaire",
    tagline: "Plateforme de gestion administrative & académique",
    description:
      "Système complet de suivi académique, gestion des inscriptions, saisie des notes et contrôle d'accès avec authentification sécurisée par tokens JWT et base relationnelle MySQL.",
    tags: ["React.js", "Express.js", "MySQL", "JWT", "Tailwind CSS"],
    githubUrl: "",
    liveUrl: "",
    featured: false,
  },
  {
    title: "Application Météo Interactive",
    tagline: "Dashboard météo temps réel",
    description:
      "Application dynamique consommant une API tierce pour afficher les prévisions météorologiques géolocalisées avec gestion des états asynchrones sous Angular.",
    tags: ["Angular", "TypeScript", "REST API", "Tailwind CSS"],
    githubUrl: "https://github.com/youngcoder221/Projet_API_Meteo",
    liveUrl: "",
    featured: false,
  },
];

export const educations: Education[] = [
  {
    degree: "Licence 3 Informatique - Génie Logiciel",
    institution: "ICAGI Amadou Mahtar Mbow",
    period: "2023 - 2026",
    type: "Cursus Privé",
  },
  {
    degree: "Licence 3 Informatique - Développement Web",
    institution: "Université Numérique Cheikh Hamidou Kane (UN-CHK)",
    period: "2023 - 2026",
    type: "Cursus Public",
  },
  {
    degree: "Certificat Développeur FRONT-END",
    institution: "FORCE-N",
    period: "2025",
    type: "Certification",
  },
];