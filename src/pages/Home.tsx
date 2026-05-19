import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  Globe, 
  Cpu, 
  Smartphone, 
  ShieldCheck, 
  ArrowRight,
  Menu,
  X,
  Plus,
  Linkedin,
  Instagram,
  Twitter,
  Github,
  Mail,
  Quote,
  Layers,
  Rocket,
  BarChart3,
  Zap,
  Sun,
  Moon,
  Bot,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import AIConsultant from "@/src/components/AIConsultant";
import NeuralBackground from "@/src/components/NeuralBackground";
import SocialSidebar from "@/src/components/SocialSidebar";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

const NAV_LINKS = [
  { name: "Services", href: "#services" },
  { name: "Work", href: "#work" },
  { name: "AI Strategist", href: "#ai-strategist" },
  { name: "FAQ", href: "#faq" },
  { name: "Contact", href: "#contact" },
];

const SERVICES = [
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Digital Solution Systems",
    description: "We don't just build apps; we architect end-to-end digital systems that solve core business friction. From custom ERPs to high-velocity consumer platforms, we engineer the backbone of your digital operation.",
    tags: ["Systems Architecture", "Full-Stack", "Scalability"],
    color: "from-primary/20 to-accent/20"
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: "Strategic Consultancy",
    description: "Navigate the complex landscape of AI and modern engineering with senior-level strategic guidance. We audit your current stack and design 12-24 month digital roadmaps to ensure your technology is an asset, not a liability.",
    tags: ["Tech Audit", "AI Roadmap", "Digital Strategy"],
    color: "from-accent/20 to-primary/20"
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Neural Integrations",
    description: "Shift from manual oversight to automated intelligence by embedding custom neural cores into your systems. We build autonomous agents that execute high-level strategy while maintaining technical agility.",
    tags: ["LLM Ops", "Custom RAG", "Workflow Automation"],
    color: "from-primary/20 to-accent/20",
    slug: "neural-integrations"
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Digital Fortification",
    description: "Protect your intellectual property with rigorous audits and zero-trust architectural principles. We harden your digital systems against modern vulnerabilities before they become catastrophic failures.",
    tags: ["Cyber Audits", "Zero-Trust", "Security Engineering"],
    color: "from-accent/20 to-primary/20",
    slug: "digital-fortification"
  }
];

const PROJECTS = [
  {
    title: "Cyber-Copilot",
    category: "Security System",
    code: "CYB-01",
    description: "An advanced security intelligence system leveraging LLMs to detect vulnerabilities and automate threat response.",
    link: "https://github.com/harshvortex/Cyber-copilot"
  },
  {
    title: "Quiz AI Engine",
    category: "EdTech Solution",
    code: "EDU-02",
    description: "A comprehensive assessment system that automates content generation and evaluation for enterprise learning.",
    link: "https://github.com/harshvortex/quiz-ai-platform"
  },
  {
    title: "VoiceSense Core",
    category: "Neural Audio System",
    code: "VSC-03",
    description: "A high-precision vocal data processing system designed for sentiment analysis and real-time transcription.",
    link: "https://github.com/harshvortex/voicesense"
  },
  {
    title: "Nexus ERP",
    category: "Enterprise System",
    code: "NEX-04",
    description: "A next-generation resource planning system with real-time supply chain intelligence and predictive analytics.",
    link: "/work/nexus-erp"
  },
  {
    title: "Aura Health",
    category: "Digital Health Core",
    code: "AUR-05",
    description: "A secure, HIPAA-compliant patient management system integrated with custom neural diagnostic tools.",
    link: "/work/aura-health"
  },
  {
    title: "Titan Ledger",
    category: "Fintech Solution",
    code: "TIT-06",
    description: "A high-frequency distributed ledger system architected for ultra-low latency transaction processing.",
    link: "/work/titan-ledger"
  }
];

