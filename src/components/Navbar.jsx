import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";
import "./Navbar.css";

const RESUME_PDF = "/resume/MehakkResume75.pdf";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ lenisRef }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      for (let i = navItems.length - 1; i >= 0; i--) {
        const el = document.querySelector(navItems[i].href);
        if (el && scrollPos >= el.offsetTop) {
          setActiveId(navItems[i].href);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setActiveId(href);
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className={`na-navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="na-navbar-inner">
        <a
          href="#home"
          className="na-brand"
          onClick={(e) => handleNavClick(e, "#home")}
          aria-label="MEHAK Home"
        >
          <span className="na-brand-mark">MEHAK</span>
          <span className="na-brand-reg">®</span>
        </a>

        <nav className="na-nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`na-nav-link ${activeId === item.href ? "is-active" : ""}`}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="na-nav-actions">
          <a
            href={RESUME_PDF}
            download="Mehak_Resume.pdf"
            className="na-nav-resume"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="na-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="na-mobile-menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="na-mobile-menu"
        className={`na-mobile-menu ${menuOpen ? "is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav className="na-mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`na-mobile-link ${activeId === item.href ? "is-active" : ""}`}
              onClick={(e) => handleNavClick(e, item.href)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span className="na-mobile-num">0{idx + 1}</span>
              <span>{item.label}</span>
            </a>
          ))}
          <a
            href={RESUME_PDF}
            download="Mehak_Resume.pdf"
            className="na-btn na-btn--primary na-mobile-resume"
            tabIndex={menuOpen ? 0 : -1}
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
