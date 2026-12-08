import { lazy, Suspense } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Rocket, 
  Cpu, 
  ShieldCheck, 
  BarChart3, 
  Layers, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const NeuralBackground = lazy(() => import("@/src/components/NeuralBackground"));

const OVERVIEW_PILLARS = [
  {
    title: "High-Performance Web & Systems",
    code: "ARC-01",
    icon: <Rocket className="w-6 h-6 text-sky-400" />,
    description:
      "Engineered on modern React, Next.js, and Node backends. Type-safe code, hardened state trees, and tested API layers.",
    tags: ["React 19 / Vite", "Distributed Backends", "Edge Caching"],
  },
  {
    title: "Neural AI & Intelligent Agents",
    code: "NEU-02",
    icon: <Cpu className="w-6 h-6 text-violet-400" />,
    description:
      "Custom LLM orchestrations, RAG pipelines, and vector databases that turn static software into autonomous operational engines.",
    tags: ["Vector Embeddings", "Autonomous Agents", "RAG Systems"],
  },
  {
    title: "Legacy Stack Modernization",
    code: "MOD-03",
    icon: <Layers className="w-6 h-6 text-emerald-400" />,
    description:
      "We audit tangled legacy codebases, eliminate technical debt, and incrementally re-architect systems into type-safe, scale-ready software.",
    tags: ["Codebase Audits", "Microservices", "Zero Downtime"],
  },
  {
    title: "Continuous Ops & Fortification",
    code: "SRE-04",
    icon: <ShieldCheck className="w-6 h-6 text-amber-400" />,
    description:
      "Long-term engineering stewardship. Proactive monitoring, vulnerability patching, database optimization, and direct founder-led maintenance.",
    tags: ["SRE Retainers", "Zero-Trust Security", "Performance Tuning"],
  },
];

