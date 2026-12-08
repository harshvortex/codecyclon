// src/pages/InsightArticle.tsx
// High-craft technical reader for Codecyclon Engineering Lab essays.

import { useMemo } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  Calendar, 
  User, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  Share2, 
  Copy,
  Check
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { INSIGHTS_ARTICLES } from "@/src/data/insightsData";

export default function InsightArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = useMemo(() => {
    return INSIGHTS_ARTICLES.find((a) => a.slug === slug);
  }, [slug]);

  const otherArticle = useMemo(() => {
    return INSIGHTS_ARTICLES.find((a) => a.slug !== slug);
  }, [slug]);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="min-h-screen pt-36 pb-32 px-6 md:px-10 max-w-[1200px] mx-auto font-sans">
      {/* Navigation Breadcrumb */}
      <div className="flex items-center justify-between border-b border-border pb-6 mb-12">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors text-xs font-mono uppercase tracking-widest font-bold group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Insights
        </Link>
        <button
          onClick={handleShare}
          aria-label={copied ? "Paper URL copied to clipboard" : "Share this research paper"}
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors px-3 py-1.5 rounded-full border border-border hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          {copied ? <Check size={13} className="text-emerald-500" /> : <Share2 size={13} />}
          {copied ? "Link Copied" : "Share Paper"}
        </button>
      </div>

      {/* Header Section */}
      <header className="max-w-4xl mb-16">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Badge className="bg-primary/10 text-primary border border-primary/20 uppercase tracking-widest text-[10px] font-mono py-1 px-3">
            {article.category}
          </Badge>
          <span className="flex items-center gap-1.5 text-foreground/40 font-mono text-xs">
            <Calendar size={13} /> {article.date}
          </span>
          <span className="flex items-center gap-1.5 text-foreground/40 font-mono text-xs">
            <Clock size={13} /> {article.readTime}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tighter leading-[1.05] text-foreground mb-6">
          {article.title}
        </h1>

        <p className="text-xl md:text-2xl text-foreground/60 font-light leading-relaxed mb-8">
          {article.subtitle}
        </p>

        {/* Author Byline */}
        <div className="flex items-center gap-4 py-4 border-y border-border">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold font-mono text-sm">
            {article.author.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <div>
            <div className="font-semibold text-sm text-foreground">{article.author.name}</div>
            <div className="text-xs text-foreground/40 font-mono">{article.author.role}</div>
          </div>
        </div>
      </header>

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Table of Contents (Sticky on Large Screens) */}
        <aside className="lg:col-span-4 order-2 lg:order-1">
          <div className="lg:sticky lg:top-32 p-6 rounded-2xl border border-border bg-foreground/[0.02] backdrop-blur-sm">
            <h3 className="text-xs font-mono uppercase tracking-[0.25em] text-foreground/40 font-bold mb-4">
              Architecture Outline
            </h3>
            <nav className="flex flex-col gap-2.5">
              {article.tableOfContents.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-sm text-foreground/60 hover:text-primary transition-colors py-1 leading-snug border-l-2 border-transparent hover:border-primary pl-3 -ml-[2px]"
                >
                  {item.title}
                </a>
              ))}
            </nav>

            <div className="mt-8 pt-6 border-t border-border">
              <span className="text-[11px] font-mono text-foreground/40 uppercase tracking-wider block mb-2">
                Tech Specializations
              </span>
              <div className="flex flex-wrap gap-1.5">
                {article.relatedTopics.map((topic) => (
                  <span
                    key={topic}
                    className="text-[10px] font-mono text-foreground/60 bg-foreground/[0.04] px-2 py-1 rounded border border-border"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Essay Body */}
        <div className="lg:col-span-8 order-1 lg:order-2 space-y-12 leading-relaxed">
          {article.content.map((section) => (
            <section key={section.sectionId} id={section.sectionId} className="scroll-mt-36">
              <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-foreground mb-6">
                {section.heading}
              </h2>

              <div className="space-y-4 text-foreground/80 font-normal text-base sm:text-lg leading-[1.75]">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Callout Card */}
              {section.callout && (
                <div className={`mt-6 p-6 rounded-xl border ${
                  section.callout.type === "warning" 
                    ? "border-amber-500/30 bg-amber-500/5 text-amber-900 dark:text-amber-200"
                    : "border-sky-500/30 bg-sky-500/5 text-sky-900 dark:text-sky-200"
                }`}>
                  <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-wider font-bold">
                    {section.callout.type === "warning" ? (
                      <AlertTriangle size={15} className="text-amber-500" />
                    ) : (
                      <TrendingUp size={15} className="text-sky-500" />
                    )}
                    <span>{section.callout.title}</span>
                  </div>
                  <p className="text-sm font-light leading-relaxed opacity-90">
                    {section.callout.body}
                  </p>
                </div>
              )}

              {/* Code Snippet */}
              {section.codeBlock && (
                <div className="mt-6 rounded-xl overflow-hidden border border-border bg-[#0b0f19] text-zinc-100 font-mono text-xs">
                  <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-[#070a12] text-zinc-400">
                    <span className="uppercase tracking-widest text-[10px]">
                      {section.codeBlock.language}
                    </span>
                    <span className="text-[10px] text-zinc-500">Read-Only Blueprint</span>
                  </div>
                  <pre className="p-4 overflow-x-auto leading-relaxed">
                    <code>{section.codeBlock.code}</code>
                  </pre>
                </div>
              )}

              {/* Key Takeaways Box */}
              {section.keyTakeaways && (
                <div className="mt-8 p-6 rounded-2xl border border-primary/20 bg-primary/[0.02]">
                  <h4 className="text-xs font-mono uppercase tracking-[0.2em] font-bold text-primary mb-4 flex items-center gap-2">
                    <CheckCircle2 size={16} /> Architectural Key Takeaways
                  </h4>
                  <ul className="space-y-3">
                    {section.keyTakeaways.map((takeaway, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-foreground/80 leading-snug">
                        <span className="text-primary font-mono font-bold text-xs mt-0.5">0{i + 1}.</span>
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          ))}

          {/* Footer Call to Action */}
          <div className="mt-16 pt-12 border-t border-border">
            <div className="p-8 md:p-10 rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-transparent flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <span className="text-[11px] font-mono text-primary uppercase tracking-[0.3em] font-bold block mb-2">
                  Engineering Partnership
                </span>
                <h3 className="text-2xl font-black uppercase tracking-tight text-foreground mb-2">
                  Building mission-critical software?
                </h3>
                <p className="text-sm text-foreground/60 max-w-md font-light">
                  Codecyclon architects zero-trust web architectures and low-latency neural cores for venture-backed startups and enterprise teams.
                </p>
              </div>
              <Link 
                to="/contact" 
                className={buttonVariants({ size: "lg", className: "rounded-full px-8 shrink-0" })}
              >
                Initiate Project <ArrowRight size={16} className="ml-2" />
              </Link>
            </div>
          </div>

          {/* Next / Sibling Article Recommendation */}
          {otherArticle && (
            <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <span className="text-xs font-mono text-foreground/40 uppercase tracking-widest block mb-1">
                  Next Architecture Paper
                </span>
                <Link
                  to={`/insights/${otherArticle.slug}`}
                  className="text-xl font-bold text-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                >
                  {otherArticle.title} <ArrowRight size={16} />
                </Link>
              </div>
              <Link 
                to={`/insights/${otherArticle.slug}`} 
                className={buttonVariants({ variant: "outline", size: "sm", className: "rounded-full" })}
              >
                Read Paper
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
