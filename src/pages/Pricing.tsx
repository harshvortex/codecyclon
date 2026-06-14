import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Zap, Rocket, Crown, MessageSquare, Clipboard, Layers, Shield, Cpu, Smartphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const PLANS = [
  {
    name: "Ignition Sprint",
    tag: "Audit & Rapid Dev",
    price: "₹2,49,999",
    priceUSD: "$2,999",
    period: "one-time",
    tagline: "Comprehensive codebase audit & high-performance MVP setup.",
    icon: <Zap className="w-6 h-6" />,
    color: "from-sky-500/15 to-blue-600/15",
    borderColor: "border-border",
    highlight: false,
    features: [
      "Deep-dive technical codebase audit",
      "Vite + React / Next.js production boilerplate",
      "Tailored UI component design system",
      "Speed, security, & database runtime audit",
      "1 comprehensive iteration sprint",
      "2-week priority turnaround",
      "30 days post-launch support SLA",
    ],
    cta: "Start Ignition",
  },
  {
    name: "Systems Build",
    tag: "Most Popular",
    price: "₹6,49,999",
    priceUSD: "$7,999",
    period: "project",
    tagline: "Custom full-stack web platforms, mobile apps, or engines.",
    icon: <Rocket className="w-6 h-6" />,
    color: "from-primary/20 to-violet-600/20",
    borderColor: "border-primary/40",
    highlight: true,
    features: [
      "Custom React / Next.js / Flutter systems",
      "Scalable API core & database schema",
      "Modern dependency refactoring",
      "Zero-trust authentication & data encryption",
      "Continuous CI/CD & cloud deployment setup",
      "3 comprehensive iteration sprints",
      "4–6 week delivery lifecycle",
      "90 days post-launch warranty SLA",
    ],
    cta: "Choose Systems Build",
  },
  {
    name: "Operational Retainer",
    tag: "Maintenance & Scale",
    price: "₹1,24,999/mo",
    priceUSD: "$1,499/mo",
    period: "month",
    tagline: "Proactive engineering retainer to run and scale systems.",
    icon: <Crown className="w-6 h-6" />,
    color: "from-violet-500/15 to-purple-600/15",
    borderColor: "border-border",
    highlight: false,
    features: [
      "Dedicated senior SLA engineering squad",
      "Proactive 24/7 server & DB telemetry",
      "Bi-weekly security patch engineering",
      "Continuous library dependency upgrades",
      "Optimized query & server tuning cycles",
      "Uncapped minor feature iterations",
      "Monthly SLA status reports & audits",
      "Dedicated communication channels",
    ],
    cta: "Request Retainer Plan",
  },
];

const ADD_ONS = [
  { name: "Codebase Technical Audit & Roadmap", price: "₹74,999", priceUSD: "$899" },
  { name: "Monthly Run & Maintain Retainer", price: "₹1,24,999/mo", priceUSD: "$1,499/mo" },
  { name: "Legacy Stack Upgrade & Modernization", price: "₹2,49,999", priceUSD: "$2,999" },
  { name: "Security Penetration & Hardening Audit", price: "₹1,49,999", priceUSD: "$1,799" },
  { name: "Database & Query Performance Tuning", price: "₹59,999", priceUSD: "$749" },
  { name: "UI/UX System Refresh Sprint", price: "₹99,999", priceUSD: "$1,199" },
];

interface CalculatorItem {
  id: string;
  name: string;
  desc: string;
  costINR: number;
  costUSD: number;
  icon: React.ReactNode;
}

