import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { AboutPage } from "@/pages/AboutPage";
import { Home } from "@/pages/Home";
import { StartProject } from "@/pages/StartProject";
import { WorkPage } from "@/pages/WorkPage";

const pageTitles = {
  "/": "Kenvas Kreatives — Every idea deserves a canvas.",
  "/about": "About — Kenvas Kreatives",
  "/work": "Work — Kenvas Kreatives",
  "/start-project": "Start a Project — Kenvas Kreatives",
  "/contact": "Start a Project — Kenvas Kreatives",
};

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pageTitles[pathname] ?? "Kenvas Kreatives";

    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }

    const timer = window.setTimeout(() => {
      const target = document.getElementById(
        decodeURIComponent(hash.slice(1))
      );

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }, 90);

    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <ScrollManager />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/start-project" element={<StartProject />} />
          <Route path="/contact" element={<StartProject />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
