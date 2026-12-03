import { motion } from "motion/react";
import { Home, User, FileText, Briefcase, Code2, Mail } from "lucide-react";

const NAV_ICONS = [
  { id: "home",     icon: Home,     title: "Home" },
  { id: "about",   icon: User,     title: "About" },
  { id: "resume",  icon: FileText, title: "Resume" },
  { id: "projects",icon: Briefcase,title: "Projects" },
  { id: "skills",  icon: Code2,    title: "Skills" },
  { id: "contact", icon: Mail,     title: "Contact" },
];

interface FloatNavProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function FloatNav({ activeSection, onNavigate }: FloatNavProps) {
  return (
    /* Tall yellow rounded-full pill — matches the reference design exactly */
    <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center bg-[#F5B82E] rounded-full px-2.5 py-4 shadow-xl gap-0">
      {NAV_ICONS.map(({ id, icon: Icon, title }, i) => {
        const isActive = activeSection === id;
        return (
          <div key={id} className="flex flex-col items-center">
            <motion.button
              onClick={() => onNavigate(id)}
              title={title}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.88 }}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-[#1A1A1A] text-[#F5B82E]"
                  : "text-[#1A1A1A] hover:bg-[#1A1A1A]/10"
              }`}
            >
              <Icon size={15} strokeWidth={isActive ? 2.5 : 1.8} />
            </motion.button>

            {/* Dot separator between icons — not after the last */}
            {i < NAV_ICONS.length - 1 && (
              <span className="w-0.5 h-3 flex flex-col items-center justify-evenly gap-0.5 my-0.5">
                <span className="w-0.5 h-0.5 bg-[#1A1A1A]/30 rounded-full" />
                <span className="w-0.5 h-0.5 bg-[#1A1A1A]/30 rounded-full" />
                <span className="w-0.5 h-0.5 bg-[#1A1A1A]/30 rounded-full" />
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
