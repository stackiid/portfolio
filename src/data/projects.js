// =========================================================
//                        PROJECTS
// =========================================================

const img = (name) =>
  `${import.meta.env.BASE_URL}assets/images/projects/${name}`;

const projects = [
  {
    id: 1,
    title: "RepoGraph",
    description:
      "An interactive codebase visualizer that maps file dependencies, traces imports to source lines and highlights cycles. Analyze local projects in your browser with support for 70 languages and 120 frameworks and libraries.",
    image: img("repograph.webp"),
    liveEnabled: true,
    liveUrl: "https://repographio.vercel.app/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/repograph",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Flow",
      "Web Workers",
    ],
  },
  {
    id: 2,
    title: "Chat Reconstructor",
    description:
      "A privacy-first tool that reconstructs exported WhatsApp chats from ZIP and TXT files, with media playback, advanced search, analytics, redaction and HD screenshot exports. All chat processing happens locally.",
    image: img("chat-reconstructor.webp"),
    liveEnabled: true,
    liveUrl: "https://warecon.netlify.app/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/whatsapp-export-reconstructor",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "JSZip"],
  },
  {
    id: 3,
    title: "AegisKey",
    description:
      "A privacy-first password generator with customizable passwords, passphrases, PINs, batch generation and a real-time strength checker. All generation and analysis happen locally in the browser.",
    image: img("aegiskey.webp"),
    liveEnabled: true,
    liveUrl: "https://aegiskeygen.vercel.app/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/aegiskey",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Web Crypto API",
      "zxcvbn",
    ],
  },
  {
    id: 4,
    title: "LMS Graduate Tracking",
    description:
      "A dashboard for tracking enrollment, graduation and job placements. Training teams can check whether graduates are still employed after 30, 90 and 180 days and export reports as Excel, CSV or PDF files.",
    image: img("lms-graduate-tracking.webp"),
    liveEnabled: true,
    liveUrl: "https://lms-graduate-tracking.vercel.app/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/lms-graduate-tracking",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "IndexedDB",
      "Recharts",
    ],
  },
  {
    id: 5,
    title: "Study Station",
    description:
      "A searchable front end for 13 courses, 65 resources and 5 video channels across 8 categories, with scored global search and saved recent searches.",
    image: img("study-station.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/study-station/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/study-station",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "GSAP",
    ],
  },
  {
    id: 6,
    title: "StudentHub",
    description:
      "An academic dashboard with per-student profiles, a full CRUD roster and Chart.js analytics. Every metric is derived from raw records and persists in localStorage.",
    image: img("studenthub.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/studenthub/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/studenthub",
    tags: ["React", "Vite", "Tailwind CSS", "Chart.js", "GSAP", "Context API"],
  },
  {
    id: 7,
    title: "Zaheer Abbas Portfolio",
    description:
      "A personal portfolio for a full-stack developer, with a diagonal-split hero, boxed section headings and a validated contact form. All content is data-driven.",
    image: img("zaheer-abbas-portfolio.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/zaheer-abbas-portfolio/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/zaheer-abbas-portfolio",
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Formspree"],
  },
  {
    id: 8,
    title: "Muhammad Dawood Portfolio",
    description:
      "A DevOps engineer's portfolio styled like an ML model card, with YAML-style metadata and key-value section labels. Deployed through a lint, build and publish pipeline.",
    image: img("muhammad-dawood-portfolio.webp"),
    liveEnabled: true,
    liveUrl: "https://idavidkhan.github.io/DevOps/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/devops",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Formspree",
      "GitHub Actions",
    ],
  },
  {
    id: 9,
    title: "Ludo Royale",
    description:
      "A complete Ludo game with the full international rules, AI opponents, an animated 3D dice, synthesized sound and autosave. Runs entirely in the browser.",
    image: img("ludo-royale.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/ludo-royale/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/ludo-royale",
    tags: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Anime.js",
      "Web Audio",
    ],
  },
  {
    id: 10,
    title: "Cashew",
    description:
      "A calm personal expense tracker with onboarding, 25 currencies, budget status, filtering and spending charts. Data never leaves the browser.",
    image: img("cashew.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/cashew/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/cashew",
    tags: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Chart.js",
      "Anime.js",
      "Local Storage",
    ],
  },
  {
    id: 11,
    title: "Transport Logistic",
    description:
      "A multi-page freight company site covering services, pricing, projects, FAQ and contact, with GSAP scroll reveals, a route animation and a pricing toggle.",
    image: img("transport-logistic.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/transport-logistic/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/transport-logistic",
    tags: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript", "GSAP"],
  },
  {
    id: 12,
    title: "Wildflour Bakehouse",
    description:
      "A landing page for an artisan bakery with a hero, offers, a Today's Special menu and testimonials. The mobile menu is CSS-only, with no JavaScript.",
    image: img("wildflour-bakehouse.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/wildflour-bakehouse/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/wildflour-bakehouse",
    tags: ["HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: 13,
    title: "Greenova",
    description:
      "A marketing landing page for a renewable energy company covering solar, wind, storage and consulting. Built with plain HTML and CSS, including the mobile menu.",
    image: img("greenova.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/greenova/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/greenova",
    tags: ["HTML5", "CSS3"],
  },
  {
    id: 14,
    title: "Insight Magazine",
    description:
      "An editorial homepage for a technology magazine with a cover-story hero, a mixed featured grid, a looping news ticker and a sidebar. Static HTML and CSS.",
    image: img("insight-magazine.webp"),
    liveEnabled: true,
    liveUrl: "https://stackiid.github.io/insight-magazine/",
    repoEnabled: true,
    repoUrl: "https://github.com/stackiid/insight-magazine",
    tags: ["HTML5", "CSS3"],
  },
];

export default projects;
