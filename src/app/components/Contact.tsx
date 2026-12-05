import { useState, useRef, FormEvent } from "react";
import { motion, useInView } from "motion/react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Copy,
  CheckCheck,
  Send,
  ArrowRight,
} from "lucide-react";

interface ContactProps {
  onNavigate: (section: string) => void;
}

const FOOTER_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const EMAILJS_SERVICE_ID = "service_h29tmup";
const EMAILJS_TEMPLATE_ID = "template_eqvghhe";
const EMAILJS_PUBLIC_KEY = "8UPqbwjQRY7d8fCtW";

type ToastState = { visible: boolean; success: boolean; message: string };

export default function Contact({ onNavigate }: ContactProps) {
  const ref = useRef(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    success: false,
    message: "",
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("arushacse0210@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const showToast = (success: boolean, message: string) => {
    setToast({ visible: true, success, message });
    setTimeout(() => setToast((t) => ({ ...t, visible: false })), 3500);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          reply_to: form.email,
        },
        EMAILJS_PUBLIC_KEY
      );
      showToast(true, "Message sent! I'll reply within 24 hours.");
      setForm({ name: "", email: "", message: "" });
    } catch {
      showToast(false, "Failed to send — please email arushacse0210@gmail.com directly.");
    } finally {
      setSending(false);
    }
  };

  const focusContactForm = () => {
    nameInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => nameInputRef.current?.focus(), 350);
  };

  return (
    <>
      <section
        id="contact"
        ref={ref}
        className="py-20 sm:py-24 bg-[#F7F8FA] relative scroll-mt-20"
      >
        {/* Toast notification */}
        {toast.visible && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className={`fixed top-24 right-6 z-[300] flex items-center gap-3 px-5 py-3 rounded-[12px] shadow-xl ${
              toast.success
                ? "bg-[#0B1120] text-white border border-emerald-500/40"
                : "bg-[#E10613] text-white"
            }`}
          >
            {toast.success ? <CheckCheck size={16} /> : <Send size={16} />}
            <span className="text-xs font-bold">{toast.message}</span>
          </motion.div>
        )}

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-14">
          {/* ════════════════════════════════
              DARK NAVY-BLACK CTA BANNER
          ════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="relative bg-[#0B1120] rounded-[16px] sm:rounded-[20px] px-7 sm:px-12 lg:px-16 py-12 sm:py-16 overflow-hidden shadow-[0_24px_60px_rgba(11,17,32,0.22)]"
          >
            {/* Red abstract edge shapes */}
            <div className="pointer-events-none absolute -top-14 -left-14 w-44 h-44 rounded-full bg-[#E10613]/85 blur-[1px]" />
            <div className="pointer-events-none absolute -bottom-16 -right-12 w-56 h-56 rounded-[36px] rotate-12 bg-[#E10613]/90" />
            <div className="pointer-events-none absolute top-6 right-12 w-12 h-12 rounded-[12px] border-2 border-[#E10613]/50 rotate-45 hidden md:block" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-block text-[11px] font-extrabold tracking-[0.26em] uppercase text-[#E10613] mb-3">
                  LET&apos;S TALK
                </span>
                <h2 className="font-black text-white text-2xl sm:text-4xl tracking-tight leading-tight mb-3">
                  Looking for a Backend Engineer?
                </h2>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  Open to full-time roles and internships. Let&apos;s build
                  something reliable together!
                </p>
              </div>

              <button
                onClick={focusContactForm}
                className="self-start lg:self-auto inline-flex items-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs sm:text-sm px-8 py-4 rounded-[12px] shadow-[0_12px_28px_rgba(225,6,19,0.38)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shrink-0"
              >
                Contact Me
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* ════════════════════════════════
              RECRUITER DIRECT INFO + MESSAGE FORM
          ════════════════════════════════ */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Direct contact card */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="lg:col-span-5 bg-white rounded-[12px] p-7 border border-gray-100 shadow-[0_10px_30px_rgba(15,23,42,0.05)] space-y-6"
            >
              <div>
                <span className="text-[11px] font-extrabold tracking-[0.22em] uppercase text-[#E10613] block mb-1">
                  DIRECT CHANNELS
                </span>
                <h3 className="font-black text-[#111827] text-xl">
                  Get in Touch Directly
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                    <Mail size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                      Email
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <a
                        href="mailto:arushacse0210@gmail.com"
                        className="text-sm font-bold text-[#111827] hover:text-[#E10613] break-all transition-colors"
                      >
                        arushacse0210@gmail.com
                      </a>
                      <button
                        onClick={copyEmail}
                        title="Copy email"
                        className="text-[#525866] hover:text-[#E10613] transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <CheckCheck size={14} className="text-emerald-600" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                    <Phone size={17} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href="https://wa.me/916383298734?text=Hello%2C%20I%27m%20interested%20in%20working%20with%20you."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#111827] hover:text-[#E10613] transition-colors"
                    >
                      +91 63832 98734
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                    <MapPin size={17} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                      Location
                    </p>
                    <p className="text-sm font-bold text-[#111827]">
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E10613]/10 text-[#E10613] flex items-center justify-center shrink-0">
                    <Linkedin size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#525866]">
                      LinkedIn
                    </p>
                    <a
                      href="https://www.linkedin.com/in/arushakanth-s-4187a02a5"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#111827] hover:text-[#E10613] break-all transition-colors"
                    >
                      linkedin.com/in/arushakanth-s-4187a02a5
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact form card */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="lg:col-span-7 bg-white rounded-[12px] p-7 border border-gray-100 shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
            >
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#525866] block mb-1.5">
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      name="from_name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                      placeholder="Recruiter / Hiring Manager"
                      className="w-full bg-[#F7F8FA] border border-gray-200 rounded-[10px] px-4 py-3 text-sm text-[#111827] font-medium placeholder:text-gray-400 focus:outline-none focus:border-[#E10613] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold uppercase tracking-wider text-[#525866] block mb-1.5">
                      Email Address
                    </label>
                    <input
                      name="from_email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                      placeholder="you@company.com"
                      className="w-full bg-[#F7F8FA] border border-gray-200 rounded-[10px] px-4 py-3 text-sm text-[#111827] font-medium placeholder:text-gray-400 focus:outline-none focus:border-[#E10613] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-[#525866] block mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={4}
                    placeholder="Hi Arushakanth, we'd love to connect about a Backend / Full-Stack opportunity..."
                    className="w-full bg-[#F7F8FA] border border-gray-200 rounded-[10px] px-4 py-3 text-sm text-[#111827] font-medium placeholder:text-gray-400 focus:outline-none focus:border-[#E10613] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 bg-[#E10613] hover:bg-[#C40510] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-[12px] shadow-[0_8px_20px_rgba(225,6,19,0.25)] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send size={14} />
                  {sending ? "Sending..." : "Send Message"}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════
          7. FOOTER
      ════════════════════════════════ */}
      <footer className="bg-white border-t border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-gray-100">
            {/* Monogram Logo */}
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-10 h-10 rounded-[12px] bg-[#0B1120] flex items-center justify-center">
                <span className="font-black text-base tracking-tight">
                  <span className="text-[#E10613]">A</span>
                  <span className="text-white">S</span>
                </span>
              </div>
              <div className="text-left">
                <p className="font-extrabold text-[#111827] text-sm">
                  Arushakanth S
                </p>
                <p className="text-[11px] font-medium text-[#525866]">
                  Full Stack Developer
                </p>
              </div>
            </button>

            {/* Menu Links */}
            <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
              {FOOTER_LINKS.map(({ id, label }) => (
                <button
                  key={id}
                  onClick={() => onNavigate(id)}
                  className="text-xs font-semibold text-[#525866] hover:text-[#E10613] transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5">
              <a
                href="https://github.com/Arushagit"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-[10px] bg-[#F7F8FA] text-[#111827] hover:bg-[#E10613] hover:text-white flex items-center justify-center transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href="https://www.linkedin.com/in/arushakanth-s-4187a02a5/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-[10px] bg-[#F7F8FA] text-[#111827] hover:bg-[#E10613] hover:text-white flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="mailto:arushacse0210@gmail.com"
                aria-label="Mail"
                className="w-9 h-9 rounded-[10px] bg-[#F7F8FA] text-[#111827] hover:bg-[#E10613] hover:text-white flex items-center justify-center transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Bottom Metadata */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-[#525866]">
            <p>arushacse0210@gmail.com | Tamil Nadu, India</p>
            <p>© 2026 Arushakanth S. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
