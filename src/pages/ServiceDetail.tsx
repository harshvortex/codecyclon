import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Cpu, Code2, TerminalSquare, Rocket, ShieldCheck, Database, Server } from "lucide-react";

const SERVICE_DATABASE: Record<string, any> = {
  "digital-solutions": {
    title: "Digital Solution Systems",
    description: "We don't just build apps; we architect end-to-end digital platforms that resolve critical operations friction and scale infinitely.",
    icon: <Rocket size={32} />,
    phases: [
      { title: "Phase 1: Workflow Extraction", desc: "We map your operational workflows to identify high-overhead bottlenecks, creating a custom software blueprint tailored to your strategic needs.", icon: <Code2 className="text-foreground/40 mb-6 w-8 h-8" /> },
      { title: "Phase 2: Scalable Engineering", desc: "Our team implements the digital platform with reactive UI architectures and a decoupled, serverless back-end system.", icon: <Server className="text-foreground/40 mb-6 w-8 h-8" /> }
    ],
    codeTitle: "microservices_routing.go",
    codeSnippet: `
// Legacy Monolith
func HandleRequest(w http.ResponseWriter, r *http.Request) {
    data := FetchAllGlobalAnalyticsFromDB()
    json.NewEncoder(w).Encode(data) // High memory footprint
}

// CodeCyclon Decoupled Stream Core
func StreamGatewayAnalytics(w http.ResponseWriter, r *http.Request) {
    stream := Queue.NewStreamReader("global_operations")
    stream.PipeToHTTP(w) // Ultra low latency streaming response
}
  `.trim()
  },
  "strategic-consultancy": {
    title: "Strategic Consultancy",
    description: "Audit your current technology debt and map an authoritative 12-to-24 month digital roadmap to scale business capability.",
    icon: <Code2 size={32} />,
    phases: [
      { title: "Phase 1: Architecture Audit", desc: "A rigorous deep audit of your current hardware configurations, framework overheads, and team processes.", icon: <Database className="text-foreground/40 mb-6 w-8 h-8" /> },
      { title: "Phase 2: Tactical Roadmap", desc: "We synthesize a detailed executive strategy with precise stack suggestions, milestone calculations, and risk maps.", icon: <TerminalSquare className="text-foreground/40 mb-6 w-8 h-8" /> }
    ],
    codeTitle: "roadmap_model.py",
    codeSnippet: `
# Manual Planning Estimates (High variance)
def estimate_milestone(tasks):
    return sum([t.duration for t in tasks])

# CodeCyclon Neural Estimator
def simulate_deployment_cycles(repo_history):
    neural_model = CoreAI.LoadProjectEngine('strategy_consult')
    return neural_model.predict_milestones(repo_history, runs=10000)
  `.trim()
  },
  "neural-integrations": {
    title: "Neural Core Integration",
    description: "We engineer the backbone of your digital operation. Shift from manual oversight to automated intelligence by embedding custom cores into your systems.",
    icon: <Cpu size={32} />,
    phases: [
      { title: "Phase 1: Architecture Audit", desc: "A deep-dive technical audit of your current systems and business objectives to architect a scalable roadmap. We identify legacy bottlenecks and security vulnerabilities.", icon: <Code2 className="text-foreground/40 mb-6 w-8 h-8" /> },
      { title: "Phase 2: Core Embedding", desc: "Embedding the high-velocity neural cores into your infrastructure with zero-trust principles. No downtime. Infinite scalability.", icon: <TerminalSquare className="text-foreground/40 mb-6 w-8 h-8" /> }
    ],
    codeTitle: "core_architecture.ts",
    codeSnippet: `
// Legacy Architecture
async function processData(req) {
  const data = await db.query('SELECT * FROM logs');
  for(let i=0; i<data.length; i++) {
     await process(data[i]); // Blocking
  }
}

// CodeCyclon Neural Core
export const processStream = async (req: Request) => {
  const pipeline = new NeuralPipeline({ mode: 'async-batch' });
  return pipeline.ingest(req.body).processWith(LLMCore);
};
  `.trim()
  },
  "digital-fortification": {
    title: "Digital Fortification",
    description: "Protect your intellectual property with rigorous audits and zero-trust architectural principles. We harden your digital systems against modern vulnerabilities.",
    icon: <ShieldCheck size={32} />,
    phases: [
      { title: "Phase 1: Penetration Testing", desc: "We simulate advanced persistent threats to identify critical vulnerabilities in your network topology and application layer.", icon: <Database className="text-foreground/40 mb-6 w-8 h-8" /> },
      { title: "Phase 2: Zero-Trust Implementation", desc: "We re-architect your authorization protocols to assume breach, ensuring microservices are isolated and end-to-end encrypted.", icon: <Server className="text-foreground/40 mb-6 w-8 h-8" /> }
    ],
    codeTitle: "auth_middleware.rs",
    codeSnippet: `
// Standard Validation (Vulnerable)
fn validate_token(token: &str) -> bool {
    let user = db.find_user_by_token(token);
    if user.is_some() { return true; }
    false
}

// CodeCyclon Zero-Trust Core
pub async fn verify_identity(ctx: &Context) -> Result<AuthZ> {
    let zt_engine = ZeroTrustEngine::new(ctx.ip, ctx.device_fingerprint);
    zt_engine.evaluate_risk_score(ctx.token).await?.enforce()
}
  `.trim()
  }
};

export default function ServiceDetail() {
  const { slug } = useParams();

  if (!slug || !SERVICE_DATABASE[slug]) {
    return <Navigate to="/" replace />;
  }

  const service = SERVICE_DATABASE[slug];

  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>
      
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center text-primary mb-10 border border-primary/20 shadow-[0_0_30px_rgba(14,165,233,0.15)]">
          {service.icon}
        </div>
        <h1 className="text-[clamp(3rem,6vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-8 uppercase text-gradient">
          {service.title}
        </h1>
        
        <p className="text-2xl text-foreground/50 max-w-3xl leading-relaxed font-light mb-20 tracking-tight">
          {service.description}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-40">
           <div className="space-y-8">
             {service.phases.map((phase: any, index: number) => (
               <div key={index} className="glass-card p-10 hover:border-primary/30 transition-colors">
                  {phase.icon}
                  <h3 className="text-xl font-black uppercase tracking-tighter mb-4">{phase.title}</h3>
                  <p className="text-foreground/50 leading-relaxed">{phase.desc}</p>
               </div>
             ))}
           </div>

           {/* Code Simulator */}
           <div className="glass-card p-6 md:p-10 bg-slate-100 dark:bg-[#0f172a] border-border overflow-hidden relative flex flex-col">
              <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-[10px] font-mono text-foreground/40 ml-4">{service.codeTitle}</span>
              </div>
              <pre className="font-mono text-sm leading-loose text-blue-700/80 dark:text-blue-300/80 overflow-x-auto">
                <code>{service.codeSnippet}</code>
              </pre>
              <div className="mt-auto pt-8 flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold tracking-widest text-primary font-mono">System Upgraded</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
              </div>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