const REVIEWS = [
  { 
    name: "Marcus Thorne", 
    role: "CTO, Vector Payments", 
    text: "Codecyclon didn't just build our app; they architected our entire transaction system. Their strategic consultancy saved us months of rework by identifying structural flaws in our original roadmap." 
  },
  { 
    name: "Elena Vance", 
    role: "Founder, Scribble Learning", 
    text: "As a strategic partner, Codecyclon helped us transition from a legacy monolith to a high-performance system. Their guidance on AI integration was pivotal for our Series B round." 
  },
  { 
    name: "David Park", 
    role: "Head of Engineering, SwiftStream", 
    text: "Most partners hand off code. Codecyclon hands off a future. Their systems-first approach and deep consultancy expertise make them an essential extension of our leadership team." 
  }
];

const FAQ_DATA = [
  { 
    q: "How does your consultancy work?", 
    a: "We begin with a deep-dive technical audit of your current systems and business objectives. From there, we architect a solution system and a strategic roadmap, ensuring every line of code serves a high-level business goal." 
  },
  { 
    q: "Do you only build the software?", 
    a: "No. We provide the full spectrum: from high-level strategic consultancy to the final engineering of complex software systems. We are your partners in digital transformation, not just a dev shop." 
  },
  { 
    q: "What is the typical investment for a system solution?", 
    a: "Our system-level solutions typically start at $15k, reflecting the deep architectural work and strategic consultancy involved. We build assets that generate long-term value, not just short-term tools." 
  },
  { 
    q: "Can we hire you for strategy only?", 
    a: "Yes. Many enterprises engage Arch and our senior architects for high-level strategy and system design before moving into the implementation phase." 
  },
  { 
    q: "Who owns the intellectual property?", 
    a: "You do. Every system we architect and every roadmap we design becomes your intellectual property. We build the fortress; you hold the keys." 
  }
];


