// =========================================================
//                     CERTIFICATIONS
// ---------------------------------------------------------
// Clicking a card opens the shared DocumentModal with the real
// credential image. Set image to null (not "") for certs that
// don't have an issued document yet - the modal shows a
// "Document coming soon" state instead of a broken image.
//
// type: "course" | "specialization" - drives the category tabs in
// the Certifications section. Categories, organization filters
// and all counts are derived from this data automatically.
// =========================================================

const certifications = [
  {
    name: "Build Dynamic User Interfaces (UI) for Websites",
    institute: "Google",
    type: "course",
    date: "December 05, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-build-dynamic-user-interfaces-ui-for-websites.webp`,
    imageSize: [1280, 989],
  },

  {
    name: "Create High-Fidelity Designs and Prototypes in Figma",
    institute: "Google",
    type: "course",
    date: "December 05, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-create-high-fidelity-designs-and-prototypes-in-figma.webp`,
    imageSize: [1280, 989],
  },

  {
    name: "Conduct UX Research and Test Early Concepts",
    institute: "Google",
    type: "course",
    date: "December 04, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-conduct-ux-research-and-test-early-concepts.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Build Wireframes and Low-Fidelity Prototypes",
    institute: "Google",
    type: "course",
    date: "December 02, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-build-wireframes-and-low-fidelity-prototypes.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Start the UX Design Process: Empathize, Define, and Ideate",
    institute: "Google",
    type: "course",
    date: "December 02, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-start-the-ux-design-process-empathize-define-and-ideate.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Information Security and Fundamentals",
    institute: "Ec-Council",
    type: "course",
    date: "November 25, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/ec-council-information-security-fundamentals.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Meta Front-End Developer Professional Certificate",
    institute: "Meta",
    type: "specialization",
    date: "November 22, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-front-end-developer.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Advanced React",
    institute: "Meta",
    type: "course",
    date: "November 22, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-advanced-react.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "UI/UX & Webflow",
    institute: "DigiSkills.pk",
    type: "course",
    date: "November 18, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/digiskills-uix-and-webflow.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Full Stack Development with MERN",
    institute: "DigiSkills.pk",
    type: "course",
    date: "November 18, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/digiskills-full-stack-development-with-mern.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Coding Interview Preparation",
    institute: "Meta",
    type: "course",
    date: "November 09, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-coding-interview-preparation.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Start Writing Prompts like a Pro",
    institute: "Google",
    type: "course",
    date: "November 08, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-start-writing-prompts-like-a-pro.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Front-End Developer Capstone",
    institute: "Meta",
    type: "course",
    date: "November 05, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-front-end-developer-capstone.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Principles of UXUI Design",
    institute: "Meta",
    type: "course",
    date: "November 04, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-principles-of-uxui-design.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Introduction to Front-End Development",
    institute: "Meta",
    type: "course",
    date: "October 16, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-introduction-to-front-end-development.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Programming with JavaScript",
    institute: "Meta",
    type: "course",
    date: "September 29, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-programming-with-javascript.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Version Control",
    institute: "Meta",
    type: "course",
    date: "September 24, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-version-control.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "React Basics",
    institute: "Meta",
    type: "course",
    date: "September 19, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-react-basics.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "HTML and CSS in Depth",
    institute: "Meta",
    type: "course",
    date: "July 17, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/meta-html-and-css-in-depth.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "JavaScript Programming",
    institute: "freeCodeCamp",
    type: "course",
    date: "August 1, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/freecodecamp-javascript.webp`,
    imageSize: [1256, 855],
  },
  {
    name: "Foundations of User Experience (UX) Design",
    institute: "Google",
    type: "course",
    date: "July 14, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/google-foundations-of-user-experience-ux-design.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Designing User Interfaces and Experiences (UI/UX)",
    institute: "IBM",
    type: "course",
    date: "July 4, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/ibm-designing-user-interfaces-and-experiences-ui-ux.webp`,
    imageSize: [1280, 989],
  },
  {
    name: "Responsive Web Design",
    institute: "freeCodeCamp",
    type: "course",
    date: "June 14, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/freecodecamp-responsive-web-design.webp`,
    imageSize: [1255, 852],
  },
  {
    name: "Legacy Responsive Web Design V8",
    institute: "freeCodeCamp",
    type: "course",
    date: "April 6, 2026",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/freecodecamp-legacy-responsive-web-design-v8.webp`,
    imageSize: [1259, 856],
  },
  {
    name: "Introduction to Jupyter",
    institute: "365 DataScience",
    type: "course",
    date: "November 4, 2024",
    image: `${import.meta.env.BASE_URL}assets/images/credentials/365datascience-introduction-to-jupyter.webp`,
    imageSize: [1016, 717],
  },
  {
    name: "Front-End Development Libraries",
    institute: "freeCodeCamp",
    type: "course",
    date: "Coming Soon",
    image: null,
  },
];

export default certifications;
