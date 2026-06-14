import { lazy, Suspense, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Rocket, Cpu, ShieldCheck, BarChart3, ArrowUpRight, Crown, Play, Pause, RotateCcw, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const NeuralBackground = lazy(() => import("@/src/components/NeuralBackground"));

const TEASERS = [
  {
    label: "Capabilities",
    title: "Services",
    description: "Discover how we help you build custom systems, upgrade legacy codebases, and maintain software long-term.",
    href: "/services",
    icon: <Rocket className="w-6 h-6" />,
    accent: "from-sky-500/20 to-blue-600/20",
  },
  {
    label: "Portfolio",
    title: "Work",
    description: "Explore our shipped systems — including custom scheduling engines, payment dashboards, and internal platforms.",
    href: "/work",
    icon: <BarChart3 className="w-6 h-6" />,
    accent: "from-violet-500/20 to-purple-600/20",
  },
  {
    label: "Philosophy",
    title: "Ethos",
    description: "Learn about our commitment to clean code, transparent pricing, and direct communication without buzzwords.",
    href: "/ethos",
    icon: <Cpu className="w-6 h-6" />,
    accent: "from-emerald-500/20 to-teal-600/20",
  },
  {
    label: "Investment",
    title: "Pricing",
    description: "Review our transparent plans, customized systems build pricing, and ops retainers.",
    href: "/pricing",
    icon: <Crown className="w-6 h-6" />,
    accent: "from-amber-500/20 to-orange-600/20",
  },
  {
    label: "Get in Touch",
    title: "Initiate",
    description: "Share your project details with us, book a call, or use our interactive planner to scope your budget.",
    href: "/initiate",
    icon: <ShieldCheck className="w-6 h-6" />,
    accent: "from-rose-500/20 to-pink-600/20",
  },
];

const OPERATION_LOGS = [
  { prefix: "SYSTEM", text: "Initializing Core Neural Engine...", type: "info" },
  { prefix: "DB_POOL", text: "PostgreSQL transaction latency stabilized at 4ms", type: "success" },
  { prefix: "SEC_CORE", text: "Zero-Trust credential rotation verified successfully", type: "success" },
  { prefix: "HEALTH", text: "Global CDN Edge Nodes reporting 100% active state", type: "info" },
  { prefix: "SLA_MON", text: "Current Booking cycle Q3 2026: Slots Available", type: "warning" },
  { prefix: "SOLVER", text: "AI Scheduling Engine heuristics executed in 9.2ms", type: "success" },
  { prefix: "DEPL_CD", text: "CI/CD container deployment active - 0 bottlenecks", type: "info" },
  { prefix: "AUDIT_N", text: "Vulnerability analysis: 0 warnings, 0 CVEs found", type: "success" },
  { prefix: "MEM_POOL", text: "Buffer cache pruned - freed 124MB redundant buffers", type: "info" },
  { prefix: "NET_EDGE", text: "Global system routing ping: US-East: 12ms, IN-West: 4ms", type: "success" },
];

export default function Home() {
  const [logs, setLogs] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(true);
  const logIndexRef = useRef(0);
  const logScrollRef = useRef<HTMLDivElement>(null);

  // Operations Terminal Logs Effect
  useEffect(() => {
    // Initial logs load
    const initialLogs = [
      `[${new Date().toLocaleTimeString()}] [SYSTEM] Codecyclon core kernel active.`,
      `[${new Date().toLocaleTimeString()}] [NET_EDGE] Listening for remote engineering requests.`,
    ];
    setLogs(initialLogs);

    const interval = setInterval(() => {
      if (!isRunning) return;
      const logTemplate = OPERATION_LOGS[logIndexRef.current];
      const timeStr = new Date().toLocaleTimeString();
      const prefixCol = logTemplate.type === "success" ? "✔" : logTemplate.type === "warning" ? "⚠" : "ℹ";
      const newLog = `[${timeStr}] [${logTemplate.prefix}] ${prefixCol} ${logTemplate.text}`;

      setLogs(prev => {
        const updated = [...prev, newLog];
        // Limit to last 20 logs for console size
        return updated.slice(-20);
      });

      logIndexRef.current = (logIndexRef.current + 1) % OPERATION_LOGS.length;
    }, 2000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Scroll to bottom on new log
  useEffect(() => {
    if (logScrollRef.current) {
      logScrollRef.current.scrollTop = logScrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleManualTriggerLog = () => {
    const timeStr = new Date().toLocaleTimeString();
    const customLog = `[${timeStr}] [BENCHMARK] ⚡ Simulated load: 10,000 req/sec pipeline test successful.`;
    setLogs(prev => [...prev, customLog].slice(-20));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 overflow-hidden pt-20">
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
              Bareilly, India · Global Delivery
            </motion.div>

            <motion.h1 
              variants={itemVariants} 
              className="text-[clamp(3rem,8.5vw,9.5rem)] font-sans font-black leading-[0.85] tracking-[-0.04em] mb-8 uppercase"
            >
              <span className="block text-foreground">Architecting</span>
              <span className="block text-primary drop-shadow-[0_0_35px_rgba(99,102,241,0.25)]">Digital</span>
              <span className="block text-foreground">Systems.</span>
            </motion.h1>

            <motion.p 
              variants={itemVariants} 
              className="text-xl md:text-2xl text-foreground/50 max-w-xl leading-relaxed font-light mb-12 tracking-tight"
            >
              We are a dedicated team of engineers and problem solvers. We design and build{" "}
              <span className="text-foreground font-medium">websites, apps, and custom systems</span>, provide reliable{" "}
              <span className="text-foreground font-medium">long-term maintenance</span>, and modernize or run{" "}
              <span className="text-foreground font-medium">your existing software</span>. No fluff—just high-performing tech.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-5 items-center">
              <Link to="/initiate">
                <Button className="h-14 md:h-16 px-8 md:px-10 bg-primary text-background hover:scale-[1.02] active:scale-[0.98] transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 btn-sweep shadow-xl shadow-primary/20">
                  Start a Project <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/work">
                <Button
                  variant="outline"
                  className="h-14 md:h-16 px-8 md:px-10 border-border text-foreground hover:bg-primary/5 transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3"
                >
                  View Work
                </Button>
              </Link>

              <div className="flex items-center gap-8 md:gap-12 pl-6 md:pl-10 border-l border-border mt-4 md:mt-0">
                <div>
                  <div className="text-3xl font-sans font-bold text-primary">26+</div>
                  <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Repos Shipped</div>
                </div>
                <div>
                  <div className="text-3xl font-sans font-bold text-primary">#4</div>
                  <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">SIH 2025 Rank</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Ambient orb */}
        <div className="absolute right-[-15%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none hidden lg:block" />
      </section>

      {/* ── Live Operations Terminal Log Console ──────────── */}
      <section className="py-24 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <Badge className="bg-primary/10 text-primary border-primary/20 uppercase tracking-widest text-[9px] px-4 py-1.5 mb-6">
              <Activity size={10} className="mr-2 animate-pulse text-primary" /> Active Stream
            </Badge>
            <h2 className="text-4xl md:text-5xl font-sans font-black uppercase tracking-tighter mb-6">
              Operations <span className="text-primary">Stream.</span>
            </h2>
            <p className="text-lg text-foreground/50 font-light leading-relaxed mb-8">
              Watch Codecyclon's live background infrastructure simulation checkups. We maintain sub-100ms API endpoints, automate databases, and run zero-trust fortresses.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setIsRunning(!isRunning)}
                variant="outline"
                className="h-12 border-border text-foreground hover:bg-foreground/5 flex items-center gap-2 rounded-xl text-[10px] font-bold uppercase tracking-widest"
              >
                {isRunning ? <Pause size={12} /> : <Play size={12} />}
                {isRunning ? "Pause Telemetry" : "Resume Telemetry"}
              </Button>
              <Button
                onClick={() => setLogs([])}
                variant="outline"
                className="h-12 border-border text-foreground hover:bg-foreground/5 flex items-center gap-2 rounded-xl text-[10px] font-bold uppercase tracking-widest"
              >
                <RotateCcw size={12} /> Clear Console
              </Button>
              <Button
                onClick={handleManualTriggerLog}
                className="h-12 bg-primary text-background flex items-center gap-2 rounded-xl text-[10px] font-bold uppercase tracking-widest btn-sweep shadow-lg shadow-primary/10"
              >
                Simulate Load
              </Button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="glass-card border-primary/20 overflow-hidden rounded-[2rem] bg-black/95 dark:bg-card-bg">
              {/* Terminal Title Bar */}
              <div className="px-6 py-4 bg-foreground/5 border-b border-border/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-foreground/30">
                  console@codecyclon: ~/telemetry_hub
                </span>
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              </div>

              {/* Terminal Body with Scanline */}
              <div 
                ref={logScrollRef}
                className="scanline p-8 h-80 overflow-y-auto font-mono text-[11px] leading-relaxed text-emerald-400 space-y-2 select-text scrollbar-none bg-black/95"
              >
                <div className="relative z-20">
                  <AnimatePresence>
                    {logs.map((log, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                        className="whitespace-pre-wrap hover:bg-white/5 px-2 py-0.5 rounded transition-colors text-glow-accent"
                        style={{ textShadow: "0 0 5px rgba(52, 211, 153, 0.5)" }}
                      >
                        {log}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  <div className="inline-block w-2 h-4 bg-emerald-400 animate-pulse ml-1 align-middle" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marquee ──────────────────────────────────────── */}
      <section className="py-20 bg-primary/5 dark:bg-foreground/[0.02] border-y border-border overflow-hidden">
        <div className="marquee-track flex gap-24 items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-24 items-center shrink-0">
              {["CONSULTING", "CLEAN CODE", "MAINTENANCE", "UPGRADES", "WEB SYSTEMS", "CUSTOM SOFTWARE", "TRANSPARENCY", "RELIABILITY"].map(
                (word) => (
                  <span
                    key={word}
                    className="text-5xl md:text-7xl font-sans font-black opacity-[0.05] hover:opacity-100 hover:text-primary transition-all duration-500 cursor-default tracking-tighter"
                  >
                    {word}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── Navigation Teasers ───────────────────────────── */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Explore the Studio</p>
          <h2 className="text-[clamp(2rem,5vw,5rem)] font-sans font-black tracking-tighter uppercase">
            Where do you want <br />
            <span className="text-primary">to begin?</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TEASERS.map((t, i) => (
            <motion.div
              key={t.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className={i === 4 ? "md:col-span-2" : ""}
            >
              <Link to={t.href} className="group block h-full">
                <div className="glass-card h-full p-10 md:p-14 relative overflow-hidden flex flex-col justify-between min-h-[300px] hover:border-primary/30 transition-all duration-500">
                  {/* Glow blob */}
                  <div
                    className={`absolute -right-8 -top-8 w-64 h-64 rounded-full bg-gradient-to-br ${t.accent} blur-[90px] opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-8">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 group-hover:bg-primary group-hover:text-background transition-all duration-500 shadow-inner">
                        {t.icon}
                      </div>
                      <ArrowUpRight
                        size={20}
                        className="text-foreground/20 group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-500"
                      />
                    </div>

                    <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-3">{t.label}</p>
                    <h3 className="text-4xl md:text-5xl font-sans font-black uppercase tracking-tighter mb-5 group-hover:text-primary transition-colors duration-500">
                      {t.title}
                    </h3>
                    <p className="text-lg text-foreground/50 font-light leading-relaxed max-w-sm">{t.description}</p>
                  </div>

                  <div className="relative z-10 mt-10 pt-6 border-t border-border/50">
                    <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-6 transition-all duration-500">
                      Enter {t.title} <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA strip ─────────────────────────────── */}
      <section className="py-20 border-t border-border bg-primary/5 dark:bg-foreground/[0.01] px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-3">Open to new clients</p>
            <h3 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter">
              Ready to <span className="text-primary">architect?</span>
            </h3>
          </div>
          <div className="flex gap-4">
            <Link to="/initiate">
              <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:scale-105 transition-all btn-sweep shadow-xl shadow-primary/20">
                Start a Project <ArrowRight size={16} className="ml-2" />
              </Button>
            </Link>
            <a href="mailto:harshvortex001@gmail.com">
              <Button
                variant="outline"
                className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all"
              >
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
