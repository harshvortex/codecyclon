// src/components/AIConsultant.tsx
// AIConsultant chat component that interfaces with the server-side `/api/gemini` route instead of direct client-side Google Generative AI imports.

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Send, Bot, User, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function AIConsultant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content: "Hi, I'm Arch, an AI assistant — not a human team member. I help technical founders and enterprise leaders map their architecture at Codecyclon. What are you looking to engineer today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    const newMessages = [...messages, { role: "user" as const, content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const prompt = `You are Arch, the Virtual Strategic Project Architect for Codecyclon, a premier software development agency based in India led by Harsh Vardhan (Founder).
Help clients refine their software plans by answering questions about our 4 core engagement areas (every project is scoped and quoted individually — no fixed-rate menu):
- Audit / Small Fix: a low-risk first engagement — codebase audit and targeted fixes.
- MVP Build: a working prototype engineered to launch and validate.
- Full System: a complete custom full-stack platform or mobile app.
- Retainer: ongoing maintenance and support, direct with the founder.

Client inquiry: "${userMessage}"`;

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error("Secure proxy channel responded with error state.");
      }

      const data = await response.json();
      const botMessage = data.text || data.response || "Operational disruption detected. Please re-synchronize your query.";
      setMessages((prev) => [...prev, { role: "bot", content: botMessage }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [...prev, { role: "bot", content: "Neural link severed. Please verify your connection protocols." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto border-border bg-background/80 backdrop-blur-3xl shadow-[0_0_50px_-12px_theme(colors.primary/10%)] overflow-hidden h-[600px] flex flex-col rounded-[2rem]">
      <CardHeader className="border-b border-border bg-background/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary shadow-lg shadow-primary/5">
              <Bot size={24} />
            </div>
            <div>
              <CardTitle className="text-foreground font-sans flex items-center gap-2 tracking-tight font-black uppercase text-sm">
                Arch
                <Badge variant="outline" className="text-[9px] uppercase tracking-[0.2em] border-primary/30 text-primary bg-primary/5 px-2">v4.0</Badge>
              </CardTitle>
              <CardDescription className="text-foreground/40 text-[9px] uppercase tracking-[0.25em] font-bold">Strategic Neural Core</CardDescription>
            </div>
          </div>
          <Sparkles className="text-primary/50 animate-pulse" size={18} />
        </div>
      </CardHeader>

      <CardContent className="flex-1 p-0 overflow-hidden flex flex-col">
        <div className="flex-1 p-6 overflow-y-auto space-y-6 scrollbar-hide" ref={scrollRef}>
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex gap-4 max-w-[90%] ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                  <div className={`mt-1 p-2 rounded-xl h-fit shadow-sm ${m.role === "user" ? "bg-foreground/10 text-foreground/40" : "bg-primary/10 text-primary"}`}>
                    {m.role === "user" ? <User size={14} /> : <Bot size={14} />}
                  </div>
                  <div className={`p-5 rounded-2xl text-sm leading-relaxed shadow-xl ${
                    m.role === "user" 
                      ? "bg-primary text-white font-semibold rounded-tr-none" 
                      : "bg-foreground/5 border border-border text-foreground/90 rounded-tl-none font-sans"
                  }`}>
                    <div className="markdown-body prose dark:prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="flex gap-4 items-center bg-foreground/5 border border-border p-5 rounded-2xl rounded-tl-none">
                <Loader2 className="animate-spin text-primary" size={16} />
                <span className="text-[10px] text-foreground/30 font-bold uppercase tracking-[0.2em]">Synthesizing Strategy...</span>
              </div>
            </motion.div>
          )}
        </div>
        <div className="p-6 border-t border-border bg-background/50 backdrop-blur-sm">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-3"
          >
            <Input
              placeholder="Query the architect..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Ask Arch Intelligence a question"
              className="bg-foreground/5 border-border text-foreground placeholder:text-foreground/20 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-xl h-14 text-sm"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon" 
              aria-label="Send architectural query"
              className="bg-primary text-white hover:opacity-90 shrink-0 h-14 w-14 rounded-xl shadow-lg shadow-primary/20 cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              disabled={isLoading || !input.trim()}
            >
              <Send size={20} />
            </Button>
          </form>
          <p className="text-[8px] text-foreground/10 mt-6 text-center font-bold uppercase tracking-[0.4em]">Proprietary Neural Engine / Codecyclon Studio</p>
        </div>
      </CardContent>
    </Card>
  );
}
