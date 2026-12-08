import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Github, ExternalLink, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CATEGORIES = ["All Systems", "Fintech & Ledger", "AI & Heuristics", "Platforms & Vision"];

const PROJECTS = [
  {
    title: "RoomPartner",
    category: "Platforms & Vision",
    classification: "personal_project",
    classificationLabel: "Founder Product — Live",
    code: "RMP-00",
    tags: ["Next.js", "Supabase", "Razorpay"],
    description:
      "Broker-free roommate matching with compatibility scoring, plus rentals for daily-needed and household items. Live in production.",
    metric: "Live in Production",
    link: "/work/roompartner",
    github: "https://github.com/harshvortex/roompartner",
    color: "from-emerald-500/15 to-teal-600/10",
  },
  {
    title: "POSA Ledger",
    category: "Fintech & Ledger",
    classification: "client_work",
    classificationLabel: "Client Commercial",
    code: "PSA-01",
    tags: ["TypeScript", "React", "PostgreSQL"],
    description:
      "High-velocity client financial transaction portal securing ledger syncing and invoicing flows. Built for volume, hardened for compliance.",
    metric: "Double-Entry Ledger Integrity",
    link: "/work/posa",
    github: "https://github.com/harshvortex",
    color: "from-sky-500/15 to-blue-600/10",
  },
  {
    title: "Project Mentor",
    category: "Platforms & Vision",
    classification: "student_project",
    classificationLabel: "Student Initiative",
    code: "MEN-02",
    tags: ["TypeScript", "React", "Node.js"],
    description:
      "Peer mentorship and developer progression platform with stack-profile matching and guided code reviews.",
    metric: "Peer Mentorship Platform",
    link: "/work/project-mentor",
    github: "https://github.com/harshvortex/Project_mentor",
    color: "from-violet-500/15 to-purple-600/10",
  },
  {
    title: "Helpmate Core",
    category: "AI & Heuristics",
    classification: "personal_project",
    classificationLabel: "Personal R&D",
    code: "HLP-03",
    tags: ["TypeScript", "FastAPI", "ChromaDB"],
    description:
      "Autonomous virtual assistant core designed for recursive vector context RAG retrieval and institutional workflow automation.",
    metric: "RAG with Source Citations",
    link: "/work/helpmate",
    github: "https://github.com/harshvortex/Helpmate",
    color: "from-emerald-500/15 to-teal-600/10",
  },
  {
    title: "EduScheduler",
    category: "AI & Heuristics",
    classification: "student_project",
    classificationLabel: "Student / Hackathon Project",
    code: "SIH-04",
    tags: ["Python", "LangChain", "Next.js"],
    description:
      "SIH 2025 Internal Rank #4. AI institutional timetabling solver leveraging constraint-satisfaction heuristics to auto-generate resource schedules.",
    metric: "SIH 2025 Rank #4",
    link: "/work/eduscheduler",
    github: "https://github.com/harshvortex",
    color: "from-amber-500/15 to-orange-600/10",
  },
  {
    title: "Codecyclon Hub",
    category: "Platforms & Vision",
    classification: "internal_rd",
    classificationLabel: "Internal Platform",
    code: "CYC-05",
    tags: ["Next.js", "Node.js", "Three.js"],
    description:
      "Sleek dynamic branding hub and Operations Console securing active retainer pipelines. Live at codecyclon.vercel.app.",
    metric: "Live on Vercel Edge",
    link: "/work/codecyclon",
    github: "https://github.com/harshvortex/codecyclon",
    color: "from-rose-500/15 to-pink-600/10",
  },
  {
    title: "Emotion AI",
    category: "Platforms & Vision",
    classification: "student_project",
    classificationLabel: "Student Initiative",
    code: "EMO-06",
    tags: ["Python", "TensorFlow Lite", "CSS"],
    description:
      "Edge computer vision tool performing real-time facial landmark detection and mood vector extraction in the browser — zero cloud overhead.",
    metric: "On-Device Edge Vision",
    link: "/work/emotion-ai",
    github: "https://github.com/harshvortex/emotion-ai",
    color: "from-cyan-500/15 to-sky-600/10",
  },
];

