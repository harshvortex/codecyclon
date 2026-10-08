import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  FileText, 
  Activity, 
  CreditCard, 
  ArrowLeft, 
  LogOut, 
  Terminal, 
  Cpu, 
  Layers, 
  Database,
  Cloud,
  CheckCircle,
  FileCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Portal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"telemetry" | "docs" | "billing">("telemetry");

  // Simulated metrics
  const [uptime, setUptime] = useState(99.98);
  const [latency, setLatency] = useState(182);
  const [tasksCompleted, setTasksCompleted] = useState(12);

  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      setUptime(prev => parseFloat(Math.min(100, Math.max(99.9, prev + (Math.random() - 0.5) * 0.01)).toFixed(2)));
      setLatency(prev => Math.floor(Math.min(220, Math.max(160, prev + (Math.random() - 0.5) * 6))));
      setTasksCompleted(prev => Math.random() > 0.85 ? Math.min(15, prev + 1) : prev);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setIsAuthenticated(true);
      setLoading(false);
    }, 1200);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <div className="flex justify-between items-center mb-12">
        <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors text-sm uppercase tracking-widest font-bold">
          <ArrowLeft size={16} /> Back to Hub
        </Link>
        {isAuthenticated && (
          <button 
            onClick={handleLogout}
            aria-label="Disconnect and logout from Operations Console"
            className="inline-flex items-center gap-2 text-foreground/50 hover:text-red-500 transition-colors text-sm uppercase tracking-widest font-bold border border-border px-4 py-2 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            <LogOut size={16} /> Disconnect
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          <motion.div 
            key="login"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center justify-center max-w-lg mx-auto"
          >
            <div className="flex items-center gap-4 mb-10 w-full">
               <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                 <Lock size={20} />
               </div>
               <div>
                 <h1 className="text-3xl font-sans font-black tracking-tighter uppercase">Client Portal</h1>
                 <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-foreground/40 font-mono">Authentication Required</p>
               </div>
            </div>

            <form onSubmit={handleAuthenticate} className="w-full glass-card p-10 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
               
               <h2 className="text-xl font-bold mb-8 uppercase tracking-wider">Access System</h2>
               
               <div className="space-y-6 mb-10">
                 <div className="space-y-2">
                   <label className="text-[9px] uppercase tracking-widest font-bold text-foreground/40">Neural ID / Email</label>
                   <input 
                     type="email" 
                     required
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     placeholder="sysadmin@enterprise.com" 
                     className="w-full bg-background/50 border border-border p-4 rounded-xl focus:outline-none focus:border-primary transition-colors font-mono text-sm" 
                   />
                 </div>
                 <div className="space-y-2">
                   <label className="text-[9px] uppercase tracking-widest font-bold text-foreground/40">Access Key</label>
                   <input 
                     type="password" 
                     required
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     placeholder="••••••••••••" 
                     className="w-full bg-background/50 border border-border p-4 rounded-xl focus:outline-none focus:border-primary transition-colors font-mono text-sm" 
                   />
                 </div>
               </div>

               <Button 
                 type="submit"
                 disabled={loading}
                 className="w-full bg-primary text-background font-bold uppercase tracking-widest text-xs h-14 rounded-xl mb-6 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-transform"
               >
                 {loading ? "Establishing Secure Link..." : "Authenticate"}
               </Button>

               <div className="text-center text-[10px] uppercase tracking-widest font-bold text-foreground/30">
                  <span className="cursor-pointer hover:text-primary transition-colors">Request Access</span>
               </div>
            </form>
          </motion.div>
        ) : (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Header info */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-500 font-mono">Channel Secure</span>
                </div>
                <h1 className="text-4xl font-sans font-black tracking-tighter uppercase">Operations Console</h1>
                <p className="text-sm text-foreground/50 font-light mt-1">Workspace ID: <span className="font-mono text-xs">{email || "client@enterprise.com"}</span></p>
              </div>

              {/* Navigation Tabs */}
              <div className="flex border border-border rounded-xl p-1 bg-background/50 w-full lg:w-auto" role="tablist" aria-label="Operations console navigation tabs">
                <button 
                  role="tab"
                  aria-selected={activeTab === "telemetry"}
                  aria-label="View Telemetry operational metrics"
                  onClick={() => setActiveTab("telemetry")}
                  className={`flex-1 lg:flex-none px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${activeTab === "telemetry" ? "bg-primary text-background" : "text-foreground/50 hover:text-foreground"}`}
                >
                  <Activity size={14} /> Telemetry
                </button>
                <button 
                  role="tab"
                  aria-selected={activeTab === "docs"}
                  aria-label="View Technical documents and blueprints"
                  onClick={() => setActiveTab("docs")}
                  className={`flex-1 lg:flex-none px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${activeTab === "docs" ? "bg-primary text-background" : "text-foreground/50 hover:text-foreground"}`}
                >
                  <FileText size={14} /> Documents
                </button>
                <button 
                  role="tab"
                  aria-selected={activeTab === "billing"}
                  aria-label="View Financial ledger and invoices"
                  onClick={() => setActiveTab("billing")}
                  className={`flex-1 lg:flex-none px-6 py-3 rounded-lg text-xs uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${activeTab === "billing" ? "bg-primary text-background" : "text-foreground/50 hover:text-foreground"}`}
                >
                  <CreditCard size={14} /> Billing
                </button>
              </div>
            </div>

            {/* Dashboard Content Panes */}
            <div className="grid grid-cols-1 gap-8">
              {activeTab === "telemetry" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.99 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                  {/* Uptime Card */}
                  <div className="glass-card p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                        <Cpu size={24} />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-foreground/30 font-mono">Module 01</span>
                    </div>
                    <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground/40 mb-2">Production Uptime SLA</h3>
                    <div className="text-5xl font-black font-mono tracking-tighter mb-4 text-primary">
                      {uptime}%
                    </div>
                    <div className="w-full bg-foreground/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-primary h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${uptime}%` }}
                      />
                    </div>
                  </div>

                  {/* Response Latency Card */}
                  <div className="glass-card p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent">
                        <Layers size={24} />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-foreground/30 font-mono">Module 02</span>
                    </div>
                    <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground/40 mb-2">Avg Server Latency</h3>
                    <div className="text-5xl font-black font-mono tracking-tighter mb-4 text-accent">
                      {latency} ms
                    </div>
                    <div className="w-full bg-foreground/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-accent h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${(latency / 300) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Active Tasks Card */}
                  <div className="glass-card p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
                        <Activity size={24} />
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-foreground/30 font-mono">Module 03</span>
                    </div>
                    <h3 className="text-[10px] uppercase font-bold tracking-[0.2em] text-foreground/40 mb-2">Sprint Tasks Shipped</h3>
                    <div className="text-5xl font-black font-mono tracking-tighter mb-4 text-emerald-500">
                      {tasksCompleted} <span className="text-sm font-light text-foreground/30">/ 15</span>
                    </div>
                    <div className="text-xs font-mono text-foreground/40 flex items-center gap-1.5 mt-6">
                      <CheckCircle size={14} className="text-emerald-500" /> All features passing QA build pipelines.
                    </div>
                  </div>

                  {/* Operational CLI */}
                  <div className="glass-card p-8 md:col-span-3">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                      <Terminal size={18} className="text-primary animate-pulse" />
                      <span className="text-[10px] uppercase font-bold tracking-[0.3em] font-mono">Deployment logs logstream</span>
                    </div>
                    <div className="font-mono text-xs space-y-3 bg-black/90 p-6 rounded-2xl text-emerald-400 overflow-x-auto min-h-[180px] shadow-inner select-all">
                      <p className="text-foreground/30">[2026-05-31T09:12:44.205Z] BUILD COMPLETED: Deploying updated codebase routes</p>
                      <p className="text-primary">[2026-05-31T09:12:44.829Z] HEALTH_CHECK: Uptime verified on edge nodes (100% active)</p>
                      <p className="text-accent">[2026-05-31T09:12:45.102Z] BACKUP_ENGINE: Nightly database backup completed and verified</p>
                      <p className="text-emerald-400 animate-pulse">[2026-05-31T09:12:45.390Z] LOG: SSL certificate auto-renewed successfully (valid for 90 days)</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "docs" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.99 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6"
                >
                  <div className="glass-card p-8">
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                      <Database size={18} className="text-primary" />
                      <span className="text-sm font-bold uppercase tracking-widest">Enterprise Blueprint Inventory</span>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="p-6 border border-border rounded-2xl hover:border-primary/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                          <h4 className="text-lg font-black uppercase tracking-tight">Zero-Trust Network Mesh</h4>
                          <p className="text-sm text-foreground/50 font-light mt-1">Technical specification manual and edge setup routines for VPC gateway tunnels.</p>
                        </div>
                        <Button variant="outline" className="text-[10px] uppercase font-bold tracking-widest px-6 h-12 rounded-xl">
                          <FileCheck size={14} className="mr-2" /> Download Specification (PDF)
                        </Button>
                      </div>

                      <div className="p-6 border border-border rounded-2xl hover:border-primary/30 transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div>
                          <h4 className="text-lg font-black uppercase tracking-tight">Neural Core V4 strategy specs</h4>
                          <p className="text-sm text-foreground/50 font-light mt-1">Documentation mapping neural token models, system safety parameters, and context boundaries.</p>
                        </div>
                        <Button variant="outline" className="text-[10px] uppercase font-bold tracking-widest px-6 h-12 rounded-xl">
                          <FileCheck size={14} className="mr-2" /> Download Specification (PDF)
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === "billing" && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.99 }} 
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-card p-8"
                >
                  <div className="flex items-center gap-3 mb-8 pb-4 border-b border-border">
                    <CreditCard size={18} className="text-primary" />
                    <span className="text-sm font-bold uppercase tracking-widest">Financial Ledger & Invoices</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans">
                      <thead>
                        <tr className="border-b border-border pb-4 text-[9px] uppercase tracking-widest text-foreground/40 font-bold">
                          <th className="pb-4">Invoice ID</th>
                          <th className="pb-4">Scope / Retainer</th>
                          <th className="pb-4">Due Date</th>
                          <th className="pb-4">Amount</th>
                          <th className="pb-4 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm divide-y divide-border/50">
                        <tr>
                          <td className="py-6 font-mono text-xs">INV-2026-081</td>
                          <td className="py-6 font-bold">CRM System Code Upgrade & Integration</td>
                          <td className="py-6 text-foreground/50">June 01, 2026</td>
                          <td className="py-6 font-mono font-bold">$18,500.00</td>
                          <td className="py-6 text-right">
                            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] uppercase tracking-widest font-bold">Settled</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-6 font-mono text-xs">INV-2026-079</td>
                          <td className="py-6 font-bold">Website Refactor & Cloud Infrastructure Setup</td>
                          <td className="py-6 text-foreground/50">May 15, 2026</td>
                          <td className="py-6 font-mono font-bold">$42,000.00</td>
                          <td className="py-6 text-right">
                            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] uppercase tracking-widest font-bold">Settled</span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-6 font-mono text-xs">INV-2026-083</td>
                          <td className="py-6 font-bold">Monthly Ops Maintenance Retainer - June</td>
                          <td className="py-6 text-foreground/50">June 15, 2026</td>
                          <td className="py-6 font-mono font-bold">$12,400.00</td>
                          <td className="py-6 text-right">
                            <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-[10px] uppercase tracking-widest font-bold">Processing</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
