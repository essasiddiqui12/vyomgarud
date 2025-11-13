"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Command,
  Crosshair,
  Phone,
  Radar,
  Rocket,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Capability = {
  title: string;
  description: string;
  icon: LucideIcon;
  tag: string;
};

const capabilities: Capability[] = [
  {
    title: "VX-7 Recon Platforms",
    description:
      "Long-endurance, high-agility UAVs designed for silent ISR missions across contested environments.",
    icon: Crosshair,
    tag: "ISR",
  },
  {
    title: "Swarm Control Intelligence",
    description:
      "Adaptive swarm autonomy that coordinates multi-vehicle missions with encrypted, low-latency communications.",
    icon: Command,
    tag: "Swarm AI",
  },
  {
    title: "Aerial Logistics Systems",
    description:
      "Precision payload delivery with dynamic route optimization and all-weather landing capabilities.",
    icon: Rocket,
    tag: "Logistics",
  },
  {
    title: "SkyShield Defense Suite",
    description:
      "Counter-UAS and perimeter defense analytics integrating sensors, radar, and rapid response automation.",
    icon: ShieldCheck,
    tag: "Defense",
  },
];

const highlights = [
  {
    title: "Mission-ready reliability",
    description: "98.6% operational uptime across 2,300+ sorties in extreme climates.",
  },
  {
    title: "Autonomy you can trust",
    description: "Class-leading edge AI with real-time, on-device decision making and failover protocols.",
  },
  {
    title: "Secure from chip to cloud",
    description: "Zero-trust architecture with post-quantum encryption and audit-grade telemetry.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-x-0 top-[-10%] h-[520px] opacity-70 blur-3xl">
          <div className="mx-auto h-full w-[90%] rounded-full bg-gradient-to-r from-[rgba(255,123,0,0.35)] via-[rgba(73,95,255,0.25)] to-[rgba(15,246,255,0.15)]" />
        </div>
        <div className="absolute right-[10%] top-1/3 h-[260px] w-[260px] rounded-full border border-white/10 bg-white/5 blur-2xl" />
        <div className="absolute left-[5%] bottom-[10%] h-[320px] w-[320px] rounded-[40%] border border-orange-500/10 bg-orange-500/5 blur-[140px]" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-16 sm:px-10 lg:px-16 lg:pt-20">
        <header className="flex items-center justify-between gap-6 rounded-full border border-white/10 bg-white/5 px-6 py-3 backdrop-blur">
          <div className="text-sm uppercase tracking-[0.3em] text-white/70">VyomGarud</div>
          <div className="hidden items-center gap-8 text-sm text-white/70 sm:flex">
            <a className="transition-colors hover:text-white" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-white" href="#capabilities">
              Capabilities
            </a>
            <a className="transition-colors hover:text-white" href="#highlights">
              Highlights
            </a>
            <a className="transition-colors hover:text-white" href="#contact">
              Contact
            </a>
          </div>
          <a
            className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-medium uppercase tracking-wide text-black transition hover:bg-[#ff8f28]"
            href="#contact"
          >
            Mission Brief
            <ArrowRight className="h-4 w-4" />
          </a>
        </header>

        <motion.section
          id="hero"
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.15 }}
          className="relative mt-20 grid gap-12 lg:grid-cols-[minmax(0,1fr),minmax(320px,380px)] lg:items-center"
        >
          <motion.div variants={fadeUp} className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.35em] text-white/70">
              Precision | Autonomy | Supremacy
            </span>
            <h1
              className="font-heading text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Mission-ready UAV systems engineered for decisive air superiority.
            </h1>
            <p className="max-w-2xl text-lg text-[var(--muted)] sm:text-xl">
              VyomGarud delivers advanced unmanned platforms, swarm intelligence, and tactical control
              software built to outpace tomorrow&apos;s threats. We partner with defense forces to give
              commanders real-time situational dominance.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-[#ff8f28]"
              >
                Request Mission Brief
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#capabilities"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Explore Arsenal
              </a>
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            transition={{ delay: 0.2, type: "spring", stiffness: 65, damping: 18 }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-1 backdrop-blur"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,123,0,0.35),transparent)]" />
            <div className="relative flex h-full flex-col gap-6 rounded-[26px] bg-black/80 p-8">
              <div className="flex items-center justify-between text-sm uppercase tracking-widest text-white/70">
                <span>Flight Telemetry</span>
                <span>VX-7</span>
              </div>
              <div className="grid grid-cols-2 gap-6 text-white">
                <div>
                  <p className="text-xs uppercase text-white/50">Cruise Altitude</p>
                  <p className="text-2xl font-semibold">5,800 m</p>
                  <p className="text-xs text-white/40">With adaptive terrain following</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-white/50">Endurance</p>
                  <p className="text-2xl font-semibold">21 hrs</p>
                  <p className="text-xs text-white/40">On hybrid hydrogen-fuel cell</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-white/50">Bandwidth</p>
                  <p className="text-2xl font-semibold">8.6 Gbps</p>
                  <p className="text-xs text-white/40">Encrypted SATCOM uplink</p>
                </div>
                <div>
                  <p className="text-xs uppercase text-white/50">Weather Rating</p>
                  <p className="text-2xl font-semibold">MIL-STD-810H</p>
                  <p className="text-xs text-white/40">Storm-grade resilience</p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white/70">
                <div className="flex items-center gap-3">
                  <Radar className="h-5 w-5 text-[var(--accent)]" />
                  <span>Autonomous airframe alignment ready</span>
                </div>
                <BadgeCheck className="h-5 w-5 text-emerald-400" />
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="about"
          className="mt-32 grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur lg:grid-cols-[1.1fr,0.9fr]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.18 }}
        >
          <motion.div variants={fadeUp} className="space-y-6">
            <h2
              className="font-heading text-3xl font-semibold text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Engineering sovereign aerial advantage for modern forces.
            </h2>
            <p className="text-base leading-relaxed text-[var(--muted)] sm:text-lg">
              VyomGarud synthesizes indigenous aerospace manufacturing with cutting-edge control
              intelligence. From mission design to rapid field deployment, our interdisciplinary teams
              deliver end-to-end UAV ecosystems with uncompromising reliability.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="text-3xl font-semibold text-white">12+</p>
                <p className="text-sm uppercase tracking-wide text-white/50">Defense partnerships</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <p className="text-3xl font-semibold text-white">250+</p>
                <p className="text-sm uppercase tracking-wide text-white/50">Successful deployments</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="space-y-4 rounded-2xl border border-white/10 bg-black/40 p-6 text-sm text-[var(--muted)]"
          >
            <p>
              We integrate avionics, propulsion, secure communications, and AI-driven autonomy in-house.
              Each platform is hardened with redundant fail-safes, cybersecurity layers, and modular payload
              bays to deliver sustained advantage across ISR, logistics, and tactical strike operations.
            </p>
            <p>
              Our mission is to equip commanders with the clarity, speed, and certainty required to dominate
              the skies in every operational theatre.
            </p>
          </motion.div>
        </motion.section>

        <motion.section
          id="capabilities"
          className="mt-32"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)]">
              Capabilities
            </span>
            <h2
              className="max-w-2xl font-heading text-3xl font-semibold text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              An integrated arsenal designed for multi-domain dominance.
            </h2>
          </motion.div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {capabilities.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="group flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-[var(--accent)] hover:bg-black/40"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.3em] text-white/40">
                    {item.tag}
                  </span>
                  <item.icon className="h-8 w-8 text-[var(--accent)] transition group-hover:scale-110" />
                </div>
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--muted)]">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="highlights"
          className="mt-32 grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur lg:grid-cols-[0.8fr,1.2fr]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.2 }}
        >
          <motion.div variants={fadeUp} className="space-y-4">
            <h2
              className="font-heading text-3xl font-semibold text-white"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Highlights that redefine operational readiness.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted)]">
              Every VyomGarud system is validated through joint exercises, stress-tested against
              electronic warfare, and supported with mission operations intelligence 24/7.
            </p>
          </motion.div>
          <div className="grid gap-4">
            {highlights.map((highlight) => (
              <motion.div
                key={highlight.title}
                variants={fadeUp}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/40 p-6"
              >
                <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[var(--accent)]" />
                <div>
                  <h3 className="text-lg font-semibold text-white">{highlight.title}</h3>
                  <p className="text-sm text-[var(--muted)]">{highlight.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="mt-32 rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-10 backdrop-blur"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.18 }}
        >
          <motion.div variants={fadeUp} className="flex flex-col gap-4">
            <span className="text-sm uppercase tracking-[0.3em] text-[var(--accent)]">
              Contact
            </span>
            <h2
              className="font-heading text-3xl font-semibold text-white sm:text-4xl"
              style={{ fontFamily: "var(--font-poppins)" }}
            >
              Schedule a strategic mission briefing.
            </h2>
            <p className="max-w-2xl text-sm text-[var(--muted)] sm:text-base">
              Share your operational objectives and our command engineers will coordinate a classified
              consultation within 24 hours.
            </p>
          </motion.div>
          <motion.form
            variants={fadeUp}
            className="mt-8 grid gap-6 md:grid-cols-2"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wide text-white/60" htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                placeholder="Commander Arjun Rao"
                className="rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/50"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wide text-white/60" htmlFor="email">
                Secure Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="ops@vyomcommand.mil"
                className="rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/50"
              />
            </div>
            <div className="md:col-span-2 flex flex-col gap-2">
              <label className="text-xs uppercase tracking-wide text-white/60" htmlFor="objective">
                Mission Objective
              </label>
              <textarea
                id="objective"
                name="objective"
                placeholder="Outline your operational requirements and desired deployment timelines."
                className="min-h-[140px] rounded-2xl border border-white/15 bg-black/50 px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/50"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-[#ff8f28] md:max-w-max"
            >
              Transmit Intel
              <Phone className="h-4 w-4" />
            </button>
          </motion.form>
        </motion.section>
      </main>

      <footer className="border-t border-white/10 bg-black/60 px-6 py-10 text-sm text-white/60 backdrop-blur sm:px-10 lg:px-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/40">VyomGarud</p>
            <p className="mt-2 text-sm text-white/70">
              Autonomous aerial systems for strategic superiority.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-white/70 sm:text-right">
            <a href="mailto:command@vyomgarud.com" className="transition hover:text-[var(--accent)]">
              command@vyomgarud.com
            </a>
            <a href="tel:+918881444693" className="transition hover:text-[var(--accent)]">
              +91 88814 44693
            </a>
            <p>© {new Date().getFullYear()} VyomGarud Defense Systems</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
