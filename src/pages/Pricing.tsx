import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Zap, Rocket, Crown, MessageSquare, Clipboard, Layers, Shield, Cpu, Smartphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState, type ReactNode } from "react";

const PLANS = [
  {
    name: "Audit / Small Fix",
    tag: "Low-risk first engagement",
    period: "one-time",
    tagline: "Surgical codebase audit, bottleneck diagnosis, and rapid targeted fixes.",
    icon: <Zap className="w-6 h-6" />,
    color: "from-sky-500/15 to-blue-600/15",
    borderColor: "border-border",
    highlight: false,
    framing: "Low-risk first engagement",
    features: [
      "Deep-dive technical codebase audit",
      "Performance profiling & query bottlenecks",
      "Security & runtime vulnerability check",
      "Surgical bug fixes & quick patch sprint",
      "Prioritized architecture roadmap",
      "3-7 day turnaround",
      "Direct technical consultation call",
    ],
    cta: "Request Audit / Fix",
  },
  {
    name: "MVP Build",
    tag: "Real Entry Tier",
    period: "project",
    tagline: "High-performance working MVP prototype engineered to launch and validate.",
    icon: <Layers className="w-6 h-6" />,
    color: "from-blue-500/15 to-cyan-600/15",
    borderColor: "border-border",
    highlight: false,
    framing: "Your real entry tier",
    features: [
      "Vite + React / Next.js production core",
      "Scalable API routing & relational database",
      "Clean UI component design system",
      "User authentication & session security",
      "Continuous CI/CD & cloud deployment",
      "2–4 week delivery lifecycle",
      "30 days post-launch support",
    ],
    cta: "Build Your MVP",
  },
  {
    name: "Full System",
    tag: "Most Popular",
    period: "project",
    tagline: "Custom full-stack web platforms, mobile apps, or enterprise software engines.",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-primary/25 to-violet-600/25",
    borderColor: "border-primary/50",
    highlight: true,
    framing: "Comprehensive custom software",
    features: [
      "Custom React / Next.js / Flutter systems",
      "Enterprise microservices & distributed API core",
      "Zero-trust security & role-based auth",
      "Optimized database clustering & indexing",
      "Automated CI/CD & multi-cloud deployment",
      "4–8 week milestone-based lifecycle",
      "60 days post-launch support",
    ],
    cta: "Build Full System",
  },
  {
    name: "Retainer",
    tag: "Maintenance & Support",
    period: "month",
    tagline: "Realistic dedicated engineering scope. Honest communication, direct with the founder.",
    icon: <Crown className="w-6 h-6" />,
    color: "from-violet-500/15 to-purple-600/15",
    borderColor: "border-border",
    highlight: false,
    framing: "Realistic dedicated scope",
    features: [
      "Direct founder availability",
      "Proactive system health & uptime monitoring",
      "Bi-weekly security patch engineering",
      "Continuous library & dependency upgrades",
      "Routine bug fixes & minor enhancements",
      "Direct email channel with the founder",
      "Honest, reliable business-hours support",
    ],
    cta: "Request Retainer Plan",
  },
];

const ADD_ONS = [
  "Codebase Technical Audit & Roadmap",
  "Monthly Dedicated Retainer (Base)",
  "Legacy Stack Upgrade & Modernization",
  "Security Penetration & Hardening Audit",
  "Database & Query Performance Tuning",
  "UI/UX System Refresh Sprint",
];

interface CalculatorItem {
  id: string;
  name: string;
  desc: string;
  icon: ReactNode;
}

const CALCULATOR_OPTIONS: CalculatorItem[] = [
  {
    id: "mvp-core",
    name: "MVP Build Base Core",
    desc: "Lightweight frontend & custom API routing prototype.",
    icon: <Zap size={18} className="text-sky-500" />,
  },
  {
    id: "full-scale",
    name: "Full-Scale Enterprise Core",
    desc: "Complete production-ready multi-tenant system architecture.",
    icon: <Layers size={18} className="text-violet-500" />,
  },
  {
    id: "database",
    name: "Custom Database & Cache Cluster",
    desc: "Optimized Postgres/Redis schemas with pooling & scaling configurations.",
    icon: <Cpu size={18} className="text-emerald-500" />,
  },
  {
    id: "security",
    name: "Zero-Trust Security & Auth Bundle",
    desc: "JWT rotation, data encryption at rest/transit, & endpoint hardening.",
    icon: <Shield size={18} className="text-rose-500" />,
  },
  {
    id: "mobile",
    name: "Cross-Platform Mobile Application",
    desc: "Dedicated Flutter/React Native app matching web systems.",
    icon: <Smartphone size={18} className="text-amber-500" />,
  },
  {
    id: "ai-engine",
    name: "AI Agent & LLM Vector RAG Module",
    desc: "Embed search capabilities, semantic parsing, and autonomous chat routing.",
    icon: <Sparkles size={18} className="text-cyan-500" />,
  },
];

