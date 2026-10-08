import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Cpu, 
  Globe, 
  Users, 
  Target, 
  Terminal, 
  CheckCircle2, 
  Github, 
  Linkedin, 
  Award, 
  Compass, 
  Flame
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
    desc: "Every system we design anticipates 5+ years of scale. Strict TypeScript types, decoupled services, and zero technical debt.",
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
    desc: "Architecture-first thinking accelerates delivery. We move fast because our foundational systems are engineered cleanly from day one.",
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
    desc: "AI is not a feature bolted on. We embed intelligence as an infrastructure layer — from vector search to autonomous agent loops.",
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
    id: "client",
    icon: <Users className="w-6 h-6" />,
    title: "Client-First Ownership",
    desc: "Your intellectual property is 100% yours. We build the fortress; you hold every key, credential, repository, and database secret.",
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
];

const TEAM_MEMBERS = [
  {
    name: "Harshwardhan",
    role: "Founder & Principal Systems Architect",
    pedigree: "Invertis University · SIH 2025 Rank #4 Finalist",
    bio: "Systems architect and lead engineer behind 26+ production systems including POSA Ledger and EduScheduler. Specializes in distributed high-concurrency systems, low-latency microservices, and AI heuristic solvers.",
    skills: ["Distributed Architecture", "TypeScript / React", "PostgreSQL / Redis", "LangChain / AI Solvers"],
    github: "https://github.com/harshvortex",
    linkedin: "https://linkedin.com/in/harshwardhan-259674313",
    highlight: true,
  },
  {
    name: "Neural & Agentic Systems Squad",
    role: "AI Architecture & Vector Engineering",
    pedigree: "Specialized Deep-Learning & NLP Practitioners",
    bio: "Dedicated engineers orchestrating recursive LLM agent loops, RAG vector pipelines, semantic indexing with ChromaDB and pgvector, and automated institutional workflows.",
    skills: ["RAG Pipelines", "ChromaDB / pgvector", "Prompt Evaluation", "Autonomous Agent Workflows"],
    github: "https://github.com/harshvortex/Helpmate",
    linkedin: "https://linkedin.com/in/harshwardhan-259674313",
    highlight: false,
  },
  {
    name: "Full-Stack & Cloud SRE Squad",
    role: "Infrastructure & Platform Resilience",
    pedigree: "Cloud-Native DevOps & Reliability Specialists",
    bio: "Ensures sub-100ms API response times, zero-downtime CI/CD container pipelines, edge CDN caching, multi-region replication, and continuous automated backup strategies.",
    skills: ["Docker & Kubernetes", "GitHub Actions CI/CD", "AWS / Vercel Edge", "PostgreSQL Query Tuning"],
    github: "https://github.com/harshvortex",
    linkedin: "https://linkedin.com/in/harshwardhan-259674313",
    highlight: false,
  },
  {
    name: "Digital Fortification & Security",
    role: "Cybersecurity & Vulnerability Audit",
    pedigree: "Zero-Trust Protocol Implementation",
    bio: "Responsible for comprehensive threat modeling, CVE penetration testing, cryptographic token rotation, and ironclad client IP compartmentalization.",
    skills: ["Zero-Trust Architecture", "Penetration Audits", "JWT / OAuth Rotation", "GDPR / Compliance"],
    github: "https://github.com/harshvortex",
    linkedin: "https://linkedin.com/in/harshwardhan-259674313",
    highlight: false,
  },
];

const MILESTONES = [
  { year: "2023", title: "Codecyclon Inception", desc: "Founded in Bareilly with a mandate to eliminate generic agency bloat and deliver hardened, senior-level code." },
  { year: "2024", title: "Scale to Enterprise Fintech", desc: "Delivered POSA Ledger and scalable transaction pipelines for multi-client operational deployments." },
  { year: "2025", title: "National Recognition — SIH Rank #4", desc: "Selected and ranked 4th nationally at Smart India Hackathon for EduScheduler, an AI constraint solver." },
  { year: "2026", title: "Global Systems Delivery", desc: "Expanding operational retainers across international clients with 26+ shipped production repositories." },
];

