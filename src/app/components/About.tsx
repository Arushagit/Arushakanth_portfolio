import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Briefcase } from "lucide-react";

interface AboutProps {
  onNavigate: (section: string) => void;
}

const STATS = [
  { value: "5+", label: "API Endpoints Built" },
  { value: "3+", label: "Live Projects" },
  { value: "30+", label: "Problems Solved" },
];

export default function About({ onNavigate }: AboutProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 sm:py-24 bg-white scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* ════════════════════════════════
            LEFT SIDE — Blob Portrait + Floating Badge + Script Label
        ════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 relative flex flex-col items-center"
        >
          {/* Handwritten script label */}
          <div className="self-start mb-3 ml-2 sm:ml-6">
            <span className="font-script text-[#E10613] text-2xl sm:text-3xl font-bold -rotate-3 inline-block">
              Backend Thinker
            </span>
          </div>

          <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center">
            {/* Crimson red blob shape behind */}
            <div
              className="absolute inset-2 bg-[#E10613] shadow-[0_24px_45px_rgba(225,6,19,0.2)]"
              style={{
                borderRadius: "42% 58% 64% 36% / 44% 38% 62% 56%",
                transform: "rotate(-6deg)",
              }}
            />

            {/* Soft rounded blob image frame */}
            <div
              className="relative z-10 w-[88%] h-[88%] overflow-hidden border-4 border-white shadow-[0_18px_40px_rgba(15,23,42,0.16)] bg-[#0B1120]"
              style={{
                borderRadius: "38% 62% 55% 45% / 45% 42% 58% 55%",
              }}
            >
              <img
                src="/hero-banner.png"
                alt="Arushakanth S — Backend Thinker"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Floating white badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.45 }}
              className="absolute -bottom-2 right-0 sm:-right-4 z-20 bg-white rounded-[12px] px-4 py-3 shadow-[0_14px_34px_rgba(15,23,42,0.14)] border border-gray-100 flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                <Briefcase size={16} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                  Experience
                </p>
                <p className="text-xs font-extrabold text-[#111827]">
                  Akwad Technology Intern 2026
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ════════════════════════════════
            RIGHT SIDE — Bio + Stats + CTA
        ════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <span className="inline-block text-[11px] font-extrabold tracking-[0.24em] uppercase text-[#E10613] mb-2">
            ABOUT ME
          </span>

          <h2 className="font-black text-[#111827] text-2xl sm:text-3xl lg:text-[2.25rem] tracking-tight leading-tight mb-5">
            I&apos;m Arushakanth, Backend-Heavy Full Stack Developer
          </h2>

          <p className="text-sm sm:text-[15px] text-[#525866] leading-relaxed mb-8 max-w-2xl">
            Final-year B.E. CSE student at University College of Engineering,
            Trichy (Anna University), CGPA 8.0. I design secure, scalable REST
            APIs, real-time features and payment-ready backends.
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-9">
            {STATS.map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#F7F8FA] rounded-[12px] p-5 border border-gray-100"
              >
                <p className="font-black text-[#E10613] text-2xl sm:text-3xl leading-none mb-1.5">
                  {stat.value}
                </p>
                <p className="text-xs font-bold text-[#111827] leading-snug">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => onNavigate("contact")}
            className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-[12px] shadow-[0_10px_24px_rgba(225,6,19,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            Let&apos;s Work Together
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
