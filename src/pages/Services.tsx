import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Rocket, Cpu, ShieldCheck, Zap, Check, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface TechCategory {
  category: string;
  items: string[];
}

interface SLAItem {
  name: string;
  val: string;
}

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  tagline: string;
  color: string;
  description: string;
  technologies: TechCategory[];
  slas: SLAItem[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "systems-development",
    icon: <Rocket className="w-6 h-6" />,
    title: "Systems & App Development",
    tagline: "We design and build custom systems, applications, and websites from scratch.",
    color: "from-sky-500/15 to-blue-600/15",
    description: "From high-performance React/Next.js platforms to robust mobile applications, we engineer scalable digital infrastructure designed to perform under high concurrent loads.",
    technologies: [
      { category: "Frontend Core", items: ["React 19", "Next.js App Router", "Tailwind CSS", "Flutter"] },
      { category: "Backend / API", items: ["Node.js", "Express", "FastAPI Core", "Go Core"] },
      { category: "Database / Queue", items: ["PostgreSQL", "Redis Cache", "MongoDB", "RabbitMQ"] },
    ],
    slas: [
      { name: "Target API Latency", val: "Sub-50ms Edge p95" },
      { name: "Production Uptime SLA", val: "99.9% Operational Guarantee" },
      { name: "Security Architecture", val: "Zero-Trust Encryption" },
    ]
  },
  {
    id: "strategic-consultancy",
    icon: <Cpu className="w-6 h-6" />,
    title: "Strategic Tech Consultancy",
    tagline: "Solve complex architectural bottlenecks and structure technical paths.",
    color: "from-violet-500/15 to-purple-600/15",
    description: "Our senior architects perform deep-dive reviews of your legacy codebases, infrastructure setups, and database designs to locate operational friction and establish concrete roadmaps.",
    technologies: [
      { category: "Audit Targets", items: ["Codebase Quality", "Query Profiling", "Security Auditing"] },
      { category: "Deliverables", items: ["12-24 Month Roadmap", "Entity Diagrams", "Dependency Trees"] },
      { category: "Operations", items: ["Cost Optimization", "Refactoring Matrices", "CI/CD Maps"] },
    ],
    slas: [
      { name: "Audit Depth Coverage", val: "Full Stack Profile" },
      { name: "Alignment Turnaround", val: "7-10 Business Days" },
      { name: "Roadmap Actionability", val: "100% Executable Specs" },
    ]
  },
  {
    id: "legacy-upgrades",
    icon: <Zap className="w-6 h-6" />,
    title: "Legacy Modernization & Upgrades",
    tagline: "Modernize outdated tech stacks, refactor code bases, and migrate cleanly.",
    color: "from-emerald-500/15 to-teal-600/15",
    description: "Breathe new life into aging systems. We upgrade libraries, refactor monolithic paths into decoupled modules, resolve deep technical debt, and execute risk-free cloud migrations.",
    technologies: [
      { category: "Refactoring Paths", items: ["PHP/Rails to Next.js", "React Class to Functional", "CommonJS to ESM"] },
      { category: "Cloud Migrations", items: ["AWS ECS", "Vercel Enterprise", "Docker Containers"] },
      { category: "Modern Core", items: ["Vite Bundler", "React 19 Compiler", "TypeScript Strict"] },
    ],
    slas: [
      { name: "Downtime Safety Margin", val: "Zero Downtime Deployments" },
      { name: "System Speedup Ratio", val: "2x - 5x Page Load Acceleration" },
      { name: "Dependency Cleanup", val: "100% Deprecation Resolution" },
    ]
  },
  {
    id: "maintenance-operations",
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Ops & Dedicated Maintenance",
    tagline: "Run and secure your existing or new software systems with proactive SLA support.",
    color: "from-rose-500/15 to-pink-600/15",
    description: "Proactive hosting management, automated daily backup protocols, continuous security patch integrations, and dedicated query and application performance monitoring.",
    technologies: [
      { category: "Monitoring HUD", items: ["Uptime Status Pings", "Memory Leak Monitors", "Query Telemetry"] },
      { category: "Security Patches", items: ["CVE Hot-Fixing", "Port Audits", "Auth Shield Rotations"] },
      { category: "Database Health", items: ["Index Pruning", "Cache Re-indexing", "Log Pruning Sprints"] },
    ],
    slas: [
      { name: "SLA Response Window", val: "< 15-Minute Critical Triage" },
      { name: "Database Backup Policy", val: "Hourly Redundant Sinks" },
      { name: "Active Retainer Scope", val: "24/7/365 Standby Squad" },
    ]
  }
];

