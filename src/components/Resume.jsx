import { motion } from "framer-motion";
import { Download, Eye, FileText, ArrowUpRight } from "lucide-react";
import "./Resume.css";

const RESUME_PDF = "/resume/MehakkResume75.pdf";

const highlights = [
  { label: "Education", value: "B.Tech CSE · LKCTC (SGPA 9.0)" },
  { label: "Core Stack", value: "MERN · React Native · REST APIs" },
  { label: "AI / ML", value: "Gemini API · Random Forest · XGBoost" },
  { label: "Problem Solving", value: "LeetCode 1,845 (Top 6.54% Global)" },
];

const Resume = () => {
  return (
    <section id="resume" className="na-resume">
      <div className="na-container">
        <motion.div
          className="na-resume-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Left: Editorial Summary & Actions */}
          <div className="na-resume-copy">
            <span className="na-kicker">07 · Curriculum Vitae</span>
            <h2 className="na-section-title">
              The formal{" "}
              <span className="na-serif-accent na-resume-italic">dossier.</span>
            </h2>
            <p className="na-section-sub">
              Full Stack Developer skilled in the MERN stack, REST APIs, and
              AI/ML-integrated applications. Download or preview the complete PDF
              for education, internships, projects, and certifications.
            </p>

            <div className="na-resume-actions">
              <a
                href={RESUME_PDF}
                download="Mehak_Resume.pdf"
                className="na-btn na-btn--primary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href={RESUME_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="na-btn na-btn--pink"
              >
                <Eye size={16} aria-hidden="true" />
                <span>View PDF</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Editorial CV Sheet Preview */}
          <div className="na-cv-sheet">
            <div className="na-cv-top">
              <div>
                <div className="na-cv-name">MEHAK</div>
                <div className="na-cv-role">Full Stack Developer · Jalandhar, IN</div>
              </div>
              <div className="na-cv-icon" aria-hidden="true">
                <FileText size={20} />
              </div>
            </div>

            <div className="na-cv-list">
              {highlights.map((item) => (
                <div key={item.label} className="na-cv-row">
                  <span className="na-cv-label">{item.label}</span>
                  <span className="na-cv-value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="na-cv-foot">
              <span>FILE: MehakkResume75.pdf</span>
              <span className="na-cv-status">READY</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resume;
