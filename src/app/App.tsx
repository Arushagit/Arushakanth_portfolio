import { useState, useEffect, useRef, CSSProperties } from "react";
import emailjs from "@emailjs/browser";
import { motion, useInView } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Download,
  ArrowUp,
  Layers,
  ChevronDown,
  Send,
  Code2,
  Cpu,
} from "lucide-react";

/* ─── Global styles injected once ─────────────────────────────── */
const GLOBAL_CSS = `
  html { scroll-behavior: smooth; }
  * { cursor: none !important; }
  ::-webkit-scrollbar { display: none; }
  body { scrollbar-width: none; }

  @keyframes marquee {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes float-a {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(-18px) rotate(4deg); }
  }
  @keyframes float-b {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50%       { transform: translateY(-12px) rotate(-4deg); }
  }
  @keyframes pulse-ring {
    0%, 100% { opacity: 0.15; transform: scale(1); }
    50%       { opacity: 0.3;  transform: scale(1.05); }
  }
  @keyframes gradient-shift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes blink {
    0%, 100% { opacity: 1; }
    50%       { opacity: 0; }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  .float-a { animation: float-a 4s ease-in-out infinite; }
  .float-b { animation: float-b 5.5s ease-in-out infinite; }
  .float-c { animation: float-a 3.5s ease-in-out infinite 1s; }
  .float-d { animation: float-b 6s ease-in-out infinite 0.5s; }
  .float-e { animation: float-a 4.5s ease-in-out infinite 1.5s; }
  .float-f { animation: float-b 5s ease-in-out infinite 0.8s; }

  .cursor-dot {
    position: fixed;
    pointer-events: none;
    border-radius: 50%;
    z-index: 9999;
    mix-blend-mode: screen;
    will-change: transform;
    transform: translate(-50%, -50%);
  }
  .cursor-ring {
    position: fixed;
    pointer-events: none;
    border-radius: 50%;
    z-index: 9998;
    will-change: transform;
    transform: translate(-50%, -50%);
    transition: width 0.2s ease, height 0.2s ease, opacity 0.2s ease;
  }
  .cursor-aura {
    position: fixed;
    pointer-events: none;
    border-radius: 50%;
    z-index: 9997;
    will-change: transform;
    transform: translate(-50%, -50%);
  }

  .glass-card {
    background: rgba(255,255,255,0.03);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 20px;
    transition: box-shadow 0.35s ease, border-color 0.35s ease, transform 0.25s ease;
  }
  .glass-card:hover {
    border-color: rgba(79,141,255,0.3);
    box-shadow: 0 0 40px rgba(79,141,255,0.15), 0 20px 60px rgba(0,0,0,0.4);
  }

  .glow-text {
    background: linear-gradient(135deg, #fff 0%, #c8d8ff 40%, #4F8DFF 80%, #00E5FF 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 4s linear infinite;
  }

  .neon-border {
    box-shadow: 0 0 8px rgba(79,141,255,0.5), inset 0 0 8px rgba(79,141,255,0.05);
  }

  .skill-card:hover .skill-bar-fill { animation: skill-fill 0.8s ease forwards; }

  input:focus, textarea:focus { outline: none; border-color: rgba(79,141,255,0.5) !important; box-shadow: 0 0 0 3px rgba(79,141,255,0.1); }
`;

/* ─── Data ─────────────────────────────────────────────────────── */
const SKILLS = [
  { name: "Python", icon: "🐍", color: "#4F8DFF", level: 90 },
  { name: "React", icon: "⚛️", color: "#00E5FF", level: 87 },
  { name: "Django", icon: "🟢", color: "#7A5FFF", level: 88 },
  { name: "DRF", icon: "🔗", color: "#4F8DFF", level: 84 },
  { name: "Node.js", icon: "🟩", color: "#00E5FF", level: 76 },
  { name: "MySQL", icon: "🗄️", color: "#7A5FFF", level: 82 },
  { name: "MongoDB", icon: "🍃", color: "#4F8DFF", level: 72 },
  { name: "Git", icon: "📁", color: "#00E5FF", level: 91 },
  { name: "Docker", icon: "🐳", color: "#4F8DFF", level: 66 },
  { name: "REST API", icon: "🔌", color: "#7A5FFF", level: 90 },
  { name: "JavaScript", icon: "⚡", color: "#00E5FF", level: 84 },
  { name: "HTML/CSS", icon: "🎨", color: "#4F8DFF", level: 93 },
  { name: "Bootstrap", icon: "🅱️", color: "#7A5FFF", level: 80 },
  { name: "Postman", icon: "📮", color: "#4F8DFF", level: 87 },
];

