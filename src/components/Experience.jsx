import { motion } from "framer-motion";
import { experienceTimeline } from "../data/experience";
import "./Experience.css";

const Experience = () => {
  return (
    <section id="experience" className="na-experience">
      <div className="na-container">
        <div className="na-exp-layout">
          {/* Sticky Editorial Heading Column */}
          <motion.div
            className="na-exp-sticky"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="na-kicker">05 · Experience &amp; Open Source</span>
            <h2 className="na-section-title">
              Building in{" "}
              <span className="na-serif-accent na-exp-italic">public &amp; practice.</span>
            </h2>
            <p className="na-section-sub">
              A chronological log of internships, campus engineering, leadership
              roles, and technical milestones documented throughout my journey.
            </p>
          </motion.div>

          {/* Vertical Timeline */}
          <div className="na-timeline">
            {experienceTimeline.map((item, idx) => (
              <motion.article
                key={item.index}
                className="na-timeline-item"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                viewport={{ once: true, amount: 0.15 }}
              >
                <div className="na-timeline-marker" aria-hidden="true">
                  <span className="na-marker-dot" />
                </div>

                <div className="na-timeline-card">
                  <div className="na-timeline-top">
                    <span className="na-timeline-index">{item.index}</span>
                    <span className="na-timeline-period">{item.period}</span>
                    <span className="na-timeline-type">{item.type}</span>
                  </div>

                  <h3 className="na-timeline-role">{item.role}</h3>
                  <p className="na-timeline-org">{item.organization}</p>
                  <p className="na-timeline-desc">{item.description}</p>

                  <div className="na-timeline-tags">
                    {item.tags.map((tag) => (
                      <span key={tag} className="na-timeline-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
