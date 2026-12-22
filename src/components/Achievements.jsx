import { useState, useMemo, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Award,
  Code2,
  GitBranch,
  GraduationCap,
  Calendar,
  Sparkles,
  Image as ImageIcon,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderPlus,
  ChevronDown,
} from "lucide-react";
import { achievementsGallery, achievementCategories } from "../data/achievements";
import "./Achievements.css";

const categoryIcons = {
  Hackathons: Trophy,
  Certifications: Award,
  "Awards and Recognition": Sparkles,
  "Open Source": GitBranch,
  "Academic Achievements": GraduationCap,
  "Events and Conferences": Calendar,
  "Technical Milestones": Code2,
  "Other Achievements": ImageIcon,
};

const AchievementMedia = ({ item, indexLabel }) => {
  const [failed, setFailed] = useState(false);
  const Icon = categoryIcons[item.category] || Trophy;

  if (item.image && !failed) {
    return (
      <div className={`na-gal-media na-gal-aspect--${item.aspect || "square"}`}>
        <img
          src={item.image}
          alt={`${item.title} — ${item.organization || item.category}`}
          loading="lazy"
          className="na-gal-img"
          onError={() => setFailed(true)}
        />
        <span className="na-gal-fig">{indexLabel}</span>
      </div>
    );
  }

  return (
    <div
      className={`na-gal-media na-gal-plate na-gal-plate--${item.tone || "ivory"} na-gal-aspect--${item.aspect || "square"}`}
    >
      <div className="na-gal-plate-head">
        <span className="na-gal-fig-inline">{indexLabel}</span>
        <span className="na-gal-plate-date">{item.date}</span>
      </div>

      <div className="na-gal-plate-center">
        <div className="na-gal-icon-box" aria-hidden="true">
          <Icon size={26} />
        </div>
        <span className="na-gal-plate-cat">{item.category}</span>
      </div>

      <div className="na-gal-plate-foot">
        <span className="na-gal-slot-hint">Drop photo in public/achievements/</span>
      </div>
    </div>
  );
};

