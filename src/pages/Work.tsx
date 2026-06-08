import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const PROJECTS = [
  {
    title: "POSA Ledger",
    category: "Enterprise POS",
    code: "PSA-01",
    tags: ["TypeScript", "React", "PostgreSQL"],
    description:
      "High-velocity client financial transaction portal securing ledger syncing and invoicing flows. Built for volume, hardened for compliance.",
    link: "/work/posa",
    github: "https://github.com/harshvortex",
    color: "from-sky-500/10 to-blue-600/10",
  },
  {
    title: "Project Mentor",
    category: "EdTech Solution",
    code: "MEN-02",
    tags: ["TypeScript", "React", "Node.js"],
    description:
      "Intelligent mentor assessment and developer progression platform matching students with senior engineers using stack-profile indexing.",
    link: "/work/project-mentor",
    github: "https://github.com/harshvortex/Project_mentor",
    color: "from-violet-500/10 to-purple-600/10",
  },
  {
    title: "Helpmate Core",
    category: "Agentic AI System",
    code: "HLP-03",
    tags: ["TypeScript", "FastAPI", "ChromaDB"],
    description:
      "Autonomous virtual assistant core designed for recursive vector context RAG retrieval and institutional workflow automation.",
    link: "/work/helpmate",
    github: "https://github.com/harshvortex/Helpmate",
    color: "from-emerald-500/10 to-teal-600/10",
  },
  {
    title: "EduScheduler",
    category: "AI Scheduling Engine",
    code: "SIH-04",
    tags: ["Python", "LangChain", "Next.js"],
    description:
      "SIH 2025 Internal Rank #4. AI institutional timetabling solver leveraging constraint-satisfaction heuristics to auto-generate resource schedules.",
    link: "/work/eduscheduler",
    github: "https://github.com/harshvortex",
    color: "from-amber-500/10 to-orange-600/10",
  },
  {
    title: "Codecyclon Hub",
    category: "Agency Core Ecosystem",
    code: "CYC-05",
    tags: ["Next.js", "Node.js", "Three.js"],
    description:
      "Sleek dynamic branding hub and Operations Console securing active retainer pipelines. Live at codecyclon.vercel.app.",
    link: "/work/codecyclon",
    github: "https://github.com/harshvortex/codecyclon",
    color: "from-rose-500/10 to-pink-600/10",
  },
  {
    title: "Emotion AI",
    category: "Cognitive Vision System",
    code: "EMO-06",
    tags: ["Python", "TensorFlow Lite", "CSS"],
    description:
      "Edge computer vision tool performing real-time facial landmark detection and mood vector extraction at 60 FPS — zero cloud overhead.",
    link: "/work/emotion-ai",
    github: "https://github.com/harshvortex/emotion-ai",
    color: "from-cyan-500/10 to-sky-600/10",
  },
];

export default function Work() {
  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-24 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Portfolio</p>
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
            <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase">
              <span className="block text-foreground">Selected</span>
              <span className="block text-primary">Masterworks.</span>
            </h1>
            <div className="lg:max-w-md pt-4">
              <p className="text-xl md:text-2xl text-foreground/50 font-light leading-relaxed tracking-tight mb-8">
                Six live systems — all engineered under the Codecyclon architectural standard. Each one is a{" "}
                <span className="text-foreground font-medium">production deployment</span>, not a demo.
              </p>
              <a href="https://github.com/harshvortex" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="outline"
                  className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 hover:bg-primary/5 transition-all"
                >
                  <Github size={16} /> View on GitHub
                </Button>
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Projects Grid ────────────────────────────────── */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group"
            >
              <div className="glass-card h-full flex flex-col overflow-hidden hover:border-primary/30 transition-all duration-500">
                {/* Card visual header */}
                <div
                  className={`relative h-52 bg-gradient-to-br ${project.color} border-b border-border flex items-center justify-center overflow-hidden`}
                >
                  <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
                  <span className="text-5xl font-mono font-black text-foreground/10 group-hover:text-primary/20 transition-colors duration-700 select-none">
                    {project.code}
                  </span>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="absolute bottom-4 left-4 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <Badge className="bg-primary text-background uppercase tracking-widest text-[9px] px-3 py-1">
                      {project.category}
                    </Badge>
                  </div>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-background/80 border border-border flex items-center justify-center text-foreground/40 hover:text-primary hover:border-primary/30 transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 backdrop-blur-sm"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>

                {/* Card body */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-[9px] uppercase tracking-wider border-border text-foreground/40 bg-primary/5 px-2 py-0.5"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h2 className="text-2xl font-sans font-black mb-4 uppercase tracking-tighter group-hover:text-primary transition-colors duration-500">
                    {project.title}
                  </h2>
                  <p className="text-base text-foreground/50 font-light leading-relaxed mb-8 flex-1 tracking-tight">
                    {project.description}
                  </p>
                  <div className="pt-5 border-t border-border/50">
                    <Link
                      to={project.link}
                      className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-5 transition-all duration-500"
                    >
                      Case Study <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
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
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-4">Next Masterwork</p>
            <h2 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter">
              Could be <span className="text-primary">yours.</span>
            </h2>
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
                Our Services
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
