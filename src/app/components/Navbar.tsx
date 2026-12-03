import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Download, Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_6px_24px_rgba(15,23,42,0.06)] border-b border-gray-100"
          : "bg-white border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-4">
        {/* ── Monogram Logo + Brand Name ── */}
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 text-left group cursor-pointer"
        >
          <div className="w-11 h-11 rounded-[12px] bg-[#0B1120] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-black text-lg tracking-tight leading-none">
              <span className="text-[#E10613]">A</span>
              <span className="text-white">S</span>
            </span>
          </div>
          <div className="leading-tight">
            <p className="font-extrabold text-[#111827] text-sm sm:text-base tracking-tight">
              Arushakanth S
            </p>
            <p className="text-[11px] font-medium text-[#525866]">
              Full Stack Developer
            </p>
          </div>
        </button>

        {/* ── Desktop Nav Links ── */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map(({ id, label }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`relative py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "text-[#111827]"
                    : "text-[#525866] hover:text-[#E10613]"
                }`}
              >
                {label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#E10613] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* ── Right CTA + Mobile Toggle ── */}
        <div className="flex items-center gap-3">
          <a
            href="/Arushakanth_S_Fullstack_developer.pdf"
            download="Arushakanth_S_Fullstack_Developer.pdf"
            className="hidden sm:inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs px-5 py-2.5 rounded-full shadow-[0_6px_18px_rgba(225,6,19,0.28)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={14} />
            Download CV
          </a>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-[10px] border border-gray-200 text-[#111827] hover:border-[#E10613] hover:text-[#E10613] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-100 shadow-lg"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map(({ id, label }) => {
                const isActive = activeSection === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      onNavigate(id);
                      setMobileOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2.5 rounded-[10px] text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#E10613]/10 text-[#E10613]"
                        : "text-[#374151] hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
              <a
                href="/Arushakanth_S_Fullstack_developer.pdf"
                download="Arushakanth_S_Fullstack_Developer.pdf"
                className="mt-3 inline-flex items-center justify-center gap-2 bg-[#E10613] text-white font-bold text-xs px-5 py-3 rounded-full"
              >
                <Download size={14} />
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
