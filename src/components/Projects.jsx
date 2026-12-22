import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Trophy, Layers } from "lucide-react";
import { projectsData, projectCategories } from "../data/projects";
import "./Projects.css";

const GithubIcon = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const ProjectPlate = ({ project }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <div className="na-project-visual">
        <img
          src={project.image}
          alt={project.imageAlt || `${project.title} preview`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="na-project-img"
        />
      </div>
    );
  }

  return (
    <div className={`na-project-visual na-plate--${project.palette}`}>
      <div className="na-plate-top">
        <span className="na-plate-idx">NO. {project.index}</span>
        <span className="na-plate-cat">{project.category}</span>
      </div>
      <div className="na-plate-word">{project.shortTitle}</div>
      <div className="na-plate-bottom">
        <span className="na-plate-type">{project.type}</span>
        <Layers size={15} aria-hidden="true" />
      </div>
      <div className="na-plate-grid" aria-hidden="true" />
    </div>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="na-projects">
      <div className="na-container">
        <div className="na-projects-head-row">
          <motion.div
            className="na-projects-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="na-kicker">04 · Selected Work</span>
            <h2 className="na-section-title">
              Projects{" "}
              <span className="na-serif-accent na-projects-italic">archive.</span>
            </h2>
          </motion.div>

          <motion.p
            className="na-section-sub"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Real systems shipped across AI/ML, full-stack web, client engagements,
            and mobile applications. Links are displayed only when live and verified.
          </motion.p>
        </div>

        {/* Filter Bar */}
        <div className="na-filter-bar" role="tablist" aria-label="Filter projects by category">
          {projectCategories.map((cat) => {
            const count =
              cat === "All"
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`na-filter-btn ${activeCategory === cat ? "is-active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                <span>{cat}</span>
                <span className="na-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric Editorial Project Grid */}
        <div className="na-projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                className={`na-project-card ${
                  activeCategory === "All" && project.layout === "wide"
                    ? "is-wide"
                    : ""
                }`}
              >
                <ProjectPlate project={project} />

                <div className="na-project-body">
                  <div className="na-project-meta">
                    <span className="na-project-category">{project.category}</span>
                    {project.date && (
                      <span className="na-project-date">{project.date}</span>
                    )}
                  </div>

                  <h3 className="na-project-title">{project.title}</h3>
                  <p className="na-project-desc">{project.description}</p>

                  {project.achievement && (
                    <div className="na-project-award">
                      <Trophy size={14} aria-hidden="true" />
                      <span>{project.achievement}</span>
                    </div>
                  )}

                  <ul className="na-project-stack" aria-label="Technology stack">
                    {project.techStack.map((tech) => (
                      <li key={tech} className="na-stack-chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.demoUrl || project.githubUrl) && (
                    <div className="na-project-links">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="na-btn na-btn--primary na-btn-sm"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="na-btn na-btn-sm"
                        >
                          <GithubIcon size={15} />
                          <span>Source</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
