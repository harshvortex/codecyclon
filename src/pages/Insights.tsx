import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { INSIGHTS_ARTICLES } from "@/src/data/insightsData";

export default function Insights() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-[clamp(3rem,6vw,7rem)] font-sans font-black leading-[0.9] tracking-tighter mb-4 uppercase text-gradient">
          Neural <span className="text-primary">Insights.</span>
        </h1>
        <p className="text-foreground/50 text-xl font-light max-w-2xl mb-16">
          Architectural breakdowns, system fortification doctrines, and benchmarked engineering papers from our core lab.
        </p>

        <div className="grid grid-cols-1 border-t border-border">
          {INSIGHTS_ARTICLES.map((article) => (
            <Link 
              key={article.slug} 
              to={`/insights/${article.slug}`}
              className="group relative flex flex-col md:flex-row md:items-center justify-between p-8 md:p-12 border-b border-border hover:bg-primary/5 dark:bg-foreground/[0.02] transition-colors cursor-pointer overflow-hidden block"
            >
              {/* Animated Background Reveal */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out pointer-events-none" />

              <div className="relative z-10 max-w-3xl mb-8 md:mb-0">
                <div className="flex items-center gap-4 mb-6">
                  <Badge className="bg-background border border-border text-foreground uppercase tracking-widest text-[9px] shadow-none group-hover:border-primary/50 group-hover:text-primary transition-colors">
                    {article.category}
                  </Badge>
                  <span className="text-foreground/40 font-mono text-xs">{article.readTime}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-xl text-foreground/50 font-light leading-relaxed tracking-tight max-w-2xl">{article.desc}</p>
              </div>

              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-6">
                 <span className="text-foreground/30 font-mono text-sm uppercase tracking-widest font-bold">{article.date}</span>
                 <div className="w-16 h-16 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-background group-hover:border-primary group-hover:scale-110 transition-all duration-500 shadow-sm">
                   <ArrowRight size={24} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                 </div>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