const PROCESS = [
  { step: "01", title: "Audit & Align", desc: "Stack evaluation, discovery, & strategic troubleshooting blueprint." },
  { step: "02", title: "Architecture", desc: "System design, refactoring mappings, or UI/UX schematics." },
  { step: "03", title: "Engineering", desc: "Writing modular code, upgrading legacy libraries, & custom building." },
  { step: "04", title: "Modernize & Launch", desc: "Safe cloud migrations, deep QA testing, & seamless transition." },
  { step: "05", title: "Run & Maintain", desc: "Continuous SLA support, health telemetry, & iterative enhancements." },
];

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState<string>("systems-development");

  const currentService = SERVICES_DATA.find(s => s.id === activeServiceId) || SERVICES_DATA[0];

  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-24 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Capabilities</p>
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase">
              <span className="block text-foreground">How We</span>
              <span className="block text-primary">Help.</span>
            </h1>
            <div className="lg:max-w-md pt-4">
              <p className="text-xl md:text-2xl text-foreground/50 font-light leading-relaxed tracking-tight mb-8">
                We focus on solving your real-world technical problems. From consulting and custom development to codebase upgrades and ongoing support.
              </p>
              <Link to="/initiate">
                <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 btn-sweep shadow-xl shadow-primary/20">
                  Start a Project <ArrowRight size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Interactive Modular Service Configurator ────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <div className="text-center mb-16">
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Interactive Capability Matrix</p>
          <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] font-sans font-black uppercase tracking-tighter mb-4">
            Service <span className="text-primary">Configurator.</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-xl mx-auto font-light">
            Select a service stream to inspect our engineering stack matrices and performance target SLAs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-stretch">
          {/* Services List Column */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-foreground/30 mb-6 font-mono">Service Streams</h3>
            <div className="flex flex-col gap-4 relative">
              {SERVICES_DATA.map((service) => {
                const isActive = activeServiceId === service.id;
                return (
                  <div
                    key={service.id}
                    onClick={() => setActiveServiceId(service.id)}
                    className="relative p-6 cursor-pointer border rounded-[2rem] transition-all duration-500 select-none flex items-center gap-5 overflow-hidden group border-border/60"
                  >
                    {/* Animated Sliding Background */}
                    {isActive && (
                      <motion.div
                        layoutId="activeServiceStream"
                        className="absolute inset-0 bg-primary/[0.04] dark:bg-primary/[0.06] border-2 border-primary/45 rounded-[2rem] z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {/* Hover border overlay */}
                    {!isActive && (
                      <div className="absolute inset-0 border border-transparent group-hover:border-foreground/10 dark:group-hover:border-white/10 rounded-[2rem] transition-colors duration-300 z-0" />
                    )}

                    <div className="relative z-10 flex items-center gap-5 w-full">
                      <div className={`p-3 rounded-xl shrink-0 transition-all duration-500 ${isActive ? "bg-primary text-background scale-105 shadow-lg shadow-primary/25" : "bg-primary/10 text-primary group-hover:bg-primary/20"}`}>
                        {service.icon}
                      </div>
                      <div className="text-left">
                        <h4 className={`text-sm font-black uppercase tracking-tight transition-colors duration-300 ${isActive ? "text-primary text-glow" : "text-foreground"}`}>
                          {service.title}
                        </h4>
                        <p className="text-[10px] text-foreground/40 font-mono tracking-wider mt-1 line-clamp-1">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Configurator Details Terminal Board */}
          <div className="lg:col-span-2">
            <div className="glass-card border-primary/20 bg-background/50 p-8 h-full flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentService.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col h-full justify-between"
                  >
                    <div>
                      {/* Board Header */}
                      <div className="flex justify-between items-center border-b border-border/80 pb-6 mb-8">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-foreground/30 tracking-widest block mb-1">SELECTED CONFIG</span>
                          <h3 className="text-2xl font-sans font-black uppercase tracking-tighter text-primary">
                            {currentService.title}
                          </h3>
                        </div>
                        <Badge className="bg-primary/10 text-primary border-primary/20 uppercase text-[9px] tracking-widest h-7 shrink-0">
                          SLA Checked
                        </Badge>
                      </div>

                      <p className="text-base text-foreground/70 font-light leading-relaxed mb-8">
                        {currentService.description}
                      </p>

                      {/* Tech Categories Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {currentService.technologies.map((tech, i) => (
                          <div key={i} className="glass-card p-5 border-border bg-foreground/[0.01]">
                            <h5 className="text-[10px] uppercase font-mono font-bold text-foreground/40 tracking-widest mb-3 border-b border-border/40 pb-2">
                              {tech.category}
                            </h5>
                            <div className="flex flex-wrap gap-1.5">
                              {tech.items.map((item, idx) => (
                                <Badge key={idx} variant="outline" className="text-[8px] uppercase tracking-wider border-border bg-primary/5 text-foreground/60 px-2 py-0.5">
                                  {item}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* SLAs Performance Row */}
                    <div>
                      <div className="border-t border-border/80 pt-6 mt-auto">
                        <h5 className="text-[10px] uppercase font-mono font-bold text-foreground/30 tracking-widest mb-4">Engineering Target SLAs</h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {currentService.slas.map((sla, i) => (
                            <div key={i} className="flex items-center gap-3 bg-foreground/[0.02] border border-border/60 p-4 rounded-xl">
                              <CheckCircle2 size={14} className="text-primary shrink-0" />
                              <div>
                                <div className="text-[8px] uppercase font-bold text-foreground/40 tracking-widest mb-0.5">{sla.name}</div>
                                <div className="text-sm font-black text-foreground tracking-tight">{sla.val}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-border/80">
                        <Link to="/initiate">
                          <Button className="h-12 px-6 bg-primary text-background rounded-xl font-bold uppercase tracking-widest text-[9px] flex items-center gap-2 btn-sweep shadow-lg shadow-primary/10">
                            Configure Stream <ArrowRight size={12} />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────── */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Methodology</p>
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-black leading-tight uppercase tracking-tighter">
            How We <span className="text-primary">Work.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {PROCESS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 text-center group relative overflow-hidden flex flex-col items-center justify-center min-h-[220px] hover:border-primary/30 transition-all duration-500"
            >
              <div className="text-6xl font-black text-primary/8 group-hover:text-primary/20 transition-colors duration-500 absolute top-4 right-5 font-mono">
                {item.step}
              </div>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black text-sm mb-5 font-mono group-hover:bg-primary group-hover:text-background transition-all duration-500">
                {item.step}
              </div>
              <h3 className="text-xl font-bold mb-3 text-foreground uppercase tracking-wider group-hover:text-primary transition-colors duration-500">
                {item.title}
              </h3>
              <p className="text-sm text-foreground/50 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-12 md:p-20 text-center rounded-[3rem] border-primary/20 bg-primary/5 dark:bg-foreground/[0.02]"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Ready to Engage</p>
          <h2 className="text-[clamp(2rem,5vw,5rem)] font-sans font-black uppercase tracking-tighter mb-8">
            Let's architect <span className="text-primary">your system.</span>
          </h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/initiate">
              <Button className="h-14 px-10 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
                Initiate Project <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button
                variant="outline"
                className="h-14 px-10 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all"
              >
                View Pricing
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
