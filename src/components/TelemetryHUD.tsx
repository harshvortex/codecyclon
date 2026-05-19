import { useState, useEffect } from "react";
import { Activity, Server, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function TelemetryHUD() {
  const [ping, setPing] = useState(12);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 8) + 10);
      setFps(Math.floor(Math.random() * 3) + 58);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 left-6 z-[100] hidden lg:flex flex-col gap-2 p-4 glass-card border border-primary/20 shadow-lg shadow-primary/5 rounded-2xl pointer-events-none"
    >
      <div className="flex items-center justify-between gap-6 text-[9px] uppercase tracking-widest font-bold font-mono text-foreground/40">
        <span className="flex items-center gap-2"><Zap size={10} className="text-primary" /> Latency</span>
        <span className="text-foreground">{ping}ms</span>
      </div>
      <div className="flex items-center justify-between gap-6 text-[9px] uppercase tracking-widest font-bold font-mono text-foreground/40">
        <span className="flex items-center gap-2"><Activity size={10} className="text-green-500" /> Frame Rate</span>
        <span className="text-foreground">{fps}fps</span>
      </div>
      <div className="flex items-center justify-between gap-6 text-[9px] uppercase tracking-widest font-bold font-mono text-foreground/40">
        <span className="flex items-center gap-2"><Server size={10} className="text-primary" /> Edge Node</span>
        <span className="text-foreground">BOM-1</span>
      </div>
    </motion.div>
  );
}
