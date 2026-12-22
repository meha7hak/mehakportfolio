import { motion } from "framer-motion";
import { Feather, Cpu, Code2, Sparkles } from "lucide-react";
import "./About.css";

const stats = [
  { number: "1,845", label: "LeetCode Contest Rating", accent: "burgundy" },
  { number: "Top 6.54%", label: "Globally on LeetCode", accent: "pink" },
  { number: "350+", label: "DSA Problems Solved", accent: "stone" },
  { number: "9.0", label: "B.Tech CSE SGPA · LKCTC", accent: "ivory" },
];

const pillars = [
  {
    icon: Code2,
    title: "Full-Stack Systems",
    text: "MERN architecture, REST APIs, role-based access, and responsive React Native mobile apps.",
  },
  {
    icon: Cpu,
    title: "AI & ML Integration",
    text: "Integrating Google Gemini API, Random Forest, and XGBoost into real-world web products.",
  },
  {
    icon: Sparkles,
    title: "Open Source & Campus",
    text: "Building campus tools with SDC LKCTC and leading peer AI learning as AI Club President.",
  },
  {
    icon: Feather,
    title: "Creative Studio Mind",
    text: "Writing, visual storytelling, design experimentation, and expressive web typography.",
  },
];

const About = () => {
  return (
    <section id="about" className="na-about">
      <div className="na-container">
        <motion.div
          className="na-about-head"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="na-kicker">02 · About</span>
          <h2 className="na-section-title">
            Driven by curiosity,{" "}
            <span className="na-serif-accent na-about-italic">code &amp; craft.</span>
          </h2>
        </motion.div>

        <div className="na-about-grid">
          {/* Left: Magazine Editorial Essay */}
          <motion.div
            className="na-about-essay"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="na-about-dropcap">
              I&apos;m <strong>Mehak</strong> — a Computer Science Engineering student
              and Full Stack Developer based in Jalandhar, Punjab, India. I specialize
              in the <strong>MERN stack</strong> and REST API engineering, blending
              dependable architecture with an eye for expressive digital aesthetics.
            </p>

            <p className="na-about-body">
              From building a location-based safety predictor powered by{" "}
              <span className="na-mark">Random Forest &amp; XGBoost</span> to crafting
              client e-commerce platforms, mobile apps through the Software Development
              Cell (SDC), and institutional role-based systems, I love software that
              solves genuine problems cleanly.
            </p>

            <p className="na-about-body">
              Beyond engineering, I&apos;m deeply curious about{" "}
              <strong>AI integration</strong>, open-source collaboration, and emerging
              technologies. When I&apos;m not shipping code or solving algorithmic
              challenges, I enjoy writing, visual design, and experimenting with how
              art and technology intersect on the web.
            </p>

            <div className="na-about-pillars">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="na-pillar-card">
                    <div className="na-pillar-icon" aria-hidden="true">
                      <Icon size={18} />
                    </div>
                    <h3 className="na-pillar-title">{pillar.title}</h3>
                    <p className="na-pillar-text">{pillar.text}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Editorial Manifest Card + Quote */}
          <motion.div
            className="na-about-side"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <blockquote className="na-about-quote">
              <span className="na-quote-label">MANIFESTO · 001</span>
              <p className="na-quote-text">
                &ldquo;An engineer&apos;s mind presented through an artist&apos;s lens.&rdquo;
              </p>
              <footer className="na-quote-author">— MEHAK, NEO-ATELIER</footer>
            </blockquote>

            <div className="na-manifest-card">
              <div className="na-manifest-bar">
                <div className="na-manifest-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="na-manifest-file">atelier.profile.json</span>
              </div>
              <pre className="na-manifest-code">
                {`{
  "name": "Mehak",
  "location": "Jalandhar, Punjab, IN",
  "degree": "B.Tech CSE @ LKCTC",
  "sgpa": 9.0,
  "stack": ["MERN", "React Native", "AI/ML"],
  "leadership": "President, AI Club",
  "community": "SDC Member",
  "beyondCode": ["Writing", "Design", "Art"]
}`}
              </pre>
            </div>
          </motion.div>
        </div>

        {/* Neo-Brutalist Stat Strip */}
        <motion.div
          className="na-stats-grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`na-stat-card na-stat-card--${stat.accent}`}
            >
              <div className="na-stat-number">{stat.number}</div>
              <div className="na-stat-label">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