const PROJECTS = [
  {
    title: "Full Stack E-Commerce Platform",
    description:
      "A production-grade shopping experience with JWT auth, Stripe payments, real-time inventory, an admin dashboard, and a responsive React storefront.",
    tech: ["React", "Django REST", "JWT", "MySQL", "Stripe", "Redis"],
    color: "#4F8DFF",
    gradient: "linear-gradient(135deg, rgba(79,141,255,0.18) 0%, rgba(122,95,255,0.08) 100%)",
    emoji: "🛒",
  },
  {
    title: "College Management System",
    description:
      "Full-featured academic platform with role-based auth, CRUD ops for students & faculty, grade tracking, timetable management, and analytics dashboards.",
    tech: ["Python", "Django", "MySQL", "Bootstrap"],
    color: "#7A5FFF",
    gradient: "linear-gradient(135deg, rgba(122,95,255,0.18) 0%, rgba(0,229,255,0.06) 100%)",
    emoji: "🎓",
  },
];

const CERTS = [
  { title: "Python for Everybody", issuer: "Coursera", year: "2023", color: "#4F8DFF" },
  { title: "React — The Complete Guide", issuer: "Udemy", year: "2025", color: "#7A5FFF" },
  { title: "Django Web Framework", issuer: "Meta", year: "2026", color: "#00E5FF" },

];

const NAV_LINKS = ["home", "about", "skills", "experience", "projects", "contact"] as const;

const FLOAT_ICONS: { emoji: string; label: string; cls: string; pos: CSSProperties }[] = [
  { emoji: "🐍", label: "Python", cls: "float-a", pos: { top: "18%", left: "6%" } },
  { emoji: "⚛️", label: "React", cls: "float-b", pos: { top: "22%", right: "6%" } },
  { emoji: "🟢", label: "Django", cls: "float-c", pos: { bottom: "28%", left: "5%" } },
  { emoji: "🗄️", label: "MySQL", cls: "float-d", pos: { bottom: "24%", right: "5%" } },
  { emoji: "🤖", label: "AI/ML", cls: "float-e", pos: { top: "12%", left: "30%" } },
  { emoji: "🐳", label: "Docker", cls: "float-f", pos: { bottom: "18%", right: "28%" } },
];

/* ─── Hooks ─────────────────────────────────────────────────────── */
function useTypewriter(words: string[], speed = 80) {
  const [display, setDisplay] = useState("");
  const [wIdx, setWIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = words[wIdx];
    const t = setTimeout(() => {
      if (!del) {
        setDisplay(word.slice(0, display.length + 1));
        if (display.length + 1 === word.length) setTimeout(() => setDel(true), 1600);
      } else {
        setDisplay(display.slice(0, -1));
        if (display.length === 0) {
          setDel(false);
          setWIdx((wIdx + 1) % words.length);
        }
      }
    }, del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [display, del, wIdx, words, speed]);

  return display;
}


/* ─── Sub-components ────────────────────────────────────────────── */

function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Raw mouse position (updated instantly)
    const mouse = { x: -200, y: -200 };
    // Smoothed positions for ring and aura
    const ring = { x: -200, y: -200 };
    const aura = { x: -200, y: -200 };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove);

    let raf: number;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const tick = () => {
      // Dot snaps instantly via transform
      if (dotRef.current) {
        dotRef.current.style.left = mouse.x + "px";
        dotRef.current.style.top = mouse.y + "px";
      }

      // Ring follows with smooth lerp (factor 0.18 ≈ silky lag)
      ring.x = lerp(ring.x, mouse.x, 0.18);
      ring.y = lerp(ring.y, mouse.y, 0.18);
      if (ringRef.current) {
        ringRef.current.style.left = ring.x + "px";
        ringRef.current.style.top = ring.y + "px";
      }

      // Aura follows even more lazily (factor 0.08)
      aura.x = lerp(aura.x, mouse.x, 0.08);
      aura.y = lerp(aura.y, mouse.y, 0.08);
      if (auraRef.current) {
        auraRef.current.style.left = aura.x + "px";
        auraRef.current.style.top = aura.y + "px";
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Dot — snaps to cursor instantly */}
      <div
        ref={dotRef}
        className="cursor-dot"
        style={{ width: 10, height: 10, background: "#4F8DFF", boxShadow: "0 0 12px #4F8DFF, 0 0 24px rgba(79,141,255,0.6)" }}
      />

      {/* Ring — smooth lerp follow */}
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{
          width: 38, height: 38,
          border: "1.5px solid rgba(79,141,255,0.55)",
          boxShadow: "0 0 14px rgba(79,141,255,0.2)",
        }}
      />

      {/* Aura — lazily trailing glow */}
      <div
        ref={auraRef}
        className="cursor-aura"
        style={{
          width: 130, height: 130,
          background: "radial-gradient(circle, rgba(79,141,255,0.1) 0%, rgba(122,95,255,0.04) 50%, transparent 70%)",
        }}
      />
    </>
  );
}