const CALCULATOR_OPTIONS: CalculatorItem[] = [
  {
    id: "mvp-core",
    name: "Ignition MVP Base Core",
    desc: "Lightweight frontend & custom API routing prototype.",
    costINR: 249999,
    costUSD: 2999,
    icon: <Zap size={18} className="text-sky-500" />,
  },
  {
    id: "full-scale",
    name: "Full-Scale Enterprise Core",
    desc: "Complete production-ready multi-tenant system architecture.",
    costINR: 599999,
    costUSD: 7499,
    icon: <Layers size={18} className="text-violet-500" />,
  },
  {
    id: "database",
    name: "Custom Database & Cache Cluster",
    desc: "Optimized Postgres/Redis schemas with pooling & scaling configurations.",
    costINR: 99999,
    costUSD: 1199,
    icon: <Cpu size={18} className="text-emerald-500" />,
  },
  {
    id: "security",
    name: "Zero-Trust Security & Auth Bundle",
    desc: "JWT rotation, data encryption at rest/transit, & endpoint hardening.",
    costINR: 124999,
    costUSD: 1499,
    icon: <Shield size={18} className="text-rose-500" />,
  },
  {
    id: "mobile",
    name: "Cross-Platform Mobile Application",
    desc: "Dedicated Flutter/React Native app matching web systems.",
    costINR: 199999,
    costUSD: 2399,
    icon: <Smartphone size={18} className="text-amber-500" />,
  },
  {
    id: "ai-engine",
    name: "AI Agent & LLM Vector RAG Module",
    desc: "Embed search capabilities, semantic parsing, and autonomous chat routing.",
    costINR: 149999,
    costUSD: 1799,
    icon: <Sparkles size={18} className="text-cyan-500" />,
  },
];

