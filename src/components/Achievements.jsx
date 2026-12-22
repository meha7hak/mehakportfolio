import { useEffect, useState } from "react";
import DomeGallery from "./DomeGallery";
import { achievementPhotos } from "../data/achievements";
import "./Achievements.css";

const Achievements = () => {
  const [isMobile, setIsMobile] = useState(
    () => (typeof window !== "undefined" ? window.innerWidth < 640 : false)
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Only pass custom photos once at least one real `src` is provided in src/data/achievements.js
  const customImages = achievementPhotos.filter((item) => Boolean(item?.src));

  return (
    <section
      id="achievements"
      className="achievements-dome-section"
      aria-label="Achievement photo gallery"
    >
      <div className="achievements-dome-wrap">
        <DomeGallery
          images={customImages.length > 0 ? customImages : undefined}
          overlayBlurColor="#240A15"
          grayscale={true}
          minRadius={isMobile ? 320 : 560}
          openedImageWidth={isMobile ? "82vw" : "400px"}
          openedImageHeight={isMobile ? "82vw" : "400px"}
          imageBorderRadius={isMobile ? "16px" : "24px"}
          openedImageBorderRadius={isMobile ? "16px" : "24px"}
        />
      </div>
    </section>
  );
};

export default Achievements;
