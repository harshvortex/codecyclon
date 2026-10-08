import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Zap, Rocket, Crown, MessageSquare, Clipboard, Layers, Shield, Cpu, Smartphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

const PLANS = [
  {
    name: "Audit / Small Fix",
    tag: "Low-risk first engagement",
    wasPrice: "₹74,999",
    wasPriceUSD: "$899",
    price: "₹15,000 – ₹35,000",
    priceUSD: "$199 – $450",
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
    wasPrice: "₹2,49,999",
    wasPriceUSD: "$2,999",
    price: "₹60,000 – ₹1,50,000",
    priceUSD: "$750 – $1,800",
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
      "30 days post-launch warranty SLA",
    ],
    cta: "Build Your MVP",
  },
  {
    name: "Full System",
    tag: "Most Popular",
    wasPrice: "₹6,49,999",
    wasPriceUSD: "$7,999",
    price: "₹1,50,000 – ₹3,50,000",
    priceUSD: "$1,800 – $4,200",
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
      "60 days post-launch warranty & SLA",
    ],
    cta: "Build Full System",
  },
  {
    name: "Retainer",
    tag: "Maintenance & Support",
    wasPrice: "₹1,24,999/mo",
    wasPriceUSD: "$1,499/mo",
    price: "₹25,000 – ₹50,000/mo",
    priceUSD: "$320 – $650/mo",
    period: "month",
    tagline: "Realistic dedicated engineering scope. Honest communication, no fake '24/7' claims.",
    icon: <Crown className="w-6 h-6" />,
    color: "from-violet-500/15 to-purple-600/15",
    borderColor: "border-border",
    highlight: false,
    framing: "Realistic dedicated scope",
    features: [
      "Direct founder & senior developer availability",
      "Proactive system health & uptime monitoring",
      "Bi-weekly security patch engineering",
      "Continuous library & dependency upgrades",
      "Routine bug fixes & minor enhancements",
      "Direct WhatsApp / Slack engineering channel",
      "Honest, reliable business-hours support",
    ],
    cta: "Request Retainer Plan",
  },
];

const ADD_ONS = [
  { name: "Codebase Technical Audit & Roadmap", price: "₹15,000", priceUSD: "$199" },
  { name: "Monthly Dedicated Retainer (Base)", price: "₹25,000/mo", priceUSD: "$320/mo" },
  { name: "Legacy Stack Upgrade & Modernization", price: "₹45,000", priceUSD: "$580" },
  { name: "Security Penetration & Hardening Audit", price: "₹20,000", priceUSD: "$260" },
  { name: "Database & Query Performance Tuning", price: "₹15,000", priceUSD: "$199" },
  { name: "UI/UX System Refresh Sprint", price: "₹18,000", priceUSD: "$230" },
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
    name: "MVP Build Base Core",
    desc: "Lightweight frontend & custom API routing prototype.",
    costINR: 85000,
    costUSD: 1100,
    icon: <Zap size={18} className="text-sky-500" />,
  },
  {
    id: "full-scale",
    name: "Full-Scale Enterprise Core",
    desc: "Complete production-ready multi-tenant system architecture.",
    costINR: 195000,
    costUSD: 2450,
    icon: <Layers size={18} className="text-violet-500" />,
  },
  {
    id: "database",
    name: "Custom Database & Cache Cluster",
    desc: "Optimized Postgres/Redis schemas with pooling & scaling configurations.",
    costINR: 20000,
    costUSD: 260,
    icon: <Cpu size={18} className="text-emerald-500" />,
  },
  {
    id: "security",
    name: "Zero-Trust Security & Auth Bundle",
    desc: "JWT rotation, data encryption at rest/transit, & endpoint hardening.",
    costINR: 18000,
    costUSD: 230,
    icon: <Shield size={18} className="text-rose-500" />,
  },
  {
    id: "mobile",
    name: "Cross-Platform Mobile Application",
    desc: "Dedicated Flutter/React Native app matching web systems.",
    costINR: 50000,
    costUSD: 650,
    icon: <Smartphone size={18} className="text-amber-500" />,
  },
  {
    id: "ai-engine",
    name: "AI Agent & LLM Vector RAG Module",
    desc: "Embed search capabilities, semantic parsing, and autonomous chat routing.",
    costINR: 35000,
    costUSD: 450,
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
          <div className="inline-flex items-center rounded-2xl border border-border bg-background/50 p-1 gap-1" role="group" aria-label="Currency selector">
            <button
              onClick={() => setCurrency("INR")}
              aria-label="Switch currency to Indian Rupee (INR)"
              aria-pressed={currency === "INR"}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                currency === "INR"
                  ? "bg-primary text-background shadow-lg shadow-primary/20"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              ₹ INR
            </button>
            <button
              onClick={() => setCurrency("USD")}
              aria-label="Switch currency to US Dollar (USD)"
              aria-pressed={currency === "USD"}
              className={`px-6 py-2.5 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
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
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs text-foreground/40 font-mono line-through">
                        Was {currency === "INR" ? plan.wasPrice : plan.wasPriceUSD}
                      </span>
                      <span className="text-[9px] uppercase font-bold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                        Market Adjusted
                      </span>
                    </div>
                    <div className="text-2xl sm:text-3xl font-sans font-black text-primary tracking-tight">
                      {currency === "INR" ? plan.price : plan.priceUSD}
                    </div>
                    <div className="text-[10px] uppercase tracking-widest text-foreground/30 font-bold mt-1.5">
                      per {plan.period}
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
                    role="checkbox"
                    aria-checked={isSelected}
                    tabIndex={0}
                    aria-label={`Include ${item.name} in estimate (${currency === "INR" ? `₹${item.costINR.toLocaleString()}` : `$${item.costUSD.toLocaleString()}`}): ${item.desc}`}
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
              exact service scope — for free, in real time. Or speak to our team directly on WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/contact">
                <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20">
                  <MessageSquare size={16} className="mr-2" /> Initiate Project Brief
                </Button>
              </Link>
              <a
                href="https://wa.me/919520535135?text=Hello%20Codecyclon%2C%20I%20have%20a%20question%20regarding%20software%20pricing%20and%20packages."
                target="_blank"
                rel="noopener noreferrer"
                className="h-14 px-6 bg-[#25D366] text-white rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:brightness-110 transition-all shadow-lg shadow-[#25D366]/20 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="space-y-5">
            {[
              { q: "Do you work with international clients?", a: "Yes. We deliver globally. Invoicing is available in INR and USD." },
              { q: "Is there a discovery call before kickoff?", a: "Always. Every project begins with a 30-minute technical alignment session — no charge." },
              { q: "What if my project scope changes?", a: "We scope via milestones. Scope adjustments are discussed transparently and repriced fairly." },
              { q: "Do you offer payment plans?", a: "Yes. For projects above ₹30,000 we split into 2 to 3 milestone-based installments." },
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
