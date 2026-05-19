import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Server, Activity, Database, Zap, ArrowUpRight, Shield, HeartPulse, Landmark } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const WORK_DATABASE: Record<string, any> = {
  "nexus-erp": {
    title: "Nexus ERP",
    category: "Enterprise System",
    description: "Enterprise legacy systems are often burdened by monolith architectures. We engineered a zero-trust environment with a custom LLM core, reducing latency by 400% and completely automating the initial triage sequence.",
    stack: ["React", "Node Core", "Redis", "Vector DB"],
    metrics: [
      { label: "Speed Increase", value: "400%", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Zero-Trust", desc: "End-to-end encrypted microservices isolated via VPCs.", icon: <Server className="text-foreground/40 mb-6" /> }
    ],
    impact: "$2.4M in operational costs saved within the first 12 months post-deployment due to serverless scaling.",
    coreIcon: <Database className="text-background" />
  },
  "aura-health": {
    title: "Aura Health",
    category: "Digital Health Core",
    description: "Healthcare data demands extreme security and zero latency. We architected a HIPAA-compliant data pipeline that analyzes patient telemetry in real-time, instantly notifying providers of anomalies.",
    stack: ["Next.js", "Python FastApi", "PostgreSQL", "Kafka"],
    metrics: [
      { label: "Latency", value: "<12ms", icon: <HeartPulse className="w-12 h-12 text-primary mb-6" /> },
      { label: "Compliance", desc: "100% HIPAA and SOC2 Type II Certified infrastructure.", icon: <Shield className="text-foreground/40 mb-6" /> }
    ],
    impact: "Reduced critical response times by 3 minutes, directly contributing to improved patient outcomes across 12 hospitals.",
    coreIcon: <HeartPulse className="text-background" />
  },
  "titan-ledger": {
    title: "Titan Ledger",
    category: "Fintech Solution",
    description: "Traditional ledgers suffer from consensus bottlenecks. We deployed a distributed architecture utilizing a custom Rust-based indexing engine, capable of handling 50,000 transactions per second.",
    stack: ["Rust", "React", "Go", "ClickHouse"],
    metrics: [
      { label: "Throughput", value: "50k TPS", icon: <Activity className="w-12 h-12 text-primary mb-6" /> },
      { label: "Durability", desc: "Multi-region active-active replication with zero data loss.", icon: <Landmark className="text-foreground/40 mb-6" /> }
    ],
    impact: "Processed over $4B in transaction volume in Q1 2026 with zero downtime or consensus failures.",
    coreIcon: <Landmark className="text-background" />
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