export default function Pricing() {
  const [selectedCalcItems, setSelectedCalcItems] = useState<string[]>(["mvp-core"]);
  const [copied, setCopied] = useState(false);

  const handleToggleItem = (id: string) => {
    // Prevent deselecting both cores
    if (id === "mvp-core" && selectedCalcItems.includes(id) && !selectedCalcItems.includes("full-scale")) return;
    if (id === "full-scale" && selectedCalcItems.includes(id) && !selectedCalcItems.includes("mvp-core")) return;

    // Mutually exclusive core selections
    if (id === "mvp-core") {
      setSelectedCalcItems(prev => [...prev.filter(item => item !== "full-scale"), "mvp-core"]);
      return;
    }
    if (id === "full-scale") {
      setSelectedCalcItems(prev => [...prev.filter(item => item !== "mvp-core"), "full-scale"]);
      return;
    }

    if (selectedCalcItems.includes(id)) {
      setSelectedCalcItems(prev => prev.filter(item => item !== id));
    } else {
      setSelectedCalcItems(prev => [...prev, id]);
    }
  };

  const handleCopyScope = () => {
    const selectedText = selectedCalcItems
      .map(id => {
        const item = CALCULATOR_OPTIONS.find(opt => opt.id === id);
        return `- ${item?.name}: ${item?.desc}`;
      })
      .join("\n");

    const fullScopeText = `CODECYCLON PROJECT SCOPE\n-----------------------------\nSelected Modules:\n${selectedText}\n\nQuoted individually after scoping — send this scope to harshvortex001@gmail.com.\n-----------------------------\nScoped on Codecyclon.`;
    
    navigator.clipboard.writeText(fullScopeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-24 px-6 md:px-10 max-w-[1400px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Investment</p>
          <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase mb-8">
            <span className="block text-foreground">Transparent</span>
            <span className="block text-primary">Pricing.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/50 font-light leading-relaxed tracking-tight max-w-2xl mx-auto mb-12">
            Every project is scoped and quoted individually — no fixed-rate menu, no hidden markups. Tell us what you're building and we'll quote it.
          </p>

        </motion.div>
      </section>

      {/* ── Pricing Cards (4 Tiers) ────────────────────── */}
      <section className="px-6 md:px-10 max-w-[1440px] mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="relative flex flex-col"
            >
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                  <Badge className="bg-primary text-background px-4 py-1 text-[9px] uppercase tracking-widest font-bold shadow-lg shadow-primary/30 whitespace-nowrap">
                    ✦ Selected Target
                  </Badge>
                </div>
              )}
              <div
                className={`glass-card h-full flex flex-col p-8 sm:p-9 ${plan.borderColor} ${
                  plan.highlight
                    ? "shadow-[0_0_60px_-15px_rgba(14,165,233,0.4)] dark:shadow-[0_0_60px_-15px_rgba(56,189,248,0.3)] border-primary/60"
                    : ""
                } relative overflow-hidden transition-all duration-500 hover:border-primary/40`}
              >
                {/* Glow */}
                <div
                  className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${plan.color} blur-[80px] pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Plan header */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner ${
                        plan.highlight ? "bg-primary text-background" : ""
                      }`}
                    >
                      {plan.icon}
                    </div>
                    <Badge
                      variant="outline"
                      className="text-[9px] uppercase tracking-widest border-border text-foreground/50 px-2.5 py-1"
                    >
                      {plan.tag}
                    </Badge>
                  </div>

                  <h2 className="text-2xl font-sans font-black uppercase tracking-tight mb-2">{plan.name}</h2>
                  <p className="text-xs text-foreground/50 font-light mb-6 leading-relaxed">{plan.tagline}</p>

                  {/* Framing Indicator */}
                  <div className="mb-6 p-2.5 rounded-xl bg-foreground/[0.03] border border-border/50 text-[10px] font-medium text-foreground/60 flex items-center gap-1.5">
                    <span className="text-primary font-bold uppercase tracking-wider text-[9px]">Framing:</span>
                    <span className="truncate">{plan.framing}</span>
                  </div>

                  {/* Price Block */}
                  <div className="mb-8 pb-6 border-b border-border/70">
                    <div className="text-2xl sm:text-3xl font-sans font-black text-primary tracking-tight">
                      Contact for a quote
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-foreground/30 font-bold mt-1.5">
                      Quoted per project after scoping
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={10} className="text-primary" />
                        </div>
                        <span className="text-xs text-foreground/70 font-light leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link to="/contact">
                    <Button
                      className={`w-full h-12 rounded-xl font-bold uppercase tracking-widest text-[10px] transition-all btn-sweep ${
                        plan.highlight
                          ? "bg-primary text-background shadow-xl shadow-primary/20"
                          : "bg-primary/10 text-primary hover:bg-primary hover:text-background border border-primary/20"
                      }`}
                    >
                      {plan.cta} <ArrowRight size={14} className="ml-1.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Interactive Project Scoper & Calculator ──────────────── */}
      <section className="py-24 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border bg-primary/[0.01]">
        <div className="text-center mb-16">
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Interactive Blueprint Scoper</p>
          <h2 className="text-[clamp(2.5rem,5vw,5.5rem)] font-sans font-black uppercase tracking-tighter leading-none mb-8">
            Estimate Your <span className="text-primary">System.</span>
          </h2>
          <p className="text-lg text-foreground/50 max-w-xl mx-auto font-light">
            Toggle building blocks below to outline your platform's scope, then send it with your project brief for a quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          {/* Options Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-foreground/30 mb-6 font-mono">System Configuration Blocks</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CALCULATOR_OPTIONS.map((item) => {
                const isSelected = selectedCalcItems.includes(item.id);
                return (
                  <div
                    key={item.id}
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    aria-label={`Include ${item.name} in scope: ${item.desc}`}
                    onClick={() => handleToggleItem(item.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleToggleItem(item.id);
                      }
                    }}
                    className={`glass-card p-6 cursor-pointer flex flex-col justify-between border-2 select-none group relative overflow-hidden transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-primary/60 bg-primary/[0.04] dark:bg-primary/[0.06] shadow-lg shadow-primary/5 scale-[1.01]"
                        : "border-border hover:border-foreground/20 hover:scale-[1.01]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`p-2.5 rounded-xl bg-foreground/5 transition-transform duration-500 ${isSelected ? "scale-110 bg-primary/10 text-primary" : ""}`}>
                          {item.icon}
                        </div>
                        <div className="w-5 h-5 rounded-md border border-border flex items-center justify-center overflow-hidden bg-background">
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-2.5 h-2.5 rounded-sm bg-primary"
                              transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            />
                          )}
                        </div>
                      </div>
                      <h4 className={`text-base font-bold uppercase tracking-tight mb-2 transition-colors duration-300 ${isSelected ? "text-primary" : "text-foreground group-hover:text-primary"}`}>
                        {item.name}
                      </h4>
                      <p className="text-xs text-foreground/50 leading-relaxed font-light mb-6">
                        {item.desc}
                      </p>
                    </div>

                    <div className="text-right border-t border-border/40 pt-4 mt-auto">
                      <span className="text-sm font-mono font-black text-primary/70">
                        In scope
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Telemetry Output Summary Card */}
          <div className="sticky top-32">
            <div className="glass-card border-primary/20 bg-background/50 shadow-2xl p-8 relative overflow-hidden">
              {/* Scanline background detail */}
              <div className="absolute inset-0 bg-grid opacity-5 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col h-full font-mono">
                <div className="flex justify-between items-center border-b border-border/80 pb-6 mb-6">
                  <span className="text-[10px] uppercase font-bold text-foreground/30 tracking-widest">YOUR PROJECT SCOPE</span>
                  <Badge className="bg-primary/10 text-primary border-primary/20 uppercase text-[8px] tracking-widest">
                    Live Telemetry
                  </Badge>
                </div>

                <div className="space-y-4 mb-8">
                  <LayoutGroup>
                    <AnimatePresence initial={false}>
                      {selectedCalcItems.map((id) => {
                        const item = CALCULATOR_OPTIONS.find(opt => opt.id === id);
                        if (!item) return null;
                        return (
                          <motion.div
                            key={id}
                            initial={{ opacity: 0, height: 0, y: 5 }}
                            animate={{ opacity: 1, height: "auto", y: 0 }}
                            exit={{ opacity: 0, height: 0, y: -5 }}
                            transition={{ duration: 0.25, ease: "easeInOut" }}
                            className="flex items-start justify-between text-xs gap-4 overflow-hidden"
                          >
                            <span className="text-foreground/60 text-left line-clamp-1">{item.name}</span>
                            <span className="text-foreground font-bold shrink-0 text-primary">✓</span>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </LayoutGroup>
                </div>

                <div className="border-t border-border/80 pt-6 mb-8">
                  <div>
                    <div className="text-[9px] uppercase font-bold text-foreground/30 tracking-widest mb-1">Your Scope</div>
                    <div className="text-xl font-black text-primary tracking-tighter font-sans">
                      {selectedCalcItems.length} module{selectedCalcItems.length === 1 ? "" : "s"} selected
                    </div>
                    <p className="text-xs text-foreground/50 font-light mt-2 leading-relaxed">
                      Every project is quoted individually after scoping. Copy your scope and send it with your brief.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={handleCopyScope}
                    variant="outline"
                    className="w-full h-12 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 border-border text-foreground hover:bg-foreground/5 transition-all"
                  >
                    <Clipboard size={14} />
                    {copied ? "Copied Scope!" : "Copy Scope"}
                  </Button>

                  <Link to="/contact" className="block w-full">
                    <Button className="w-full h-14 rounded-xl text-[10px] bg-primary text-background uppercase tracking-widest font-bold flex items-center justify-center gap-2 btn-sweep shadow-lg shadow-primary/20">
                      Initiate Architecture Strategy <ArrowRight size={14} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Add-ons ──────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Optional Modules</p>
          <h2 className="text-[clamp(2rem,4vw,5rem)] font-sans font-black uppercase tracking-tighter">
            Add-on <span className="text-primary">Services.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ADD_ONS.map((addon, i) => (
            <motion.div
              key={addon}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-card px-8 py-6 flex items-center justify-between group hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Check size={14} className="text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground/70 group-hover:text-foreground transition-colors">
                  {addon}
                </span>
              </div>
              <span className="text-primary font-bold text-xs tracking-wide whitespace-nowrap ml-4">
                Quoted per project
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FAQ Strip ────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-20 items-center">
          <div>
            <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Still Deciding?</p>
            <h2 className="text-[clamp(2rem,4vw,4.5rem)] font-sans font-black uppercase tracking-tighter mb-8">
              Talk to <span className="text-primary">Arch.</span>
            </h2>
            <p className="text-lg text-foreground/50 font-light leading-relaxed mb-10">
              Not sure which engagement fits your project? Our AI Strategist will ask the right questions and recommend the
              exact service scope — for free, in real time. Or email the founder directly.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/contact">
                <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
                  <MessageSquare size={16} className="mr-2" /> Initiate Project Brief
                </Button>
              </Link>
              <a
                href="mailto:harshvortex001@gmail.com"
                className="h-14 px-6 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:brightness-110 transition-all shadow-lg shadow-primary/20 flex items-center gap-2"
              >
                <MessageSquare size={16} />
                harshvortex001@gmail.com
              </a>
            </div>
          </div>

          <div className="space-y-5">
            {[
              { q: "Do you work with international clients?", a: "Yes. We deliver globally. Invoicing is available in INR and USD." },
              { q: "Is there a discovery call before kickoff?", a: "Always. Every project begins with a 30-minute technical alignment session — no charge." },
              { q: "What if my project scope changes?", a: "We scope via milestones. Scope adjustments are discussed transparently and repriced fairly." },
              { q: "Do you offer payment plans?", a: "Yes. For larger projects we split into 2 to 3 milestone-based installments." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-7 hover:border-primary/20 transition-all duration-500"
              >
                <p className="text-sm font-bold text-foreground mb-3">{item.q}</p>
                <p className="text-sm text-foreground/50 font-light leading-relaxed">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
