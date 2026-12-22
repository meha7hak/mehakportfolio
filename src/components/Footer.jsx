import { ArrowUp, Mail } from "lucide-react";
import "./Footer.css";

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Footer = ({ lenisRef }) => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="na-footer">
      <div className="na-container na-footer-inner">
        <div className="na-footer-brand-col">
          <div className="na-footer-logo">
            MEHAK<span>®</span>
          </div>
          <p className="na-footer-tagline">
            Software Engineer / Creative Thinker.
          </p>
        </div>

        <div className="na-footer-meta">
          <span>&copy; {year} Mehak. All rights reserved.</span>
          <span className="na-footer-sep" aria-hidden="true">·</span>
          <span>NEO-ATELIER Edition</span>
        </div>

        <div className="na-footer-actions">
          <a
            href="https://github.com/meha7hak"
            target="_blank"
            rel="noopener noreferrer"
            className="na-footer-icon-link"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/mehak78/"
            target="_blank"
            rel="noopener noreferrer"
            className="na-footer-icon-link"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href="mailto:mehak.kotarya786@gmail.com"
            className="na-footer-icon-link"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
          <button
            type="button"
            className="na-btn na-btn--pink na-btn-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={15} aria-hidden="true" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
