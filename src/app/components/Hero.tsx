import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowRight, ArrowDown } from "lucide-react";

interface HeroProps {
  onNavigate: (section: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-white overflow-hidden scroll-mt-20"
    >
      {/* Subtle decorative dot grid on top-left */}
      <div
        className="pointer-events-none absolute top-8 left-6 w-36 h-36 opacity-25 hidden xl:block"
        style={{
          backgroundImage: "radial-gradient(#CBD5E1 1.5px, transparent 1.5px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* ════════════════════════════════
            LEFT SIDE — Text & CTAs
        ════════════════════════════════ */}
        <div className="lg:col-span-7 relative z-10">
          {/* Small caps greeting */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 mb-4"
          >
            <span className="w-6 h-[2px] bg-[#E10613] rounded-full" />
            <span className="text-xs font-extrabold tracking-[0.24em] uppercase text-[#525866]">
              HELLO, I&apos;M
            </span>
          </motion.div>

          {/* Huge Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-black text-[#111827] tracking-tight leading-[1.06] mb-4"
            style={{ fontSize: "clamp(2.6rem, 5.4vw, 4.35rem)" }}
          >
            Arushakanth{" "}
            <span className="text-[#E10613]">S</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="text-base sm:text-lg font-bold text-[#1F2937] mb-5"
          >
            Full Stack Developer{" "}
            <span className="text-[#E10613] mx-1">|</span> API Development{" "}
            <span className="text-[#E10613] mx-1">|</span> Python
          </motion.p>

          {/* Short Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.24 }}
            className="text-sm sm:text-[15px] text-[#525866] leading-relaxed max-w-xl mb-8"
          >
            Final-year CSE student building scalable REST APIs and full-stack
            web apps with Django, DRF, React and PostgreSQL.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mb-9"
          >
            <button
              onClick={() => onNavigate("projects")}
              className="inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-[12px] shadow-[0_10px_24px_rgba(225,6,19,0.28)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              View My Projects
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate("contact")}
              className="inline-flex items-center gap-2 border-2 border-[#111827] text-[#111827] hover:bg-[#111827] hover:text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-[12px] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Hire Me
            </button>
          </motion.div>

          {/* Social Icons + Available Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="flex flex-wrap items-center gap-5"
          >
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/Arushagit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 rounded-[12px] bg-[#F7F8FA] border border-gray-200 flex items-center justify-center text-[#111827] hover:bg-[#E10613] hover:border-[#E10613] hover:text-white transition-all duration-200 shadow-sm"
              >
                <Github size={17} />
              </a>
              <a
                href="https://www.linkedin.com/in/arushakanth-s-4187a02a5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-[12px] bg-[#F7F8FA] border border-gray-200 flex items-center justify-center text-[#111827] hover:bg-[#E10613] hover:border-[#E10613] hover:text-white transition-all duration-200 shadow-sm"
              >
                <Linkedin size={17} />
              </a>
              <a
                href="mailto:arushacse0210@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-[12px] bg-[#F7F8FA] border border-gray-200 flex items-center justify-center text-[#111827] hover:bg-[#E10613] hover:border-[#E10613] hover:text-white transition-all duration-200 shadow-sm"
              >
                <Mail size={17} />
              </a>
            </div>

            <div className="h-5 w-px bg-gray-200 hidden sm:block" />

            <div className="inline-flex items-center gap-2 bg-[#F7F8FA] border border-gray-200 px-3.5 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold text-[#374151] tracking-wide">
                Available for Full-Time &amp; Internships
              </span>
            </div>
          </motion.div>
        </div>

        {/* ════════════════════════════════
            RIGHT SIDE — Portrait + Red Geometric Shape + Script Tagline
        ════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="lg:col-span-5 relative flex flex-col items-center justify-center pt-6 lg:pt-0"
        >
          {/* Handwritten red script tagline at top right */}
          <div className="self-end mb-2 mr-2 sm:mr-6 relative z-20 flex flex-col items-end">
            <span className="font-script text-[#E10613] text-2xl sm:text-3xl font-bold -rotate-3 select-none leading-none">
              Building Reliable Backends
            </span>
            <svg
              width="120"
              height="16"
              viewBox="0 0 120 16"
              fill="none"
              className="mt-1 text-[#E10613]"
            >
              <path
                d="M4 11C34 3 82 2 116 9"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Rounded Red Geometric Backdrop + Portrait Container */}
          <div className="relative w-full max-w-[380px] aspect-[4/4.4] flex items-end justify-center">
            {/* Rounded crimson geometric shape */}
            <div
              className="absolute inset-x-4 bottom-0 top-10 bg-[#E10613] rounded-[28px] shadow-[0_24px_50px_rgba(225,6,19,0.22)]"
              style={{ transform: "rotate(-2deg)" }}
            />

            {/* Subtle dark navy corner accent block */}
            <div
              className="absolute -left-2 bottom-10 w-16 h-16 bg-[#0B1120] rounded-[12px] hidden sm:block shadow-lg"
            />

            {/* Portrait frame */}
            <div className="relative z-10 w-[86%] h-[92%] rounded-[22px] overflow-hidden border-4 border-white shadow-[0_20px_45px_rgba(15,23,42,0.16)] bg-[#0B1120]">
              <img
                src="/hero-banner.png"
                alt="Arushakanth S — Full Stack Developer"
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Floating mini badge */}
            <div className="absolute -right-2 sm:-right-4 bottom-8 z-20 bg-white rounded-[12px] px-4 py-2.5 shadow-[0_12px_30px_rgba(15,23,42,0.12)] border border-gray-100">
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                Stack Focus
              </p>
              <p className="text-xs font-extrabold text-[#111827]">
                Python · DRF · React
              </p>
            </div>
          </div>

          {/* Scroll Down indicator at bottom right */}
          <button
            onClick={() => onNavigate("skills")}
            className="mt-7 self-end inline-flex items-center gap-2 text-xs font-bold text-[#525866] hover:text-[#E10613] transition-colors cursor-pointer group"
          >
            <span className="tracking-widest uppercase text-[11px]">Scroll Down</span>
            <span className="w-7 h-7 rounded-full border border-gray-300 group-hover:border-[#E10613] flex items-center justify-center transition-colors">
              <ArrowDown size={13} className="animate-bounce" />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
