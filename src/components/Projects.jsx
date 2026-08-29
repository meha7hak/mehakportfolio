import { motion } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import "./Projects.css";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

/**
 * Projects data sourced from Mehak's resume (verified).
 * demoUrl and githubUrl are set to null when NOT verified — buttons are hidden.
 */
const projectsData = [
  {
    id: 1,
    title: "DORA — Area Safety Predictor",
    type: "Personal Project",
    date: "Aug 2025 – Apr 2026",
    description:
      "Engineered a location-based safety prediction system with real-time heatmap visualization using GeoJSON and Leaflet. Integrated ML models to classify area safety and display interactive threat maps.",
    techStack: ["React.js", "Leaflet", "Node.js", "Express.js", "MongoDB", "GeoJSON", "Random Forest", "XGBoost"],
    features: ["Location-based safety prediction", "Real-time heatmap visualization", "ML classification (RF + XGBoost)", "Node.js/Express REST API"],
    achievement: "🏆 1st Place — Tech Symphonic 2026",
    demoUrl: "https://dora-the-area-safety-predictor.vercel.app/",
    githubUrl: null,
  },
  {
    id: 2,
    title: "DLS — Duty Leave System",
    type: "Institutional Project",
    date: "Mar 2026 – Apr 2026",
    description:
      "Architected a role-based MERN web application serving students, faculty, and HODs to submit, review, and approve leave requests. Proposed for real-world deployment to replace the college's manual leave-approval process.",
    techStack: ["React.js (Vite)", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT"],
    features: ["3 user roles (Student / Faculty / HOD)", "JWT authentication & session control", "Distinct student/admin access levels", "Leave submission, review & approval workflow"],
    achievement: null,
    demoUrl: "https://dls-lkctc.vercel.app/",
    githubUrl: null,
  },
  {
    id: 3,
    title: "Kaypee Bakery Website",
    type: "Client Project — In Progress",
    date: "2026",
    description:
      "Building an end-to-end MERN bakery website with product showcase and ordering features for an active client engagement. Implements WhatsApp-based real-time order communication.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: ["Product showcase", "Order management", "WhatsApp-based order communication"],
    achievement: null,
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 4,
    title: "Boutique E-Commerce Platform",
    type: "Client Project",
    date: "Jun 2025 – Jul 2025",
    description:
      "Constructed a MERN e-commerce application spanning three core modules for a live client, with clean REST APIs and MongoDB schemas across the full shopping lifecycle.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: ["Product catalog", "Cart management", "Order tracking", "REST APIs & MongoDB schemas"],
    achievement: null,
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 5,
    title: "Zero to Hero — Waste Management Reward Platform",
    type: "Personal Project",
    date: "Feb 2025",
    description:
      "Developed an incentive-driven web application that rewards users for uploading trash images to encourage responsible waste reporting and categorization.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Google Gemini API"],
    features: ["Image upload & verification", "Reward tracking & incentive system", "AI-based waste type categorization via Gemini API"],
    achievement: "🥈 2nd Place — Tech Symphonic 2025",
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 6,
    title: "Flipped — PDF Reader Web App",
    type: "Personal Project",
    date: "Dec 2025 – Jan 2026",
    description:
      "Programmed a web-based PDF reader featuring a realistic page-flip UI built with PDF.js, with bookmarking and in-document navigation optimized for performance.",
    techStack: ["React.js", "Node.js", "PDF.js"],
    features: ["Realistic page-flip interface", "In-document bookmarking", "Navigation controls", "Optimized rendering"],
    achievement: null,
    demoUrl: "https://flipped-vtic.vercel.app/",
    githubUrl: null,
  },
  {
    id: 7,
    title: "Whisper of Arts — Art Marketplace",
    type: "Personal Project",
    date: "Jul 2025",
    description:
      "Crafted a full-stack platform for users to buy, sell, and bid on digital artwork, with dynamic artwork listings, user accounts, and real-time interaction features.",
    techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Angular.js"],
    features: ["Buy / sell / bid on artwork", "Dynamic artwork listings", "User accounts & profiles"],
    achievement: null,
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 8,
    title: "Celebration Station — Event Invitation Website",
    type: "Personal Project",
    date: "2026",
    description:
      "Devised a custom digital birthday invitation website with a fully responsive, interactive interface for sharing event details with guests.",
    techStack: ["TypeScript", "Responsive UI Design"],
    features: ["Custom interactive design", "Responsive layout", "Event detail sharing"],
    achievement: null,
    demoUrl: "https://celebration-station.vercel.app/",
    githubUrl: null,
  },
  {
    id: 9,
    title: "OceanWaves — Resource Sharing Mobile App",
    type: "SDC Community Project",
    date: "2026 – Present",
    description:
      "Launched a React Native mobile application for college students to share and access academic resources through a centralized MERN-backed platform. Created through the Software Development Cell (SDC), LKCTC.",
    techStack: ["React Native", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: ["Cross-platform mobile app", "Centralized resource sharing", "MERN-based REST API backend"],
    achievement: null,
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 10,
    title: "Quick Read — Web Summarizer Extension",
    type: "Personal Project",
    date: null,
    description:
      "Built a browser extension that extracts and parses web page content, generating concise summaries to assist with research, reading, and assignment work.",
    techStack: ["JavaScript", "Browser Extension APIs"],
    features: ["Web content extraction", "Concise AI-assisted summarization", "Assignment reading helper"],
    achievement: null,
    demoUrl: null,
    githubUrl: null,
  },
  {
    id: 11,
    title: "ItzFizz — Scroll-Driven Hero Animation",
    type: "Personal Project",
    date: "Mar 2026",
    description:
      "Developed a responsive, scroll-driven hero section with synchronized car movement, animated statistics, smooth scroll interactions, and staggered animation sequences.",
    techStack: ["HTML", "CSS", "JavaScript"],
    features: ["Scroll-driven car animation", "Animated statistics", "Smooth scroll interactions", "Staggered sequences"],
    achievement: null,
    demoUrl: "https://meha7hak.github.io/itzfizz/",
    githubUrl: "https://github.com/meha7hak/itzfizz",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      <motion.div
        className="projects-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <span className="section-tag">Featured Work</span>
        <h2 className="section-title">Projects Showcase</h2>
        <p className="section-subtitle">
          Real projects built across client engagements, internships, and personal exploration — spanning full-stack development, machine learning, and mobile.
        </p>
      </motion.div>

      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            className="project-grid-card"
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            {/* Top accent line */}
            <div className="project-card-accent" />

            <div className="project-grid-content">
              {/* Header */}
              <div className="project-grid-header">
                <div>
                  <span className="project-type-badge">{project.type}</span>
                  {project.date && (
                    <span className="project-date">{project.date}</span>
                  )}
                </div>
              </div>

              <h3 className="project-grid-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>

              {/* Achievement badge */}
              {project.achievement && (
                <div className="project-achievement">
                  <Trophy size={14} />
                  <span>{project.achievement}</span>
                </div>
              )}

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <ul className="project-features">
                  {project.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}

              {/* Tech Stack */}
              <div className="project-tech-stack">
                {project.techStack.map((tech, tIdx) => (
                  <span key={tIdx} className="tech-tag">{tech}</span>
                ))}
              </div>

              {/* Buttons — only rendered when URL is verified (not null) */}
              {(project.githubUrl || project.demoUrl) && (
                <div className="project-buttons">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project btn-github"
                    >
                      <GithubIcon size={16} />
                      Code
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-project btn-demo"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
