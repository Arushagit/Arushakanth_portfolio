import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import {
  Github,
  ExternalLink,
  X,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  Terminal,
  Smartphone,
  Table2,
  Radio,
} from "lucide-react";

type MockupType = "booking" | "restro" | "api" | "tracking";

type Project = {
  id: number;
  title: string;
  subtitle: string;
  year: string;
  mockup: MockupType;
  tags: string[];
  summary: string;
  highlights: string[];
  github?: string;
  demo?: string;
};

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Home Service Booking Platform",
    subtitle:
      "Urban Company-style on-demand app with mobile client flow, provider matching & payment webhooks.",
    year: "2026",
    mockup: "booking",
    tags: ["Django", "DRF", "Redis", "Celery", "Razorpay"],
    summary:
      "Urban Company-style on-demand booking platform for electricians, AC/fridge mechanics, and plumbers with Client, Provider, and Admin roles (JWT + refresh tokens).",
    highlights: [
      "Dynamic form schemas via PostgreSQL JSONB for flexible service-type metadata.",
      "Single-layer booking state machine with real-time status & provider location via Django Channels WebSockets.",
      "Google Maps radius-based provider matching with arrival OTP verification.",
      "Razorpay (UPI/cards) with server-side signature verification and idempotent webhooks.",
    ],
    github: "https://github.com/Arushagit/hsbackend",
    demo: "https://https://github.com/Arushagit/hsfrontend",
  },
  {
    id: 2,
    title: "Restro Management System",
    subtitle:
      "Restaurant order & table management portal with live KOT workflow, menu inventory, and billing.",
    year: "2026",
    mockup: "restro",
    tags: ["Django", "MySQL", "Bootstrap"],
    summary:
      "Restaurant order and table management portal with REST endpoints handling live dine-in/takeaway orders, menu inventory, billing, and role-based login (Admin, Chef, Waiter).",
    highlights: [
      "Normalized 5-table MySQL schema (Users, Tables, MenuItems, Orders, OrderItems) with foreign key constraints for transactional integrity.",
      "Role-based permissions separating Admin, Chef, and Waiter workflows across kitchen and billing views.",
      "Responsive Bootstrap UI that cut manual KOT and order entry time by 50%.",
    ],
    github: "https://github.com/Arushagit/restroapp",
    demo: "https://restroapp-y2gi.onrender.com",
  },
 
  {
    id: 4,
    title: "Live Chat & Tracking",
    subtitle:
      "Real-time WebSocket provider tracking map, arrival OTP verification & instant client updates.",
    year: "2026",
    mockup: "tracking",
    tags: ["Django Channels", "Google Maps"],
    summary:
      "Real-time location streaming and bidirectional WebSocket communication layer built with Django Channels, Redis pub/sub, and Google Maps API.",
    highlights: [
      "Low-latency WebSocket rooms broadcasting live provider coordinates to active bookings.",
      "Google Maps radius-based matching to assign nearest available technicians.",
      "Secure arrival OTP handshake before job execution starts.",
    ],
    github: "https://github.com/Arushagit",
    demo: "https://arushakanth-arushagits-projects.vercel.app",
  },
];