export default function Pricing() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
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

  const getCalculatedTotal = () => {
    return selectedCalcItems.reduce((acc, currId) => {
      const item = CALCULATOR_OPTIONS.find(opt => opt.id === currId);
      if (!item) return acc;
      return currency === "INR" ? acc + item.costINR : acc + item.costUSD;
    }, 0);
  };

  const handleCopyQuote = () => {
    const total = getCalculatedTotal();
    const currencySymbol = currency === "INR" ? "₹" : "$";
    const selectedText = selectedCalcItems
      .map(id => {
        const item = CALCULATOR_OPTIONS.find(opt => opt.id === id);
        return `- ${item?.name} (${currencySymbol}${currency === "INR" ? item?.costINR.toLocaleString() : item?.costUSD})`;
      })
      .join("\n");

    const fullQuoteText = `CODECYCLON ESTIMATED QUOTE\n-----------------------------\nSelected Modules:\n${selectedText}\n\nTotal Estimated Investment: ${currencySymbol}${total.toLocaleString()}\nCurrency Mode: ${currency}\n-----------------------------\nGenerated dynamically on Codecyclon.`;
    
    navigator.clipboard.writeText(fullQuoteText);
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
            Engineered with absolute transparency. No hidden markups. We size your systems based on complexity and deliver elite software that drives scale.
          </p>

          {/* Currency Toggle */}
          <div className="inline-flex items-center rounded-2xl border border-border bg-background/50 p-1 gap-1">
            <button
              onClick={() => setCurrency("INR")}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${
                currency === "INR"
                  ? "bg-primary text-background shadow-lg shadow-primary/20"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 ${
                currency === "USD"
                  ? "bg-primary text-background shadow-lg shadow-primary/20"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              $ USD
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── Pricing Cards ────────────────────────────────── */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.8 }}
              className="relative"
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                  <Badge className="bg-primary text-background px-5 py-1.5 text-[10px] uppercase tracking-widest font-bold shadow-lg shadow-primary/30">
                    ✦ Selected Target
                  </Badge>
                </div>
              )}
              <div
                className={`glass-card h-full flex flex-col p-10 md:p-12 ${plan.borderColor} ${
                  plan.highlight
                    ? "shadow-[0_0_60px_-15px_rgba(14,165,233,0.4)] dark:shadow-[0_0_60px_-15px_rgba(56,189,248,0.3)]"
                    : ""
                } relative overflow-hidden transition-all duration-500 hover:border-primary/40`}
              >
                {/* Glow */}
                <div
                  className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${plan.color} blur-[80px] pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col flex-1">
                  {/* Plan header */}
                  <div className="flex items-center justify-between mb-8">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner ${
                        plan.highlight ? "bg-primary text-background" : ""
                      }`}
                    >
                      {plan.icon}
                    </div>
                    <Badge
                      variant="outline"
                      className="text-[9px] uppercase tracking-widest border-border text-foreground/40 px-3"
                    >
                      {plan.tag}
                    </Badge>
                  </div>

                  <h2 className="text-3xl font-sans font-black uppercase tracking-tighter mb-2">{plan.name}</h2>
                  <p className="text-sm text-foreground/40 font-light mb-8 italic">{plan.tagline}</p>

                  {/* Price */}
                  <div className="mb-10 pb-8 border-b border-border/70">
                    <div className="text-5xl md:text-6xl font-sans font-black text-primary tracking-tighter">
                      {currency === "INR" ? plan.price : plan.priceUSD}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-foreground/30 font-bold mt-2">
                      per {plan.period}
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-10 flex-1">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0 mt-0.5">
                          <Check size={11} className="text-primary" />
                        </div>
                        <span className="text-sm text-foreground/70 font-light leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link to="/initiate">
                    <Button
                      className={`w-full h-14 rounded-2xl font-bold uppercase tracking-widest text-[11px] transition-all btn-sweep ${
                        plan.highlight
                          ? "bg-primary text-background shadow-xl shadow-primary/20"
                          : "bg-primary/10 text-primary hover:bg-primary hover:text-background border border-primary/20"
                      }`}
                    >
                      {plan.cta} <ArrowRight size={15} className="ml-2" />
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
            Toggle building blocks below to construct your custom platform architecture and receive a dynamic cost telemetry matrix.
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
                    onClick={() => handleToggleItem(item.id)}
                    className={`glass-card p-6 cursor-pointer flex flex-col justify-between border-2 select-none group relative overflow-hidden transition-all duration-500 ${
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
                      <span className={`text-sm font-mono font-black transition-all duration-300 ${isSelected ? "text-primary text-glow text-base" : "text-primary/70"}`}>
                        {currency === "INR" ? `+₹${item.costINR.toLocaleString()}` : `+$${item.costUSD.toLocaleString()}`}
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
                  <span className="text-[10px] uppercase font-bold text-foreground/30 tracking-widest">SYSTEM QUOTE SPEC</span>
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
                            <span className="text-foreground font-bold shrink-0">
                              {currency === "INR" ? `₹${item.costINR.toLocaleString()}` : `$${item.costUSD.toLocaleString()}`}
                            </span>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </LayoutGroup>
                </div>

                <div className="border-t border-border/80 pt-6 mb-8">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[9px] uppercase font-bold text-foreground/30 tracking-widest mb-1">Total Estimated Investment</div>
                      <div className="text-3xl font-black text-primary tracking-tighter font-sans">
                        {currency === "INR" ? `₹${getCalculatedTotal().toLocaleString()}` : `$${getCalculatedTotal().toLocaleString()}`}
                      </div>
                    </div>
                    <span className="text-[10px] uppercase font-bold text-foreground/30 tracking-widest">{currency} Mode</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button
                    onClick={handleCopyQuote}
                    variant="outline"
                    className="w-full h-12 rounded-xl text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 border-border text-foreground hover:bg-foreground/5 transition-all"
                  >
                    <Clipboard size={14} />
                    {copied ? "Copied Spec!" : "Copy Configuration Spec"}
                  </Button>

                  <Link to="/initiate" className="block w-full">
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
              key={addon.name}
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
                  {addon.name}
                </span>
              </div>
              <span className="text-primary font-black text-sm tracking-tight whitespace-nowrap ml-4">
                {currency === "INR" ? addon.price : addon.priceUSD}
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
              Not sure which tier fits your project? Our AI Strategist will ask the right questions and recommend the
              exact service scope — for free, in real time.
            </p>
            <Link to="/initiate">
              <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
                <MessageSquare size={16} className="mr-2" /> Consult with Arch
              </Button>
            </Link>
          </div>

          <div className="space-y-5">
            {[
              { q: "Do you work with international clients?", a: "Yes. We deliver globally. Invoicing is available in INR and USD." },
              { q: "Is there a discovery call before kickoff?", a: "Always. Every project begins with a 30-minute technical alignment session — no charge." },
              { q: "What if my project scope changes?", a: "We scope via milestones. Scope adjustments are discussed transparently and repriced fairly." },
              { q: "Do you offer payment plans?", a: "Yes. For projects above ₹1,00,000 we split into 3 milestone-based installments." },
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
