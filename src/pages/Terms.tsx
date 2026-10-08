import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Scale, FileText } from "lucide-react";

export default function Terms() {
  return (
    <div className="min-h-screen pt-40 px-6 md:px-10 max-w-[1400px] mx-auto pb-40">
      <Link to="/" className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-12 text-sm uppercase tracking-widest font-bold">
        <ArrowLeft size={16} /> Back to Hub
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl"
      >
        <div className="flex items-center gap-4 mb-8">
          <Scale className="text-primary w-8 h-8" />
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-primary">Regulatory framework</span>
        </div>
        
        <h1 className="text-[clamp(3rem,5vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-12 uppercase">
          Terms of <br /><span className="text-primary">Service.</span>
        </h1>

        {/* Supplementary Agreement Notice */}
        <div className="p-6 md:p-8 rounded-2xl border border-primary/20 bg-primary/5 text-foreground/90 mb-16 flex flex-col md:flex-row gap-5 items-start">
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
            <FileText size={24} />
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold uppercase tracking-wider text-foreground">
              Master Engagement Supplement Notice
            </h3>
            <p className="text-sm md:text-base font-light text-foreground/75 leading-relaxed">
              These online Terms of Service establish general platform access, initial discovery parameters, and foundational operational baselines. For active client software development engagements, these Terms are formally supplemented and superseded by a mutually executed, bilaterally signed Project Agreement (Master Services Agreement and Statement of Work). These online terms do not serve as a substitute for an executed commercial agreement.
            </p>
          </div>
        </div>

        <div className="space-y-12 text-foreground/70 font-light leading-relaxed text-lg prose dark:prose-invert max-w-none">
          {/* Section 1 - Preserved */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">1. Engagement Charter</h2>
            <p>
              By accessing our resources or using our custom development systems, you agree to Codecyclon's operational frameworks. We reserve absolute authority over client portal access tokens and reserve the right to suspend API routes that violate fair-use parameters or present active security risks.
            </p>
          </section>

          {/* Section 2 - Preserved */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">2. Intellectual Masterwork Ownership</h2>
            <p>
              Upon settlement of invoices, all proprietary source codes, technical blueprints, and database mesh architectures are transitioned fully to client entities. Raw pre-existing utility classes and Codecyclon proprietary framework cores remain our intellectual property.
            </p>
          </section>

          {/* Section 3 - Preserved */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">3. High-Velocity SLAs</h2>
            <p>
              Our operations operate on tier-1 delivery matrices. System maintenance and deployments are guaranteed with a 99.9% operational uptime framework. All service issues are triaged in real-time by Senior Architects.
            </p>
          </section>

          {/* Section 4 - New */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">4. Payment Terms & Invoicing</h2>
            <p className="mb-4">
              All engineering projects, sprint milestones, and retainer cycles are invoiced in accordance with the milestone payment schedule specified in the applicable Statement of Work or project invoice. Payment is due within the timeframe indicated on each invoice (default net-15 calendar days from issuance unless otherwise agreed in writing).
            </p>
            <p>
              Late payments may accrue interest at 1.5% per month (or the maximum legal rate permissible by law, whichever is lower) on outstanding balances. Codecyclon reserves the right to pause active development sprints, suspend staging deployments, and withhold repository master access if undisputed invoices remain delinquent past 14 days following formal notice.
            </p>
          </section>

          {/* Section 5 - New */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">5. Limitation of Liability</h2>
            <p className="mb-4">
              To the maximum extent permitted by applicable law, neither party shall be liable to the other for any indirect, incidental, consequential, special, punitive, or exemplary damages—including without limitation loss of profits, loss of anticipated savings, operational downtime, or data corruption—arising out of or in connection with the services or platform access.
            </p>
            <p>
              Except for breaches of confidentiality or gross negligence, Codecyclon's total aggregate liability arising under or relating to any project engagement or these Terms shall be strictly capped at the total amount actually paid by the client to Codecyclon under the specific Statement of Work giving rise to the claim during the three (3) months preceding the incident.
            </p>
          </section>

          {/* Section 6 - New */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">6. Suspension & Termination</h2>
            <p className="mb-4">
              Either party may terminate an active engagement for material breach upon giving thirty (30) days' written notice, provided the breaching party fails to cure such breach within the notice window. Immediate termination may occur in the event of insolvency, illegal conduct, or willful infringement of intellectual property.
            </p>
            <p>
              Upon termination, the client shall promptly settle all outstanding fees for billable engineering hours and verified milestones completed up to the termination effective date. Codecyclon will transfer all accrued deliverable artifacts, repositories, and documentation corresponding to fully settled work phases, followed by the safe decommissioning of active credential tokens.
            </p>
          </section>

          {/* Section 7 - New */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">7. Dispute Resolution (Tiered Mediation & Arbitration)</h2>
            <p className="mb-4">
              In the event of any dispute, controversy, or claim arising out of or relating to these Terms, the platform, or an engagement, the parties agree to first seek an amicable resolution through good-faith executive negotiations within thirty (30) calendar days of written notification of the dispute.
            </p>
            <p>
              If the dispute cannot be settled through informal negotiation or conciliation, it shall be submitted to and finally resolved by binding arbitration under the Indian Arbitration and Conciliation Act, 1996 (as amended). The arbitration tribunal shall consist of a sole arbitrator mutually appointed by both parties (or designated pursuant to the Act). The seat and venue of arbitration shall be Bareilly, Uttar Pradesh, India, and proceedings shall be conducted in the English language.
            </p>
          </section>

          {/* Section 8 - New */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">8. Governing Law & Jurisdiction</h2>
            <p>
              These Terms, and all contractual or non-contractual matters arising out of or related to our engagements, shall be governed by, interpreted, and construed in accordance with the substantive laws of the Republic of India, without regard to its conflict of law principles. Subject to the arbitration provisions above, the competent courts situated in Bareilly, Uttar Pradesh, India, shall possess exclusive jurisdiction over any legal suit, action, or proceeding arising under or related hereto.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
