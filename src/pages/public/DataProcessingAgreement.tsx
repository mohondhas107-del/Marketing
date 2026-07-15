import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Database, Mail } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'scope', title: '1. Scope and Applicability',
    body: ['This Data Processing Agreement ("DPA") forms part of the OmniReply AI Terms of Service and applies where OmniReply AI ("Processor") processes personal data on behalf of a customer ("Controller") in providing the Services. This DPA reflects the parties\’ agreement with respect to the processing of personal data and complies with Article 28 of the GDPR.', 'Capitalized terms not defined here have the meaning given in the Terms of Service. "Personal data", "processing", "processor", "controller", and "supervisory authority" have the meanings given in the GDPR.'],
  },
  {
    id: 'roles', title: '2. Roles and Responsibilities',
    body: ['The Controller determines the purposes and means of processing personal data. The Processor processes personal data only on documented instructions from the Controller, as described in the Terms and this DPA.', 'The Controller is responsible for ensuring it has a lawful basis for processing and for complying with its obligations under data protection law, including providing privacy notices and obtaining necessary consents from data subjects (e.g., the Controller\’s customers whose conversations are processed).'],
  },
  {
    id: 'processing-details', title: '3. Details of Processing',
    body: ['Subject matter: provision of AI-powered customer communication and automation services.', 'Duration: for the term of the customer\’s subscription, plus the retention period in our Privacy Policy.', 'Nature and purpose: receiving, storing, analyzing, and generating responses to customer messages across communication channels; providing analytics and reporting.', 'Types of personal data: contact details (names, email, phone), message content, device and usage metadata, and any personal data the Controller\’s customers voluntarily provide in conversations.', 'Categories of data subjects: the Controller\’s customers, prospective customers, and end users who interact with the Services.'],
  },
  {
    id: 'processor-obligations', title: '4. Processor Obligations',
    body: ['OmniReply AI agrees to:', 'Process personal data only on the Controller\’s documented instructions, including with regard to transfers of data, unless required by law.', 'Ensure that personnel authorized to process personal data are bound by confidentiality obligations.', 'Implement appropriate technical and organizational measures to ensure a level of security appropriate to the risk, including encryption, access controls, and regular testing.', 'Engage sub-processors only with the Controller\’s prior authorization and under written agreements imposing equivalent data protection obligations.', 'Assist the Controller in responding to data subject requests, taking into account the nature of the processing.', 'Assist the Controller in meeting its obligations regarding security breaches, data protection impact assessments, and prior consultation with supervisory authorities.', 'At the Controller\’s choice, delete or return all personal data after the end of the Services, and delete existing copies, unless retention is required by law.'],
  },
  {
    id: 'security-measures', title: '5. Security Measures',
    body: ['We maintain the following technical and organizational measures:', 'Encryption: TLS 1.2+ in transit and AES-256 at rest for all personal data.', 'Access control: role-based access, least-privilege principles, multi-factor authentication for administrative access, and quarterly access reviews.', 'Monitoring: continuous logging and alerting on security events, with incident response procedures and 24/7 on-call.', 'Resilience: geographically redundant infrastructure, daily backups, and disaster recovery with a recovery time objective (RTO) of 4 hours.', 'Personnel: security awareness training for all staff, background checks for privileged roles, and annual compliance attestations.', 'Certifications: SOC 2 Type II. Audit reports are available under NDA upon request.'],
  },
  {
    id: 'subprocessors', title: '6. Sub-Processors',
    body: ['We engage trusted sub-processors to deliver components of the Services, including cloud hosting (Amazon Web Services), payments (Stripe), email delivery, and analytics. A current list of sub-processors is available at omnireply.ai/subprocessors.', 'We provide at least 30 days\’ notice before adding or replacing a sub-processor. The Controller may object to a new sub-processor on reasonable data-protection grounds by notifying us in writing within that period.'],
  },
  {
    id: 'data-subject-rights', title: '7. Data Subject Rights',
    body: ['We assist the Controller in fulfilling its obligations to respond to data subject requests (access, rectification, erasure, portability, objection, and restriction). Where a data subject contacts us directly, we forward the request to the Controller and do not respond without the Controller\’s instruction, unless required by law.'],
  },
  {
    id: 'breach-notification', title: '8. Personal Data Breach Notification',
    body: ['We notify the Controller without undue delay, and in any case within 72 hours, after becoming aware of a personal data breach affecting the Controller\’s data. The notification includes the nature of the breach, the likely consequences, and the measures taken or proposed to address it and mitigate adverse effects.', 'We cooperate with the Controller in meeting its obligation to notify the supervisory authority and affected data subjects where required.'],
  },
  {
    id: 'data-transfers', title: '9. International Data Transfers',
    body: ['Where personal data is transferred outside the European Economic Area or other restricted jurisdictions, we rely on Standard Contractual Clauses (SCCs) approved by the European Commission, or other valid transfer mechanisms. A copy of the SCCs is available upon reasonable request.', 'The Controller is responsible for ensuring any onward transfer to its own systems complies with applicable transfer requirements.'],
  },
  {
    id: 'audits', title: '10. Audits and Inspections',
    body: ['The Controller may audit our compliance with this DPA, subject to confidentiality and security requirements. In lieu of an on-site audit, we provide our SOC 2 Type II report and independent third-party audit summaries.', 'Any on-site audit is conducted at the Controller\u2019s expense, with at least 30 days\u2019 notice, and no more than once per calendar year unless required by a supervisory authority.'],
  },
  {
    id: 'deletion', title: '11. Data Return and Deletion',
    body: ['Upon termination of the Services, and at the Controller\’s choice, we return or delete all personal data processed on behalf of the Controller. We delete existing copies within 90 days of termination, except where retention is required by law, in which case we isolate and protect the data until the retention period expires.'],
  },
  {
    id: 'contact', title: '12. Contact',
    body: ['For matters relating to this DPA, contact our Data Protection Officer:', 'Email: dpo@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA'],
  },
];