export default function Ethos() {
  const [activePillar, setActivePillar] = useState<string>("longevity");
  const currentPillar = PILLARS.find(p => p.id === activePillar) || PILLARS[0];

  return (
    <div className="min-h-screen pb-40">
      {/* ── Section 1: Header ─────────────────────────────── */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8">
            <Compass size={13} className="text-primary" />
            About Codecyclon · Origin & Ethos
          </div>

          <h1 className="text-[clamp(3rem,7.5vw,8.5rem)] font-sans font-black leading-[0.88] tracking-tighter uppercase mb-10">
            <span className="block text-foreground">We Don't</span>
            <span className="block text-foreground">Build Code.</span>
            <span className="block text-primary">We Architect</span>
            <span className="block text-primary">Futures.</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/60 font-light max-w-3xl leading-relaxed tracking-tight">
            Codecyclon is an engineering-first software development studio headquartered in Bareilly, India,
            building resilient digital systems for technical founders, funded startups, and enterprise teams globally.
          </p>
        </motion.div>
      </section>

      {/* ── Section 2: Story & Founding Heritage ─────────── */}
      <section className="py-24 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Our Origin</p>
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter mb-8 leading-tight">
              The <span className="text-primary">Story.</span>
            </h2>

            <div className="space-y-6 text-lg text-foreground/60 font-light leading-relaxed tracking-tight">
              <p>
                Codecyclon began with a straightforward conviction: the modern software industry is drowning in 
                bloated frameworks, outsourced mediocrity, and disposable codebases that collapse after the first funding round.
              </p>
              <p>
                Founded by Harshwardhan during his computer science engineering tenure at Invertis University, 
                Codecyclon proved that top-tier digital architecture has no geographic boundary. In 2025, our AI scheduling engine 
                <span className="text-foreground font-medium"> EduScheduler</span> clinched 
                <span className="text-primary font-bold"> National Rank #4</span> in the Smart India Hackathon against premier technical institutions.
              </p>
              <p>
                Today, with over 26 production repositories shipped, we operate not as a vendor who writes tickets, 
                but as a dedicated technical partner who architects software to outlast changes in trends, scale, and personnel.
              </p>
            </div>
          </motion.div>

          {/* Timeline Milestones */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Growth Trajectory</p>
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border-border space-y-8">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start">
                  <div className="flex flex-col items-center">
                    <span className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary font-mono text-xs font-bold shrink-0">
                      {m.year}
                    </span>
                    {i !== MILESTONES.length - 1 && <div className="w-px h-12 bg-border my-2" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-sans font-black uppercase tracking-tight text-foreground mb-1">
                      {m.title}
                    </h3>
                    <p className="text-sm text-foreground/50 font-light leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Section 3: Mission & Core Directives ──────────── */}
      <section className="py-24 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border bg-primary/[0.01]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Core Principles</p>
          <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-sans font-black uppercase tracking-tighter leading-tight">
            Our <span className="text-primary">Mission.</span>
          </h2>
          <p className="text-xl text-foreground/60 font-light mt-4 leading-relaxed">
            To build software fortresses: systems engineered with such discipline, speed, and architectural depth 
            that our clients dominate their markets and sleep soundly knowing their digital backbone is unbreakable.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((p) => (
            <div
              key={p.id}
              className="glass-card p-8 rounded-[2rem] border-border hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6">
                  {p.icon}
                </div>
                <h3 className="text-lg font-sans font-black uppercase tracking-tight mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-foreground/50 font-light leading-relaxed mb-6">
                  {p.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-border/50 flex justify-between items-center text-xs font-mono">
                <span className="text-foreground/40">{p.metricLabel}</span>
                <span className="text-primary font-bold">{p.metricVal}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Section 4: Team & Leadership ─────────────────── */}
      <section className="py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Engineering Leadership</p>
              <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-sans font-black uppercase tracking-tighter leading-tight">
                The <span className="text-primary">Architects.</span>
              </h2>
            </div>
            <p className="text-lg text-foreground/50 font-light max-w-md leading-relaxed">
              No junior layers or disconnected sales reps. You collaborate directly with senior technical practitioners.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className={`glass-card p-10 rounded-[2rem] border transition-all duration-500 flex flex-col justify-between ${
                member.highlight ? "border-primary/40 shadow-lg shadow-primary/5" : "border-border hover:border-primary/30"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-6">
                  <div>
                    {member.highlight && (
                      <Badge className="bg-primary text-background uppercase tracking-widest text-[8px] font-bold px-3 py-1 mb-3">
                        Lead Architect & Founder
                      </Badge>
                    )}
                    <h3 className="text-2xl md:text-3xl font-sans font-black uppercase tracking-tight text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm font-mono text-primary mt-1 font-medium">{member.role}</p>
                    <p className="text-xs text-foreground/40 mt-1">{member.pedigree}</p>
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={member.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-foreground/50 hover:text-primary hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      aria-label={`View ${member.name}'s GitHub profile (opens in a new tab)`}
                    >
                      <Github size={15} />
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-xl border border-border flex items-center justify-center text-foreground/50 hover:text-primary hover:border-primary/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      aria-label={`Connect with ${member.name} on LinkedIn (opens in a new tab)`}
                    >
                      <Linkedin size={15} />
                    </a>
                  </div>
                </div>

                <p className="text-base text-foreground/60 font-light leading-relaxed mb-8">
                  {member.bio}
                </p>
              </div>

              <div className="pt-6 border-t border-border/50">
                <div className="text-[10px] font-mono uppercase tracking-widest text-foreground/30 mb-3 font-bold">
                  Core Specializations
                </div>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-[9px] uppercase tracking-wider border-border text-foreground/50 bg-primary/5 px-2.5 py-1"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section 5: Founder Quote & CTA ───────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-12 md:p-20 text-center rounded-[3rem] border-primary/20 bg-primary/5 dark:bg-foreground/[0.02] mb-20"
        >
          <div className="text-5xl text-primary/30 font-serif leading-none mb-6">"</div>
          <blockquote className="text-2xl md:text-3xl font-sans font-black uppercase tracking-tighter text-foreground leading-snug max-w-3xl mx-auto mb-6">
            We do not sell hours. We architect assets that compound in value, secure your sovereignty, and scale seamlessly.
          </blockquote>
          <cite className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/40 not-italic">
            — Harshwardhan, Founder & Principal Architect · Codecyclon
          </cite>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-2">Partner with Codecyclon</p>
            <h3 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tighter">
              Ready to architect <span className="text-primary">together?</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact">
              <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
                Initiate Project Brief <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                variant="outline"
                className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all"
              >
                Review Investment Plans
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
