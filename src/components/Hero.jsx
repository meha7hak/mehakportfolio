import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Sparkles } from "lucide-react";
import "./Hero.css";

const RESUME_PDF = "/resume/MehakkResume75.pdf";
/**
 * Replace `/M1.jpeg` with any preferred portrait stored in `public/`.
 * Existing portraits available: `/M1.jpeg` and `/mehak.jpeg`.
 */
const PORTRAIT_SRC = "/M1.jpeg";

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const marqueeItems = [
  "NEO-ATELIER",
  "FULL STACK ENGINEERING",
  "AI & ML INTEGRATION",
  "MERN STACK",
  "CREATIVE TECHNOLOGY",
  "OPEN SOURCE",
  "JALANDHAR, INDIA",
];

const Hero = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="na-hero">
      <div className="na-container na-hero-grid">
        {/* Left: Editorial Typography Column */}
        <motion.div
          className="na-hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="na-hero-meta-row">
            <span className="na-kicker">Issue 01 · Neo-Atelier</span>
            <span className="na-hero-coords">31.3260° N · 75.5762° E</span>
          </div>

          <h1 className="na-hero-title">
            <motion.span
              className="na-hero-line"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
            >
              Hello, I&apos;m
            </motion.span>
            <motion.span
              className="na-hero-line na-hero-name"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
            >
              Mehak<span className="na-hero-dot">.</span>
            </motion.span>
          </h1>

          <motion.p
            className="na-hero-tagline"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
          >
            An engineer with an{" "}
            <span className="na-serif-accent na-hero-italic">artistic mind.</span>
          </motion.p>

          <motion.p
            className="na-hero-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32 }}
          >
            I design, develop and experiment with digital experiences, bringing
            together software engineering, AI and creative thinking.
          </motion.p>

          <motion.div
            className="na-hero-actions"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4 }}
          >
            <a href="#projects" className="na-btn na-btn--primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            <a
              href={RESUME_PDF}
              download="Mehak_Resume.pdf"
              className="na-btn na-btn--pink"
            >
              <Download size={15} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <div className="na-hero-socials">
              <a
                href="https://github.com/meha7hak"
                target="_blank"
                rel="noopener noreferrer"
                className="na-btn na-btn--ghost na-social-btn"
                aria-label="GitHub profile"
              >
                <GithubIcon size={16} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/mehak78/"
                target="_blank"
                rel="noopener noreferrer"
                className="na-btn na-btn--ghost na-social-btn"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Compact Editorial Metadata Strip */}
          <div className="na-hero-footnote">
            <div>
              <span className="na-foot-label">Discipline</span>
              <span className="na-foot-val">MERN · AI/ML · Mobile</span>
            </div>
            <div>
              <span className="na-foot-label">Education</span>
              <span className="na-foot-val">B.Tech CSE · SGPA 9.0</span>
            </div>
            <div>
              <span className="na-foot-label">Status</span>
              <span className="na-foot-val na-status-live">Open to Opportunities</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Portrait-Led Composition */}
        <motion.div
          className="na-hero-portrait-col"
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative Neo-Brutalist Backing Shapes */}
          <div className="na-portrait-back-burgundy" aria-hidden="true" />
          <div className="na-portrait-back-pink" aria-hidden="true" />

          {/* Floating Editorial Stamp */}
          <div className="na-hero-stamp" aria-hidden="true">
            <Sparkles size={14} />
            <span>The Artistic Engineer</span>
          </div>

          <figure className="na-portrait-frame">
            {!imgError ? (
              <img
                src={PORTRAIT_SRC}
                alt="Portrait of Mehak, Full Stack Developer"
                className="na-portrait-img"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="na-portrait-placeholder">
                <span className="na-placeholder-code">PORTRAIT SLOT</span>
                <p>Replace <code>public/M1.jpeg</code> with your photograph.</p>
              </div>
            )}
            <figcaption className="na-portrait-caption">
              <span>FIG. 01 — MEHAK</span>
              <span>ARCHIVE / 2026</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>

      {/* Editorial Ticker Strip */}
      <div className="na-marquee" aria-hidden="true">
        <div className="na-marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="na-marquee-item">
              <span>{item}</span>
              <span className="na-marquee-star">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