const FEATURED_PROJECTS = [
  {
    title: "POSA Ledger",
    category: "Enterprise Fintech",
    code: "PSA-01",
    tags: ["TypeScript", "React", "PostgreSQL"],
    description:
      "High-velocity client financial transaction portal securing ledger syncing and automated invoicing. Hardened for strict compliance and multi-tenant scale.",
    metric: "Double-Entry Ledger Integrity",
    link: "/work/posa",
    color: "from-sky-500/15 to-blue-600/10",
  },
  {
    title: "EduScheduler",
    category: "AI Scheduling Engine",
    code: "SIH-04",
    tags: ["Python", "LangChain", "Next.js"],
    description:
      "Smart India Hackathon 2025 Rank #4 nationwide. Constraint-satisfaction heuristic solver auto-generating complex institutional resource timetables.",
    metric: "Rank #4 in SIH 2025",
    link: "/work/eduscheduler",
    color: "from-amber-500/15 to-orange-600/10",
  },
  {
    title: "RoomPartner",
    category: "Founder Product · Live",
    code: "RMP-00",
    tags: ["Next.js", "Supabase", "Razorpay"],
    description:
      "Broker-free roommate matching with compatibility scoring and household item rentals. Live in production at roompartner-one.vercel.app.",
    metric: "Live in Production",
    link: "/work/roompartner",
    color: "from-emerald-500/15 to-teal-600/10",
  },
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <>
      {/* ── Section 1: Value Proposition (Hero) ──────────────── */}
      <section className="relative min-h-[92vh] flex flex-col justify-center px-6 md:px-10 overflow-hidden pt-20">
        <Suspense fallback={<div className="absolute inset-0 bg-background pointer-events-none z-0" />}>
          <NeuralBackground />
        </Suspense>
        <div className="kinetic-glow" />

        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex self-start items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              Bareilly, India · Engineering Worldwide
            </motion.div>

            <motion.h1 
              variants={itemVariants} 
              className="text-[clamp(2.5rem,6.5vw,7.5rem)] font-sans font-black leading-[0.95] tracking-[-0.04em] mb-8"
            >
              <span className="block text-foreground">We engineer mission-critical web platforms</span>
              <span className="block text-primary drop-shadow-[0_0_35px_rgba(99,102,241,0.25)]">and AI systems</span>
              <span className="block text-foreground">for high-growth companies.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants} 
              className="text-xl md:text-2xl text-foreground/70 max-w-3xl leading-relaxed font-light mb-12 tracking-tight"
            >
              CodeCyclon turns complex technical visions into resilient, high-speed digital products designed to scale with your business.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-5 items-center">
              <Link to="/contact">
                <Button className="h-14 md:h-16 px-8 md:px-10 bg-primary text-background hover:scale-[1.02] active:scale-[0.98] transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 btn-sweep shadow-xl shadow-primary/20">
                  Start Your Project <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/work">
                <Button
                  variant="outline"
                  className="h-14 md:h-16 px-8 md:px-10 border-border text-foreground hover:bg-primary/5 transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3"
                >
                  See Our Work
                </Button>
              </Link>

              <div className="flex items-center gap-8 md:gap-12 pl-6 md:pl-10 border-l border-border mt-4 md:mt-0">
                <div>
                  <a href="https://github.com/harshvortex" target="_blank" rel="noopener noreferrer" className="block">
                    <div className="text-3xl font-sans font-bold text-primary">22</div>
                    <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Public Repositories</div>
                  </a>
                </div>
                <div>
                  <div className="text-3xl font-sans font-bold text-primary">#4</div>
                  <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">SIH 2025 Rank</div>
                </div>
                <div className="hidden sm:block">
                  <Link to="/work/roompartner" className="block">
                    <div className="text-3xl font-sans font-bold text-primary">Live</div>
                    <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">RoomPartner in Production</div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Ambient background illumination */}
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full bg-primary/5 blur-[120px] pointer-events-none hidden lg:block" />
      </section>

      {/* ── Section 2: Studio Overview & Core Capabilities ───── */}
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
              <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Core Overview</p>
              <h2 className="text-[clamp(2.2rem,5vw,5rem)] font-sans font-black tracking-tighter uppercase leading-tight">
                What We <span className="text-primary">Architect.</span>
              </h2>
            </div>
            <p className="text-lg text-foreground/50 font-light max-w-md leading-relaxed">
              We partner with funded startups and enterprise product teams to engineer systems that hold up under real load.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OVERVIEW_PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.code}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="glass-card p-10 md:p-12 rounded-[2rem] border-border hover:border-primary/40 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-foreground/30">
                    {pillar.code}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-sans font-black uppercase tracking-tight mb-4 group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-base text-foreground/50 font-light leading-relaxed mb-8">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-6 border-t border-border/50 flex flex-wrap gap-2">
                {pillar.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-[9px] uppercase tracking-wider border-border text-foreground/50 bg-primary/5 px-2.5 py-1"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section 3: Featured Work Preview ─────────────────── */}
      <section className="py-28 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border bg-primary/[0.01]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
        >
          <div>
            <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-4">Portfolio Preview</p>
            <h2 className="text-[clamp(2.2rem,5vw,5rem)] font-sans font-black tracking-tighter uppercase leading-tight">
              Featured <span className="text-primary">Masterworks.</span>
            </h2>
          </div>
          <Link to="/work">
            <Button
              variant="outline"
              className="h-14 px-8 border-border hover:border-primary/40 text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 hover:bg-primary/5 transition-all"
            >
              View Full Work Catalog <ArrowRight size={15} />
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project, i) => (
            <motion.div
              key={project.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              className="group"
            >
              <div className="glass-card h-full flex flex-col overflow-hidden rounded-[2rem] hover:border-primary/40 transition-all duration-500">
                {/* Visual Header */}
                <div className={`relative h-48 bg-gradient-to-br ${project.color} border-b border-border flex items-center justify-center overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />
                  <span className="text-5xl font-mono font-black text-foreground/10 group-hover:text-primary/20 transition-colors duration-700 select-none">
                    {project.code}
                  </span>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/20 text-primary border border-primary/30 uppercase tracking-widest text-[8px] px-3 py-1">
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="text-[9px] font-mono font-bold text-foreground/50 bg-background/80 px-2.5 py-1 rounded-md border border-border">
                      {project.metric}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-8 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[8px] uppercase tracking-wider border-border text-foreground/40 px-2 py-0.5"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <h3 className="text-2xl font-sans font-black mb-3 uppercase tracking-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-sm text-foreground/50 font-light leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-border/50">
                    <Link
                      to={project.link}
                      className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-5 transition-all duration-300"
                    >
                      Read Case Study <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Section 4: Conversion Strip ─────────────────────── */}
      <section className="py-20 border-t border-border bg-primary/5 dark:bg-foreground/[0.01] px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-3">Ready for Precision</p>
            <h3 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter">
              Let's build your <span className="text-primary">next system.</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact">
              <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:scale-105 transition-all btn-sweep shadow-xl shadow-primary/20">
                Initiate Project Brief <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                variant="outline"
                className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all"
              >
                View Pricing & Retainers
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