const related = [
  { name: 'Privacy Policy', slug: '/privacy-policy' },
  { name: 'Terms of Service', slug: '/terms' },
  { name: 'Cookie Policy', slug: '/cookie-policy' },
];

export default function DataProcessingAgreement() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <Database className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Data Processing Agreement
            </h1>
            <p className="mt-5 text-neutral-500 animate-fade-up" style={{ animationDelay: '0.2s' }}>Last updated: July 1, 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="glass rounded-2xl p-5 mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-neutral-500 hover:text-primary-500 transition-colors">{s.title.replace(/^\d+\.\s/, '')}</a>
              ))}
            </div>

            {/* Info banner */}
            <div className="glass-card rounded-3xl p-6 mb-10 flex items-start gap-4">
              <Database className="w-6 h-6 text-primary-500 shrink-0 mt-0.5" />
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                This DPA applies to customers who use OmniReply AI to process personal data on their behalf. It is incorporated by reference into our Terms of Service and complies with Article 28 of the GDPR. Need a signed copy for your records? Contact <a href="mailto:dpo@omnireply.ai" className="text-primary-500 font-medium hover:underline">dpo@omnireply.ai</a>.
              </p>
            </div>

            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-primary-500" /> {s.title}</h2>
                  <div className="space-y-4">
                    {s.body.map((p, i) => (
                      <p key={i} className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <h3 className="font-display text-sm font-semibold mb-4">Related documents</h3>
              <div className="flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link key={r.slug} to={r.slug} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm font-medium hover:text-primary-500 transition-all hover:scale-105">
                    {r.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 glass-card rounded-3xl p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-primary-500" /></div>
              <div>
                <h3 className="font-display font-semibold mb-1">Data protection inquiries</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Our Data Protection Officer is available at <a href="mailto:dpo@omnireply.ai" className="text-primary-500 font-medium hover:underline">dpo@omnireply.ai</a> for DPA questions, audit requests, and signed copies.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