export default function Work() {
  const [activeCategory, setActiveCategory] = useState("All Systems");

  const filteredProjects = activeCategory === "All Systems" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Production Portfolio</p>
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <div>
              <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase">
                <span className="block text-foreground">Selected</span>
                <span className="block text-primary">Masterworks.</span>
              </h1>
            </div>
            <div className="lg:max-w-md pt-4">
              <p className="text-xl md:text-2xl text-foreground/50 font-light leading-relaxed tracking-tight mb-8">
                Seven live systems — all engineered under the Codecyclon architectural standard. Every item is a{" "}
                <span className="text-foreground font-medium">production deployment</span>, not a concept mockup.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="https://github.com/harshvortex" target="_blank" rel="noopener noreferrer">
                  <Button
                    variant="outline"
                    className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 hover:bg-primary/5 transition-all"
                  >
                    <Github size={16} /> Harsh's GitHub
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Category Filter Bar ──────────────────────────── */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-14">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-border/60" role="group" aria-label="Project category filters">
          <div className="flex items-center gap-2 text-foreground/40 text-[10px] font-mono uppercase tracking-widest mr-4 shrink-0">
            <Filter size={13} /> Filter:
          </div>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-label={`Filter case studies by ${cat}`}
              aria-pressed={activeCategory === cat}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                activeCategory === cat
                  ? "bg-primary text-background shadow-md shadow-primary/20"
                  : "text-foreground/50 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── Full Case Study Grid ─────────────────────────── */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.code}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group"
              >
                <div className="glass-card h-full flex flex-col overflow-hidden rounded-[2rem] hover:border-primary/40 transition-all duration-500">
                  {/* Card visual header */}
                  <div
                    className={`relative h-56 bg-gradient-to-br ${project.color} border-b border-border flex items-center justify-center overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
                    <span className="text-6xl font-mono font-black text-foreground/10 group-hover:text-primary/20 transition-colors duration-700 select-none">
                      {project.code}
                    </span>
                    {/* Category pill */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-primary/20 text-primary border border-primary/30 uppercase tracking-widest text-[8px] px-3 py-1">
                        {project.category}
                      </Badge>
                    </div>
                    {/* Metric pill */}
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[9px] font-mono font-bold text-foreground/70 bg-background/80 px-2.5 py-1 rounded-md border border-border">
                        {project.metric}
                      </span>
                    </div>
                    {/* GitHub link button */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-background/80 border border-border flex items-center justify-center text-foreground/50 hover:text-primary hover:border-primary/40 transition-all duration-300 backdrop-blur-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                      aria-label={`View source repository for ${project.title} on GitHub (opens in a new tab)`}
                    >
                      <ExternalLink size={14} />
                    </a>
                  </div>

                  {/* Card body */}
                  <div className="p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded ${
                          project.classification === "student_project"
                            ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                            : project.classification === "client_work"
                            ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                            : project.classification === "personal_project"
                            ? "bg-blue-500/15 text-blue-600 dark:text-blue-400 border border-blue-500/30"
                            : "bg-primary/15 text-primary border border-primary/30"
                        }`}>
                          {project.classificationLabel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-[9px] uppercase tracking-wider border-border text-foreground/40 bg-primary/5 px-2.5 py-0.5"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <h2 className="text-2xl font-sans font-black mb-3 uppercase tracking-tight group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h2>
                      <p className="text-base text-foreground/50 font-light leading-relaxed mb-6 tracking-tight">
                        {project.description}
                      </p>
                    </div>
                    <div className="pt-5 border-t border-border/50">
                      <Link
                        to={project.link}
                        className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-5 transition-all duration-300"
                      >
                        Deep Dive Case Study <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 rounded-[3rem] border-primary/20"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-4">Next Production System</p>
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter">
              Ready to ship <span className="text-primary">yours?</span>
            </h2>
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
                Engagement Packages
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
