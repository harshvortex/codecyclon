import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield, Mail, UserCheck, Clock, Eye } from "lucide-react";

export default function Privacy() {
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
          <Shield className="text-primary w-8 h-8" />
          <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-primary">Data Protection Blueprint</span>
        </div>
        
        <h1 className="text-[clamp(3rem,5vw,6rem)] font-sans font-black leading-[0.9] tracking-tighter mb-12 uppercase">
          Privacy <br /><span className="text-primary">Policy.</span>
        </h1>

        {/* Regulatory Compliance Overview */}
        <div className="p-6 md:p-8 rounded-2xl border border-primary/20 bg-primary/5 text-foreground/90 mb-16 flex flex-col md:flex-row gap-5 items-start">
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
            <UserCheck size={24} />
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold uppercase tracking-wider text-foreground">
              DPDPA 2023 & IT Rules 2021 Compliance Framework
            </h3>
            <p className="text-sm md:text-base font-light text-foreground/75 leading-relaxed">
              Codecyclon is committed to uncompromising privacy and regulatory compliance under the Indian Digital Personal Data Protection Act (DPDPA), 2023 and the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021. This blueprint outlines our data handling mechanisms, telemetry disclosures, retention schedules, and your statutory rights as a Data Principal.
            </p>
          </div>
        </div>

        <div className="space-y-12 text-foreground/70 font-light leading-relaxed text-lg prose dark:prose-invert max-w-none">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">1. Data Architecture Security</h2>
            <p>
              At Codecyclon, privacy is not an afterthought; it is integrated into our initial software architecture. All data ingestions are handled via end-to-end encrypted tunnels, employing modern TLS 1.3 protocol architectures. We do not store, view, or process proprietary client source code outside of local staging nodes and authorized continuous integration environments.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">2. Neural Analytics & Intelligence Processing</h2>
            <p>
              When utilizing our proprietary Arch Strategist or automated discovery roadmaps, raw prompt data is scrubbed of all personally identifiable markers (PII) before evaluation. Project context inputs are maintained in transient encrypted memory stores and are permanently flushed within 24 hours of session completion. Client model fine-tuning or proprietary project logic is never used to train generalized foundation models without explicit written authorization.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">3. Privacy-Conscious Telemetry & Analytics Disclosure</h2>
            <p className="mb-4">
              To evaluate performance, detect latency regressions, and optimize user experience, we utilize <strong>Vercel Analytics</strong> (`@vercel/analytics`). We have deliberately implemented a privacy-preserving, cookieless telemetry architecture:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-base md:text-lg mb-4">
              <li>
                <strong>Cookieless Operation:</strong> Vercel Analytics does not set, read, or store persistent tracking cookies or local browser identifiers on your device.
              </li>
              <li>
                <strong>What We Track:</strong> Virtual page views across client-side routes, incoming referrer sources, high-level device specifications (screen viewport class, operating system family, browser engine), and approximate geographic metadata (country and city derived at the network edge without persisting individual IP addresses).
              </li>
              <li>
                <strong>Inquiry Conversion Events:</strong> When submitting project briefs on the Initiate intake portal, custom milestone events are dispatched with high-level parameters (engagement category, budget tier, timeline preference, and organization flag). Personal identifiers (name, email address, phone number, and brief description) are strictly excluded from analytics payloads.
              </li>
              <li>
                <strong>Development Isolation:</strong> Analytics scripts are programmatically restricted to production builds only and are completely disabled in local development and staging sandboxes.
              </li>
            </ul>
            <p>
              We enforce strict data governance across all our infrastructure providers (Vercel, Cloudflare, AWS). No telemetry metrics or client parameters are sold, rented, monetized, or cross-shared with third-party advertising networks.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">4. Data Retention Statement</h2>
            <p className="mb-4">
              We retain personal and commercial data strictly for the duration necessary to satisfy the purposes for which it was gathered, deliver engineering services, or comply with statutory accounting and legal obligations:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-base md:text-lg">
              <li>
                <strong>Inquiry & Scoping Data:</strong> Project briefs, scoping correspondence, and contact details submitted via our Initiate intake form are retained for up to twelve (12) months to facilitate commercial evaluation and follow-up discussions, unless an earlier erasure request is submitted.
              </li>
              <li>
                <strong>Active Client Engagements:</strong> Contractual records, milestone deliverables, technical specifications, and invoicing artifacts are retained for the active duration of the engagement and subsequently archived for statutory periods (typically 7 years) as required by applicable tax, audit, and commercial regulations in India.
              </li>
              <li>
                <strong>Development Credentials & Access Tokens:</strong> API keys, staging access credentials, and third-party tokens provided during active project implementation are revoked and purged from Codecyclon repositories within thirty (30) days following final milestone handover and contract sign-off.
              </li>
              <li>
                <strong>Ephemeral Server Logs:</strong> Edge gateway logs and operational access logs are cycled and automatically purged within thirty (30) days.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">5. Data Principal Rights (India DPDPA 2023)</h2>
            <p className="mb-4">
              Under the Digital Personal Data Protection Act, 2023 (DPDPA), individuals residing in India whose personal data is processed by Codecyclon possess specific statutory rights as Data Principals:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-base md:text-lg mb-4">
              <li>
                <strong>Right to Access:</strong> You have the right to request a summary of the personal data we process concerning you, the processing activities carried out, and the identities of any authorized data fiduciaries or processors with whom your data has been shared.
              </li>
              <li>
                <strong>Right to Correction & Completion:</strong> You have the right to demand correction of inaccurate personal data, completion of incomplete records, and updating of obsolete personal data held by us.
              </li>
              <li>
                <strong>Right to Erasure:</strong> You have the right to request the permanent deletion of your personal data when it is no longer necessary for the purpose for which it was collected, or upon withdrawal of your consent, unless retention is mandated by law.
              </li>
              <li>
                <strong>Right of Grievance Redressal:</strong> You have the right to readily available grievance redressal mechanisms regarding any act or omission by Codecyclon concerning your personal data.
              </li>
              <li>
                <strong>Right to Nominate:</strong> You have the right to nominate an individual who, in the event of your death or incapacity, shall exercise your rights as a Data Principal in accordance with the provisions of the DPDPA.
              </li>
            </ul>
            <p>
              To exercise any of these statutory rights, please transmit a formal request to our designated Grievance Officer at the contact coordinates specified below. We will verify your identity and process your request within the statutory timeframes.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold uppercase tracking-tight text-foreground mb-4">6. Grievance Officer (IT Rules 2021 & DPDPA)</h2>
            <p className="mb-6">
              In accordance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and the provisions of the Digital Personal Data Protection Act, 2023, the details of our designated Grievance Officer and Data Protection Lead are provided below:
            </p>

            <div className="p-6 md:p-8 rounded-2xl border border-border bg-background/50 space-y-4 not-prose">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40 block mb-1">
                    Grievance Officer Name
                  </span>
                  <p className="text-lg font-bold text-foreground">Harsh Vardhan</p>
                  <span className="text-xs text-primary font-medium">Head of Engineering & Data Governance</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40 block mb-1">
                    Official Grievance Email
                  </span>
                  <a 
                    href="mailto:harshvardhan072@gmail.com" 
                    className="text-lg font-bold text-primary hover:underline flex items-center gap-2"
                  >
                    <Mail size={18} /> harshvardhan072@gmail.com
                  </a>
                  <span className="text-xs text-foreground/50">Direct compliance escalation desk</span>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40 block mb-1">
                    Jurisdiction & Physical Location
                  </span>
                  <p className="text-base text-foreground font-medium">Bareilly, Uttar Pradesh, India</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-foreground/40 block mb-1">
                    Statutory Redressal Timeline
                  </span>
                  <p className="text-base text-foreground font-medium">
                    Acknowledgment within 24 hours; Resolution within 15 days
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-border/60 text-xs text-foreground/60 leading-relaxed">
                If you believe your personal data has been mishandled or have unresolved concerns regarding our data practices, you may submit a formal complaint stating the particulars of the incident. We resolve all legitimate data principal concerns in strict adherence to Indian IT laws and guidelines.
              </div>
            </div>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