function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);

    const COLORS = ["#4F8DFF", "#7A5FFF", "#00E5FF"];
    const pts = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.4,
      c: COLORS[Math.floor(Math.random() * 3)],
      o: Math.random() * 0.5 + 0.2,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c + Math.round(p.o * 255).toString(16).padStart(2, "0");
        ctx.fill();
        pts.forEach(q => {
          const dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(79,141,255,${0.08 * (1 - d / 110)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 z-0" />;
}

function GridBg() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(79,141,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(79,141,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 70% 55% at 50% 50%, transparent 0%, #050505 100%)" }}
      />
    </div>
  );
}

function FloatingTechIcon({ emoji, label, cls, pos }: (typeof FLOAT_ICONS)[0]) {
  return (
    <div className={`absolute flex flex-col items-center gap-1 select-none pointer-events-none ${cls}`} style={pos}>
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
        style={{
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 0 20px rgba(79,141,255,0.25)",
        }}
      >
        {emoji}
      </div>
      <span className="text-[10px] font-mono" style={{ color: "rgba(168,168,168,0.6)" }}>{label}</span>
    </div>
  );
}

function SectionLabel({ n, text, color = "#4F8DFF" }: { n: string; text: string; color?: string }) {
  return (
    <span className="text-xs font-mono tracking-[0.3em] uppercase" style={{ color }}>
      {n} — {text}
    </span>
  );
}

function RevealUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 56, filter: "blur(6px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function GlassCard({
  children,
  className = "",
  glowColor = "#4F8DFF",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: CSSProperties;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: y * 8, y: -x * 8 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: "spring", stiffness: 280, damping: 28 }}
      className={`glass-card ${className}`}
      style={{ transformStyle: "preserve-3d", ...style }}
      whileHover={{
        boxShadow: `0 0 50px ${glowColor}30, 0 20px 60px rgba(0,0,0,0.5)`,
        borderColor: `${glowColor}40`,
      }}
    >
      {children}
    </motion.div>
  );
}

function CounterCard({ target, suffix, label, icon, color }: { target: number; suffix: string; label: string; icon: string; color: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let v = 0;
    const step = target / (1800 / 16);
    const t = setInterval(() => {
      v = Math.min(v + step, target);
      setCount(Math.floor(v));
      if (v >= target) clearInterval(t);
    }, 16);
    return () => clearInterval(t);
  }, [inView, target]);

  return (
    <GlassCard glowColor={color} className="p-10 text-center" style={{ flex: 1 }}>
      <div className="text-5xl mb-4">{icon}</div>
      <div
        ref={ref}
        className="text-7xl font-black mb-3"
        style={{ fontFamily: "'Exo 2', sans-serif", color }}
      >
        {count}{suffix}
      </div>
      <div className="text-sm tracking-wider" style={{ color: "#A8A8A8" }}>{label}</div>
    </GlassCard>
  );
}

/* ─── SECTIONS ──────────────────────────────────────────────────── */

function Nav({ scrolled, scrollTo }: { scrolled: boolean; scrollTo: (id: string) => void }) {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
      <div
        className={`mx-auto max-w-7xl flex items-center justify-between px-6 transition-all duration-500 ${scrolled
          ? "rounded-2xl py-3"
          : "py-0"
          }`}
        style={scrolled ? { background: "rgba(5,5,5,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.06)" } : {}}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-black text-xl tracking-wider select-none"
          style={{ fontFamily: "'Exo 2', sans-serif" }}
        >
          <span className="text-white">ARUSHA</span>
          <span style={{ color: "#4F8DFF" }}>KANTH</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link, i) => (
            <motion.button
              key={link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => scrollTo(link)}
              className="text-sm capitalize tracking-wide transition-colors duration-200 hover:text-white"
              style={{ color: "#A8A8A8" }}
            >
              {link}
            </motion.button>
          ))}
        </div>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => scrollTo("contact")}
          className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #4F8DFF, #7A5FFF)", boxShadow: "0 0 20px rgba(79,141,255,0.35)" }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(79,141,255,0.55)" }}
          whileTap={{ scale: 0.97 }}
        >
          Hire Me
        </motion.button>
      </div>
    </nav>
  );
}