const Achievements = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return achievementsGallery;
    return achievementsGallery.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  // Reset lightbox when category changes
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  // Keyboard accessibility for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  return (
    <section id="achievements" className="na-achievements">
      <div className="na-container">
        {/* Header Row */}
        <div className="na-ach-head-row">
          <motion.div
            className="na-ach-head"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <span className="na-kicker">06 · Exhibition &amp; Gallery</span>
            <h2 className="na-section-title">
              Achievement{" "}
              <span className="na-serif-accent na-ach-italic">gallery.</span>
            </h2>
          </motion.div>

          <motion.div
            className="na-ach-intro"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="na-section-sub">
              A curated scrapbook of hackathons, certifications, leadership roles,
              and technical milestones. Click any exhibit to open the full lightbox.
            </p>
            <button
              type="button"
              className="na-guide-toggle"
              onClick={() => setGuideOpen((prev) => !prev)}
              aria-expanded={guideOpen}
            >
              <FolderPlus size={15} aria-hidden="true" />
              <span>How to Add Photos</span>
              <ChevronDown
                size={15}
                className={`na-guide-chevron ${guideOpen ? "is-open" : ""}`}
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </div>

        {/* Collapsible Content Management Workflow Panel */}
        <AnimatePresence>
          {guideOpen && (
            <motion.div
              className="na-guide-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="na-guide-inner">
                <div className="na-guide-step">
                  <span className="na-guide-num">01</span>
                  <div>
                    <strong>Save image locally</strong>
                    <p>
                      Drop your photo or certificate into{" "}
                      <code>public/achievements/</code> (JPG, PNG, or WebP).
                    </p>
                  </div>
                </div>
                <div className="na-guide-step">
                  <span className="na-guide-num">02</span>
                  <div>
                    <strong>Add metadata entry</strong>
                    <p>
                      Open <code>src/data/achievements.js</code> and add an object
                      with <code>title</code>, <code>category</code>,{" "}
                      <code>date</code>, and <code>image</code> path.
                    </p>
                  </div>
                </div>
                <div className="na-guide-step">
                  <span className="na-guide-num">03</span>
                  <div>
                    <strong>Auto-rendered exhibition</strong>
                    <p>
                      No component edits required — filters, masonry cards, and
                      keyboard lightbox update automatically.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Filter Pills */}
        <div
          className="na-filter-bar"
          role="tablist"
          aria-label="Filter achievements by category"
        >
          {achievementCategories.map((cat) => {
            const count =
              cat === "All"
                ? achievementsGallery.length
                : achievementsGallery.filter((a) => a.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`na-filter-btn ${activeCategory === cat ? "is-active" : ""}`}
                onClick={() => handleCategoryChange(cat)}
              >
                <span>{cat}</span>
                <span className="na-filter-count">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="na-gal-empty">
            <ImageIcon size={28} aria-hidden="true" />
            <h3>No exhibits in &ldquo;{activeCategory}&rdquo; yet</h3>
            <p>
              Drop a photo in <code>public/achievements/</code> and register it in{" "}
              <code>src/data/achievements.js</code> under this category.
            </p>
            <button
              type="button"
              className="na-btn na-btn--pink"
              onClick={() => handleCategoryChange("All")}
            >
              Show All Achievements
            </button>
          </div>
        ) : (
          /* Masonry Exhibition Layout */
          <div className="na-masonry">
            {filteredItems.map((item, idx) => {
              const figLabel = `EXH. ${String(idx + 1).padStart(2, "0")}`;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  className="na-gal-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.24) }}
                  viewport={{ once: true, amount: 0.1 }}
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <AchievementMedia item={item} indexLabel={figLabel} />
                  <div className="na-gal-caption">
                    <div className="na-gal-meta">
                      <span className="na-gal-cat">{item.category}</span>
                      <span className="na-gal-date">{item.date}</span>
                    </div>
                    <h3 className="na-gal-title">{item.title}</h3>
                    {item.organization && (
                      <p className="na-gal-org">{item.organization}</p>
                    )}
                    <p className="na-gal-desc">{item.description}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* Keyboard-Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            className="na-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="na-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="na-lightbox-dialog"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="na-lightbox-topbar">
                <span className="na-lightbox-counter">
                  EXHIBIT {String(lightboxIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredItems.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="na-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Close lightbox (Escape)"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="na-lightbox-body">
                <div className="na-lightbox-media">
                  <AchievementMedia
                    item={activeItem}
                    indexLabel={`EXH. ${String(lightboxIndex + 1).padStart(2, "0")}`}
                  />
                </div>

                <div className="na-lightbox-info">
                  <span className="na-kicker">{activeItem.category}</span>
                  <h3 id="na-lightbox-title" className="na-lightbox-title">
                    {activeItem.title}
                  </h3>
                  <div className="na-lightbox-meta">
                    <span>{activeItem.date}</span>
                    {activeItem.organization && (
                      <>
                        <span>·</span>
                        <span>{activeItem.organization}</span>
                      </>
                    )}
                  </div>
                  <p className="na-lightbox-desc">{activeItem.description}</p>

                  {activeItem.verifyUrl && (
                    <a
                      href={activeItem.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="na-btn na-btn--primary"
                    >
                      <span>View Verification / Live</span>
                      <ExternalLink size={15} aria-hidden="true" />
                    </a>
                  )}

                  <div className="na-lightbox-nav">
                    <button
                      type="button"
                      className="na-btn"
                      onClick={showPrev}
                      aria-label="Previous achievement"
                    >
                      <ChevronLeft size={16} aria-hidden="true" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      className="na-btn"
                      onClick={showNext}
                      aria-label="Next achievement"
                    >
                      <span>Next</span>
                      <ChevronRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
