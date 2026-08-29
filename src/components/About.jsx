import { motion } from "framer-motion";
import "./About.css";

/**
 * Stats sourced from resume:
 * - LeetCode contest rating: 1,845 (top 6.54% globally)
 * - DSA problems solved: 180+
 * - 2 internships / training programs completed
 * - 11 projects built (from projects section)
 */
const stats = [
  { number: "1,845", label: "LeetCode Contest Rating" },
  { number: "Top 6.54%", label: "Globally on LeetCode" },
  { number: "180+", label: "DSA Problems Solved" },
  { number: "3+", label: "Internships & Training Programs" },
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <motion.div
        className="about-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        <span className="section-tag">About Me</span>
        <h2 className="section-title">Driven by Curiosity &amp; Code</h2>
        <p className="section-subtitle">
          Full Stack Developer building real-world MERN applications, from responsive interfaces to scalable REST API backends.
        </p>
      </motion.div>

      <div className="about-grid">
        {/* Left: Decorative Code Editor */}
        <motion.div
          className="code-editor-card"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="editor-header">
            <div className="editor-dots">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <span className="editor-filename">developer.config.js</span>
          </div>
          <div className="editor-body">
            <div className="code-line">
              <span className="line-num">1</span>
              <span>
                <span className="code-keyword">const</span>{" "}
                <span className="code-variable">developer</span> = &#123;
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">2</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">name</span>:{" "}
                <span className="code-string">&quot;Mehak&quot;</span>,
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">3</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">location</span>:{" "}
                <span className="code-string">&quot;Jalandhar, Punjab, India&quot;</span>,
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">4</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">role</span>:{" "}
                <span className="code-string">&quot;Full Stack Developer&quot;</span>,
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">5</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">stack</span>: [
                <span className="code-string">&quot;MERN&quot;</span>,{" "}
                <span className="code-string">&quot;REST APIs&quot;</span>,{" "}
                <span className="code-string">&quot;ML&quot;</span>],
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">6</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">education</span>:{" "}
                <span className="code-string">&quot;B.Tech CSE @ LKCTC&quot;</span>,
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">7</span>
              <span>
                &nbsp;&nbsp;<span className="code-property">build</span>:{" "}
                <span className="code-function">()</span> =&gt; &#123;
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">8</span>
              <span>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <span className="code-keyword">return</span>{" "}
                <span className="code-string">&quot;Impactful Digital Solutions&quot;</span>;
              </span>
            </div>
            <div className="code-line">
              <span className="line-num">9</span>
              <span>&nbsp;&nbsp;&#125;</span>
            </div>
            <div className="code-line">
              <span className="line-num">10</span>
              <span>&#125;;</span>
            </div>
          </div>
        </motion.div>

        {/* Right: About Text */}
        <motion.div
          className="about-text-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="about-paragraph">
            I&apos;m a <span className="about-highlight">Full Stack Developer</span> specializing in the{" "}
            <span className="about-highlight">MERN stack</span> and{" "}
            <span className="about-highlight">REST API development</span>, with hands-on experience
            across internships, client projects, and independent applications — including{" "}
            <span className="about-highlight">machine-learning-integrated</span> systems.
          </p>
          <p className="about-paragraph">
            From building a location-based safety predictor powered by{" "}
            <span className="about-highlight">Random Forest &amp; XGBoost</span> to developing
            client e-commerce platforms and institutional role-based systems, I enjoy building software
            that solves real problems — cleanly and responsively.
          </p>
          <p className="about-paragraph">
            I&apos;m currently pursuing <span className="about-highlight">B.Tech in Computer Science</span> at
            Lyallpur Khalsa College Technical Campus, Jalandhar (SGPA: 9.0), and actively
            exploring systems-level thinking through competitive programming on LeetCode.
          </p>
        </motion.div>
      </div>

      {/* Below: Animated Statistics */}
      <motion.div
        className="stats-grid"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, staggerChildren: 0.15 }}
        viewport={{ once: true }}
      >
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="stat-number">{stat.number}</div>
            <div className="stat-label">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default About;
