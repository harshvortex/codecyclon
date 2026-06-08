import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Server, Activity, Database, Zap, ArrowUpRight, Shield, HeartPulse, Landmark, Cpu, Rocket, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const WORK_DATABASE: Record<string, any> = {
  "eduscheduler": {
    title: "EduScheduler",
    category: "AI Scheduling Engine",
    description: "AI-driven institutional timetabling engine built for high-concurrency scheduling. Uses constraint-satisfaction heuristics and optimization algorithms to automate complex timetables across faculties, rooms, and time slots.",
    stack: ["Python", "LangChain", "Next.js", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Internal Rank", value: "#4", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Time Optimized", desc: "Reduces manual scheduling overhead from days to 10 seconds.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Ranked #4 in the Smart India Hackathon (SIH) 2025 institutional internal qualifiers for outstanding architecture.",
    coreIcon: <Zap className="text-background" />
  },
  "project-mentor": {
    title: "Project Mentor",
    category: "EdTech Solution",
    description: "A comprehensive mentor assessment and college-to-industry transition platform. Automates connection schedules and project progression tracking.",
    stack: ["TypeScript", "React", "Node.js", "MongoDB"],
    metrics: [
      { label: "Mentorship Hours", value: "1,200+", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Matching System", desc: "Intelligent match indexing based on tech stack profiles and learning targets.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Successfully connected hundreds of engineering students with professional industry developers to accelerate masterwork production.",
    coreIcon: <Cpu className="text-background" />
  },
  "helpmate": {
    title: "Helpmate Core",
    category: "Agentic AI System",
    description: "Autonomous virtual assistant engine built with dense RAG context embedding layers and custom institutional workflow automations.",
    stack: ["TypeScript", "FastAPI", "LangChain", "ChromaDB"],
    metrics: [
      { label: "Query Latency", value: "<90ms", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "RAG Accuracy", desc: "Embeds proprietary documentation via recursive context indexing chunks.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Fully automated user administrative ticket queues, slashing average resolution latency times by over 60%.",
    coreIcon: <Layers className="text-background" />
  },
  "posa": {
    title: "POSA Ledger",
    category: "Enterprise System",
    description: "Point of Sale Agency enterprise system architected to process real-time transaction streams, secure ledger syncs, and digital invoices.",
    stack: ["TypeScript", "React", "PostgreSQL", "TailwindCSS"],
    metrics: [
      { label: "TPS Capacity", value: "12,000", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Data Integrity", desc: "Double-entry hashing ensures zero billing drift or ledger inconsistency.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Secured high-volume agency transaction routes with zero accounting leakage or server bottlenecks.",
    coreIcon: <Database className="text-background" />
  },
  "codecyclon": {
    title: "Codecyclon Hub",
    category: "Agency Core Ecosystem",
    description: "High-concurrency digital software studio portal featuring dynamic responsive design, live telemetry integrations, and premium dual-theme setups.",
    stack: ["Next.js", "Node.js", "AWS", "n8n", "Three.js"],
    metrics: [
      { label: "Speed Index", value: "100%", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Sync Speed", desc: "Decoupled serverless pipelines build and deploy live production sites in under 40s.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Functions as the high-velocity digital core of Codecyclon Agency, serving as a pristine branding hub globally.",
    coreIcon: <Rocket className="text-background" />
  },
  "emotion-ai": {
    title: "Emotion AI",
    category: "Cognitive Vision System",
    description: "A highly responsive browser-based computer vision tool performing real-time facial expression and mood vector extraction at the edge.",
    stack: ["Python", "TensorFlow Lite", "CSS", "HTML5 Canvas"],
    metrics: [
      { label: "FPS Level", value: "60 FPS", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Model Latency", desc: "Edge model computation maps and translates facial landmarks with zero cloud overhead.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "Demonstrated instant real-time model inferencing inside browsers for interactive cognitive customer flows.",
    coreIcon: <Shield className="text-background" />
  }
};

export default function WorkDetail() {
  const { id } = useParams();
  
  if (!id || !WORK_DATABASE[id]) {
    return <Navigate to="/" replace />;
  }

  const project = WORK_DATABASE[id];

  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Systems
      </Link>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-16">
          <div>
            <Badge className="bg-primary/10 text-primary uppercase tracking-widest text-[10px] mb-6 shadow-none">{project.category}</Badge>
            <h1 className="text-[clamp(3rem,6vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter uppercase text-gradient">
              {project.title}
            </h1>
          </div>
          <a href="#" className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/50 hover:text-primary transition-colors">
            View Live Telemetry <ArrowUpRight size={14} />
          </a>
        </div>
        
        {/* Cinematic Header Image */}
        <div className="w-full h-[400px] md:h-[600px] rounded-[3rem] bg-primary/5 dark:bg-foreground/[0.02] border border-border flex flex-col items-center justify-center mb-32 overflow-hidden relative group">
           <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
           <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-transparent opacity-50 mix-blend-overlay" />
           <div className="w-32 h-32 rounded-full border border-primary/30 flex items-center justify-center relative shadow-[0_0_50px_rgba(14,165,233,0.1)]">
              <div className="w-24 h-24 rounded-full border border-primary/50 flex items-center justify-center">
                 <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center animate-pulse">
                    {project.coreIcon}
                 </div>
              </div>
              {/* Orbital dots */}
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 8, ease: "linear" }} className="absolute inset-[-20px] rounded-full border border-dashed border-primary/20">
                 <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full" />
              </motion.div>
           </div>
           <div className="mt-8 text-sm text-primary font-mono tracking-widest uppercase">System Online</div>
        </div>

        {/* Bento Grid Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-40">
          <div className="md:col-span-2 glass-card p-10 md:p-16 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-6">The Architecture</h2>
              <p className="text-xl text-foreground/50 font-light leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </div>
            <div className="flex gap-4 mt-12">
               {project.stack.map((tech: string) => (
                 <Badge key={tech} variant="outline" className="border-border text-foreground/60 px-4 py-2 text-xs">{tech}</Badge>
               ))}
            </div>
          </div>
          
          <div className="glass-card p-10 flex flex-col justify-center items-center text-center bg-primary/5 border-primary/20">
             {project.metrics[0].icon}
             <div className="text-5xl font-black text-foreground mb-2">{project.metrics[0].value}</div>
             <div className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/50">{project.metrics[0].label}</div>
          </div>

          <div className="glass-card p-10">
             {project.metrics[1].icon}
             <h3 className="text-lg font-bold uppercase tracking-wider mb-2">{project.metrics[1].label}</h3>
             <p className="text-sm text-foreground/50 leading-relaxed">{project.metrics[1].desc}</p>
          </div>

          <div className="md:col-span-2 glass-card p-10 flex flex-col justify-center overflow-hidden relative">
             <div className="absolute right-0 top-0 w-1/2 h-full opacity-10 bg-grid mask-image-to-l" />
             <Zap className="text-primary mb-6" />
             <h3 className="text-2xl font-bold uppercase tracking-tighter mb-2">The Business Impact</h3>
             <p className="text-foreground/50 leading-relaxed max-w-md">{project.impact}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
