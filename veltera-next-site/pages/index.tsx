
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Head from "next/head";

const SEO = () => (
  <Head>
    {/* Basics */}
    <meta charSet="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Veltera Studios | Creator Partnerships & Brand Growth</title>
    <meta
      name="description"
      content="Veltera Studios helps digital creators scale through partnership, strategy, and growth without losing creative independence. Partner with us for editing, analytics, and collaboration."
    />
    <meta name="theme-color" content="#0b1020" />
    <link rel="canonical" href="https://velterastudios.com/" />
    <meta name="robots" content="index,follow" />

    {/* Open Graph */}
    <meta property="og:title" content="Veltera Studios | Creator Partnerships & Growth" />
    <meta
      property="og:description"
      content="Partner with Veltera Studios to grow your creator brand through strategic editing, analytics, and collaboration."
    />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://velterastudios.com/" />
    <meta property="og:image" content="/android-chrome-512x512.png" />

    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Veltera Studios | Creator Partnerships & Growth" />
    <meta
      name="twitter:description"
      content="Partnership, strategy, and growth—without losing independence."
    />
    <meta name="twitter:image" content="/android-chrome-512x512.png" />

    {/* Favicons */}
    <link rel="icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="manifest" href="/site.webmanifest" />
  </Head>
);

// ====== Form endpoint ======
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mkgqeorq";

// ====== Shared animation preset ======
const fade = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, ease: "easeOut" },
} as const;

// ====== UI bits ======
const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="mx-auto w-fit text-[11px] tracking-wide uppercase px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-400/20">
    {children}
  </div>
);

// ====== Legal Modal ======
function LegalModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-2xl bg-[#0d1220] border border-white/10 shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="text-white font-semibold">{title}</div>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close modal">✕</button>
        </div>
        <div className="max-h-[70vh] overflow-y-auto px-5 py-5 text-slate-400 text-sm leading-relaxed">{children}</div>
      </motion.div>
    </div>
  );
}

// ====== Simple Mobile Nav ======
function MobileNav({ onOpenInquiry, onOpenPrivacy, onOpenTerms }: { onOpenInquiry: () => void; onOpenPrivacy: () => void; onOpenTerms: () => void; }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden relative">
      <button
        aria-label="Open menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/15 text-white"
      >
        <span className="text-xl">☰</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#0d1220] border border-white/10 shadow-xl p-2 z-40">
          <a href="#tiers" className="block px-3 py-2 rounded-lg hover:bg-white/5">Plan</a>
          <a href="#testimonials" className="block px-3 py-2 rounded-lg hover:bg-white/5">Testimonials</a>
          <a href="#about" className="block px-3 py-2 rounded-lg hover:bg-white/5">About</a>
          <a href="#faq" className="block px-3 py-2 rounded-lg hover:bg-white/5">FAQ</a>
          <button onClick={() => { onOpenPrivacy(); setOpen(false); }} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Privacy</button>
          <button onClick={() => { onOpenTerms(); setOpen(false); }} className="block w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Terms</button>
          <button
            onClick={() => {
              onOpenInquiry();
              setOpen(false);
            }}
            className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 font-medium"
          >
            Inquiry / Advisory
          </button>
        </div>
      )}
    </div>
  );
}

// ====== Charts (SVG) ======
const GrowthGraph = () => (
  <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl">
    <svg viewBox="0 0 560 240" className="w-full h-80">
      <defs>
        <linearGradient id="gradLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#6366f1" />
        </linearGradient>
        <linearGradient id="gradArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
        </linearGradient>
      </defs>
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={0} y1={(240 / 5) * i} x2={560} y2={(240 / 5) * i} stroke="#ffffff0d" strokeWidth={1} />
      ))}
      {(() => {
        const data = [10, 14, 18, 16, 22, 28, 35, 33, 40, 48, 54, 62];
        const w = 560, h = 240; const max = Math.max(...data), min = Math.min(...data);
        const scaleY = (v: number) => h - ((v - min) / (max - min)) * h; const step = w / (data.length - 1);
        const path = data.map((v, i) => `${i === 0 ? 'M' : 'L'} ${i * step},${scaleY(v)}`).join(' ');
        const area = `${path} L ${w},${h} L 0,${h} Z`;
        return (
          <g>
            <path d={area} fill="url(#gradArea)" />
            <path d={path} stroke="url(#gradLine)" strokeWidth={3} fill="none" />
          </g>
        );
      })()}
    </svg>
  </div>
);

