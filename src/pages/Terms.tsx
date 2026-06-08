import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Scale } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl"
      >
        <div className="flex items-center gap-4 mb-8">
          <Scale className="text-primary w-8 h-8" />
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-primary">Regulatory framework</span>
        </div>
        
        <h1 className="text-[clamp(3rem,5vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-16 uppercase">
          Terms of <br /><span className="text-primary">Service.</span>
        </h1>

        <div className="space-y-12 text-foreground/70 font-light leading-relaxed text-lg prose dark:prose-invert max-w-none">
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">1. Engagement Charter</h2>
            <p>
              By accessing our resources or using our custom development systems, you agree to Codecyclon's operational frameworks. We reserve absolute authority over client portal access tokens and reserve the right to suspend API routes that violate fair-use parameters or present active security risks.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">2. Intellectual Masterwork Ownership</h2>
            <p>
              Upon settlement of invoices, all proprietary source codes, technical blueprints, and database mesh architectures are transitioned fully to client entities. Raw pre-existing utility classes and Codecyclon proprietary framework cores remain our intellectual property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">3. High-Velocity SLAs</h2>
            <p>
              Our operations operate on tier-1 delivery matrices. System maintenance and deployments are guaranteed with a 99.9% operational uptime framework. All service issues are triaged in real-time by Senior Architects.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
