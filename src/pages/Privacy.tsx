import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield } from "lucide-react";

export default function Privacy() {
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
          <Shield className="text-primary w-8 h-8" />
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-primary">Data Protection Blueprint</span>
        </div>
        
        <h1 className="text-[clamp(3rem,5vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-16 uppercase">
          Privacy <br /><span className="text-primary">Policy.</span>
        </h1>

        <div className="space-y-12 text-foreground/70 font-light leading-relaxed text-lg prose dark:prose-invert max-w-none">
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">1. Data Architecture Security</h2>
            <p>
              At Codecyclon, privacy is not an afterthought; it is integrated into our initial software architecture. All data ingestions are handled via end-to-end encrypted tunnels, employing modern TLS 1.3 protocol architectures. We do not store, view, or process proprietary client source code outside of local staging nodes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">2. Neural Analytics Processing</h2>
            <p>
              When utilizing our proprietary Arch Strategist or AI roadmaps, raw prompt data is scrubbed of all personally identifiable markers (PII) before evaluation. Analytics logs are kept in transient Redis memory stores and are permanently flushed within 24 hours of connection terminations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">3. Third-Party Integrations</h2>
            <p>
              We enforce strict compliance policies on all cloud vectors (Vercel, AWS, Cloudflare). No telemetry metrics are sold, traded, or transferred to third-party entities.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
