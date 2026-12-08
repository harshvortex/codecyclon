import { motion } from "motion/react";
import { Lock, Mail, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// The previous Portal showed a working login, live telemetry, documents, and
// invoices — all of it was placeholder data with no backend behind it. It has
// been replaced with this honest holding page until a real client portal is
// built (auth, per-client data, and real billing). Active clients should
// contact the founder directly in the meantime.
export default function Portal() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center max-w-2xl mx-auto text-center mt-16"
      >
        <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary mb-8">
          <Lock size={28} />
        </div>

        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8">
          Client Portal · Being Rebuilt
        </div>

        <h1 className="text-4xl md:text-5xl font-sans font-black tracking-tighter uppercase mb-6">
          Client Portal <span className="text-primary">Coming Soon.</span>
        </h1>

        <p className="text-lg md:text-xl text-foreground/60 font-light leading-relaxed max-w-xl mb-4">
          The client portal is being rebuilt with real authentication and real
          project data. There is no login here yet — and no placeholder
          dashboards, documents, or invoices.
        </p>

        <p className="text-base text-foreground/50 font-light leading-relaxed max-w-xl mb-12">
          If you are an active client and need your project status, documents,
          or billing details, contact the founder directly:
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-16">
          <a href="mailto:harshvortex001@gmail.com">
            <Button className="h-14 px-8 bg-primary text-background rounded-2xl font-bold uppercase tracking-widest text-[11px] btn-sweep shadow-xl shadow-primary/20 flex items-center gap-2">
              <Mail size={16} /> harshvortex001@gmail.com
            </Button>
          </a>
          <Link to="/contact">
            <Button
              variant="outline"
              className="h-14 px-8 border-border text-foreground rounded-2xl font-bold uppercase tracking-widest text-[11px] hover:bg-primary/5 transition-all flex items-center gap-2"
            >
              Start a Project Brief <ArrowRight size={16} />
            </Button>
          </Link>
        </div>

        <p className="text-xs text-foreground/30 font-mono uppercase tracking-widest">
          Codecyclon · Bareilly, India · Founder-led studio
        </p>
      </motion.div>
    </div>
  );
}
