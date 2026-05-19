import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Insights() {
  const articles = [
    { 
      title: "The Zero-Trust Architecture", 
      category: "Security", 
      date: "Oct 2026",
      desc: "Why traditional firewalls fail in modern microservice deployments and how we engineer impenetrable systems.",
      readTime: "8 min read"
    },
    { 
      title: "Scaling Next.js for Ultra-Low Latency", 
      category: "Performance", 
      date: "Sep 2026",
      desc: "Techniques for achieving sub-50ms TTFB on global enterprise platforms using Edge computing.",
      readTime: "12 min read"
    },
    { 
      title: "Building Custom LLM Cores", 
      category: "AI Ops", 
      date: "Aug 2026",
      desc: "A deep dive into our proprietary methodology for integrating LLMs without compromising data security.",
      readTime: "15 min read"
    },
    { 
      title: "The Fall of the Monolith", 
      category: "Architecture", 
      date: "Jul 2026",
      desc: "Case study: How we saved $2.4M annually by breaking down a legacy payment gateway.",
      readTime: "10 min read"
    },
  ];

  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-[clamp(3rem,6vw,7rem)] font-sans font-black leading-[0.9] tracking-tighter mb-20 uppercase text-gradient">
          Neural <span className="text-primary">Insights.</span>
        </h1>

        <div className="grid grid-cols-1 border-t border-border">
          {articles.map((article, i) => (
            <div key={i} className="group relative flex flex-col md:flex-row md:items-center justify-between p-8 md:p-12 border-b border-border hover:bg-primary/5 dark:bg-foreground/[0.02] transition-colors cursor-pointer overflow-hidden">
              
              {/* Animated Background Reveal */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-out pointer-events-none" />

              <div className="relative z-10 max-w-3xl mb-8 md:mb-0">
                <div className="flex items-center gap-4 mb-6">
                  <Badge className="bg-background border border-border text-foreground uppercase tracking-widest text-[9px] shadow-none group-hover:border-primary/50 group-hover:text-primary transition-colors">
                    {article.category}
                  </Badge>
                  <span className="text-foreground/40 font-mono text-xs">{article.readTime}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">{article.title}</h3>
                <p className="text-xl text-foreground/50 font-light leading-relaxed tracking-tight max-w-2xl">{article.desc}</p>
              </div>

              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-6">
                 <span className="text-foreground/30 font-mono text-sm uppercase tracking-widest font-bold">{article.date}</span>
                 <div className="w-16 h-16 rounded-full border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-background group-hover:border-primary group-hover:scale-110 transition-all duration-500 shadow-sm">
                   <ArrowRight size={24} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                 </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
