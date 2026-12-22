import { motion } from "framer-motion";
import { skillGroups } from "../data/skills";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="na-skills">
      <div className="na-container">
        <div className="na-skills-top">
          <motion.div
            className="na-skills-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="na-kicker">03 · Skills</span>
            <h2 className="na-section-title">
              Tools of the{" "}
              <span className="na-serif-accent na-skills-italic">atelier.</span>
            </h2>
          </motion.div>

          <motion.p
            className="na-section-sub"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            Technologies I reach for when architecting full-stack web platforms,
            cross-platform mobile apps, and AI-integrated digital experiences.
          </motion.p>
        </div>

        <div className="na-skills-grid">
          {skillGroups.map((group, idx) => (
            <motion.article
              key={group.id}
              className={`na-skill-card na-skill-card--${group.accent}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="na-skill-card-head">
                <span className="na-skill-index">{group.index}</span>
                <div>
                  <h3 className="na-skill-title">{group.title}</h3>
                  <p className="na-skill-sub">{group.subtitle}</p>
                </div>
              </div>

              <ul className="na-skill-tags">
                {group.items.map((item) => (
                  <li key={item} className="na-skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
