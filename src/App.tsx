import { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "motion/react";
import { Routes, Route, useLocation, Link, Navigate } from "react-router-dom";
import PageWrapper from "./components/PageWrapper";
import ScrollToTop from "./components/ScrollToTop";
import Lenis from "lenis";
import { Analytics } from "@vercel/analytics/react";

// Lazy-loaded routes for code-splitting and rapid first-paint
const Home = lazy(() => import("./pages/Home"));
const Services = lazy(() => import("./pages/Services"));
const Work = lazy(() => import("./pages/Work"));
const Pricing = lazy(() => import("./pages/Pricing"));
const WorkDetail = lazy(() => import("./pages/WorkDetail"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const Ethos = lazy(() => import("./pages/Ethos"));
const Insights = lazy(() => import("./pages/Insights"));
const InsightArticle = lazy(() => import("./pages/InsightArticle"));
const Initiate = lazy(() => import("./pages/Initiate"));
const Portal = lazy(() => import("./pages/Portal"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy-loaded interactive components
const AIConsultant = lazy(() => import("@/src/components/AIConsultant"));
const ThreeCursor = lazy(() => import("./components/ThreeCursor"));
const NeuralGlobe = lazy(() => import("./components/NeuralGlobe"));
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
  Layers,
  Rocket,
  BarChart3,
  Zap,
  Sun,
  Moon,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SocialSidebar from "@/src/components/SocialSidebar";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Insights", href: "/insights" },
  { name: "Pricing", href: "/pricing" },
  { name: "Contact", href: "/contact" },
];

const SERVICES = [
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Systems & App Development",
    description: "We design and build custom systems, applications, and websites from scratch. From high-performance React/Next.js platforms to robust mobile applications, we engineer scalable digital infrastructure designed to perform.",
    tags: ["Web & Mobile", "Custom Systems", "Scalability"],
    color: "from-primary/20 to-accent/20"
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Strategic Tech Consultancy",
    description: "Solve complex business challenges with strategic technology consulting. We audit your existing stack, identify operational bottlenecks, and design comprehensive 12-24 month technical roadmaps.",
    tags: ["Tech Audit", "System Design", "Problem Solving"],
    color: "from-accent/20 to-primary/20"
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Legacy Modernization & Upgrades",
    description: "Breathe new life into existing software. We modernize outdated architectures, refactor legacy codebases, perform secure cloud migrations, and upgrade libraries to improve speed, security, and developer velocity.",
    tags: ["Code Modernization", "Cloud Migration", "Refactoring"],
    color: "from-primary/20 to-accent/20"
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Ops & Dedicated Maintenance",
    description: "Focus on your business while we run and maintain your systems. We provide proactive monitoring, vulnerability patches, routine bug fixes, and performance optimization backed by direct founder-led maintenance retainers.",
    tags: ["Proactive Monitoring", "System Running", "Founder Support"],
    color: "from-accent/20 to-primary/20"
  }
];

const PROJECTS = [
  {
    title: "RoomPartner",
    category: "Founder Product · Live",
    code: "RMP-00",
    description: "Broker-free roommate matching with compatibility scoring and household item rentals. Live in production.",
    link: "/work/roompartner"
  },
  {
    title: "POSA Ledger",
    category: "Enterprise POS",
    code: "PSA-01",
    description: "High-velocity client financial transaction portal securing ledger syncing and invoicing flows.",
    link: "/work/posa"
  },
  {
    title: "Project Mentor",
    category: "EdTech Solution",
    code: "MEN-02",
    description: "Peer mentorship and developer progression platform with stack-profile matching and guided code reviews.",
    link: "/work/project-mentor"
  },
  {
    title: "Helpmate Core",
    category: "Agentic AI System",
    code: "HLP-03",
    description: "Autonomous virtual assistant core designed for recursive vector context RAG retrieval.",
    link: "/work/helpmate"
  },
  {
    title: "EduScheduler",
    category: "AI Scheduling Engine",
    code: "SIH-04",
    description: "AI institutional timetabling solver leveraging heuristics to auto-generate resource schedules.",
    link: "/work/eduscheduler"
  },
  {
    title: "Codecyclon Hub",
    category: "Agency Core Ecosystem",
    code: "CYC-05",
    description: "Sleek dynamic branding hub and Operations Console securing active retainer pipelines.",
    link: "/work/codecyclon"
  },
  {
    title: "Emotion AI",
    category: "Cognitive Vision System",
    code: "EMO-06",
    description: "Edge computer vision tool performing real-time mood vectoring and landmark mapping.",
    link: "/work/emotion-ai"
  }
];

const FAQ_DATA = [
  { 
    q: "How does your technology consultancy work?", 
    a: "We start with a thorough technical audit of your current systems, architecture, and business bottlenecks. We then map out a clear technical resolution and architecture blueprint to solve your specific problem using modern tech." 
  },
  { 
    q: "Do you maintain the systems you build?", 
    a: "Yes. We offer long-term maintenance and operations retainers. We proactively monitor performance, resolve bugs, deploy security updates, and scale resources, with direct founder support during business hours."
  },
  { 
    q: "Can you run or upgrade our existing software?", 
    a: "Absolutely. We specialize in legacy software modernization. We run existing systems under active maintenance, clean up technical debt, upgrade dependencies, rewrite outdated segments, and migrate systems to high-performance cloud environments." 
  },
  { 
    q: "What kinds of digital systems do you build?", 
    a: "We engineer websites, mobile apps, enterprise portals, custom CRM/ERPs, automated workflows, and high-performance databases. Every system is built to be secure, fast, and scalable from day one." 
  },
  { 
    q: "Who owns the intellectual property?", 
    a: "You do. Every line of code we write, system we build, or upgrade we deploy becomes your exclusive intellectual property. We are your implementation partners; you hold the keys to the kingdom." 
  }
];


export default function App() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<"dark" | "light">(() => typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const [isMobile, setIsMobile] = useState(false);
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [initialLoading, setInitialLoading] = useState(false);

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Route transition progress indicator
    NProgress.start();
    const timer = setTimeout(() => {
      NProgress.done();
    }, 400);
    
    return () => {
      clearTimeout(timer);
      NProgress.done();
    };
  }, [location.pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (latest) => {
      setIsScrolled(latest > 50);
    });
    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    if (themeMode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [themeMode]);

  const isLinkActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    if (href === "/about") {
      return location.pathname === "/about" || location.pathname === "/ethos";
    }
    if (href === "/contact") {
      return location.pathname === "/contact" || location.pathname === "/initiate";
    }
    if (href === "/work") {
      return location.pathname.startsWith("/work");
    }
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  // Only load Three.js / React Three Fiber on routes that actively feature 3D canvas interaction.
  // Home (/) uses the lightweight 2D NeuralBackground canvas and does NOT load Three.js.
  const isThreeRoute = location.pathname.startsWith("/work");

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500 overflow-x-hidden font-sans relative selection:bg-primary/20">
      {import.meta.env.PROD && <Analytics mode="production" />}
      <ScrollToTop />

      {/* Three.js / React Three Fiber interactive cursor - lazy-loaded ONLY on 3D routes */}
      {isThreeRoute && (
        <Suspense fallback={null}>
          <ThreeCursor />
        </Suspense>
      )}
      
      <AnimatePresence>
        {initialLoading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 bg-background flex flex-col items-center justify-center z-[9999] gap-8"
          >
            <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} className="relative flex items-center justify-center">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className="absolute w-28 h-28 rounded-full border border-dashed border-primary/30" />
              <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 5, ease: "linear" }} className="absolute w-40 h-40 rounded-full border border-dashed border-primary/10" />
              <svg className="w-14 h-14 drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="50" fill="#3b82f6" />
                <path d="M70 30 C50 10, 20 20, 20 50 C20 80, 50 90, 70 70" stroke="white" strokeWidth="12" strokeLinecap="round" fill="none" />
                <path d="M60 40 C45 30, 35 35, 35 50 C35 65, 45 70, 60 60" stroke="white" strokeWidth="8" strokeLinecap="round" fill="none" />
              </svg>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-center">
              <div className="text-xl font-black tracking-tighter uppercase"><span className="text-foreground">Code</span><span className="text-primary">Cyclon</span></div>
              <div className="text-[9px] uppercase tracking-[0.4em] text-foreground/30 font-bold mt-1">Initializing Systems</div>
            </motion.div>
            <div className="w-48 h-[2px] bg-foreground/5 rounded-full overflow-hidden">
              <motion.div initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }} className="h-full bg-primary rounded-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-grid" />
      <div className="grain-overlay" />

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-primary z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* TopNavBar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? "bg-background/80 backdrop-blur-xl border-border py-4" : "bg-transparent border-transparent py-8"}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="font-sans text-2xl font-black tracking-tighter hover:tracking-normal transition-all duration-700 flex items-center gap-2 group">
              <svg className="w-8 h-8 group-hover:rotate-[360deg] transition-transform duration-1000 shadow-lg shadow-primary/20 rounded-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="50" fill="#3b82f6" />
                <path d="M70 30 C50 10, 20 20, 20 50 C20 80, 50 90, 70 70" stroke="white" strokeWidth="12" strokeLinecap="round" fill="none" />
                <path d="M60 40 C45 30, 35 35, 35 50 C35 65, 45 70, 60 60" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" fill="none" className="dark:stroke-background stroke-white" />
              </svg>
              <span className="text-foreground">Code</span><span className="text-primary -ml-[2px]">Cyclon</span>
            </Link>
            <div className="hidden lg:flex items-center gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = isLinkActive(link.href);
                return (
                  <Link 
                    key={link.name} 
                    to={link.href} 
                    className={`relative px-4 py-2 rounded-xl text-[11px] uppercase tracking-[0.25em] font-bold transition-all duration-300 flex items-center gap-2 ${
                      isActive
                        ? "text-primary bg-primary/10 border border-primary/25 shadow-sm"
                        : "text-foreground/60 hover:text-primary hover:bg-foreground/5"
                    }`}
                  >
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] animate-pulse" />
                    )}
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-8">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setThemeMode(themeMode === "dark" ? "light" : "dark")}
              className="p-3 border border-border rounded-2xl hover:bg-foreground/5 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              aria-label={`Switch to ${themeMode === "dark" ? "light" : "dark"} mode`}
            >
              {themeMode === "dark" ? <Sun size={18} className="text-primary" /> : <Moon size={18} className="text-primary" />}
            </motion.button>
            <div className="hidden xl:flex items-center gap-3 text-[9px] uppercase tracking-[0.3em] text-primary font-black">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse shadow-[0_0_8px_var(--primary)]" />
              Status: Available
            </div>
            <Link to="/contact" className="hidden sm:block">
              <Button className="bg-primary text-background px-8 h-12 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:shadow-xl hover:shadow-primary/20 transition-all btn-sweep border border-primary/20">
                Initiate Strategy
              </Button>
            </Link>
            <button 
              className="lg:hidden p-2 text-foreground/60 hover:text-primary transition-colors rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-8 lg:hidden px-6"
          >
            <button 
              className="absolute top-8 right-8 p-3 text-foreground/60 hover:text-primary transition-colors border border-border rounded-2xl hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background" 
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
            >
              <X size={28} />
            </button>
            <div className="flex flex-col items-center gap-4 w-full max-w-xs">
              {NAV_LINKS.map((link, i) => {
                const isActive = isLinkActive(link.href);
                return (
                  <motion.div 
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="w-full text-center"
                  >
                    <Link 
                      to={link.href} 
                      className={`inline-flex items-center justify-center gap-3 w-full py-3.5 px-6 rounded-2xl text-2xl font-sans font-black uppercase tracking-tight transition-all duration-300 ${
                        isActive
                          ? "text-primary bg-primary/10 border border-primary/25 shadow-lg shadow-primary/10 scale-105"
                          : "text-foreground/60 hover:text-foreground hover:bg-foreground/5"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {isActive && (
                        <span className="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
                      )}
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="pt-4"
            >
              <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                <Button className="bg-primary text-background px-10 h-14 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl shadow-primary/20">
                  Initiate Strategy
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-20 relative z-10">
        <Suspense fallback={
          <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
            <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-mono">Loading module...</div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/work" element={<PageWrapper><Work /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><Ethos /></PageWrapper>} />
            <Route path="/pricing" element={<PageWrapper><Pricing /></PageWrapper>} />
            <Route path="/contact" element={<PageWrapper><Initiate /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
            <Route path="/work/:id" element={<PageWrapper><WorkDetail /></PageWrapper>} />
            <Route path="/services/:slug" element={<PageWrapper><ServiceDetail /></PageWrapper>} />
            <Route path="/ethos" element={<PageWrapper><Ethos /></PageWrapper>} />
            <Route path="/insights" element={<PageWrapper><Insights /></PageWrapper>} />
            <Route path="/insights/:slug" element={<PageWrapper><InsightArticle /></PageWrapper>} />
            <Route path="/initiate" element={<PageWrapper><Initiate /></PageWrapper>} />
            <Route path="/portal" element={<PageWrapper><Portal /></PageWrapper>} />
            <Route path="/privacy" element={<PageWrapper><Privacy /></PageWrapper>} />
            <Route path="/terms" element={<PageWrapper><Terms /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </Suspense>
      </div>
      {/* Footer */}
      <footer className="border-t border-border bg-primary/5 dark:bg-foreground/[0.01] relative overflow-hidden">
        {isThreeRoute && (
          <Suspense
            fallback={
              <div 
                className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] absolute right-[-10%] top-1/2 -translate-y-1/2 pointer-events-none opacity-10 rounded-full border border-dashed border-primary/20" 
                aria-hidden="true"
              />
            }
          >
            <NeuralGlobe />
          </Suspense>
        )}
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-32 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-24">
            <div className="max-w-md">
              <Link to="/" className="font-sans text-4xl font-black tracking-tighter hover:tracking-normal transition-all duration-700 flex items-center gap-2 group mb-8">
                <svg className="w-10 h-10 shadow-lg shadow-primary/20 rounded-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50" cy="50" r="50" fill="#3b82f6" />
                  <path d="M70 30 C50 10, 20 20, 20 50 C20 80, 50 90, 70 70" stroke="white" strokeWidth="12" strokeLinecap="round" fill="none" />
                  <path d="M60 40 C45 30, 35 35, 35 50 C35 65, 45 70, 60 60" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" fill="none" className="dark:stroke-background stroke-white" />
                </svg>
                <span className="text-foreground">Code</span><span className="text-primary -ml-[2px]">Cyclon</span>
              </Link>
              <p className="text-2xl text-foreground/20 font-light italic leading-relaxed">
                Architecting digital futures for the elite. Based in India, shipping globally.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-24">
              <div>
                <h4 className="text-[11px] uppercase font-bold tracking-[0.4em] text-foreground/20 mb-10">Navigation</h4>
                <div className="flex flex-col gap-6">
                  {NAV_LINKS.map(link => (
                    <Link key={link.name} to={link.href} className="text-lg font-sans font-medium text-foreground/40 hover:text-primary transition-colors">
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-[11px] uppercase font-bold tracking-[0.4em] text-foreground/20 mb-10">Studio</h4>
                <div className="flex flex-col gap-6 text-lg font-sans font-medium text-foreground/40">
                  <span>Bareilly, India</span>
                  <span>Working Worldwide</span>
                </div>
              </div>
              <div>
                <h4 className="text-[11px] uppercase font-bold tracking-[0.4em] text-foreground/20 mb-10">Connect</h4>
                <div className="flex flex-col gap-6 text-lg font-sans font-medium text-foreground/40">
                  <a href="mailto:harshvortex001@gmail.com" className="hover:text-primary transition-colors">harshvortex001@gmail.com</a>
                  <a href="https://github.com/harshvortex" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">GitHub</a>
                  <a href="https://www.linkedin.com/in/harshwardhan-kashyap-6750552b2/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">LinkedIn</a>
                  <a href="https://x.com/VortexHars38428" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">X</a>
                  <a href="https://harshvortex1.vercel.app" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">Portfolio</a>
                </div>
              </div>
              <div>
                <h4 className="text-[11px] uppercase font-bold tracking-[0.4em] text-foreground/20 mb-10">Clients</h4>
                <div className="flex flex-col gap-6 text-lg font-sans font-medium text-foreground/40">
                  <a href="/portal" className="hover:text-primary transition-colors">Client Portal</a>
                  <a href="#" className="hover:text-primary transition-colors">Documentation</a>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-40 pt-16 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-10">
            <span className="text-[10px] uppercase font-bold tracking-[0.5em] text-foreground/20">© 2026 CODECYCLON STUDIO</span>
            <div className="flex gap-12">
              <a href="/privacy" className="text-[10px] uppercase font-bold tracking-[0.5em] text-foreground/20 hover:text-primary transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-[10px] uppercase font-bold tracking-[0.5em] text-foreground/20 hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <SocialSidebar />
      
      {/* Bot Dialog */}
      <AnimatePresence mode="wait">
        {isBotOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
            className="fixed bottom-32 right-6 md:right-10 z-[200] w-[min(95vw,480px)] h-[min(65vh,520px)] glass-card shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-primary/30 flex flex-col"
          >
            <div className="p-6 border-b border-border flex items-center justify-between bg-primary/10 backdrop-blur-3xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-background shadow-lg shadow-primary/20">
                  <Bot size={24} />
                </div>
                <div>
                  <div className="font-sans font-black text-foreground uppercase tracking-tight">Arch Intelligence</div>
                  <div className="text-[9px] uppercase tracking-[0.3em] text-primary font-black flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    Online & Analyzing
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsBotOpen(false)} 
                aria-label="Close Arch Intelligence consultant dialog"
                className="w-10 h-10 flex items-center justify-center hover:bg-foreground/5 rounded-2xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-8 bg-background/20">
              <Suspense fallback={
                <div className="h-full flex flex-col items-center justify-center gap-3 p-8 text-center">
                  <div className="w-6 h-6 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
                  <div className="text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-mono">Booting Arch Intelligence...</div>
                </div>
              }>
                <AIConsultant />
              </Suspense>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Floating Buttons */}
      <div className="fixed bottom-10 right-6 md:right-10 flex flex-col items-center gap-4 z-[100]" role="region" aria-label="Direct action channels">
        <motion.button 
          onClick={() => setIsBotOpen(!isBotOpen)}
          aria-label={isBotOpen ? "Close Arch Intelligence consultant" : "Open Arch Intelligence consultant"}
          aria-expanded={isBotOpen}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 md:w-16 md:h-16 bg-primary text-background rounded-full shadow-[0_20px_50px_rgba(14,165,233,0.4)] flex items-center justify-center overflow-hidden group relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          {isBotOpen ? <X size={24} className="relative z-10 md:w-7 md:h-7" /> : <Bot size={24} className="relative z-10 md:w-7 md:h-7" />}
          <span className="hidden md:block absolute right-full mr-3 px-3 py-1 bg-background/95 border border-border text-foreground text-[10px] font-bold tracking-wider rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl" aria-hidden="true">
            Arch Consultant
          </span>
        </motion.button>
      </div>
    </div>
  );
}



