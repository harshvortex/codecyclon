import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { 
  ArrowLeft, 
  ArrowRight,
  ArrowUpRight, 
  Github, 
  ExternalLink, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  CheckCircle2, 
  Layers, 
  BarChart3, 
  Calendar, 
  Clock, 
  AlertCircle,
  Copy,
  Check,
  Zap,
  Terminal,
  Server,
  Share2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CaseStudyData, ProjectClassification } from "../types";

interface CaseStudyProps {
  data: CaseStudyData;
}

const SECTION_NAV = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "approach", label: "Approach" },
  { id: "features", label: "Key Features" },
  { id: "tech-stack", label: "Tech Stack" },
  { id: "results-gallery", label: "Results & Gallery" }
];

export default function CaseStudy({ data }: CaseStudyProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [activeGalleryTab, setActiveGalleryTab] = useState<string>(data.gallery[0]?.id || "");
  const [activeSection, setActiveSection] = useState("overview");

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Helper for project classification banner and badge
  const renderClassificationBanner = (classification: ProjectClassification) => {
    if (classification === "student_project") {
      return (
        <div className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/5 p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                  Student / Competition Project
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300 font-semibold">
                  Non-Client Initiative
                </span>
              </div>
              <p className="text-xs text-foreground/70 mt-0.5 font-light">
                {data.classificationDetails || "Academic competition & engineering project developed for collegiate qualifiers."}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="border-amber-500/40 text-amber-700 dark:text-amber-300 bg-amber-500/10 text-[10px] uppercase font-mono tracking-widest px-3 py-1 shrink-0">
            Student Research
          </Badge>
        </div>
      );
    }

    if (classification === "personal_project") {
      return (
        <div className="mb-8 rounded-2xl border border-blue-500/30 bg-blue-500/10 dark:bg-blue-500/5 p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Personal Project / Independent R&D
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-blue-500/20 text-blue-700 dark:text-blue-300 font-semibold">
                  Non-Client Initiative
                </span>
              </div>
              <p className="text-xs text-foreground/70 mt-0.5 font-light">
                {data.classificationDetails || "Self-directed engineering research exploring experimental architectures."}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="border-blue-500/40 text-blue-700 dark:text-blue-300 bg-blue-500/10 text-[10px] uppercase font-mono tracking-widest px-3 py-1 shrink-0">
            Independent R&D
          </Badge>
        </div>
      );
    }

    if (classification === "internal_rd") {
      return (
        <div className="mb-8 rounded-2xl border border-primary/30 bg-primary/10 dark:bg-primary/5 p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-primary/20 text-primary flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                  Internal Core Architecture
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-primary/20 text-primary font-semibold">
                  Studio Platform
                </span>
              </div>
              <p className="text-xs text-foreground/70 mt-0.5 font-light">
                {data.classificationDetails || "Codecyclon internal system infrastructure & proprietary tools."}
              </p>
            </div>
          </div>
          <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 text-[10px] uppercase font-mono tracking-widest px-3 py-1 shrink-0">
            Internal Platform
          </Badge>
        </div>
      );
    }

    // Default: client_work
    return (
      <div className="mb-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-500/5 p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Commercial Client Engagement
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-semibold">
                Client Work
              </span>
            </div>
            <p className="text-xs text-foreground/70 mt-0.5 font-light">
              {data.classificationDetails || "Production system built for external business operations and client deployment."}
            </p>
          </div>
        </div>
        <Badge variant="outline" className="border-emerald-500/40 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 text-[10px] uppercase font-mono tracking-widest px-3 py-1 shrink-0">
          Commercial Delivery
        </Badge>
      </div>
    );
  };

  const activeGalleryItem = data.gallery.find(g => g.id === activeGalleryTab) || data.gallery[0];

  return (
    <div className="min-h-screen pt-32 pb-40 px-6 md:px-10 max-w-[1300px] mx-auto">
      {/* Back Link */}
      <div className="flex items-center justify-between mb-8">
        <Link 
          to="/work" 
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-xs font-mono font-bold uppercase tracking-widest"
        >
          <ArrowLeft size={16} /> Back to Work Systems
        </Link>
        <div className="flex items-center gap-3">
          {data.githubUrl && (
            <a 
              href={data.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/60 hover:text-primary transition-colors border border-border px-3 py-1.5 rounded-lg bg-background/50 hover:border-primary/40"
            >
              <Github size={14} /> Repository
            </a>
          )}
          {data.liveUrl && (
            <a 
              href={data.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:opacity-80 transition-opacity border border-primary/40 px-3 py-1.5 rounded-lg bg-primary/10"
            >
              <ExternalLink size={14} /> Live Site
            </a>
          )}
        </div>
      </div>

      {/* Project Classification Banner */}
      {renderClassificationBanner(data.classification)}

      {/* Sticky Section Sub-Navigation */}
      <div className="sticky top-20 z-30 mb-12 py-3 bg-background/80 backdrop-blur-md border-y border-border/80 -mx-6 px-6 md:-mx-10 md:px-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
          {SECTION_NAV.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                aria-label={`Jump to ${sec.label} section`}
                aria-current={isActive ? "true" : undefined}
                className={`text-xs font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-lg transition-all shrink-0 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                  isActive
                    ? "bg-primary text-background font-bold shadow-sm"
                    : "text-foreground/60 hover:text-foreground hover:bg-foreground/[0.05]"
                }`}
              >
                {sec.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ──────────────────────────────────────────────────────────
          SECTION 1: OVERVIEW
      ────────────────────────────────────────────────────────── */}
      <section id="overview" className="mb-28 scroll-mt-28">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs uppercase tracking-widest font-mono">
              {data.category}
            </Badge>
            {data.classification === "student_project" && (
              <Badge variant="outline" className="border-amber-500/40 text-amber-600 dark:text-amber-400 bg-amber-500/5 text-xs uppercase tracking-widest font-mono">
                Student Initiative
              </Badge>
            )}
            {data.classification === "personal_project" && (
              <Badge variant="outline" className="border-blue-500/40 text-blue-600 dark:text-blue-400 bg-blue-500/5 text-xs uppercase tracking-widest font-mono">
                Personal R&D
              </Badge>
            )}
            {data.classification === "client_work" && (
              <Badge variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 text-xs uppercase tracking-widest font-mono">
                Client Project
              </Badge>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-black tracking-tight uppercase leading-[0.95] mb-6 text-foreground">
            {data.title}
          </h1>

          <p className="text-xl md:text-2xl text-foreground/80 font-light leading-relaxed max-w-4xl tracking-tight mb-8">
            {data.subtitle}
          </p>

          {/* Project Metadata Ribbon */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-primary/5 dark:bg-foreground/[0.02] border border-border">
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 mb-1">Context / Client</div>
              <div className="text-sm font-medium text-foreground">{data.clientOrContext}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 mb-1">Timeline</div>
              <div className="text-sm font-medium text-foreground">{data.timeline}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 mb-1">Role / Focus</div>
              <div className="text-sm font-medium text-foreground">{data.role}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-foreground/40 mb-1">Classification</div>
              <div className="text-sm font-medium text-foreground capitalize">
                {data.classification.replace("_", " ")}
              </div>
            </div>
          </div>
        </div>

        {/* Narrative & Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold">Executive Summary</h2>
            <p className="text-base sm:text-lg text-foreground/80 font-light leading-relaxed">
              {data.overview.summary}
            </p>
            <p className="text-sm sm:text-base text-foreground/65 font-light leading-relaxed">
              {data.overview.context}
            </p>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-card border border-border">
            <h3 className="text-xs font-mono uppercase tracking-wider text-foreground/50 font-bold mb-5 flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" /> Key Takeaways
            </h3>
            <ul className="space-y-3.5">
              {data.overview.highlights.map((hl, i) => (
                <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-foreground/80 font-light leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Top-Level Metric Cards */}
        {data.overview.stats && data.overview.stats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {data.overview.stats.map((stat, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-card border border-border flex flex-col justify-between">
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-foreground mb-1 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono uppercase font-bold tracking-wider text-primary mb-2">
                    {stat.label}
                  </div>
                </div>
                {stat.description && (
                  <p className="text-xs text-foreground/50 font-light leading-normal">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 2: PROBLEM
      ────────────────────────────────────────────────────────── */}
      <section id="problem" className="mb-28 scroll-mt-28">
        <div className="border-t border-border pt-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold mb-3">
              <AlertCircle className="w-4 h-4" /> 01 / The Challenge
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-6">
              The Problem Space
            </h2>
            <p className="text-lg text-foreground/80 font-light leading-relaxed">
              {data.problem.coreIssue}
            </p>
          </div>

          {/* Friction Points */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {data.problem.painPoints.map((point, index) => (
              <div key={index} className="p-6 sm:p-8 rounded-2xl bg-card border border-border hover:border-primary/40 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-foreground/40 font-bold">
                    [ FRICTION 0{index + 1} ]
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-3 tracking-tight">
                  {point.title}
                </h3>
                <p className="text-sm text-foreground/70 font-light leading-relaxed">
                  {point.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Hard vs Soft Constraints Card */}
          {data.problem.constraints && data.problem.constraints.length > 0 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-primary/5 dark:bg-foreground/[0.02] border border-border">
              <h3 className="text-xs font-mono uppercase tracking-wider text-foreground/60 font-bold mb-4">
                Boundary Constraints & Invariants
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.problem.constraints.map((c, i) => {
                  const isHard = c.toLowerCase().startsWith("hard");
                  return (
                    <div key={i} className="flex items-start gap-2.5 p-3 rounded-xl bg-background/60 border border-border/80">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase shrink-0 mt-0.5 ${
                        isHard ? "bg-rose-500/20 text-rose-600 dark:text-rose-400" : "bg-sky-500/20 text-sky-600 dark:text-sky-400"
                      }`}>
                        {isHard ? "Hard" : "Soft"}
                      </span>
                      <span className="text-xs text-foreground/80 font-light leading-relaxed">
                        {c.replace(/^(Hard:\s*|Soft:\s*)/i, "")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 3: APPROACH
      ────────────────────────────────────────────────────────── */}
      <section id="approach" className="mb-28 scroll-mt-28">
        <div className="border-t border-border pt-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold mb-3">
              <Layers className="w-4 h-4" /> 02 / Methodology
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-6">
              Engineering Approach
            </h2>
            <p className="text-lg text-foreground/80 font-light leading-relaxed">
              {data.approach.strategy}
            </p>
          </div>

          {/* Architectural Phases */}
          <div className="space-y-4 mb-12">
            {data.approach.stages.map((stage, i) => (
              <div 
                key={i} 
                className="p-6 sm:p-8 rounded-2xl bg-card border border-border flex flex-col md:flex-row md:items-start justify-between gap-6"
              >
                <div className="md:w-1/4">
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-bold block mb-1">
                    {stage.phase}
                  </span>
                  <h3 className="text-lg font-bold text-foreground tracking-tight">
                    {stage.title}
                  </h3>
                </div>
                <div className="md:w-1/2">
                  <p className="text-sm text-foreground/75 font-light leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
                <div className="md:w-1/4 p-3.5 rounded-xl bg-primary/5 dark:bg-foreground/[0.02] border border-border/80">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-foreground/40 mb-1">Engineered Output</div>
                  <div className="text-xs text-foreground font-medium">{stage.output}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Architectural Pillars */}
          {data.approach.architecturalHighlights && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {data.approach.architecturalHighlights.map((hl, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-card border border-border">
                  <div className="text-primary text-xs font-mono font-bold mb-2">0{idx + 1} / PRINCIPLE</div>
                  <p className="text-xs sm:text-sm text-foreground/75 font-light leading-relaxed">{hl}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 4: KEY FEATURES
      ────────────────────────────────────────────────────────── */}
      <section id="features" className="mb-28 scroll-mt-28">
        <div className="border-t border-border pt-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold mb-3">
              <Zap className="w-4 h-4" /> 03 / Capabilities
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-6">
              Key Features & Modules
            </h2>
            <p className="text-lg text-foreground/80 font-light leading-relaxed">
              Engineered for resilience, high throughput, and intuitive administrative control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.keyFeatures.map((feat, idx) => (
              <div 
                key={idx} 
                className="p-6 sm:p-7 rounded-2xl bg-card border border-border flex flex-col justify-between hover:border-primary/40 transition-colors"
              >
                <div>
                  {feat.tag && (
                    <Badge variant="outline" className="border-border text-foreground/60 text-[10px] font-mono uppercase tracking-wider mb-4">
                      {feat.tag}
                    </Badge>
                  )}
                  <h3 className="text-lg font-bold text-foreground mb-3 tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground/70 font-light leading-relaxed">
                    {feat.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60 flex items-center justify-between text-foreground/40 text-xs font-mono">
                  <span>MODULE 0{idx + 1}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary/60" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 5: TECH STACK
      ────────────────────────────────────────────────────────── */}
      <section id="tech-stack" className="mb-28 scroll-mt-28">
        <div className="border-t border-border pt-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold mb-3">
              <Server className="w-4 h-4" /> 04 / Implementation
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-6">
              Technical Stack & Architecture
            </h2>
            <p className="text-lg text-foreground/80 font-light leading-relaxed">
              Every technology choice was made based on computational efficiency, type safety, and operational reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.techStack.map((cat, idx) => (
              <div key={idx} className="p-6 sm:p-8 rounded-2xl bg-card border border-border">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/80">
                  <h3 className="text-base font-bold text-foreground tracking-tight">
                    {cat.category}
                  </h3>
                  <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                    LAYER 0{idx + 1}
                  </span>
                </div>

                <div className="space-y-4">
                  {cat.technologies.map((tech, tIdx) => (
                    <div key={tIdx} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 p-3 rounded-xl bg-primary/5 dark:bg-foreground/[0.02] border border-border/50">
                      <div className="font-mono text-xs sm:text-sm font-bold text-foreground">
                        {tech.name}
                      </div>
                      {tech.role && (
                        <div className="text-xs text-foreground/60 font-light">
                          {tech.role}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          SECTION 6: RESULTS / GALLERY
      ────────────────────────────────────────────────────────── */}
      <section id="results-gallery" className="mb-28 scroll-mt-28">
        <div className="border-t border-border pt-16">
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-primary font-bold mb-3">
              <BarChart3 className="w-4 h-4" /> 05 / Evaluation & Showcase
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-6">
              Results & Telemetry Gallery
            </h2>
            <p className="text-lg text-foreground/80 font-light leading-relaxed">
              {data.results.summary}
            </p>
          </div>

          {/* Quantitative Impact KPIs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {data.results.kpis.map((kpi, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-card border border-border relative overflow-hidden">
                {kpi.change && (
                  <span className="absolute top-4 right-4 text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                    {kpi.change}
                  </span>
                )}
                <div className="text-3xl sm:text-4xl font-black text-foreground tracking-tight mb-1">
                  {kpi.value}
                </div>
                <div className="text-xs font-mono uppercase font-bold tracking-wider text-primary mb-2">
                  {kpi.label}
                </div>
                {kpi.description && (
                  <p className="text-xs text-foreground/60 font-light leading-normal">
                    {kpi.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Qualitative Achievements */}
          {data.results.qualitativeOutcomes && data.results.qualitativeOutcomes.length > 0 && (
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border mb-16">
              <h3 className="text-xs font-mono uppercase tracking-wider text-foreground/50 font-bold mb-4">
                Operational & Academic Outcomes
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {data.results.qualitativeOutcomes.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-primary/5 dark:bg-foreground/[0.02]">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interactive Showcase Gallery */}
          {data.gallery && data.gallery.length > 0 && (
            <div className="rounded-3xl border border-border bg-card overflow-hidden">
              {/* Gallery Header & Tabs */}
              <div className="p-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight text-foreground">
                    Telemetry & Visual Showcase
                  </h3>
                  <p className="text-xs text-foreground/60 font-light">
                    Select an artifact to examine architectural blueprints and benchmarks.
                  </p>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar" role="tablist" aria-label="System blueprint gallery">
                  {data.gallery.map((item) => (
                    <button
                      key={item.id}
                      role="tab"
                      aria-selected={activeGalleryTab === item.id}
                      aria-label={`View ${item.tag}: ${item.title}`}
                      onClick={() => setActiveGalleryTab(item.id)}
                      className={`text-xs font-mono uppercase tracking-wider px-3 py-1.5 rounded-lg transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                        activeGalleryTab === item.id
                          ? "bg-primary text-background font-bold"
                          : "text-foreground/60 hover:text-foreground hover:bg-foreground/[0.05]"
                      }`}
                    >
                      {item.tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Gallery Viewer */}
              {activeGalleryItem && (
                <div className="p-6 sm:p-10">
                  <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-mono text-primary font-bold uppercase tracking-wider mb-1">
                        {activeGalleryItem.tag}
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">
                        {activeGalleryItem.title}
                      </h4>
                    </div>
                    <Badge variant="outline" className="border-border text-foreground/60 font-mono text-xs uppercase self-start">
                      Type: {activeGalleryItem.type}
                    </Badge>
                  </div>

                  <p className="text-sm text-foreground/75 font-light leading-relaxed mb-8 max-w-3xl">
                    {activeGalleryItem.caption}
                  </p>

                  {/* Rendering based on gallery item type */}
                  {activeGalleryItem.type === "code" && activeGalleryItem.previewSnippet && (
                    <div className="rounded-2xl border border-border bg-zinc-950 text-zinc-100 overflow-hidden font-mono text-xs">
                      <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800 bg-zinc-900/60">
                        <div className="flex items-center gap-2">
                          <Terminal className="w-4 h-4 text-primary" />
                          <span className="text-zinc-400 text-xs">solver_heuristics.py</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(activeGalleryItem.previewSnippet || "")}
                          aria-label={copiedCode ? "Code snippet copied to clipboard" : "Copy code snippet to clipboard"}
                          className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-750 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                        >
                          {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedCode ? "Copied" : "Copy Code"}</span>
                        </button>
                      </div>
                      <pre className="p-6 overflow-x-auto leading-relaxed text-zinc-300">
                        <code>{activeGalleryItem.previewSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {activeGalleryItem.type === "diagram" && (
                    <div className="p-8 rounded-2xl border border-border bg-primary/5 dark:bg-foreground/[0.02] flex flex-col items-center justify-center">
                      <div className="w-full max-w-2xl space-y-4">
                        <div className="p-4 rounded-xl bg-card border border-border text-center">
                          <div className="text-xs font-mono text-primary font-bold">STAGE 1: INPUT DOMAINS</div>
                          <div className="text-sm font-medium mt-1">Faculties (60+) × Rooms (18) × Cohorts (4 Tiers)</div>
                        </div>
                        <div className="flex justify-center text-primary">↓</div>
                        <div className="p-4 rounded-xl bg-card border border-primary/40 text-center shadow-sm">
                          <div className="text-xs font-mono text-primary font-bold">STAGE 2: CSP HEURISTIC BACKTRACKING</div>
                          <div className="text-sm font-medium mt-1">Minimum Remaining Values (MRV) + Forward-Checking Lookahead</div>
                          <div className="text-xs text-foreground/50 mt-1 font-mono">Prunes 98.6% invalid search states</div>
                        </div>
                        <div className="flex justify-center text-primary">↓</div>
                        <div className="p-4 rounded-xl bg-card border border-border text-center">
                          <div className="text-xs font-mono text-primary font-bold">STAGE 3: GENETIC ANNEALING LOOP</div>
                          <div className="text-sm font-medium mt-1">Soft Constraint Penalties & Teacher Idle Gap Minimization</div>
                        </div>
                        <div className="flex justify-center text-primary">↓</div>
                        <div className="p-4 rounded-xl bg-primary text-background text-center font-bold">
                          <div className="text-xs font-mono uppercase tracking-wider opacity-90">OUTPUT</div>
                          <div>Zero-Conflict Global Timetable Matrix (8.4s)</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeGalleryItem.type === "interface" && (
                    <div className="p-6 rounded-2xl border border-border bg-primary/5 dark:bg-foreground/[0.02]">
                      <div className="border border-border/80 rounded-xl bg-card p-4 overflow-hidden">
                        <div className="flex items-center justify-between pb-3 border-b border-border/60 mb-4 text-xs font-mono">
                          <span className="text-foreground/60">DEPARTMENT: COMPUTER SCIENCE & ENGINEERING</span>
                          <span className="text-emerald-500 flex items-center gap-1 font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> ALL CONSTRAINTS VALIDATED
                          </span>
                        </div>
                        {/* Mock timetable grid visualization */}
                        <div className="grid grid-cols-5 gap-2 text-center text-xs">
                          {["MON", "TUE", "WED", "THU", "FRI"].map(day => (
                            <div key={day} className="font-mono font-bold text-foreground/50 py-1 bg-background/50 rounded">
                              {day}
                            </div>
                          ))}
                          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-left">
                            <div className="font-mono font-bold text-[11px] text-primary">CS401: AI Alg</div>
                            <div className="text-[10px] text-foreground/60">Prof. Sharma • Lab 2</div>
                          </div>
                          <div className="p-3 rounded-lg bg-card border border-border text-left">
                            <div className="font-mono font-bold text-[11px]">CS405: Crypt</div>
                            <div className="text-[10px] text-foreground/60">Dr. Patel • Hall A</div>
                          </div>
                          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 text-left">
                            <div className="font-mono font-bold text-[11px] text-primary">CS401: AI Alg</div>
                            <div className="text-[10px] text-foreground/60">Prof. Sharma • Lab 2</div>
                          </div>
                          <div className="p-3 rounded-lg bg-card border border-border text-left">
                            <div className="font-mono font-bold text-[11px]">CS408: Cloud</div>
                            <div className="text-[10px] text-foreground/60">Prof. Verma • Rm 304</div>
                          </div>
                          <div className="p-3 rounded-lg bg-card border border-border text-left">
                            <div className="font-mono font-bold text-[11px]">CS412: Elective</div>
                            <div className="text-[10px] text-foreground/60">Basket Sync • Rm 102</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeGalleryItem.type === "metric_chart" && (
                    <div className="p-6 rounded-2xl border border-border bg-card">
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-xs font-mono mb-1">
                            <span className="text-foreground/70">Manual Scheduling Time</span>
                            <span className="font-bold text-rose-500">40 - 56 Hours</span>
                          </div>
                          <div className="h-3 w-full bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-rose-500 rounded-full w-full" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-mono mb-1">
                            <span className="text-foreground/70">Naive Backtracking Solver</span>
                            <span className="font-bold text-amber-500">288 Seconds (~4.8m)</span>
                          </div>
                          <div className="h-3 w-full bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full w-[25%]" />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-mono mb-1">
                            <span className="text-foreground/70">EduScheduler (CSP + Genetic Annealing)</span>
                            <span className="font-bold text-emerald-500">8.4 Seconds (99.7% Reduction)</span>
                          </div>
                          <div className="h-3 w-full bg-border rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 rounded-full w-[4%]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Highlights under active item */}
                  {activeGalleryItem.highlights && activeGalleryItem.highlights.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-3">
                      {activeGalleryItem.highlights.map((h, i) => (
                        <div key={i} className="text-xs text-foreground/70 font-mono bg-background px-3 py-1.5 rounded-lg border border-border flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Footer Navigation / CTA */}
      <div className="mt-20 pt-12 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
        <Link 
          to="/work" 
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-xs font-mono uppercase tracking-widest font-bold"
        >
          <ArrowLeft size={16} /> Return to Portfolio Systems
        </Link>
        <Link to="/contact">
          <Button className="h-12 px-8 bg-primary text-background font-mono text-xs uppercase tracking-widest font-bold rounded-xl flex items-center gap-2">
            Initiate Architectural Engagement <ArrowRight size={16} />
          </Button>
        </Link>
      </div>
    </div>
  );
}