/* ── Dark UI Mockup Thumbnails ── */
function ProjectMockup({ type }: { type: MockupType }) {
  if (type === "booking") {
    return (
      <div className="h-52 bg-[#0B1120] p-4 relative overflow-hidden flex items-center justify-center gap-3">
        {/* Web dashboard panel */}
        <div className="w-[64%] h-full bg-[#111827] rounded-[10px] border border-white/10 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#E10613]" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
              Razorpay Verified
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 my-2">
            <div className="bg-white/5 rounded-lg p-2">
              <p className="text-[8px] text-gray-400">Active Jobs</p>
              <p className="text-xs font-extrabold text-white">48</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <p className="text-[8px] text-gray-400">Providers</p>
              <p className="text-xs font-extrabold text-[#E10613]">19 Live</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 bg-white/10 rounded" />
            <div className="h-2 w-3/5 bg-[#E10613]/40 rounded" />
          </div>
        </div>

        {/* Phone mockup */}
        <div className="w-[30%] h-[92%] bg-[#1E293B] rounded-[12px] border border-white/15 p-2.5 flex flex-col justify-between shadow-xl">
          <div className="flex items-center justify-between">
            <Smartphone size={11} className="text-[#E10613]" />
            <span className="text-[8px] text-gray-300 font-bold">OTP 4829</span>
          </div>
          <div className="bg-[#0B1120] rounded-lg p-2 space-y-1">
            <p className="text-[8px] text-gray-400">AC Repair</p>
            <p className="text-[10px] font-bold text-white">Arriving 6m</p>
          </div>
          <div className="bg-[#E10613] text-white text-[8px] font-bold text-center py-1 rounded">
            Track Live
          </div>
        </div>
      </div>
    );
  }

  if (type === "restro") {
    return (
      <div className="h-52 bg-[#0B1120] p-4 relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Table2 size={14} className="text-[#E10613]" />
            <span className="text-[11px] font-bold text-white">
              RestroFlow Kitchen Orders
            </span>
          </div>
          <span className="text-[9px] font-bold bg-[#E10613]/20 text-[#E10613] px-2 py-0.5 rounded-full">
            Live KOT
          </span>
        </div>

        {/* Order rows */}
        <div className="space-y-2 my-2">
          {[
            { id: "#ORD-204", table: "Table 04", items: "3 Items · ₹640", status: "Preparing", cls: "text-amber-400" },
            { id: "#ORD-205", table: "Takeaway", items: "2 Items · ₹420", status: "Served", cls: "text-emerald-400" },
            { id: "#ORD-206", table: "Table 02", items: "4 Items · ₹980", status: "Pending", cls: "text-[#ff6b74]" },
          ].map((row) => (
            <div
              key={row.id}
              className="bg-white/5 rounded-lg px-3 py-2 flex items-center justify-between text-[10px]"
            >
              <span className="font-mono text-gray-400">{row.id}</span>
              <span className="font-bold text-white">{row.table}</span>
              <span className="text-gray-400">{row.items}</span>
              <span className={`font-bold ${row.cls}`}>{row.status}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[9px] text-gray-400">
          <span>5-Table MySQL Schema</span>
          <span className="text-white font-semibold">KOT · Billing · RBAC</span>
        </div>
      </div>
    );
  }

  if (type === "api") {
    return (
      <div className="h-52 bg-[#0B1120] p-4 relative overflow-hidden flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <Terminal size={14} className="text-[#E10613]" />
            <span className="text-[11px] font-bold text-white">
              Postman QA Runner
            </span>
          </div>
          <span className="text-[9px] font-bold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full">
            200 OK · 42ms
          </span>
        </div>

        <div className="bg-[#111827] rounded-lg p-3 border border-white/10 space-y-2 font-mono text-[10px]">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded text-[9px] font-bold">
              GET
            </span>
            <span className="text-gray-200 truncate">/api/v1/mobile/feed/</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-[#E10613]/25 text-[#ff6b74] px-1.5 py-0.5 rounded text-[9px] font-bold">
              POST
            </span>
            <span className="text-gray-200 truncate">/api/v1/auth/jwt/verify/</span>
          </div>
          <div className="text-gray-400 text-[9px] pt-1 border-t border-white/5">
            &#123; &quot;status&quot;: &quot;success&quot;, &quot;tests_passed&quot;: &quot;18/18&quot; &#125;
          </div>
        </div>

        <div className="flex items-center gap-2 text-[9px] text-emerald-400 font-bold">
          <CheckCircle2 size={12} />
          <span>30% Faster Bug Detection Pre-QA</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-52 bg-[#0B1120] p-4 relative overflow-hidden flex flex-col justify-between">
      {/* Map grid lines */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(#94A3B8 1px, transparent 1px), linear-gradient(90deg, #94A3B8 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 bg-[#111827]/90 px-2.5 py-1 rounded-full border border-white/10">
          <Radio size={12} className="text-[#E10613] animate-pulse" />
          <span className="text-[10px] font-bold text-white">WS Live Stream</span>
        </div>
        <span className="text-[9px] font-bold bg-white/10 text-gray-200 px-2 py-0.5 rounded-full">
          2.1 km radius
        </span>
      </div>

      {/* Simulated route line & pins */}
      <div className="relative z-10 flex items-center justify-around my-3">
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-[#E10613] text-white flex items-center justify-center shadow-lg">
            <MapPin size={13} />
          </div>
          <span className="text-[8px] text-gray-300 mt-1 font-bold">Provider</span>
        </div>
        <div className="flex-1 mx-3 border-t-2 border-dashed border-[#E10613]" />
        <div className="flex flex-col items-center">
          <div className="w-7 h-7 rounded-full bg-white text-[#0B1120] flex items-center justify-center shadow-lg">
            <MapPin size={13} />
          </div>
          <span className="text-[8px] text-gray-300 mt-1 font-bold">Client</span>
        </div>
      </div>

      <div className="relative z-10 bg-[#111827]/90 rounded-lg px-3 py-2 border border-white/10 flex items-center justify-between text-[10px]">
        <span className="text-gray-300">Channels Room #BK-204</span>
        <span className="text-[#E10613] font-extrabold">ETA 5 mins</span>
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div
          className="absolute inset-0 bg-[#0B1120]/70 backdrop-blur-sm"
          onClick={onClose}
        />

        <motion.div
          className="relative z-10 bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-[16px] shadow-2xl"
          initial={{ scale: 0.94, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.94, y: 20, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
        >
          <div className="bg-[#0B1120] p-6 relative rounded-t-[16px]">
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-[#E10613] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
            <span className="text-[#E10613] text-[10px] font-extrabold tracking-[0.24em] uppercase mb-2 block">
              Case Study · {project.year}
            </span>
            <h3 className="font-black text-white text-xl sm:text-2xl leading-tight pr-10">
              {project.title}
            </h3>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-[#F7F8FA] border border-gray-200 text-[#111827] text-[11px] font-bold px-3 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-[#525866] text-sm leading-relaxed mb-6">
              {project.summary}
            </p>

            <div className="mb-7">
              <h4 className="font-extrabold text-[#111827] text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
                <span className="w-4 h-[2px] bg-[#E10613] rounded-full" />
                Technical Architecture &amp; Highlights
              </h4>
              <ul className="space-y-3">
                {project.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-xs sm:text-sm text-[#374151] leading-relaxed"
                  >
                    <span className="shrink-0 mt-1.5 w-2 h-2 bg-[#E10613] rounded-full" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-5 border-t border-gray-100">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0B1120] hover:bg-[#E10613] text-white font-bold text-xs px-5 py-3 rounded-[12px] transition-colors"
                >
                  <Github size={14} />
                  GitHub Repo
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#111827] text-[#111827] hover:bg-[#111827] hover:text-white font-bold text-xs px-5 py-3 rounded-[12px] transition-colors"
                >
                  <ExternalLink size={14} />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="py-20 sm:py-24 bg-[#F7F8FA] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block text-[11px] font-extrabold tracking-[0.24em] uppercase text-[#E10613] mb-2">
              MY PORTFOLIO
            </span>
            <h2 className="font-black text-[#111827] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Featured Projects
            </h2>
          </div>

          <a
            href="https://github.com/Arushagit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#111827] hover:text-[#E10613] transition-colors self-start sm:self-auto"
          >
            <span>View All on GitHub</span>
            <ArrowUpRight size={16} className="text-[#E10613]" />
          </a>
        </motion.div>

        {/* ── 4 Project Cards Grid ── */}
        <div className="grid md:grid-cols-2 gap-7">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-[12px] overflow-hidden shadow-[0_10px_30px_rgba(15,23,42,0.06)] border border-gray-100 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.1)] transition-all duration-300 cursor-pointer group flex flex-col"
            >
              {/* Dark UI Mockup Thumbnail */}
              <ProjectMockup type={project.mockup} />

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="bg-[#F7F8FA] border border-gray-200/80 text-[#374151] text-[10px] font-bold px-2.5 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-extrabold text-[#111827] text-lg sm:text-xl leading-snug mb-2 group-hover:text-[#E10613] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525866] leading-relaxed mb-5">
                    {project.subtitle}
                  </p>
                </div>

                {/* Bottom Action Row with Red Arrow Button */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-xs font-bold text-[#111827] group-hover:text-[#E10613] transition-colors">
                    Inspect Architecture
                  </span>
                  <span className="w-9 h-9 rounded-[10px] bg-[#E10613] text-white flex items-center justify-center shadow-[0_6px_16px_rgba(225,6,19,0.28)] group-hover:scale-105 transition-transform">
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
