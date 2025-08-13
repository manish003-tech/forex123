import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, LineChart, Briefcase, GraduationCap, Phone, Mail, Globe } from "lucide-react";
import img from "./assets/trader.jpg";

// ✅ Single-file React component you can paste into any React/Next.js app
// Styling uses Tailwind classes. All libraries are available in the canvas preview.
// Sections: Navbar, Hero, About, Education, Services, Proof, Contact, Footer

export default function ForexTraderLanding() {
  const navItems = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Credentials", href: "#credentials" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    {
      title: "1:1 Mentorship",
      desc: "Personal coaching on price action, risk management, and trade journaling.",
      icon: <LineChart className="w-6 h-6" aria-hidden />,
    },
    {
      title: "Strategy Building",
      desc: "Build and backtest rule-based strategies that fit your risk profile.",
      icon: <Briefcase className="w-6 h-6" aria-hidden />,
    },
    {
      title: "Portfolio Review",
      desc: "Audit entries/exits, position sizing, and drawdown to improve consistency.",
      icon: <ShieldCheck className="w-6 h-6" aria-hidden />,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Top gradient glow */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400/10 via-cyan-400/10 to-emerald-400/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60 border-b border-white/10">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400/20 ring-1 ring-amber-400/40 text-amber-300">FX</span>
            <span className="text-slate-50">YashRaj Patil</span>
            <span className="hidden sm:inline text-slate-400 text-sm">• PRO Forex Trader</span>
          </a>
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-slate-300 hover:text-white transition">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200 hover:bg-amber-400/20">
              Book Consultation <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-14 md:pt-16">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight"
            >
              Professional Forex Trader
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-teal-300 to-cyan-300">
                with 3+ Years Experience
              </span>
            </motion.h1>
            <p className="mt-4 text-slate-300 leading-relaxed max-w-prose">
              I help traders and investors make sharper decisions through disciplined strategy,
              risk-first execution, and data-backed improvement.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              <li className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <ShieldCheck className="w-4 h-4 text-emerald-300" />
                <span>SSL/TLS secured booking & contact</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                <LineChart className="w-4 h-4 text-cyan-300" />
                <span>Price Action • Risk • Psychology</span>
              </li>
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-amber-400 to-amber-300 px-5 py-3 font-semibold text-slate-900 shadow-lg shadow-amber-400/20 hover:from-amber-300 hover:to-amber-200">
                Book a Consultation
              </a>
              <a href="#services" className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-5 py-3 font-semibold text-slate-200 hover:bg-white/5">
                View Services
              </a>
            </div>
          </div>

          {/* Portrait / Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-[4/5] w-full rounded-3xl bg-gradient-to-b from-slate-800 to-slate-900 ring-1 ring-white/10 p-2">
              <img
                src={img}
                className="w-full h-full rounded-2xl object-cover"
                alt="trader"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-emerald-200 text-sm">
              <span className="font-semibold">Avg. Risk per Trade:</span> ≤ 1%
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold">About Me</h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Over the last three years, I have specialized in currency markets with a focus on
              EURUSD, GBPUSD, XAUUSD and index correlations. My approach blends technical structure
              with risk management and trade journaling to build repeatable performance.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-6 h-6 text-amber-300" />
              <div>
                <h3 className="font-semibold">Degrees & Certifications</h3>
                <ul className="mt-2 list-disc pl-5 text-sm text-slate-300 space-y-1">
                  <li>Master's in Finance</li>
                  <li>Chartered Financial Analyst (CFA) — L1</li>
                  <li>SEBI/NISM compliant training (where applicable)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Services</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition">
              <div className="flex items-center gap-3">
                <span className="rounded-xl bg-white/10 p-2 ring-1 ring-white/15">{s.icon}</span>
                <h3 className="font-semibold">{s.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-300">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Credentials / Social Proof */}
      <section id="credentials" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-2xl font-bold">Why Work With Me</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-6 text-sm">
            <div className="rounded-xl border border-white/10 p-4">
              <p className="font-semibold">Documented Process</p>
              <p className="mt-1 text-slate-300">Checklists, pre/post trade plans, and transparent stats.</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4">
              <p className="font-semibold">Risk-First Philosophy</p>
              <p className="mt-1 text-slate-300">Capital protection through strict position sizing & R-multiples.</p>
            </div>
            <div className="rounded-xl border border-white/10 p-4">
              <p className="font-semibold">Ethical & Compliant</p>
              <p className="mt-1 text-slate-300">No return guarantees. Only education and process-driven guidance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold">Book a Consultation</h2>
            <p className="mt-3 text-slate-300">Fill the form and I'll get back within 24 hours.</p>
            <div className="mt-6 space-y-3 text-sm">
              <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> +91 98XX-XXX-XXX</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> hello@johndoe.fx</p>
              <p className="flex items-center gap-2"><Globe className="w-4 h-4" /> Based in Pune, India</p>
            </div>
          </div>

          <form action="https://formspree.io/f/xyyynnnn" method="POST" className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="grid gap-4">
              <div>
                <label className="text-sm text-slate-300">Your Name</label>
                <input name="name" required className="mt-1 w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-300" />
              </div>
              <div>
                <label className="text-sm text-slate-300">Email</label>
                <input type="email" name="email" required className="mt-1 w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-300" />
              </div>
              <div>
                <label className="text-sm text-slate-300">What would you like to work on?</label>
                <textarea name="message" rows={4} required className="mt-1 w-full rounded-xl bg-slate-900/60 border border-white/10 px-3 py-2 outline-none focus:ring-2 focus:ring-amber-300" />
              </div>
              <button type="submit" className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-amber-400 to-amber-300 px-5 py-3 font-semibold text-slate-900 shadow-lg shadow-amber-400/20 hover:from-amber-300 hover:to-amber-200">
                Send Request
              </button>
              <p className="text-xs text-slate-400">
                This site uses <span className="font-semibold">HTTPS (SSL/TLS)</span> on production to protect your data.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} YashRaj Patil — Personal Brand</p>
          <div className="flex items-center gap-4">
            <a href="#privacy" className="hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-white">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