function HeroSection({ typed, scrollTo }: { typed: string; scrollTo: (id: string) => void }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleCanvas />
      <GridBg />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #4F8DFF, transparent)", animation: "pulse-ring 4s ease-in-out infinite" }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #7A5FFF, transparent)", animation: "pulse-ring 5s ease-in-out infinite 1s" }} />
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #00E5FF, transparent)", animation: "pulse-ring 6s ease-in-out infinite 2s" }} />

      {/* Floating tech icons */}
      {FLOAT_ICONS.map(f => <FloatingTechIcon key={f.label} {...f} />)}

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono tracking-[0.25em] uppercase mb-8"
            style={{ borderColor: "rgba(79,141,255,0.3)", color: "#4F8DFF", background: "rgba(79,141,255,0.07)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Available for Work
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-black leading-[0.9] mb-6 tracking-tight glow-text"
            style={{
              fontFamily: "'Exo 2', sans-serif",
              fontSize: "clamp(3rem, 8vw, 6.5rem)",
            }}
          >
            ARUSHAKANTH
          </motion.h1>

          {/* Typed role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="flex items-center justify-center gap-3 mb-8 h-12"
          >
            <span className="font-mono text-2xl md:text-3xl" style={{ color: "#4F8DFF" }}>&gt;</span>
            <span className="font-mono text-xl md:text-2xl font-light" style={{ color: "#00E5FF" }}>{typed}</span>
            <span className="font-mono text-2xl md:text-3xl" style={{ color: "#4F8DFF", animation: "blink 1s step-end infinite" }}>_</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg max-w-xl mb-12 leading-relaxed mx-auto"
            style={{ color: "#A8A8A8" }}
          >
            Building scalable digital experiences with Python, Django, React and AI.
            Transforming complex problems into elegant, performant solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              onClick={() => scrollTo("projects")}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #4F8DFF, #7A5FFF)", boxShadow: "0 0 35px rgba(79,141,255,0.45)" }}
            >
              <Layers size={18} />
              Explore Projects
            </motion.button>

            <motion.a
              href="/Arushakanth_S_Resume.pdf"
              download="Arushakanth_S_Resume.pdf"
              whileHover={{ scale: 1.06, borderColor: "#4F8DFF" }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold border"
              style={{ borderColor: "rgba(255,255,255,0.15)", color: "#A8A8A8", background: "rgba(255,255,255,0.04)", textDecoration: "none" }}
            >
              <Download size={18} />
              Download Resume
            </motion.a>

            <motion.button
              onClick={() => scrollTo("contact")}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold border"
              style={{ borderColor: "rgba(0,229,255,0.3)", color: "#00E5FF", background: "rgba(0,229,255,0.05)" }}
            >
              <Mail size={18} />
              Contact Me
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }} style={{ color: "#4F8DFF" }}>
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function AboutSection() {
  const timelineItems = [
    { year: "2021–2023", title: "Diploma in Computer Science", icon: "🎓", color: "#4F8DFF" },
    { year: "2023–2027", title: "B.E Computer Science Engineering", icon: "🏛️", color: "#7A5FFF" },
    { year: "2025–2026", title: "Full Stack Developer Internship", icon: "💼", color: "#00E5FF" },
  ];

  return (
    <section id="about" className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, #4F8DFF30, transparent)" }} />
      </div>

      <div className="max-w-7xl mx-auto">
        <RevealUp className="text-center mb-24">
          <SectionLabel n="01" text="About" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Who I Am</h2>
        </RevealUp>

        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Left – avatar + counters */}
          <RevealUp delay={0.1}>
            <div className="relative flex flex-col items-center gap-16">
              {/* Profile photo */}
              <div className="relative">
                {/* Glow backdrop */}
                <div
                  className="absolute inset-0 rounded-[2rem] blur-2xl opacity-50 pointer-events-none"
                  style={{ background: "linear-gradient(135deg, rgba(79,141,255,0.4), rgba(122,95,255,0.4))" }}
                />

                {/* Photo frame */}
                <div
                  className="relative w-72 h-96 rounded-[2rem] overflow-hidden"
                  style={{
                    border: "2px solid rgba(79,141,255,0.4)",
                    boxShadow: "0 0 50px rgba(79,141,255,0.3), 0 0 100px rgba(122,95,255,0.12), 0 20px 60px rgba(0,0,0,0.6)",
                  }}
                >
                  <img
                    src="/hero-banner.png"
                    alt="Arushakanth S"
                    className="w-full h-full object-cover object-top"
                    style={{ filter: "brightness(1.05) contrast(1.05)" }}
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
                    style={{ background: "linear-gradient(transparent, rgba(5,5,5,0.45))" }}
                  />
                </div>

                {/* Pulse rings */}
                <div className="absolute -inset-4 rounded-[2.5rem] pointer-events-none" style={{ border: "1px solid rgba(79,141,255,0.15)", animation: "pulse-ring 3s ease-in-out infinite" }} />
                <div className="absolute -inset-8 rounded-[3rem] pointer-events-none" style={{ border: "1px solid rgba(122,95,255,0.08)", animation: "pulse-ring 4s ease-in-out infinite 1s" }} />

                {/* Orbiting dots */}
                {["#4F8DFF", "#7A5FFF", "#00E5FF"].map((c, i) => (
                  <div
                    key={c}
                    className="absolute w-8 h-8 rounded-full border flex items-center justify-center text-sm"
                    style={{
                      borderColor: `${c}40`,
                      background: `${c}10`,
                      boxShadow: `0 0 16px ${c}40`,
                      top: `${[-18, 50, 90][i]}%`,
                      left: `${[-18, 92, -18][i]}%`,
                      animation: `float-${["a", "b", "c"][i]} ${[3, 4.5, 3.8][i]}s ease-in-out infinite`,
                    }}
                  >
                    {["⚡", "🔮", "✨"][i]}
                  </div>
                ))}
              </div>

              {/* Mini stat cards */}
              <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
                {[
                  { v: "50+", l: "Problems", c: "#4F8DFF" },
                  { v: "3+", l: "Projects", c: "#7A5FFF" },

                ].map(({ v, l, c }) => (
                  <div
                    key={l}
                    className="text-center py-4 rounded-2xl"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
                  >
                    <div className="text-2xl font-black" style={{ fontFamily: "'Exo 2', sans-serif", color: c }}>{v}</div>
                    <div className="text-[10px] font-mono mt-1" style={{ color: "#A8A8A8" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </RevealUp>

          {/* Right – bio + timeline */}
          <RevealUp delay={0.2}>
            <div className="space-y-8">
              <p className="text-lg leading-relaxed" style={{ color: "#A8A8A8" }}>
                I'm a passionate Software Engineer with expertise in full-stack development, REST API design,
                and AI integration. I craft scalable, performant digital experiences that merge elegant design
                with robust engineering — transforming ambitious ideas into production-ready systems.
              </p>
              <p className="leading-relaxed" style={{ color: "#A8A8A8" }}>
                My stack spans Python, Django, React, Node.js, and cloud infrastructure. I'm obsessed with
                clean code, great developer experience, and shipping products that genuinely delight users.
              </p>

              {/* Timeline */}
              <div className="space-y-5 mt-6">
                <h3 className="text-xs font-mono tracking-[0.25em] uppercase" style={{ color: "rgba(255,255,255,0.3)" }}>— Timeline</h3>
                {timelineItems.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.14 }}
                    className="flex items-start gap-4 pl-5 relative"
                  >
                    <div className="absolute left-0 top-1 bottom-0 w-px opacity-25" style={{ background: item.color }} />
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                      style={{ background: `${item.color}18`, border: `1px solid ${item.color}40` }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-mono mb-0.5" style={{ color: item.color }}>{item.year}</div>
                      <div className="font-medium text-sm" style={{ color: "rgba(255,255,255,0.85)" }}>{item.title}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealUp>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl opacity-10"
          style={{ background: "radial-gradient(circle, #7A5FFF, transparent)" }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealUp className="text-center mb-24">
          <SectionLabel n="02" text="Skills" color="#7A5FFF" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Tech Arsenal</h2>
        </RevealUp>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {SKILLS.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.12, y: -6 }}
              className="flex flex-col items-center gap-3 p-4 rounded-2xl border border-white/[0.07] transition-all duration-300 group"
              style={{ background: "rgba(255,255,255,0.025)" }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = `${s.color}50`;
                el.style.boxShadow = `0 0 24px ${s.color}30, 0 8px 32px rgba(0,0,0,0.4)`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement;
                el.style.borderColor = "";
                el.style.boxShadow = "";
              }}
            >
              <span className="text-3xl">{s.icon}</span>
              <span className="text-[11px] font-medium text-center leading-tight" style={{ color: "rgba(255,255,255,0.65)" }}>{s.name}</span>
              <div className="w-full h-[2px] rounded-full" style={{ background: "rgba(255,255,255,0.07)" }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: i * 0.04, ease: "easeOut" }}
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${s.color}, ${s.color}99)` }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Infinite marquee */}
        <div className="mt-20 overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, black 10%, black 90%, transparent)" }}>
          <div className="flex gap-6" style={{ animation: "marquee 24s linear infinite", width: "max-content" }}>
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap flex-shrink-0"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
              >
                <span className="text-base">{s.icon}</span>
                <span className="text-sm font-mono" style={{ color: "#A8A8A8" }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="relative py-36 px-6">
      <div className="max-w-4xl mx-auto">
        <RevealUp className="text-center mb-24">
          <SectionLabel n="03" text="Experience" color="#00E5FF" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Work Journey</h2>
        </RevealUp>

        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute left-8 top-0 w-px origin-top"
            style={{ background: "linear-gradient(to bottom, #4F8DFF, #7A5FFF, transparent)" }}
          />

          {/* Experience card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="pl-20 pb-12"
          >
            {/* Node dot */}
            <div
              className="absolute left-5 top-3 w-7 h-7 rounded-full z-10 flex items-center justify-center"
              style={{ border: "2px solid #4F8DFF", background: "#050505", boxShadow: "0 0 16px rgba(79,141,255,0.5)" }}
            >
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#4F8DFF" }} />
            </div>

            <GlassCard className="p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Cpu size={16} style={{ color: "#4F8DFF" }} />
                    <h3 className="text-xl font-bold" style={{ fontFamily: "'Exo 2', sans-serif" }}>Full Stack Developer Intern</h3>
                  </div>
                  <p className="font-medium text-sm" style={{ color: "#4F8DFF" }}>Tech Startup — Remote</p>
                </div>
                <span
                  className="text-xs font-mono px-3 py-1.5 rounded-full"
                  style={{ background: "rgba(79,141,255,0.1)", border: "1px solid rgba(79,141,255,0.25)", color: "#A8A8A8" }}
                >
                  2025 — 2026
                </span>
              </div>

              <p className="text-sm leading-relaxed mb-6" style={{ color: "#A8A8A8" }}>
                Developed and maintained scalable REST APIs using Django and DRF, collaborated in Agile sprints,
                performed API testing and documentation with Postman, and managed version control workflows
                with GitHub across a distributed engineering team.
              </p>

              <div className="flex flex-wrap gap-2">
                {["Django", "DRF", "REST APIs", "GitHub", "Postman", "Agile Development", "JavaScript"].map(t => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full font-mono"
                    style={{ background: "rgba(79,141,255,0.08)", border: "1px solid rgba(79,141,255,0.25)", color: "#4F8DFF" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Future CTA */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="pl-20"
          >
            <div className="absolute left-5 top-[calc(100%-3.5rem)] w-7 h-7 rounded-full z-10 flex items-center justify-center"
              style={{ border: "2px dashed rgba(79,141,255,0.3)", background: "#050505" }}>
              <div className="w-2 h-2 rounded-full" style={{ background: "rgba(79,141,255,0.4)" }} />
            </div>
            <GlassCard className="p-8 text-center" style={{ borderStyle: "dashed" }}>
              <p className="text-sm font-mono" style={{ color: "#A8A8A8" }}>— Your company could be next —</p>
              <p className="text-lg font-semibold mt-1" style={{ color: "#4F8DFF" }}>Open to exciting opportunities</p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative py-36">
      <div className="px-6 mb-20">
        <RevealUp className="text-center">
          <SectionLabel n="04" text="Projects" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Featured Work</h2>
          <p className="mt-4 text-sm" style={{ color: "#A8A8A8" }}>Scroll horizontally to explore →</p>
        </RevealUp>
      </div>

      {/* Horizontal scroll track */}
      <div
        className="overflow-x-auto pb-10 px-6"
        style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
      >
        <div className="flex gap-8" style={{ width: "max-content", paddingRight: "6rem" }}>
          {PROJECTS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 48, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              style={{ scrollSnapAlign: "start" }}
            >
              <GlassCard
                glowColor={p.color}
                className="p-8 flex flex-col"
                style={{ width: "420px", minHeight: "420px" }}
              >
                {/* Icon */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-6"
                  style={{ background: p.gradient }}
                >
                  {p.emoji}
                </div>

                {/* Number badge */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold pr-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>{p.title}</h3>
                  <span className="text-xs font-mono shrink-0" style={{ color: p.color }}>0{i + 1}</span>
                </div>

                <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "#A8A8A8" }}>{p.description}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {p.tech.map(t => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full font-mono"
                      style={{ background: `${p.color}12`, border: `1px solid ${p.color}35`, color: p.color }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-auto">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1 py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2"
                    style={{ background: `linear-gradient(135deg, ${p.color}, #7A5FFF)` }}
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-4 py-3 rounded-xl text-sm border flex items-center gap-2"
                    style={{ borderColor: "rgba(255,255,255,0.12)", color: "#A8A8A8", background: "rgba(255,255,255,0.04)" }}
                  >
                    <Github size={14} />
                    Code
                  </motion.button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  return (
    <section className="relative py-36 px-6">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-3xl opacity-10"
          style={{ background: "linear-gradient(90deg, #4F8DFF, #7A5FFF, #00E5FF)" }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <RevealUp className="text-center mb-20">
          <SectionLabel n="05" text="Achievements" color="#7A5FFF" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>By the Numbers</h2>
        </RevealUp>

        <div className="flex flex-col md:flex-row gap-8">
          <CounterCard target={50} suffix="+" label="Coding Problems Solved" icon="💡" color="#4F8DFF" />
          <CounterCard target={2} suffix="+" label="Live Projects Deployed" icon="🚀" color="#7A5FFF" />

        </div>
      </div>
    </section>
  );
}

function CertificatesSection() {
  return (
    <section className="relative py-36 px-6">
      <div className="max-w-6xl mx-auto">
        <RevealUp className="text-center mb-20">
          <SectionLabel n="06" text="Certificates" color="#00E5FF" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Credentials</h2>
        </RevealUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTS.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, rotateY: -20, scale: 0.9 }}
              whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            >
              <GlassCard glowColor={c.color} className="p-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-xl"
                  style={{ background: `${c.color}18`, border: `1px solid ${c.color}35` }}>
                  🏅
                </div>
                <h4 className="text-sm font-semibold leading-snug mb-2" style={{ color: "rgba(255,255,255,0.9)" }}>{c.title}</h4>
                <p className="text-xs font-mono" style={{ color: c.color }}>{c.issuer}</p>
                <p className="text-xs font-mono mt-1" style={{ color: "#A8A8A8" }}>{c.year}</p>
                <div
                  className="mt-4 h-px w-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${c.color}60, transparent)` }}
                />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── EmailJS credentials ─────────────────────────────────────────
// Replace these three values with your own from https://www.emailjs.com/
const EMAILJS_SERVICE_ID = "service_h29tmup";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_eqvghhe";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY = "8UPqbwjQRY7d8fCtW";   // e.g. "aBcDeFgHiJkLmNoP"
// ────────────────────────────────────────────────────────────────

function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message,
          reply_to: form.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full blur-3xl opacity-[0.07]"
          style={{ background: "radial-gradient(circle, #4F8DFF, #7A5FFF, transparent)" }} />
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        <RevealUp className="text-center mb-16">
          <SectionLabel n="07" text="Contact" />
          <h2 className="text-5xl md:text-6xl font-black mt-4" style={{ fontFamily: "'Exo 2', sans-serif" }}>Let's Connect</h2>
          <p className="mt-4 text-sm" style={{ color: "#A8A8A8" }}>Ready to build something extraordinary together?</p>
        </RevealUp>

        <RevealUp delay={0.15}>
          <GlassCard className="p-10">
            <form ref={formRef} onSubmit={submit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { key: "name", label: "Name", type: "text", ph: "Arushakanth" },
                  { key: "email", label: "Email", type: "email", ph: "hello@example.com" },
                ].map(({ key, label, type, ph }) => (
                  <div key={key}>
                    <label className="block text-[10px] font-mono tracking-[0.2em] uppercase mb-2" style={{ color: "#A8A8A8" }}>{label}</label>
                    <input
                      type={type}
                      placeholder={ph}
                      value={form[key as keyof typeof form]}
                      onChange={e => setForm({ ...form, [key]: e.target.value })}
                      className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-200"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.2em] uppercase mb-2" style={{ color: "#A8A8A8" }}>Subject</label>
                <input
                  type="text"
                  placeholder="Project collaboration, job opportunity..."
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-[0.2em] uppercase mb-2" style={{ color: "#A8A8A8" }}>Message</label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 transition-all duration-200 resize-none"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)" }}
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={status !== "sending" ? { scale: 1.02, boxShadow: "0 0 50px rgba(79,141,255,0.55)" } : {}}
                whileTap={status !== "sending" ? { scale: 0.98 } : {}}
                className="w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300"
                style={{
                  background:
                    status === "sent" ? "linear-gradient(135deg, #00C853, #00E676)" :
                      status === "error" ? "linear-gradient(135deg, #FF4444, #FF6B6B)" :
                        "linear-gradient(135deg, #4F8DFF, #7A5FFF)",
                  boxShadow:
                    status === "sent" ? "0 0 30px rgba(0,200,83,0.4)" :
                      status === "error" ? "0 0 30px rgba(255,68,68,0.4)" :
                        "0 0 30px rgba(79,141,255,0.35)",
                  opacity: status === "sending" ? 0.75 : 1,
                  cursor: status === "sending" ? "not-allowed" : "pointer",
                }}
              >
                {status === "sending" && (
                  <>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                      style={{ animation: "spin-slow 0.8s linear infinite" }}>
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                    Sending…
                  </>
                )}
                {status === "sent" && <>✓ Message Sent!</>}
                {status === "error" && <>✗ Failed — Try Again</>}
                {status === "idle" && <><Send size={16} /> Send Message</>}
              </motion.button>

              {status === "error" && (
                <p className="text-center text-xs font-mono mt-2" style={{ color: "#FF6B6B" }}>
                  Something went wrong. Please email me directly at{" "}
                  <a href="mailto:arushacse0210@gmail.com" style={{ color: "#4F8DFF", textDecoration: "underline" }}>
                    arushacse0210@gmail.com
                  </a>
                </p>
              )}
            </form>

            {/* Social links */}
            <div className="flex justify-center gap-5 mt-10 pt-8" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              {[
                { Icon: Github, label: "GitHub", href: "https://github.com/Arushagit", color: "#A8A8A8" },
                { Icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/arushakanth-s-4187a02a5/", color: "#4F8DFF" },
                { Icon: Mail, label: "Email", href: "mailto:arushacse0210@gmail.com", color: "#7A5FFF" },
                { Icon: Phone, label: "Phone", href: "https://web.whatsapp.com/send?phone=+916383298734&text=Hello%2C%20I'm%20interested%20in%20working%20with%20you.", color: "#00E5FF" },
              ].map(({ Icon, label, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.25, y: -4 }}
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-colors duration-200"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#A8A8A8" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = color; (e.currentTarget as HTMLElement).style.borderColor = `${color}40`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = "#A8A8A8"; (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                  title={label}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </GlassCard>
        </RevealUp>
      </div>
    </section>
  );
}

function Footer({ scrollToTop }: { scrollToTop: () => void }) {
  return (
    <footer className="relative py-14 px-6" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      {/* Wave */}
      <div className="absolute -top-px left-0 right-0">
        <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="w-full h-10" fill="none">
          <path d="M0 20 C240 40 480 0 720 20 C960 40 1200 0 1440 20" stroke="rgba(79,141,255,0.15)" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="font-black text-lg tracking-wider" style={{ fontFamily: "'Exo 2', sans-serif" }}>
          <span className="text-white">ARUSHA</span>
          <span style={{ color: "#4F8DFF" }}>AK</span>
        </div>

        <p className="text-xs font-mono text-center" style={{ color: "rgba(255,255,255,0.25)" }}>
          © 2024 Arushakanth S &nbsp;·&nbsp; Crafted with passion &amp; clean code
        </p>

        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.15, y: -3, boxShadow: "0 0 20px rgba(79,141,255,0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", color: "#A8A8A8" }}
        >
          <ArrowUp size={16} />
        </motion.button>
      </div>
    </footer>
  );
}


/* ─── App ───────────────────────────────────────────────────────── */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const typed = useTypewriter(["Software Engineer", "Full Stack Developer", "AI Engineer", "Problem Solver"]);

  /* Inject global CSS once */
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    document.documentElement.classList.add("dark");
    return () => { document.head.removeChild(el); };
  }, []);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div
      className="relative bg-background text-foreground overflow-x-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <CustomCursor />
      <Nav scrolled={scrolled} scrollTo={scrollTo} />
      <HeroSection typed={typed} scrollTo={scrollTo} />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <AchievementsSection />
      <CertificatesSection />
      <ContactSection />
      <Footer scrollToTop={scrollToTop} />
    </div>
  );
}