const BarChart = () => {
  const bars = [12, 22, 18, 30, 26, 36];
  const w = 560, h = 200, pad = 24, bw = (w - pad * 2) / (bars.length * 1.5);
  const max = Math.max(...bars);
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl p-4">
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-56">
        <defs>
          <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        {Array.from({ length: 4 }).map((_, i) => (
          <line key={i} x1={0} y1={(h / 4) * i} x2={w} y2={(h / 4) * i} stroke="#ffffff0d" strokeWidth={1} />
        ))}
        {bars.map((v, i) => {
          const x = pad + i * bw * 1.5; const bh = (v / max) * (h - pad * 1.5);
          return <rect key={i} x={x} y={h - bh - pad} width={bw} height={bh} rx={8} fill="url(#barGrad)" />;
        })}
      </svg>
      <div className="mt-2 text-xs text-slate-400 flex justify-between"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
    </div>
  );
};

// Donut chart with centered label
const DonutChart = () => {
  const size = 200, cx = 100, cy = 100, r = 70; const circ = 2 * Math.PI * r; const pct = 0.72;
  const offset = circ * (1 - pct);
  return (
    <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl p-4 flex flex-col items-center justify-center relative">
      <svg viewBox={`0 0 ${size} ${size}`} className="w-48 h-48">
        <circle cx={cx} cy={cy} r={r} stroke="#ffffff10" strokeWidth={14} fill="none" />
        <circle cx={cx} cy={cy} r={r} stroke="#60a5fa" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} transform={`rotate(-90 ${cx} ${cy})`} />
      </svg>
      <div className="absolute inset-0 grid place-items-center pointer-events-none">
        <div className="text-center">
          <div className="text-white text-xl font-bold">72%</div>
          <div className="text-slate-400 text-xs mt-1">content readiness</div>
        </div>
      </div>
    </div>
  );
};