export default function Home() {
  const { scrollY } = useScroll();

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-10 overflow-hidden pt-20">
        <NeuralBackground />
        <div className="kinetic-glow" />
        
        <div className="max-w-[1400px] mx-auto w-full relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              The Architectural Standard
            </motion.div>
            
            <h1 className="text-[clamp(2.5rem,8vw,8rem)] md:text-[clamp(4rem,10vw,10rem)] font-sans font-black leading-[1] md:leading-[0.8] tracking-tighter mb-8 md:mb-12 uppercase text-gradient">
              Architecting <br />
              <span className="text-primary drop-shadow-[0_0_15px_rgba(14,165,233,0.3)]">Digital Systems.</span>
            </h1>

            <p className="text-xl md:text-3xl text-foreground/50 max-w-2xl leading-relaxed font-light mb-12 tracking-tight">
              Codecyclon engineers high-integrity digital systems and strategic roadmaps for enterprises that demand <span className="text-foreground font-medium">architectural excellence</span> and <span className="text-foreground font-medium">strategic foresight</span>.
            </p>

            <div className="flex flex-wrap gap-6 items-center">
              <a href="#contact">
                <Button className="h-14 md:h-16 px-8 md:px-10 bg-primary text-background hover:scale-105 transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3 btn-sweep shadow-xl shadow-primary/20 dark:shadow-[0_4px_20px_rgba(56,189,248,0.25)]">
                   Get a Free Quote <ArrowRight size={18} />
                </Button>
              </a>
              <a href="#work">
                 <Button variant="outline" className="h-14 md:h-16 px-8 md:px-10 border-border text-foreground hover:bg-primary/5 dark:bg-foreground/[0.02] dark:hover:bg-primary/10 dark:bg-foreground/[0.05] transition-all rounded-2xl font-bold uppercase tracking-widest text-[11px] flex items-center gap-3">
                   View Masterworks
                 </Button>
              </a>
              
              <div className="flex items-center gap-8 md:gap-12 pl-4 md:pl-8 border-l border-border mt-4 md:mt-0">
                <div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl font-sans font-bold text-primary"
                  >
                    140+
                  </motion.div>
                  <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Solutions Shipped</div>
                </div>
                <div>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl font-sans font-bold text-primary"
                  >
                    $200M+
                  </motion.div>
                  <div className="text-[9px] uppercase tracking-widest text-foreground/40 font-bold">Client Value Created</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Parallax Image Simulation */}
        <motion.div 
          style={{ y: useTransform(scrollY, [0, 500], [0, 100]) }}
          className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-2/3 h-full opacity-[0.03] dark:opacity-[0.07] pointer-events-none hidden lg:block"
        >
          <div className="w-full h-full border-[40px] border-primary rounded-full mix-blend-overlay filter blur-[100px]" />
        </motion.div>
      </section>

      {/* Tech Marquee */}
      <section className="py-24 bg-primary/5 dark:bg-foreground/[0.02] border-y border-border overflow-hidden">
        <div className="marquee-track flex gap-24 items-center">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-24 items-center shrink-0">
              {["CONSULTANCY", "STRATEGY", "SYSTEMS", "ARCHITECTURE", "AI OPS", "SOLUTIONS", "ENTERPRISE", "NEURAL"].map(tech => (
                <span key={tech} className="text-5xl md:text-8xl font-sans font-black opacity-[0.05] hover:opacity-100 hover:text-primary transition-all duration-500 cursor-default tracking-tighter">
                  {tech}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>


      {/* Manifesto / About Section */}
      <section id="about" className="py-40 px-6 md:px-10 max-w-[1400px] mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="max-w-4xl mx-auto"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">The Ethos</p>
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-black leading-tight mb-12 uppercase tracking-tighter">
            We don't just build code. <br />
            <span className="text-primary">We architect futures.</span>
          </h2>
          <p className="text-xl md:text-3xl text-foreground/40 font-light leading-relaxed max-w-2xl mx-auto tracking-tight">
            Codecyclon is a strategic engineering partner. We operate at the intersection of <span className="text-foreground/80 font-medium">high-level consultancy</span> and <span className="text-foreground/80 font-medium">complex system architecture</span>.
          </p>
        </motion.div>
      </section>

      {/* Capabilities (Glass Bento Grid) */}
      <section id="services" className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="glass-card p-10 group relative flex flex-col h-full"
              >
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${service.color} rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000`} />
                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-10 group-hover:scale-110 transition-transform duration-700 shadow-inner">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-sans font-black mb-6 uppercase tracking-tighter group-hover:text-primary transition-colors duration-500">{service.title}</h3>
                  <p className="text-xl text-foreground/50 font-light leading-relaxed mb-10 tracking-tight flex-1">
                    {service.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {service.tags.map(tag => (
                      <Badge key={tag} variant="outline" className="text-[10px] uppercase tracking-widest border-border text-foreground/40 bg-primary/5 dark:bg-foreground/[0.02] px-3 py-1">{tag}</Badge>
                    ))}
                  </div>
                  {service.slug && (
                    <Link to={`/services/${service.slug}`} className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-6 transition-all duration-700 mt-auto pt-4 border-t border-border/50">
                      Explore Core Integration <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
      </section>

      {/* Feature Strip */}
      <section className="py-24 border-y border-border bg-primary/5 dark:bg-foreground/[0.01]">
        <div className="px-6 md:px-10 max-w-[1400px] mx-auto flex flex-wrap justify-center lg:justify-between gap-6 md:gap-12">
          {[
            { icon: <ShieldCheck />, text: "ISO 27001 Certified" },
            { icon: <Zap />, text: "Real-time Latency Ops" },
            { icon: <Layers />, text: "Infinite Scalability" },
            { icon: <Rocket />, text: "Green Code Verified" }
          ].map((feat, i) => (
            <div key={i} className="flex items-center gap-4 md:gap-6 group bg-background dark:bg-card-bg px-6 py-3 rounded-full border border-border shadow-sm">
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-700 shadow-sm">
                {feat.icon}
              </div>
              <span className="text-[10px] md:text-[11px] uppercase font-bold tracking-[0.2em] text-foreground/60 group-hover:text-foreground transition-colors">{feat.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-40 px-6 md:px-10 max-w-[1400px] mx-auto border-b border-border">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Methodology</p>
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-black leading-tight mb-8 uppercase tracking-tighter">
            How we <br /><span className="text-primary">Work.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {[
            { step: "01", title: "Discovery", desc: "Technical audit & strategy" },
            { step: "02", title: "Design", desc: "Architecture & UI/UX" },
            { step: "03", title: "Build", desc: "Engineering & integration" },
            { step: "04", title: "Launch", desc: "Deployment & QA" },
            { step: "05", title: "Support", desc: "Scaling & maintenance" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 text-center group relative overflow-hidden flex flex-col items-center justify-center min-h-[240px]"
            >
              <div className="text-5xl font-black text-primary/10 mb-6 group-hover:text-primary transition-colors duration-500 absolute top-4 right-6">{item.step}</div>
              <h3 className="text-xl font-bold mb-3 text-foreground uppercase tracking-wider mt-4">{item.title}</h3>
              <p className="text-sm text-foreground/50">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Work */}
      <section id="work" className="py-40 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-bold leading-tight uppercase tracking-tighter">
            Selected <br /><span className="text-primary font-black">Masterworks.</span>
          </h2>
          <a href="#" className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] border-b border-primary pb-2 group hover:pr-8 transition-all duration-500">
            View All Systems
          </a>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {PROJECTS.map((project, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              className="group"
            >
              <div className="overflow-hidden rounded-[2.5rem] mb-10 aspect-[4/3] relative border border-border bg-gradient-to-br from-background via-foreground/[0.02] to-primary/5 shadow-xl transition-all duration-500 group-hover:shadow-2xl flex items-center justify-center">
                <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
                <div className="text-4xl font-mono font-black text-foreground/10 group-hover:text-primary/20 transition-colors duration-500 z-10">{project.code}</div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20" />
                <div className="absolute bottom-6 left-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 opacity-0 group-hover:opacity-100 z-30">
                  <Badge className="bg-primary text-background uppercase tracking-widest text-[9px] px-3 py-1 shadow-xl">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-sans font-black mb-4 group-hover:text-primary transition-colors duration-500 uppercase tracking-tighter">{project.title}</h3>
              <p className="text-lg text-foreground/40 font-light leading-relaxed mb-6 line-clamp-2 tracking-tight">{project.description}</p>
              {project.link.startsWith('http') ? (
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-6 transition-all duration-700">
                  Explore Architecture <ArrowRight size={14} />
                </a>
              ) : (
                <Link to={project.link} className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-primary group-hover:gap-6 transition-all duration-700">
                  Explore Architecture <ArrowRight size={14} />
                </Link>
              )}
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Strategist Chat */}
      <section id="ai-strategist" className="py-40 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="glass-card rounded-[3.5rem] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          <div className="p-10 md:p-20 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[clamp(2.5rem,4vw,5rem)] font-sans font-black leading-[1] mb-10 uppercase text-gradient tracking-tighter">
                Consult with <br /><span className="text-primary">Arch.</span>
              </h2>
              <p className="text-xl text-foreground/50 font-light leading-relaxed mb-12">
                Arch is our proprietary AI Strategist, trained on over <span className="text-foreground/80 font-medium">50,000 hours</span> of engineering data to help you scope your project in real-time.
              </p>
              <div className="flex items-center gap-6">
                <div className="flex -space-x-4">
                  {['JD', 'AM', 'RK', 'SL'].map((initials, i) => (
                    <div key={i} className="w-14 h-14 rounded-full border-4 border-background bg-primary/10 dark:bg-foreground/[0.05] shadow-lg flex items-center justify-center overflow-hidden relative group cursor-pointer">
                       <span className="text-sm font-bold text-foreground/60 group-hover:text-primary transition-colors">{initials}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col">
                   <span className="text-xl font-sans font-bold text-primary">400+</span>
                   <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-foreground/40">Founders Scoped</span>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="bg-primary/10 dark:bg-foreground/[0.03] border-l border-border relative p-4 md:p-8">
            <AIConsultant />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-40 px-6 md:px-10 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-6">Inquiries</p>
          <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-black leading-tight mb-8 uppercase tracking-tighter">
            Frequent <br /><span className="text-primary">Inquiries.</span>
          </h2>
        </motion.div>
        <div className="space-y-6">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQ_DATA.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <AccordionItem value={`item-${i}`} className="glass-card border-border rounded-3xl px-8 hover:bg-primary/5 dark:bg-foreground/[0.02] transition-all duration-500">
                  <AccordionTrigger className="text-xl md:text-2xl font-sans font-bold py-10 hover:no-underline text-foreground text-left group/trigger">
                    <div className="flex items-center justify-between w-full pr-4">
                      <span className="group-hover/trigger:text-primary transition-colors duration-500 tracking-tight">{item.q}</span>
                      <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-data-[state=open]:rotate-[135deg] transition-transform duration-700 shadow-inner">
                        <Plus size={24} />
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="text-lg md:text-xl text-foreground/40 font-light leading-relaxed pb-12 pt-4 border-t border-border px-2 tracking-tight">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-40 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-[clamp(2.5rem,5vw,6rem)] font-sans font-black leading-tight mb-10 uppercase tracking-tighter">
                Initiate <br /><span className="text-primary">Sequence.</span>
              </h2>
              <p className="text-xl text-foreground/40 font-light leading-relaxed mb-16 max-w-md tracking-tight">
                Ready to architect the digital future? We reply within <span className="text-foreground/80 font-medium">24 hours</span>.
              </p>
              
              <div className="space-y-12">
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-foreground/[0.03] border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background transition-all duration-700 shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div className="group-hover:translate-x-3 transition-transform duration-700">
                    <div className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/20 mb-2">Direct Channel</div>
                    <a href="mailto:hq@codecyclon.com" className="text-2xl md:text-3xl font-sans font-bold text-foreground hover:text-primary transition-colors">hq@codecyclon.com</a>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-20">
                {[Linkedin, Instagram, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" className="w-16 h-16 rounded-2xl bg-primary/10 dark:bg-foreground/[0.03] border border-border flex items-center justify-center hover:bg-primary hover:text-background transition-all duration-700 text-foreground/20 hover:scale-110 shadow-sm">
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.form 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-12 bg-white dark:bg-primary/10 dark:bg-foreground/[0.03] p-8 md:p-16 rounded-[4rem] border-2 border-primary/20 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] dark:shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/40 ml-4">Identity</label>
                <input 
                  type="text" 
                  placeholder="Enter your name" 
                  className="bg-transparent border-b border-border py-6 px-4 text-2xl font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                />
              </div>
              <div className="flex flex-col gap-4">
                <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/40 ml-4">Email</label>
                <input 
                  type="email" 
                  placeholder="email@company.com" 
                  className="bg-transparent border-b border-border py-6 px-4 text-2xl font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                />
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/40 ml-4">Project Brief</label>
              <textarea 
                placeholder="Tell us about the system you envision..." 
                rows={4}
                className="bg-transparent border-b border-border py-6 px-4 text-2xl font-light focus:outline-none focus:border-primary transition-colors resize-none text-foreground placeholder:text-foreground/20"
              />
            </div>
            <Button className="w-full h-24 bg-primary text-background font-bold uppercase tracking-[0.4em] text-sm hover:scale-[1.02] transition-all rounded-3xl flex items-center gap-6 justify-center btn-sweep shadow-xl shadow-primary/20 dark:shadow-[0_4px_20px_rgba(56,189,248,0.25)]">
              Send Message <Rocket size={24} />
            </Button>
            <p className="text-center text-[10px] uppercase tracking-widest text-foreground/40 mt-6 flex items-center justify-center gap-2">
              <ShieldCheck size={14} /> No spam. No sharing.
            </p>
          </motion.form>
        </div>
      </section>
    </>
  );
}

