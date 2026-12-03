import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import Contact from "./components/Contact";

const SECTIONS = [
  "home",
  "skills",
  "about",
  "projects",
  "experience",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  /* ── Scroll-spy for top navbar active underline ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  const handleNavigate = useCallback((section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(section);
    }
  }, []);

  return (
    <div
      className="min-h-screen bg-white text-[#111827]"
      style={{ fontFamily: "'Montserrat', 'Poppins', sans-serif" }}
    >
      {/* 1. Sticky Top Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        {/* 2. Hero */}
        <Hero onNavigate={handleNavigate} />

        {/* 3. Tech Skills */}
        <Skills onNavigate={handleNavigate} />

        {/* 4. About Me */}
        <About onNavigate={handleNavigate} />

        {/* 5. Featured Projects */}
        <Projects />

        {/* 6. Experience & Education */}
        <Resume />

        {/* 7. Dark Navy CTA Banner, Contact & Footer */}
        <Contact onNavigate={handleNavigate} />
      </main>
    </div>
  );
}
