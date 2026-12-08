import { useState, useRef, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Rocket, 
  ShieldCheck, 
  Mail, 
  Linkedin, 
  Instagram, 
  Twitter, 
  Github, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Send,
  ExternalLink,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { track } from "@vercel/analytics/react";

export default function Initiate() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    engagementType: "Build a New High-Performance System",
    budget: "To be discussed — quote after scoping",
    timeline: "Standard (4–8 Weeks)",
    projectBrief: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [serverConfirmation, setServerConfirmation] = useState<{ recipient?: string; submissionId?: string } | null>(null);
  const hasTrackedStart = useRef(false);

  const TARGET_GMAIL = "harshvortex001@gmail.com";

  const handleFormInteract = () => {
    if (!hasTrackedStart.current) {
      hasTrackedStart.current = true;
      track("inquiry_form_started");
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    const nameTrimmed = formData.name.trim();
    const emailTrimmed = formData.email.trim();
    const briefTrimmed = formData.projectBrief.trim();

    // Basic client-side validation
    if (!nameTrimmed || !emailTrimmed || !briefTrimmed) {
      setErrorMessage("Please complete all required fields: Full Name, Work Email, and Project Brief.");
      track("inquiry_validation_error", { reason: "missing_required_fields" });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailTrimmed)) {
      setErrorMessage("Please enter a valid work email address.");
      track("inquiry_validation_error", { reason: "invalid_email_format" });
      return;
    }

    setIsSubmitting(true);

    try {
      // POST data to the serverless inquiry endpoint without leaving the page
      const response = await fetch("/api/inquiry.js", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nameTrimmed,
          email: emailTrimmed,
          company: formData.company.trim(),
          engagementType: formData.engagementType,
          budget: formData.budget,
          timeline: formData.timeline,
          projectBrief: briefTrimmed,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(data?.error || data?.message || "Failed to submit project brief.");
      }

      setServerConfirmation({
        recipient: data.recipient || TARGET_GMAIL,
        submissionId: data.submissionId,
      });
      setIsSubmitted(true);

      // Track high-value inquiry conversion with anonymous project metadata
      track("inquiry_submitted", {
        engagementType: formData.engagementType,
        budget: formData.budget,
        timeline: formData.timeline,
        hasCompany: Boolean(formData.company.trim()),
      });
    } catch (err: any) {
      console.error("Inquiry submission error:", err);
      setErrorMessage(
        err?.message || "Unable to send brief right now. Please verify your connection or email harshvortex001@gmail.com directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      company: "",
      engagementType: "Build a New High-Performance System",
      budget: "To be discussed — quote after scoping",
      timeline: "Standard (4–8 Weeks)",
      projectBrief: "",
    });
    setErrorMessage("");
    setIsSubmitted(false);
    setServerConfirmation(null);
  };

  return (
    <div className="min-h-screen pb-40">
      {/* ── Header ───────────────────────────────────────── */}
      <section className="pt-40 pb-16 px-6 md:px-10 max-w-[1000px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-8">
            <Send size={12} className="text-primary" />
            Direct Channel · Client Project Inquiry
          </div>

          <h1 className="text-[clamp(3rem,7vw,7.5rem)] font-sans font-black leading-[0.88] tracking-tighter uppercase mb-8">
            <span className="block text-foreground">Initiate</span>
            <span className="block text-primary">Inquiry.</span>
          </h1>

          <p className="text-xl md:text-2xl text-foreground/60 font-light leading-relaxed tracking-tight max-w-2xl mx-auto">
            Submit your technical specifications below. Every submission is reviewed directly by Harsh Vardhan (Founder & CEO) — every brief gets a personal reply.
          </p>
        </motion.div>
      </section>

      {/* ── Inquiry Form Container ───────────────────────── */}
      <section className="px-6 md:px-10 max-w-[900px] mx-auto mb-24">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="glass-card p-8 md:p-14 rounded-[2.5rem] border-primary/20 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} onFocusCapture={handleFormInteract} className="relative z-10 space-y-8">
                {errorMessage && (
                  <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm font-medium flex items-center gap-3">
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                      Your Full Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-base font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                    />
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                      Work Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="founder@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-base font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                    />
                  </div>
                </div>

                {/* Row 2: Company / Organization */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                    Company / Startup Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Acme AI, Stealth Labs, POSA"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-base font-light focus:outline-none focus:border-primary transition-colors text-foreground placeholder:text-foreground/20"
                  />
                </div>

                {/* Row 3: Engagement Type & Budget */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                      Engagement Type
                    </label>
                    <select
                      value={formData.engagementType}
                      onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                      className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-sm font-light focus:outline-none focus:border-primary transition-colors text-foreground cursor-pointer"
                    >
                      <option className="bg-background text-foreground">Build a New High-Performance System</option>
                      <option className="bg-background text-foreground">Neural AI & LLM Vector Integration</option>
                      <option className="bg-background text-foreground">Legacy Codebase Audit & Modernization</option>
                      <option className="bg-background text-foreground">Continuous Operations & Maintenance Retainer</option>
                      <option className="bg-background text-foreground">Mobile Application (Flutter / React Native)</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                      Project Scope (quoted after scoping)
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-sm font-light focus:outline-none focus:border-primary transition-colors text-foreground cursor-pointer"
                    >
                      <option className="bg-background text-foreground">To be discussed — quote after scoping</option>
                      <option className="bg-background text-foreground">Small audit / fix</option>
                      <option className="bg-background text-foreground">MVP build</option>
                      <option className="bg-background text-foreground">Full system</option>
                      <option className="bg-background text-foreground">Ongoing retainer / maintenance</option>
                      <option className="bg-background text-foreground">Flexible / custom scoping</option>
                    </select>
                  </div>
                </div>

                {/* Row 4: Timeline */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                    Target Deployment Timeline
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      "Urgent (< 3 Weeks)",
                      "Standard (4–8 Weeks)",
                      "Next Quarter",
                      "Exploratory",
                    ].map((time) => (
                      <button
                        type="button"
                        key={time}
                        aria-label={`Select deployment timeline: ${time}`}
                        aria-pressed={formData.timeline === time}
                        onClick={() => setFormData({ ...formData, timeline: time })}
                        className={`py-3 px-3 rounded-xl text-xs font-medium border transition-all text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                          formData.timeline === time
                            ? "bg-primary text-background border-primary shadow-sm"
                            : "bg-background/30 border-border text-foreground/60 hover:border-foreground/30"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row 5: Project Brief */}
                <div className="flex flex-col gap-2.5">
                  <label className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40">
                    Project Brief & Technical Specifications <span className="text-primary">*</span>
                  </label>
                  <textarea
                    required
                    placeholder="Tell us what you're building — the problem, existing stack (if any), scale targets, and ideal outcomes..."
                    rows={5}
                    value={formData.projectBrief}
                    onChange={(e) => setFormData({ ...formData, projectBrief: e.target.value })}
                    className="bg-background/50 border border-border rounded-xl py-3.5 px-4 text-base font-light focus:outline-none focus:border-primary transition-colors resize-none text-foreground placeholder:text-foreground/20 leading-relaxed"
                  />
                </div>

                {/* Submit button & SLA assurances */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-3 text-xs text-foreground/50">
                    <Clock size={16} className="text-primary shrink-0" />
                    <span>Dispatched directly to {TARGET_GMAIL} · direct to the founder's inbox</span>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-14 px-10 bg-primary text-background font-bold uppercase tracking-[0.25em] text-xs hover:scale-105 transition-all rounded-2xl flex items-center justify-center gap-3 btn-sweep shadow-xl shadow-primary/20 disabled:opacity-70 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Transmitting Brief...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Brief</span>
                        <Rocket size={16} />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center relative z-10 space-y-6"
              >
                <div className="w-16 h-16 rounded-3xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary mx-auto">
                  <CheckCircle2 size={32} />
                </div>

                <Badge className="bg-primary/20 text-primary border border-primary/30 uppercase tracking-widest text-[9px] px-4 py-1.5">
                  Specification Dispatched to Gmail
                </Badge>

                <h3 className="text-3xl md:text-4xl font-sans font-black uppercase tracking-tight text-foreground">
                  Brief Routed to <span className="text-primary">Engineering Inbox.</span>
                </h3>

                <p className="text-lg text-foreground/60 font-light max-w-xl mx-auto leading-relaxed">
                  Thank you, <span className="text-foreground font-medium">{formData.name}</span>. Your technical brief has been dispatched to{" "}
                  <strong className="text-primary font-mono">{TARGET_GMAIL}</strong> for{" "}
                  <span className="text-foreground font-medium">{formData.company || "your project"}</span>.
                </p>

                {serverConfirmation?.submissionId && (
                  <p className="text-xs text-foreground/40 font-mono">
                    Submission Reference ID: {serverConfirmation.submissionId}
                  </p>
                )}

                <div className="pt-4">
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="h-12 px-8 border-border text-foreground hover:bg-foreground/5 rounded-xl font-bold uppercase tracking-widest text-[10px]"
                  >
                    Submit Another Brief
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── Direct Channel & Socials Strip ───────────────── */}
      <section className="py-16 px-6 md:px-10 max-w-[1000px] mx-auto border-t border-border">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30">Direct Inquiries</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${TARGET_GMAIL}`}
                onClick={() => track("inquiry_direct_email_click", { destination: TARGET_GMAIL })}
                className="text-lg md:text-xl font-sans font-bold text-foreground hover:text-primary transition-colors tracking-tight flex items-center gap-2.5"
              >
                <Mail size={20} className="text-primary" />
                {TARGET_GMAIL}
              </a>

            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-foreground/30 mb-2">Follow Codecyclon</p>
            <div className="flex gap-3">
              {[
                { Icon: Linkedin, href: "https://www.linkedin.com/in/harshwardhan-kashyap-6750552b2/", label: "LinkedIn" },
                { Icon: Github, href: "https://github.com/harshvortex", label: "GitHub" },
                { Icon: Twitter, href: "https://x.com/VortexHars38428", label: "X" },
                { Icon: Instagram, href: "https://instagram.com/harshvortex1", label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 rounded-xl bg-foreground/5 border border-border flex items-center justify-center hover:bg-primary hover:text-background hover:border-primary transition-all duration-300 text-foreground/40 hover:scale-105"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
