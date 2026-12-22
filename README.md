# Mehak — NEO-ATELIER Portfolio (The Artistic Engineer)

An experimental editorial React + Vite portfolio combining Neo-Brutalist composition with Digital Atelier aesthetics — *"An engineer's mind presented through an artist's lens."*

**Live Portfolio:** [mehakportfolio-tan.vercel.app](https://mehakportfolio-tan.vercel.app/)

## Palette & Typography
- **Burgundy:** `#35101F`
- **Dusty Pink:** `#D99BAF`
- **Warm Ivory:** `#F4EEE8`
- **Ink Black:** `#171315`
- **Muted Rose:** `#A75A72`
- **Stone:** `#D9CEC9`
- **Fonts:** Clash Display (headings), DM Sans (body), Cormorant Garamond (editorial italic accents), Space Mono (metadata & labels).

## Adding New Achievements (Gallery CMS Workflow)

No component editing is required to add new achievement photos or certificates:

1. Drop your image (`.jpg`, `.jpeg`, `.png`, or `.webp`) into:
   ```
   public/achievements/
   ```
2. Open `src/data/achievements.js` and add a new entry to `achievementsGallery`:
   ```js
   {
     id: "unique-slug",
     title: "Achievement Title",
     category: "Hackathons", // Must match achievementCategories
     date: "2026",
     organization: "Event or Institution",
     description: "Short editorial caption describing the milestone.",
     image: "/achievements/your-photo.jpg", // or null for typographic plate
     verifyUrl: null, // optional external verification URL
     aspect: "tall", // "tall" | "wide" | "square" | "portrait"
     tone: "burgundy", // "burgundy" | "pink" | "ivory" | "stone" | "rose"
   }
   ```
3. The masonry gallery, category filters, and keyboard-accessible lightbox (`Escape` to close, `←` / `→` to navigate) update automatically.

## Centralized Data Files
- `src/data/projects.js` — Selected Work projects (add screenshots to `public/projects/` and set `image`).
- `src/data/achievements.js` — Achievement Gallery items & categories.
- `src/data/experience.js` — Experience, internships & open-source timeline.
- `src/data/skills.js` — Grouped technology stacks.
- **Portrait:** Replace `public/M1.jpeg` (or update `PORTRAIT_SRC` in `src/components/Hero.jsx`).
- **Resume:** Replace `public/resume/MehakkResume75.pdf`.

---

## 👩‍💻 About

**Mehak** — Full Stack Developer based in Jalandhar, Punjab, India.

Full Stack Developer skilled in the MERN stack and REST API development, with hands-on experience across internships and multiple client and independent projects, including machine-learning-integrated applications and client e-commerce platforms.

- 🏆 LeetCode Contest Rating: **1,845** (Top 6.54% globally)
- 📚 350+ DSA problems solved
- 🎓 B.Tech CSE @ LKCTC (SGPA: 9.0)

---

## 🛠️ Tech Stack

**Languages:** JavaScript · TypeScript · C++ · C · Python

**Frontend:** React.js · React.js (Vite) · React Native · Tailwind CSS · Responsive UI

**Backend:** Node.js · Express.js · REST API Design · MERN Stack Architecture

**Database:** MongoDB · MongoDB Atlas · Mongoose · GeoJSON

**Auth & Security:** JWT · Bcrypt · Google OAuth

**AI / ML:** Random Forest · XGBoost · Google Gemini API · ML Model Integration

**Tools:** Git · GitHub · Postman · Cloudinary · Multer

**Cloud & Deployment:** Vercel · Render · Docker · Google Cloud

---

## 🚀 Featured Projects

| Project | Description | Demo |
|---------|-------------|------|
| **DORA — Area Safety Predictor** | ML-powered safety heatmap with GeoJSON/Leaflet | [Live](https://dora-the-area-safety-predictor.vercel.app/) |
| **DLS — Duty Leave System** | Role-based MERN institutional leave management | [Live](https://dls-lkctc.vercel.app/) |
| **Flipped — PDF Reader** | Realistic page-flip web PDF reader with PDF.js | [Live](https://flipped-vtic.vercel.app/) |
| **Celebration Station** | Interactive digital event invitation site | [Live](https://celebration-station.vercel.app/) |
| **ItzFizz** | Scroll-driven hero animation showcase | [Live](https://meha7hak.github.io/itzfizz/) · [Repo](https://github.com/meha7hak/itzfizz) |
| **Kaypee Bakery Website** | MERN client bakery with WhatsApp ordering | In Progress |
| **Boutique E-Commerce** | MERN client e-commerce (catalog, cart, orders) | Client Project |
| **Zero to Hero** | Gemini-AI waste reward platform | 2nd Place — Tech Symphonic 2025 |
| **Whisper of Arts** | Art marketplace (buy/sell/bid) | Personal |
| **OceanWaves** | React Native academic resource-sharing app (SDC) | Personal |
| **Quick Read** | Browser extension for webpage summarization | Personal |

---

## 🏆 Achievements

- 🥇 1st Place — Tech Symphonic 2026 (Inter-College)
- 🥈 2nd Place — Tech Symphonic 2025 (Inter-College)
- 🏅 Winner — Syntax Showdown 2025
- 🤖 President — AI Club
- 💼 Offer Letter — AOSC Technologies (3rd semester)
- 🌊 SDC Member — Built OceanWaves mobile app
- 🚁 Certified — Intelligent Drone Systems Workshop, NIT Jalandhar
- 🌍 Google Solution Challenge 2026 participant

---

## 🎓 Education

**B.Tech, Computer Science Engineering**
Lyallpur Khalsa College Technical Campus (LKCTC), Jalandhar
2023 – Present | SGPA: 9.0

---

## 📜 Certifications

- React Native — SDC, 2024
- Frontend Development — SDC (DCIC), 2024
- Full Stack Development Internship — Microsoft Training Program, 2024
- MERN Stack — SDC, 2025
- Deloitte Data Analytics Job Simulation, 2026
- Deloitte Technology Job Simulation, 2026
- Intelligent Drone Systems — NIT Jalandhar, 2026

---

## 🔗 Connect

- **Email:** [mehak.kotarya786@gmail.com](mailto:mehak.kotarya786@gmail.com)
- **Phone:** +91-8968335073
- **GitHub:** [github.com/meha7hak](https://github.com/meha7hak)
- **LinkedIn:** [linkedin.com/in/mehak78](https://www.linkedin.com/in/mehak78/)

---

## 💻 Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

**Requirements:** Node.js 18+ · npm 9+

---

> Built with React · Vite · Framer Motion · Three.js · Lenis
