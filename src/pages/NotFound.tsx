import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Home, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function NotFound() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-6 md:px-10 py-32">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl text-center"
      >
        {/* Subtle Status Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Status Code 404 · Endpoint Unresolved
        </div>

        {/* Central Glass Card */}
        <div className="glass-card p-10 sm:p-14 md:p-16 border-primary/20 relative overflow-hidden text-center rounded-[2.5rem] shadow-2xl">
          {/* Subtle Ambient Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gradient-to-br from-primary/20 to-violet-600/20 blur-[90px] pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-gradient-to-tr from-sky-500/10 to-primary/10 blur-[90px] pointer-events-none" />

          <div className="relative z-10">
            {/* Giant Monospace 404 Accent */}
            <div className="text-[clamp(5rem,14vw,9rem)] font-sans font-black tracking-tighter leading-none text-primary/20 select-none mb-2">
              404
            </div>

            {/* Clear Headline */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-sans font-black uppercase tracking-tight text-foreground mb-4">
              404 — Page Not Found
            </h1>

            {/* Single Line of Copy */}
            <p className="text-base sm:text-lg text-foreground/50 font-light leading-relaxed max-w-lg mx-auto mb-10">
              The requested architecture coordinate could not be resolved or has been relocated.
            </p>

            {/* Two Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/" className="w-full sm:w-auto">
                <Button className="w-full sm:w-auto h-13 px-8 bg-primary text-background font-bold uppercase tracking-widest text-[11px] rounded-2xl flex items-center justify-center gap-2.5 btn-sweep shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                  <Home size={15} />
                  Back to Home
                </Button>
              </Link>

              <Link to="/work" className="w-full sm:w-auto">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-13 px-8 border-border text-foreground font-bold uppercase tracking-widest text-[11px] rounded-2xl flex items-center justify-center gap-2.5 hover:bg-primary/5 transition-all"
                >
                  <Compass size={15} />
                  See Our Work
                  <ArrowRight size={14} className="ml-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
