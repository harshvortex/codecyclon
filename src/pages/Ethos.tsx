import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, Cpu, Globe, Users, Target, Terminal, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface PillarDetail {
  id: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
  blueprintTitle: string;
  specLines: string[];
  metricLabel: string;
  metricVal: string;
}

const PILLARS: PillarDetail[] = [
  {
    id: "longevity",
    icon: <Shield className="w-6 h-6" />,
    title: "Build for Longevity",
    desc: "Every system we design anticipates the next 5 years of scale. No technical debt, no shortcuts, no retrofitting.",
    blueprintTitle: "Longevity Blueprint Schema",
    specLines: [
      "Decoupled Microservice Boundaries",
      "Auto-Pruning SQL Indexes & Migrations",
      "Strict ESLint & TS No-Implicit-Any Gates",
      "Upgraded Node/React 19 Core Assemblies",
      "Type-Safe GraphQL/REST Integrations",
    ],
    metricLabel: "Average Stack Lifespan",
    metricVal: "5+ Years",
  },
  {
    id: "velocity",
    icon: <Zap className="w-6 h-6" />,
    title: "Velocity Without Compromise",
    desc: "We move fast because we prepare thoroughly. Architecture-first thinking accelerates the entire delivery pipeline.",
    blueprintTitle: "Velocity & Deployment Schema",
    specLines: [
      "GitHub Actions Automated Deploy Runners",
      "Single-Command Dockerized Environments",
      "Zero-Downtime Vercel/AWS Cloud Syncs",
      "Automatic Unit Testing Rollback Rules",
      "Instant Serverless API Allocations",
    ],
    metricLabel: "Time to First Prototype",
    metricVal: "72 Hours",
  },
  {
    id: "intelligence",
    icon: <Cpu className="w-6 h-6" />,
    title: "Intelligence is Infrastructure",
    desc: "AI is not a feature you bolt on. We embed intelligence as a foundational layer — from data pipelines to user interactions.",
    blueprintTitle: "Neural Core Integration Specs",
    specLines: [
      "LangChain & OpenAI/Gemini Vector Channels",
      "ChromaDB / pgvector RAG Cache Contexts",
      "Self-Pruning Semantic Search Buffers",
      "Streamed Token Generation Frameworks",
      "Recursive LLM Agent Execution loops",
    ],
    metricLabel: "RAG Context Query Latency",
    metricVal: "< 120ms",
  },
  {
    id: "global",
    icon: <Globe className="w-6 h-6" />,
    title: "Global-Native by Default",
    desc: "Systems built in Bareilly, deployed globally. We design for international performance and compliance from day one.",
    blueprintTitle: "Global Deployment & Latency Spec",
    specLines: [
      "Edge-Native CDN Page Routings",
      "Multi-Region Database Replication Sinks",
      "Strict GDPR & Zero-Trust Privacy Shields",
      "Local Time-Zone Agnostic DB Timestamping",
      "Sub-15ms Dynamic Route Caching Layers",
    ],
    metricLabel: "Global Edge Page Load",
    metricVal: "< 450ms",
  },
  {
    id: "client",
    icon: <Users className="w-6 h-6" />,
    title: "Client-First Ownership",
    desc: "Your intellectual property is yours. We build the fortress; you hold every key, every credential, every line of code.",
    blueprintTitle: "Fortress Security & IP Specs",
    specLines: [
      "Dual-Key Encrypted Env Registries",
      "Exclusive Git Repository Hand-offs",
      "IAM Role-Based Least Privilege Policies",
      "Automated Monthly Ledger Log Exports",
      "Zero Vendor-Lock Database Migrations",
    ],
    metricLabel: "IP Security SLA Integrity",
    metricVal: "100%",
  },
  {
    id: "precision",
    icon: <Target className="w-6 h-6" />,
    title: "Precision Over Volume",
    desc: "We take fewer clients deliberately — to give every system the focused architectural attention it deserves.",
    blueprintTitle: "Dedicated Execution Metrics",
    specLines: [
      "Maximum 3 Concurrent Projects",
      "Direct Senior Architect Messaging Channels",
      "Weekly High-Fidelity Milestone Sprints",
      "Fully Documented Architecture Manuals",
      "Post-Launch Engineering Support retainer",
    ],
    metricLabel: "Architect Team Focus",
    metricVal: "3 Clients Max",
  },
];

const STATS = [
  { value: "26+", label: "Repositories Shipped" },
  { value: "#4", label: "SIH 2025 Internal Rank" },
  { value: "B.Tech", label: "Invertis University" },
  { value: "2023", label: "Codecyclon Founded" },
];

