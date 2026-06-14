import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Instagram, Twitter, Github, Rocket, ShieldCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIConsultant from "@/src/components/AIConsultant";

export default function Initiate() {
  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-primary font-bold uppercase tracking-[0.4em] text-[10px] mb-8">Get in Touch</p>
          <h1 className="text-[clamp(3rem,7vw,8rem)] font-sans font-black leading-[0.85] tracking-tighter uppercase mb-8">
            <span className="block text-foreground">Initiate</span>
            <span className="block text-primary">Sequence.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/50 font-light leading-relaxed tracking-tight max-w-2xl">
            Two paths to engagement. Consult with our AI Strategist to scope your project instantly, or fill in the
            brief below and we'll respond within{" "}
            <span className="text-foreground font-medium">24 hours</span>.
          </p>
        </motion.div>
      </section>

      {/* ── AI Strategist + Contact form ─────────────────── */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
        {/* Left — Booking Calendar & Planner */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-12"
        >
          {/* Cal.com booking widget mockup */}
          <div>
            <div className="inline-flex items-center gap-3 mb-5">
              <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-emerald-500">Slots Available Today</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tighter mb-4">
              Book a <span className="text-primary">Consultation.</span>
            </h2>
            <p className="text-base text-foreground/50 font-light leading-relaxed max-w-sm mb-6">
              Skip the forms entirely. Book a direct 15-minute video consultation call with Harsh (Founder) and our engineering lead to discuss your project requirements.
            </p>
            <div className="glass-card p-6 border-border flex flex-col gap-6 rounded-[1.5rem] bg-primary/5">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider">Technical Discovery Call</h4>
                  <p className="text-xs text-foreground/40 mt-1">15 Mins · Video Call via Google Meet</p>
                </div>
                <a href="mailto:harshvortex001@gmail.com">
                  <Button className="h-10 bg-primary text-background font-bold text-[10px] uppercase tracking-wider rounded-xl hover:scale-105 transition-all">
                    Schedule Session
                  </Button>
                </a>
              </div>
              <div className="border-t border-border/40 pt-4 flex gap-2 overflow-x-auto">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, i) => (
                  <div key={i} className="flex-1 min-w-[70px] py-3 border border-border/50 rounded-xl flex flex-col items-center justify-center bg-background/50 hover:border-primary/50 transition-colors">
                    <span className="text-[10px] text-foreground/40 font-bold uppercase">{day}</span>
                    <span className="text-xs font-bold mt-1 text-primary">Open</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Planner */}
          <div>
            <h2 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tighter mb-4">
              Project <span className="text-primary">Planner.</span>
            </h2>
            <p className="text-base text-foreground/50 font-light leading-relaxed max-w-sm mb-6">
              Not sure about your stack or scope? Speak to our interactive assistant to help structure your technical requirements, then send them to our team.
            </p>
            <div className="glass-card flex-1 flex flex-col border-primary/20 shadow-[0_0_40px_-10px_rgba(14,165,233,0.15)] overflow-hidden rounded-[2rem]">
              <div className="px-6 py-4 border-b border-border bg-primary/5 flex items-center justify-between">
                <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-foreground/50">Assistant Planner</div>
                <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-primary">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                  Online
                </div>
              </div>
              <div className="flex-1 p-4">
                <AIConsultant />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right — Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <h2 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tighter mb-4">
              Submit <span className="text-primary">Brief.</span>
            </h2>
            <p className="text-base text-foreground/50 font-light leading-relaxed max-w-sm">
              Prefer email-style comms? Fill in your project details and we'll architect a custom proposal.
            </p>
          </div>

          <form className="glass-card flex-1 flex flex-col p-10 md:p-14 rounded-[2rem] border-border/60 space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Harsh Sharma"
                  className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                Company / Organization
              </label>
              <input
                type="text"
                placeholder="Optional"
                className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
              />
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                Engagement Type
              </label>
              <select className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors text-foreground/60 appearance-none cursor-pointer">
                <option value="" disabled selected className="bg-background">Select objective</option>
                <option className="bg-background text-foreground">Build a New System / Web / App</option>
                <option className="bg-background text-foreground">Upgrade / Modernize Existing Software</option>
                <option className="bg-background text-foreground">Long-term Maintenance & Operations</option>
                <option className="bg-background text-foreground">Strategic Technology Consulting & Audit</option>
              </select>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                Estimated Budget
              </label>
              <select className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors text-foreground/60 appearance-none cursor-pointer">
                <option value="" disabled selected className="bg-background">Select a range</option>
                <option className="bg-background text-foreground">Under ₹50,000</option>
                <option className="bg-background text-foreground">₹50,000 – ₹1,50,000</option>
                <option className="bg-background text-foreground">₹1,50,000 – ₹5,00,000</option>
                <option className="bg-background text-foreground">Above ₹5,00,000</option>
                <option className="bg-background text-foreground">Custom / Enterprise</option>
              </select>
            </div>

            <div className="flex flex-col gap-3">
              <label className="text-[10px] uppercase font-bold tracking-[0.4em] text-foreground/30">
                Project Brief
              </label>
              <textarea
                placeholder="Tell us what you're building — the problem, the vision, the scale..."
                rows={4}
                className="bg-transparent border-b border-border py-5 px-2 text-xl font-light focus:outline-none focus:border-primary transition-colors resize-none text-foreground placeholder:text-foreground/20"
              />
            </div>

            <div className="flex flex-col gap-5 pt-4">
              <Button className="h-16 bg-primary text-background font-bold uppercase tracking-[0.3em] text-[11px] hover:scale-[1.02] transition-all rounded-2xl flex items-center gap-4 justify-center btn-sweep shadow-xl shadow-primary/20">
                Send Brief <Rocket size={18} />
              </Button>
              <p className="text-center text-[10px] uppercase tracking-widest text-foreground/30 flex items-center justify-center gap-2">
                <ShieldCheck size={13} /> No spam. Responses within 24 hours.
              </p>
            </div>
          </form>
        </motion.div>
      </section>

      {/* ── Contact details strip ────────────────────────── */}
      <section className="py-20 px-6 md:px-10 max-w-[1400px] mx-auto border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-4">Direct Channel</p>
            <a
              href="mailto:harshvortex001@gmail.com"
              className="text-2xl md:text-4xl font-sans font-black text-foreground hover:text-primary transition-colors tracking-tighter flex items-center gap-4"
            >
              <Mail size={28} className="text-primary" />
              harshvortex001@gmail.com
            </a>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-4">Follow the Storm</p>
            <div className="flex gap-4">
              {[
                { Icon: Linkedin, href: "https://linkedin.com/in/harshwardhan-259674313" },
                { Icon: Instagram, href: "https://instagram.com/harshvortex1" },
                { Icon: Twitter, href: "https://x.com/harsh_vortex" },
                { Icon: Github, href: "https://github.com/harshvortex" },
              ].map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-2xl bg-primary/10 dark:bg-foreground/[0.03] border border-border flex items-center justify-center hover:bg-primary hover:text-background hover:border-primary transition-all duration-500 text-foreground/30 hover:scale-110 shadow-sm"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
