import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

interface SidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const NAV_ITEMS = [
  { id: "home",     label: "HOME" },
  { id: "about",   label: "ABOUT ME" },
  { id: "resume",  label: "RESUME" },
  { id: "projects",label: "PROJECTS" },
  { id: "skills",  label: "SKILLS" },
  { id: "contact", label: "CONTACT" },
];

export default function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handler = () => setMobileOpen(false);
    setTimeout(() => window.addEventListener("click", handler), 10);
    return () => window.removeEventListener("click", handler);
  }, [mobileOpen]);

  /* Shared nav list — no icons, centered text */
  const NavLinks = ({ inDrawer = false }: { inDrawer?: boolean }) => (
    <nav className={`flex flex-col items-center ${inDrawer ? "gap-0 mt-4" : "gap-0 flex-1 justify-center"}`}>
      {NAV_ITEMS.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            onClick={() => { onNavigate(id); setMobileOpen(false); }}
            className={`w-full text-center py-4 text-sm tracking-[0.18em] uppercase transition-all duration-200 relative select-none ${
              isActive
                ? "font-black text-[#1A1A1A]"
                : "font-medium text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
            }`}
          >
            {/* Active bullet */}
            {isActive && (
              <motion.span
                layoutId="nav-dot"
                className="absolute left-5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#1A1A1A] rounded-full"
              />
            )}
            {label}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* ── Desktop Sidebar ── */}
      <aside
        className="hidden lg:flex flex-col bg-[#F5B82E] fixed left-0 top-0 z-40"
        style={{ width: "240px", height: "100vh", overflowY: "auto" }}
      >

        {/* Circular profile photo */}
        <div className="flex justify-center pt-10 pb-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-lg grayscale contrast-110">
            <img
              src="/hero-banner.png"
              alt="Arushakanth S"
              className="w-full h-full object-cover object-top"
              onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            {/* Fallback */}
            <div className="w-full h-full bg-[#1A1A1A] flex items-center justify-center">
              <span className="text-white text-2xl font-black">A</span>
            </div>
          </div>
        </div>

        {/* Available dot */}
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="w-1.5 h-1.5 bg-green-700 rounded-full animate-pulse" />
          <span className="text-[9px] font-bold text-[#1A1A1A]/60 tracking-[0.2em] uppercase">
            Available for work
          </span>
        </div>

        {/* Thin divider */}
        <div className="mx-8 h-px bg-[#1A1A1A]/15 mb-2" />

        {/* Centered nav — takes remaining space */}
        <NavLinks />

        {/* Footer */}
        <div className="pb-6 flex justify-center">
          <span className="text-[9px] font-bold text-[#1A1A1A]/40 tracking-widest uppercase">
            © 2026 Arushakanth S
          </span>
        </div>
      </aside>

      {/* ── Mobile Top Header ── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#F5B82E] flex items-center justify-between px-5 h-14 shadow-md">
        <span className="font-black text-[#1A1A1A] text-sm tracking-widest uppercase">
          Arushakanth S
        </span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 bg-green-700 rounded-full animate-pulse" />
            Available
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); setMobileOpen(!mobileOpen); }}
            className="text-[#1A1A1A] p-1"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* ── Mobile Slide-out Drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween", duration: 0.26 }}
            className="lg:hidden fixed top-14 left-0 bottom-0 w-60 bg-[#F5B82E] z-50 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-center pt-8 pb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white grayscale">
                <img
                  src="/hero-banner.png"
                  alt="Arushakanth S"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                />
              </div>
            </div>
            <NavLinks inDrawer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 top-14 bg-black/40 z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
