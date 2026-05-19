import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Rocket, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIConsultant from "@/src/components/AIConsultant";

export default function Initiate() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <h1 className="text-[clamp(3rem,5vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-8 uppercase">
            Initiate <br /><span className="text-primary">Sequence.</span>
          </h1>
          <p className="text-xl text-foreground/50 font-light leading-relaxed mb-12 max-w-lg">
            Consult with our proprietary AI Strategist to pre-qualify your project scope in real-time.
          </p>
          
          <div className="glass-card p-8 bg-primary/5 dark:bg-foreground/[0.02]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_10px_var(--primary)]" />
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Live Connection</span>
            </div>
            <p className="text-foreground/60 mb-8">
              Arch has been trained on over 50,000 hours of architectural blueprints and enterprise strategies.
            </p>
            <div className="flex items-center gap-2 text-xs text-foreground/40 font-mono">
              <ShieldCheck size={14} /> End-to-end encrypted session.
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="h-[600px] glass-card border border-primary/20 shadow-2xl shadow-primary/10 overflow-hidden relative"
        >
           <div className="absolute top-0 w-full p-4 border-b border-border bg-background/50 backdrop-blur-md z-10 flex items-center justify-between">
              <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-foreground/50">Arch Intelligence</div>
           </div>
           <div className="h-full pt-16 p-4">
              <AIConsultant />
           </div>
        </motion.div>
      </div>
    </div>
  );
}
