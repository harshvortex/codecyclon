import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function Ethos() {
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
        <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">The Ethos</p>
        <h1 className="text-[clamp(3rem,6vw,7rem)] font-sans font-black leading-[0.9] tracking-tighter mb-12 uppercase">
          We don't just build code. <br />
          <span className="text-primary">We architect futures.</span>
        </h1>
        
        <div className="space-y-12 text-xl md:text-3xl text-foreground/60 font-light leading-relaxed tracking-tight">
          <p>
            Codecyclon is a strategic engineering partner. We operate at the intersection of high-level consultancy and complex system architecture.
          </p>
          <p>
            In a digital landscape filled with generic templates and short-sighted development, we build fortresses. Every system we design is built to scale, fortified against threats, and engineered to provide a tangible business advantage.
          </p>
          <p>
            You are not just hiring developers. You are partnering with visionaries who treat your product as their own masterwork.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
