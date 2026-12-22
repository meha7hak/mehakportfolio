/**
 * Centralized Achievement Gallery Data — NEO-ATELIER
 *
 * HOW TO ADD A NEW ACHIEVEMENT PHOTO:
 * 1. Save your photo/certificate inside: `public/achievements/`
 *    (e.g. `public/achievements/tech-symphonic-2026.jpg`)
 * 2. Add a new object to `achievementsGallery` below with:
 *    - id: unique slug string
 *    - title: headline of the achievement
 *    - category: one of `achievementCategories` (excluding "All")
 *    - date: year or month/year
 *    - organization: event/institution (optional)
 *    - description: concise editorial caption
 *    - image: "/achievements/your-file.jpg" (or null to render a curated typographic plate)
 *    - verifyUrl: optional external link to certificate/verification (or null)
 *    - aspect: "tall" | "wide" | "square" | "portrait" (controls masonry rhythm)
 *    - tone: "burgundy" | "pink" | "ivory" | "stone" | "rose" (plate accent color)
 */

export const achievementCategories = [
  "All",
  "Hackathons",
  "Certifications",
  "Awards and Recognition",
  "Open Source",
  "Academic Achievements",
  "Events and Conferences",
  "Technical Milestones",
  "Other Achievements",
];

export const achievementsGallery = [
  {
    id: "tech-symphonic-2026",
    title: "1st Place — Tech Symphonic 2026",
    category: "Hackathons",
    date: "2026",
    organization: "Inter-College Competition · DORA",
    description:
      "Secured 1st Place for building DORA — Area Safety Predictor, combining GeoJSON/Leaflet real-time heatmaps with Random Forest & XGBoost safety classification.",
    image: null, // Drop photo in public/achievements/ and update path here
    verifyUrl: "https://dora-the-area-safety-predictor.vercel.app/",
    aspect: "tall",
    tone: "burgundy",
  },
  {
    id: "tech-symphonic-2025",
    title: "2nd Place — Tech Symphonic 2025",
    category: "Hackathons",
    date: "2025",
    organization: "Inter-College Competition · Zero to Hero",
    description:
      "Awarded 2nd Place for Zero to Hero, an incentive-driven waste management reward platform utilizing Google Gemini API for AI-powered waste categorization.",
    image: null,
    verifyUrl: null,
    aspect: "square",
    tone: "pink",
  },
  {
    id: "syntax-showdown-2025",
    title: "Winner — Syntax Showdown 2025",
    category: "Awards and Recognition",
    date: "2025",
    organization: "Competitive Coding Event",
    description:
      "Claimed top spot in Syntax Showdown 2025, demonstrating speed, clean logic, and strong algorithmic foundations under contest pressure.",
    image: null,
    verifyUrl: null,
    aspect: "portrait",
    tone: "stone",
  },
  {
    id: "leetcode-1845",
    title: "LeetCode Rating 1,845 — Top 6.54%",
    category: "Technical Milestones",
    date: "2026",
    organization: "LeetCode Global Ranking",
    description:
      "Achieved a 1,845 contest rating placing in the top 6.54% globally, with 350+ DSA problems solved consistently.",
    image: null,
    verifyUrl: null,
    aspect: "wide",
    tone: "burgundy",
  },
  {
    id: "ai-club-president",
    title: "President — AI Club",
    category: "Academic Achievements",
    date: "2025 – Present",
    organization: "LKCTC, Jalandhar",
    description:
      "Appointed President of the college AI Club, fostering collaborative exploration of AI, machine learning, and creative engineering.",
    image: null,
    verifyUrl: null,
    aspect: "square",
    tone: "ivory",
  },
  {
    id: "aosc-offer-letter",
    title: "Offer Letter — AOSC Technologies",
    category: "Awards and Recognition",
    date: "3rd Semester",
    organization: "AOSC Technologies",
    description:
      "Received a software development offer letter as early as the 3rd semester of B.Tech Computer Science Engineering.",
    image: null,
    verifyUrl: null,
    aspect: "portrait",
    tone: "rose",
  },
  {
    id: "nit-jalandhar-drone",
    title: "Intelligent Drone Systems Workshop",
    category: "Events and Conferences",
    date: "2026",
    organization: "NIT Jalandhar",
    description:
      "Certified participant in the Intelligent Drone Systems Workshop conducted at Dr. B. R. Ambedkar National Institute of Technology, Jalandhar.",
    image: null,
    verifyUrl: null,
    aspect: "wide",
    tone: "stone",
  },
  {
    id: "google-solution-challenge-2026",
    title: "Google Solution Challenge 2026",
    category: "Events and Conferences",
    date: "2026",
    organization: "Google Developer Groups",
    description:
      "Participated in the global Google Solution Challenge 2026, building technology aimed at solving real-world community problems.",
    image: null,
    verifyUrl: null,
    aspect: "square",
    tone: "pink",
  },
  {
    id: "sdc-oceanwaves",
    title: "SDC Member — OceanWaves Mobile App",
    category: "Open Source",
    date: "2026",
    organization: "Software Development Cell, LKCTC",
    description:
      "Contributed to campus open/community engineering by building OceanWaves — a React Native resource-sharing mobile app for students.",
    image: null,
    verifyUrl: null,
    aspect: "tall",
    tone: "ivory",
  },
  {
    id: "cert-microsoft-internship",
    title: "Full Stack Development Internship",
    category: "Certifications",
    date: "2024",
    organization: "Microsoft Training Program",
    description:
      "Completed certified full-stack development training focused on modern frontend systems, REST APIs, and production web engineering.",
    image: null,
    verifyUrl: null,
    aspect: "square",
    tone: "burgundy",
  },
  {
    id: "cert-deloitte-2026",
    title: "Deloitte Job Simulations (Data & Tech)",
    category: "Certifications",
    date: "2026",
    organization: "Deloitte",
    description:
      "Earned dual certificates in Deloitte Data Analytics Job Simulation (2026) and Deloitte Technology Job Simulation (2026).",
    image: null,
    verifyUrl: null,
    aspect: "portrait",
    tone: "stone",
  },
  {
    id: "cert-sdc-mern",
    title: "MERN Stack & React Native Certifications",
    category: "Certifications",
    date: "2024 – 2025",
    organization: "Software Development Cell (DCIC / SDC)",
    description:
      "Completed Frontend Development (2024), React Native (2024), and MERN Stack (2025) certifications through SDC.",
    image: null,
    verifyUrl: null,
    aspect: "wide",
    tone: "pink",
  },
];
