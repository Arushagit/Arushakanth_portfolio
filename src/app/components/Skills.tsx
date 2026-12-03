import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  Server,
  KeyRound,
  Database,
  Layout,
  ArrowRight,
  GitBranch,
  Github,
  Container,
  Send,
  Zap,
  Triangle,
} from "lucide-react";

interface SkillsProps {
  onNavigate: (section: string) => void;
}

const SKILL_CARDS = [
  {
    icon: Server,
    title: "Python & Django (DRF)",
    subtitle: "Backend Development",
    percent: 90,
  },
  {
    icon: KeyRound,
    title: "REST APIs & JWT Auth",
    subtitle: "API Design",
    percent: 88,
  },
  {
    icon: Database,
    title: "PostgreSQL / MySQL / MongoDB",
    subtitle: "Databases",
    percent: 85,
  },
  {
    icon: Layout,
    title: "React.js, HTML5, CSS3",
    subtitle: "Frontend",
    percent: 80,
  },
];

const TOOLS = [
  { name: "Git", icon: GitBranch },
  { name: "GitHub", icon: Github },
  { name: "Docker", icon: Container },
  { name: "Postman", icon: Send },
  { name: "Redis", icon: Zap },
  { name: "Vercel", icon: Triangle },
];

export default function Skills({ onNavigate }: SkillsProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="py-20 sm:py-24 bg-[#F7F8FA] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Header Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="inline-block text-[11px] font-extrabold tracking-[0.24em] uppercase text-[#E10613] mb-2">
              MY SKILLS
            </span>
            <h2 className="font-black text-[#111827] text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight max-w-xl">
              Backend Skills That Power Real Products
            </h2>
          </div>

          <button
            onClick={() => onNavigate("projects")}
            className="self-start md:self-auto inline-flex items-center gap-2 border-2 border-[#111827] text-[#111827] hover:bg-[#111827] hover:text-white font-bold text-xs px-6 py-3 rounded-[12px] transition-all duration-200 cursor-pointer shrink-0"
          >
            Explore Projects
            <ArrowRight size={14} />
          </button>
        </motion.div>

        {/* ── 4 Rounded Skill Cards with Progress Bars ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {SKILL_CARDS.map(({ icon: Icon, title, subtitle, percent }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="bg-white rounded-[12px] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] border border-gray-100 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-[12px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center mb-5">
                  <Icon size={22} />
                </div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#525866] mb-1">
                  {subtitle}
                </p>
                <h3 className="font-extrabold text-[#111827] text-base leading-snug mb-6">
                  {title}
                </h3>
              </div>

              {/* Progress bar */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <span className="text-[#525866]">Proficiency</span>
                  <span className="text-[#E10613] font-extrabold">{percent}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${percent}%` } : { width: 0 }}
                    transition={{ duration: 0.85, delay: 0.2 + idx * 0.1, ease: "easeOut" }}
                    className="h-full bg-[#E10613] rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Tools Icon Row ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="bg-white rounded-[12px] px-6 py-5 border border-gray-100 shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#525866] shrink-0">
            Daily DevOps &amp; Tooling
          </span>

          <div className="flex flex-wrap items-center gap-3">
            {TOOLS.map(({ name, icon: ToolIcon }) => (
              <div
                key={name}
                className="inline-flex items-center gap-2 bg-[#F7F8FA] hover:bg-[#0B1120] hover:text-white text-[#111827] border border-gray-200/80 px-3.5 py-2 rounded-[10px] text-xs font-bold transition-colors duration-200"
              >
                <ToolIcon size={14} className="text-[#E10613]" />
                <span>{name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
