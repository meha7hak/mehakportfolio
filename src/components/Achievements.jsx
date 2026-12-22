import DomeGallery from "./DomeGallery";
import { achievementPhotos } from "../data/achievements";
import "./Achievements.css";

const Achievements = () => {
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
          imageBorderRadius="24px"
          openedImageBorderRadius="24px"
        />
      </div>
    </section>
  );
};

export default Achievements;