// ====== Inquiry / Advisory Modal (Formspree) ======
function ChatModal({ open, onClose, onOpenTerms, onOpenPrivacy }: { open: boolean; onClose: () => void; onOpenTerms: () => void; onOpenPrivacy: () => void; }) {
  const [form, setForm] = useState({ name: "", email: "", handle: "", tier: "Veltera Partnership — $150/month", msg: "" });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const [hp, setHp] = useState(""); // honeypot
  const [consent, setConsent] = useState(false); // terms/privacy consent
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden"; // lock scroll
      setTimeout(() => {
        dialogRef.current?.querySelector<HTMLElement>("input, textarea, button")?.focus();
      }, 0);
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!consent) {
      setErr("Please agree to the Terms and acknowledge the Privacy Notice.");
      return;
    }
    setSubmitting(true); setErr("");

    const payload = {
      name: form.name,
      email: form.email,
      handle: form.handle,
      tier: form.tier,
      message: form.msg,
      _subject: `Veltera inquiry — ${form.name}`,
      _replyto: form.email,
      _gotcha: hp,
      consent: true,
      submittedAt: new Date().toISOString(),
    } as const;

    try {
      const res = await fetch("https://formspree.io/f/mkgqeorq", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) setDone(True as any);
      else {
        const data = await res.json().catch(() => ({}));
        throw new Error((data as any)?.error || `Submit failed (${res.status})`);
      }
    } catch (e: any) {
      setErr(e.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-4"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="veltera-dialog-title"
    >
      <motion.div
        ref={dialogRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl bg-[#0d1220] border border-white/10 shadow-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white grid place-content-center text-sm font-bold">V</div>
            <div id="veltera-dialog-title" className="text-white font-semibold">Inquiry / Advisory</div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close dialog">✕</button>
        </div>

        {!done ? (
          <form onSubmit={submit} className="px-5 py-4 grid gap-3 text-sm">
            <label className="grid gap-1">
              <span className="text-slate-300">Your name</span>
              <input required name="name" value={form.name} onChange={update} autoComplete="name" className="bg-[#0b1020] border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500" placeholder="Stacy" />
            </label>
            <label className="grid gap-1">
              <span className="text-slate-300">Email</span>
              <input required type="email" name="email" value={form.email} onChange={update} autoComplete="email" className="bg-[#0b1020] border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500" placeholder="stacy@example.com" />
            </label>
            <label className="grid gap-1">
              <span className="text-slate-300">Primary platform / @handle</span>
              <input required name="handle" value={form.handle} onChange={update} minLength={2} autoComplete="off" className="bg-[#0b1020] border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500" placeholder="@yourhandle" />
            </label>
            <label className="grid gap-1">
              <span className="text-slate-300">Plan</span>
              <select name="tier" value={form.tier} onChange={update} className="bg-[#0b1020] border border-white/10 rounded-lg px-3 py-2 text-white">
                <option>Veltera Partnership — $150/month</option>
              </select>
            </label>
            <label className="grid gap-1">
              <span className="text-slate-300">Your message</span>
              <textarea name="msg" value={form.msg} onChange={update} rows={4} minLength={10} className="bg-[#0b1020] border border-white/10 rounded-lg px-3 py-2 text-white placeholder-slate-500" placeholder="Tell us your goals or questions." />
            </label>
            {/* Honeypot */}
            <input type="text" name="_gotcha" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" />

            {/* Consent checkbox */}
            <label className="mt-1 inline-flex items-start gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                required
                className="mt-0.5 h-4 w-4 rounded border-white/20 bg-[#0b1020]"
                aria-required="true"
              />
              <span>
                I agree to the {" "}
                <button type="button" className="underline" onClick={onOpenTerms}>Terms of Service</button>{" "}
                and acknowledge the {" "}
                <button type="button" className="underline" onClick={onOpenPrivacy}>Privacy Notice</button>.
              </span>
            </label>

            {err && <div className="text-red-400 text-xs">{err}</div>}
            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex justify-center items-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-5 py-2.5 font-medium hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? "Sending…" : "Send"}
            </button>
          </form>
        ) : (
          <div className="px-5 py-10 text-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/15 border border-green-400/30"
            >
              <motion.svg viewBox="0 0 52 52" className="w-10 h-10">
                <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#86efac" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                <motion.path d="M16 27 L23 34 L36 19" fill="none" stroke="#22c55e" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.2 }} />
              </motion.svg>
            </motion.div>
            <h4 className="mt-4 text-white font-semibold">Inquiry sent</h4>
            <p className="mt-2 text-slate-400 text-sm">Thanks for reaching out. We’ll reply to <span className="text-slate-200">{form.email}</span> soon.</p>
            <div className="mt-6">
              <button onClick={onClose} className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-4 py-2 text-white font-medium">Close</button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// ====== Content data ======
const testimonials = [
  { name: "@NovaSkies", quote: "Veltera didn’t try to run my brand. They helped me sharpen it. Deals feel collaborative now, not corporate." },
  { name: "@MayaLens", quote: "They gave me space to focus on content again. The editing and partner outreach saved me so much time." },
  { name: "@LumiRae", quote: "The partnership model actually works. I still call the shots, but I’m no longer stuck doing it alone." },
] as const;

const tiers = [
  {
    title: "Veltera Partnership — $150/month",
    desc: "All-inclusive support for creators who want structure, strategy, and reliable execution—while keeping full creative control.",
    items: [
      "Comprehensive editing & posting support",
      "Performance tracking and data insights",
      "Content schedule management",
      "Strategic brand coordination",
      "Priority creator support",
    ],
  },
] as const;

// ====== Main page ======
export default function VelteraLanding() {
  const [chatOpen, setChatOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  // Lightweight sanity checks (dev-only "test cases")
  if (typeof window !== "undefined" && process.env.NODE_ENV !== "production") {
    console.assert(Array.isArray(testimonials) && testimonials.length >= 3, "Expected at least 3 testimonials");
    console.assert(Array.isArray(tiers) && tiers.length === 1, "Expected exactly one tier defined");
    console.assert(typeof FORMSPREE_ENDPOINT === "string" && FORMSPREE_ENDPOINT.includes("formspree"), "Form endpoint looks wrong");
  }

  useEffect(() => {
    if (typeof document !== "undefined" && process.env.NODE_ENV !== "production") {
      const termsBtn = document.querySelector('#footer-terms');
      const privacyBtn = document.querySelector('#footer-privacy');
      console.assert(!!termsBtn, "Footer Terms button missing");
      console.assert(!!privacyBtn, "Footer Privacy button missing");
      const chatBtn = document.querySelector('#veltera-chat-btn');
      console.assert(!!chatBtn, "Floating chat button missing");
    }
  }, []);

  return (
    <>
      <SEO />
      <div className="min-h-screen bg-[#0b1020] text-slate-200 antialiased scroll-smooth">
        {/* HEADER */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1020]/80 backdrop-blur">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white grid place-content-center font-bold">V</div>
              <div>
                <div className="font-semibold text-white">Veltera Studios</div>
                <div className="text-xs text-slate-400">Partnerships. Strategy. Growth.</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="#tiers" className="text-slate-300 hover:text-white">Plan</a>
              <a href="#testimonials" className="text-slate-300 hover:text-white">Testimonials</a>
              <a href="#about" className="text-slate-300 hover:text-white">About</a>
              <a href="#faq" className="text-slate-300 hover:text-white">FAQ</a>
              <button onClick={() => setChatOpen(true)} className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-2 font-medium shadow hover:brightness-110">Inquiry / Advisory</button>
            </nav>
          </div>
        </header>

        {/* HERO & SECTIONS (unchanged from your hardcode) */}
        <main className="max-w-6xl mx-auto px-6">
          <motion.section {...fade} className="py-14 text-center">
            <SectionLabel>Our Mission</SectionLabel>
            <h1 className="mt-3 text-4xl md:text-5xl font-extrabold tracking-tight text-white">Creators. Partners. Progress.</h1>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button onClick={() => setChatOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 font-medium shadow hover:brightness-110">Start an Inquiry</button>
              <a href="#tiers" className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 text-blue-200 px-6 py-3 font-medium hover:bg-blue-400/10">See the Plan</a>
            </div>
          </motion.section>

          <motion.section {...fade} className="mt-2">
            <SectionLabel>Partners & Platforms</SectionLabel>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold text-white text-center">Where we collaborate</h2>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-8 gap-3 text-sm">
              {["OnlyFans", "Fansly", "Patreon", "TikTok", "YouTube", "Instagram", "Reddit", "More"].map((p) => (
                <div key={p} className="rounded-xl border border-white/10 bg-[#0d1220] px-4 py-3 text-slate-200 text-center hover:border-blue-400/40 transition">
                  {p}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...fade} className="py-10">
            <SectionLabel>Signals</SectionLabel>
            <div className="mt-6 grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl h-80"></div>
              <div className="grid gap-6">
                <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl h-56"></div>
                <div className="rounded-2xl overflow-hidden bg-[#0d1220] border border-white/5 shadow-xl h-48"></div>
              </div>
            </div>
          </motion.section>

          <motion.section {...fade} id="tiers" className="py-14 text-center">
            <SectionLabel>Plan</SectionLabel>
            <div className="mt-10 flex flex-wrap justify-center">
              <div className="max-w-md w-full rounded-2xl bg-[#0d1220] border border-white/5 p-8 text-left">
                <h3 className="text-xl font-bold text-white text-center">Veltera Partnership — $150/month</h3>
                <ul className="mt-4 space-y-2 text-slate-300 text-sm list-disc list-inside">
                  <li>Comprehensive editing & posting support</li>
                  <li>Performance tracking and data insights</li>
                  <li>Content schedule management</li>
                  <li>Strategic brand coordination</li>
                  <li>Priority creator support</li>
                </ul>
                <div className="text-center">
                  <button onClick={() => setChatOpen(true)} className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 text-sm font-medium">Apply</button>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section {...fade} id="testimonials" className="py-14 text-center">
            <SectionLabel>Testimonials</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold text-white">What our creators say</h2>
          </motion.section>

          <motion.section {...fade} id="about" className="py-14 text-center">
            <SectionLabel>About Us</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold text-white">Who We Are</h2>
          </motion.section>

          <motion.section {...fade} id="faq" className="py-14 text-center">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-3 text-3xl font-bold text-white">Common Questions</h2>
          </motion.section>

          <motion.section {...fade} id="disclosure" className="py-12 text-center">
            <SectionLabel>Legal & Disclosure</SectionLabel>
            <h2 className="mt-3 text-2xl font-bold text-white">Privacy-first & platform-compliant</h2>
          </motion.section>
        </main>

        <footer className="py-10 border-t border-white/10 text-sm text-slate-400">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 px-6">
            <div>
              <div className="font-semibold text-white">Veltera Studios</div>
              <div className="text-xs mt-1">Email: studioveltera@gmail.com</div>
              <div className="text-[10px] mt-2 text-slate-500">
                © {new Date().getFullYear()} Veltera Studios. All rights reserved. By using this site, you agree to our{" "}
                <button id="footer-terms" className="underline text-slate-300 ml-1 mr-1">Terms of Service</button>
                and acknowledge our{" "}
                <button id="footer-privacy" className="underline text-slate-300 ml-1">Privacy Notice</button>.
              </div>
            </div>
          </div>
        </footer>

        <button
          id="veltera-chat-btn"
          className="fixed bottom-5 right-5 z-40 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg px-4 py-3 text-sm font-medium hover:brightness-110"
        >
          Chat with Veltera
        </button>
      </div>
    </>
  );
}
