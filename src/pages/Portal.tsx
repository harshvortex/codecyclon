import { motion } from "framer-motion";
import { Lock, FileText, Activity, CreditCard, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Portal() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-4 mb-10">
           <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
             <Lock size={20} />
           </div>
           <div>
             <h1 className="text-3xl font-sans font-black tracking-tighter uppercase">Client Portal</h1>
             <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/40 font-mono">Authentication Required</p>
           </div>
        </div>

        <div className="max-w-md w-full glass-card p-10 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
           
           <h2 className="text-xl font-bold mb-8 uppercase tracking-wider">Access System</h2>
           
           <div className="space-y-6 mb-10">
             <div className="space-y-2">
               <label className="text-[9px] uppercase tracking-widest font-bold text-foreground/40">Neural ID / Email</label>
               <input type="text" placeholder="sysadmin@enterprise.com" className="w-full bg-background/50 border border-border p-4 rounded-xl focus:outline-none focus:border-primary transition-colors font-mono text-sm" />
             </div>
             <div className="space-y-2">
               <label className="text-[9px] uppercase tracking-widest font-bold text-foreground/40">Access Key</label>
               <input type="password" placeholder="••••••••••••" className="w-full bg-background/50 border border-border p-4 rounded-xl focus:outline-none focus:border-primary transition-colors font-mono text-sm" />
             </div>
           </div>

           <Button className="w-full bg-primary text-background font-bold uppercase tracking-widest text-xs h-14 rounded-xl mb-6 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform">
             Authenticate
           </Button>

           <div className="text-center text-[10px] uppercase tracking-widest font-bold text-foreground/30">
              <span className="cursor-pointer hover:text-primary transition-colors">Request Access</span>
           </div>
        </div>

        <div className="mt-20 max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-6 opacity-40 grayscale pointer-events-none">
           <div className="p-6 border border-border rounded-2xl">
             <Activity className="mb-4" />
             <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Live Telemetry</h4>
             <p className="text-xs text-foreground/50">Real-time system health and deployment metrics.</p>
           </div>
           <div className="p-6 border border-border rounded-2xl">
             <FileText className="mb-4" />
             <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Architecture Docs</h4>
             <p className="text-xs text-foreground/50">Living documentation of your custom infrastructure.</p>
           </div>
           <div className="p-6 border border-border rounded-2xl">
             <CreditCard className="mb-4" />
             <h4 className="font-bold uppercase tracking-wider text-sm mb-2">Billing & Invoices</h4>
             <p className="text-xs text-foreground/50">Manage subscription and high-level retainer costs.</p>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
