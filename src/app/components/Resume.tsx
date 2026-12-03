import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Briefcase, GraduationCap, Award, Download } from "lucide-react";

const EXPERIENCE = {
  role: "Mobile Application Development Intern",
  company: "Akwad Technology",
  location: "Tamil Nadu, India",
  period: "2026",
  bullets: [
    "Built and integrated 5+ REST API endpoints in Django, accelerating mobile client data retrieval.",
    "Collaborated in a 4-person agile team on UI components and backend logic using Git/GitHub.",
    "Tested APIs in Postman prior to QA handoff, cutting bug-finding time by 30%.",
    "Participated in peer code reviews and authored technical onboarding docs for 2 new team members.",
  ],
};

const EDUCATION = [
  {
    year: "Expected 2027",
    degree: "B.E. Computer Science and Engineering",
    institution:
      "University College of Engineering, Trichy (BIT Campus), Anna University",
    grade: "CGPA: 8.0",
  },
  {
    year: "2024",
    degree: "Diploma in Computer Engineering",
    institution: "Alagappa Polytechnic College, Karaikudi",
    grade: "93.47%",
  },
];

const CERTS = [
  { name: "Google Cloud Data Analytics", issuer: "Google Skills", year: "2026" },
  {
    name: "Getting Started as a Full-Stack Web Developer",
    issuer: "LinkedIn Learning",
    year: "2024",
  },
  { name: "Python Programming", issuer: "Thrivee Technologies", year: "2023" },
];

export default function Resume() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="py-20 sm:py-24 bg-white scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="inline-block text-[11px] font-extrabold tracking-[0.24em] uppercase text-[#E10613] mb-2">
              EXPERIENCE &amp; CREDENTIALS
            </span>
            <h2 className="font-black text-[#111827] text-2xl sm:text-3xl lg:text-4xl tracking-tight">
              Experience &amp; Education
            </h2>
          </div>

          <a
            href="/Arushakanth_S_Fullstack_developer.pdf"
            download="Arushakanth_S_Fullstack_Developer.pdf"
            className="self-start sm:self-auto inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs px-5 py-3 rounded-full shadow-[0_8px_20px_rgba(225,6,19,0.25)] transition-all duration-200 hover:-translate-y-0.5"
          >
            <Download size={14} />
            Download Full Resume
          </a>
        </motion.div>

        {/* ── Experience + Education Grid ── */}
        <div className="grid lg:grid-cols-12 gap-7 mb-10">
          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 bg-[#F7F8FA] rounded-[12px] p-6 sm:p-8 border border-gray-100 shadow-[0_8px_24px_rgba(15,23,42,0.04)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-[10px] bg-[#E10613] text-white flex items-center justify-center">
                <Briefcase size={18} />
              </div>
              <div>
                <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#E10613]">
                  Internship
                </p>
                <h3 className="font-extrabold text-[#111827] text-base">
                  Work Experience
                </h3>
              </div>
            </div>

            <div className="bg-white rounded-[12px] p-6 border border-gray-100 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                  <h4 className="font-extrabold text-[#111827] text-base sm:text-lg">
                    {EXPERIENCE.role}
                  </h4>
                  <p className="text-xs font-semibold text-[#525866]">
                    {EXPERIENCE.company} · {EXPERIENCE.location}
                  </p>
                </div>
                <span className="bg-[#E10613]/10 text-[#E10613] text-xs font-extrabold px-3.5 py-1 rounded-full">
                  {EXPERIENCE.period}
                </span>
              </div>

              <ul className="space-y-2.5 mt-4">
                {EXPERIENCE.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-xs sm:text-sm text-[#374151] leading-relaxed"
                  >
                    <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E10613]" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Education Stack */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="lg:col-span-5 bg-[#F7F8FA] rounded-[12px] p-6 sm:p-8 border border-gray-100 shadow-[0_8px_24px_rgba(15,23,42,0.04)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-[10px] bg-[#0B1120] text-white flex items-center justify-center">
                  <GraduationCap size={18} />
                </div>
                <div>
                  <p className="text-[10px] font-extrabold tracking-[0.2em] uppercase text-[#E10613]">
                    Academic
                  </p>
                  <h3 className="font-extrabold text-[#111827] text-base">
                    Education
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {EDUCATION.map((ed, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-[12px] p-5 border border-gray-100 shadow-sm hover:border-[#E10613]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="bg-[#0B1120] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {ed.year}
                      </span>
                      <span className="font-extrabold text-[#E10613] text-xs">
                        {ed.grade}
                      </span>
                    </div>
                    <h4 className="font-extrabold text-[#111827] text-sm mb-1">
                      {ed.degree}
                    </h4>
                    <p className="text-xs text-[#525866] leading-relaxed">
                      {ed.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Certifications Strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="grid md:grid-cols-3 gap-5"
        >
          {CERTS.map((c, i) => (
            <div
              key={i}
              className="bg-[#F7F8FA] rounded-[12px] p-5 border border-gray-100 flex items-start gap-3.5 hover:shadow-md transition-shadow"
            >
              <div className="w-9 h-9 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                <Award size={17} />
              </div>
              <div>
                <h4 className="font-extrabold text-[#111827] text-xs sm:text-sm leading-snug">
                  {c.name}
                </h4>
                <p className="text-[11px] font-semibold text-[#525866] mt-1">
                  {c.issuer} · {c.year}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