export default function Ethos() {
  const [activePillar, setActivePillar] = useState<string>("longevity");

  const currentPillar = PILLARS.find(p => p.id === activePillar) || PILLARS[0];

  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-24 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Philosophy</p>
          <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase mb-12">
            <span className="block text-foreground">We Don't</span>
            <span className="block text-foreground">Build Code.</span>
            <span className="block text-primary">We Architect</span>
            <span className="block text-primary">Futures.</span>
          </h1>
        </motion.div>
      </section>

      {/* ── Manifesto ────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter mb-10 leading-tight">
              The <span className="text-primary">Manifesto.</span>
            </h2>
            <div className="space-y-8 text-lg md:text-xl text-foreground/50 font-light leading-relaxed tracking-tight">
              <p>
                In a digital landscape flooded with generic templates and short-sighted development shops, Codecyclon
                exists to be the opposite — a{" "}
                <span className="text-foreground/80 font-medium">precision engineering partner</span> that treats your
                product as its own masterwork.
              </p>
              <p>
                We operate at the intersection of{" "}
                <span className="text-foreground/80 font-medium">senior-level strategy</span> and{" "}
                <span className="text-foreground/80 font-medium">deep-stack engineering execution</span>. The result?
                Systems that don't just work — they perform, persist, and protect.
              </p>
              <p>
                Founded in Bareilly by a B.Tech engineer and ranked inside the top 4 of Smart India Hackathon 2025,
                Codecyclon is proof that world-class digital architecture has no geographic boundary.
              </p>
              <p>
                You are not hiring developers. You are partnering with a team of architects who see your business
                problem as a systems problem — and systems problems have elegant, permanent solutions.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >
            {STATS.map((stat, i) => (
              <div
                key={i}
                className="glass-card p-10 flex flex-col justify-center items-center text-center hover:border-primary/30 transition-all duration-500 group"
              >
                <div className="text-4xl md:text-5xl font-sans font-black text-primary mb-3 group-hover:scale-110 transition-transform duration-500">
                  {stat.value}
                </div>
                <div className="text-[10px] uppercase tracking-widest text-foreground/40 font-bold">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Interactive Pillars Blueprint Codex ────────────────────── */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Interactive Architecture Matrix</p>
          <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] font-sans font-black uppercase tracking-tighter">
            Pillars & <span className="text-primary">Blueprints.</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-xl mx-auto font-light mt-4">
            Select a core structural pillar to open its technical specification blueprint codex and telemetry parameters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          {/* Pillars List Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-foreground/30 mb-6 font-mono">Structural Pillars</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PILLARS.map((pillar) => {
                const isActive = activePillar === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    onClick={() => setActivePillar(pillar.id)}
                    className={`glass-card p-8 cursor-pointer border-2 transition-all duration-300 select-none flex flex-col justify-between ${
                      isActive
                        ? "border-primary/60 bg-primary/5 shadow-md shadow-primary/5"
                        : "border-border hover:border-foreground/20"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-center mb-6">
                        <div className={`p-3 rounded-xl ${isActive ? "bg-primary text-background" : "bg-primary/10 text-primary"}`}>
                          {pillar.icon}
                        </div>
                        <Badge variant="outline" className={`text-[8px] tracking-widest uppercase ${isActive ? "border-primary/40 text-primary" : "border-border text-foreground/30"}`}>
                          Specs Included
                        </Badge>
                      </div>
                      <h4 className="text-lg font-black uppercase tracking-tighter mb-3 group-hover:text-primary transition-colors">
                        {pillar.title}
                      </h4>
                      <p className="text-sm text-foreground/50 font-light leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-border/40 flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-widest font-bold text-primary font-mono">
                        Inspect Spec Code
                      </span>
                      <ArrowRight size={14} className={`text-primary transition-transform duration-300 ${isActive ? "translate-x-1" : ""}`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Blueprint Specs Terminal Card */}
          <div className="sticky top-32">
            <div className="glass-card border-primary/20 bg-black/95 dark:bg-card-bg shadow-2xl p-8 h-full flex flex-col overflow-hidden text-emerald-400">
              <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full font-mono">
                {/* Terminal Header */}
                <div className="flex justify-between items-center border-b border-emerald-950 pb-6 mb-6">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Terminal size={14} className="text-emerald-500" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500/50">ARCH_BLUEPRINT</span>
                  </div>
                  <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-900/60 uppercase text-[8px] tracking-widest">
                    ACTIVE SOURCE
                  </Badge>
                </div>

                <h3 className="text-sm font-bold text-emerald-300 uppercase tracking-wide mb-6">
                  {currentPillar.blueprintTitle}
                </h3>

                {/* Specs List */}
                <div className="space-y-4 mb-8 flex-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePillar}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      {currentPillar.specLines.map((spec, i) => (
                        <div key={i} className="flex items-start gap-3 text-xs leading-relaxed">
                          <CheckCircle2 size={12} className="text-emerald-500 shrink-0 mt-0.5" />
                          <span className="text-emerald-300/80 font-light">{spec}</span>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Metrics HUD */}
                <div className="border-t border-emerald-950 pt-6 mt-auto">
                  <div className="flex justify-between items-center bg-emerald-950/20 border border-emerald-950/60 p-4 rounded-xl">
                    <div>
                      <div className="text-[8px] uppercase font-bold text-emerald-500/40 tracking-widest mb-1">
                        {currentPillar.metricLabel}
                      </div>
                      <div className="text-2xl font-black text-emerald-400 tracking-tight font-sans">
                        {currentPillar.metricVal}
                      </div>
                    </div>
                    <span className="text-[8px] uppercase font-mono font-bold text-emerald-500/40 tracking-widest">
                      [VERIFIED]
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quote ────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-14 md:p-24 text-center rounded-[3rem] border-primary/20 bg-primary/5 dark:bg-foreground/[0.02]"
        >
          <div className="text-6xl text-primary/20 font-serif leading-none mb-6">"</div>
          <blockquote className="text-2xl md:text-4xl font-sans font-black uppercase tracking-tighter text-foreground leading-tight max-w-3xl mx-auto mb-8">
            I don't just write code.{" "}
            <span className="text-primary">I architect systems that think, scale, and persist.</span>
          </blockquote>
          <cite className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 not-italic">
            — Harsh, Founder · Codecyclon
          </cite>
        </motion.div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-10 px-6 md:px-10 max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10 border-t border-border">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-3">Ready to Build</p>
          <h3 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tighter">
            Let's architect <span className="text-primary">together.</span>
          </h3>
        </div>
        <div className="flex gap-4">
          <Link to="/initiate">
            <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
              Start a Project <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
          <Link to="/services">
            <Button
              variant="outline"
              className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all"
            >
              Services
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
