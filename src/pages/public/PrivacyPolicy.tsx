import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowRight, FileText, Mail } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'introduction', title: '1. Introduction',
    body: ['This Privacy Policy explains how OmniReply AI ("we", "us", or "our") collects, uses, discloses, and safeguards your information when you use our website, platform, and services (collectively, the "Services"). We are committed to protecting your privacy and complying with applicable data protection laws, including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).', 'By accessing or using our Services, you agree to the collection, use, and disclosure of your information as described in this policy. If you do not agree, please do not use our Services.'],
  },
  {
    id: 'information-we-collect', title: '2. Information We Collect',
    body: ['We collect several types of information to provide and improve our Services:', 'Account information: When you create an account, we collect your name, email address, company name, phone number, and password.', 'Usage data: We automatically collect information about how you interact with our Services, including IP address, browser type, device identifiers, pages viewed, time spent, and referral URLs.', 'Conversation data: When you use our AI to interact with your customers, we process the content of those conversations to generate AI responses, train and improve models, and provide analytics. This may include customer names, contact details, and message content.', 'Payment information: We collect billing details and process payments through our payment processor, Stripe. We do not store full credit card numbers on our servers.', 'Cookies and similar technologies: We use cookies and local storage to authenticate sessions, remember preferences, and analyze traffic. See our Cookie Policy for details.'],
  },
  {
    id: 'how-we-use', title: '3. How We Use Your Information',
    body: ['We use the information we collect for the following purposes:', 'To provide, operate, and maintain the Services, including processing conversations and generating AI responses.', 'To create and manage your account and verify your identity.', 'To process transactions and send billing-related communications.', 'To improve, personalize, and develop new features based on usage patterns and feedback.', 'To communicate with you about product updates, security alerts, and support requests.', 'To monitor and prevent fraud, abuse, and violations of our policies.', 'To comply with legal obligations and enforce our Terms of Service.'],
  },
  {
    id: 'legal-basis', title: '4. Legal Basis for Processing (GDPR)',
    body: ['For users in the European Economic Area, we process personal data under the following legal bases:', 'Consent: Where you have given clear consent to process your data for a specific purpose, such as receiving marketing communications.', 'Contractual necessity: Processing is necessary to provide the Services under our Terms of Service, such as managing your account and processing conversations.', 'Legitimate interests: We rely on our legitimate interests in operating and improving our business, such as security monitoring and product analytics, provided these do not override your rights.', 'Legal compliance: Processing is necessary to comply with legal obligations, such as tax recordkeeping and law enforcement requests.'],
  },
  {
    id: 'information-sharing', title: '5. How We Share Information',
    body: ['We do not sell your personal information. We share information only in the following circumstances:', 'Service providers: We share data with trusted third-party processors who help us operate the Services, including cloud hosting (AWS), payments (Stripe), email delivery, and analytics. These providers are bound by strict data protection agreements.', 'Business transfers: If we are involved in a merger, acquisition, or asset sale, your information may be transferred. We will notify you of any change in ownership.', 'Legal requirements: We may disclose information when required by law, court order, or to protect the rights, property, or safety of OmniReply AI, our users, or others.', 'Aggregated data: We may share anonymized, aggregated statistics that cannot identify any individual.'],
  },
  {
    id: 'data-retention', title: '6. Data Retention',
    body: ['We retain your information for as long as your account is active or as needed to provide the Services. After account closure, we retain data for a period determined by legal, accounting, or reporting requirements, typically 90 days for conversation data and up to 7 years for billing records. You may request earlier deletion of your data subject to legal retention obligations.'],
  },
  {
    id: 'data-security', title: '7. Data Security',
    body: ['We implement industry-standard technical and organizational measures to protect your data, including end-to-end encryption in transit (TLS 1.2+), encryption at rest (AES-256), role-based access controls, regular security audits, and SOC 2 Type II compliance. Despite our efforts, no system is perfectly secure, and we cannot guarantee absolute protection against unauthorized access.'],
  },
  {
    id: 'your-rights', title: '8. Your Privacy Rights',
    body: ['Depending on your location, you may have the following rights regarding your personal data:', 'Access: Request a copy of the personal data we hold about you.', 'Rectification: Request correction of inaccurate or incomplete data.', 'Erasure: Request deletion of your personal data ("right to be forgotten").', 'Restriction: Request that we limit processing of your data.', 'Portability: Receive your data in a structured, machine-readable format.', 'Objection: Object to processing based on legitimate interests.', 'Withdraw consent: Withdraw consent at any time where we rely on it.', 'To exercise any of these rights, contact us at privacy@omnireply.ai. We will respond within 30 days.'],
  },
  {
    id: 'international-transfers', title: '9. International Data Transfers',
    body: ['Your information may be transferred to and processed in countries other than your own, including the United States and European Union. We ensure such transfers comply with applicable data protection laws through Standard Contractual Clauses (SCCs) and adequacy decisions where required.'],
  },
  {
    id: 'childrens-privacy', title: '10. Children\’s Privacy',
    body: ['Our Services are not directed to individuals under 16, and we do not knowingly collect personal information from children. If you believe we have collected data from a child, please contact us and we will promptly delete it.'],
  },
  {
    id: 'changes', title: '11. Changes to This Policy',
    body: ['We may update this Privacy Policy from time to time. We will notify you of material changes by email or through the Services at least 30 days before they take effect. The "last updated" date below indicates when the policy was last revised.'],
  },
  {
    id: 'contact', title: '12. Contact Us',
    body: ['If you have questions about this Privacy Policy or our data practices, please contact us:', 'Email: privacy@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA', 'Data Protection Officer: dpo@omnireply.ai'],
  },
];

const related = [
  { name: 'Terms of Service', slug: '/terms' },
  { name: 'Cookie Policy', slug: '/cookie-policy' },
  { name: 'Data Processing Agreement', slug: '/dpa' },
];

export default function PrivacyPolicy() {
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
              <ShieldCheck className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Privacy Policy
            </h1>
            <p className="mt-5 text-neutral-500 animate-fade-up" style={{ animationDelay: '0.2s' }}>Last updated: July 1, 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            {/* Quick nav */}
            <div className="glass rounded-2xl p-5 mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-neutral-500 hover:text-primary-500 transition-colors">{s.title.replace(/^\d+\.\s/, '')}</a>
              ))}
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

            {/* Related */}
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

            {/* Contact card */}
            <div className="mt-10 glass-card rounded-3xl p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-primary-500" /></div>
              <div>
                <h3 className="font-display font-semibold mb-1">Questions about your privacy?</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Our Data Protection Officer is available at <a href="mailto:dpo@omnireply.ai" className="text-primary-500 font-medium hover:underline">dpo@omnireply.ai</a> to answer any questions about this policy or your data rights.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
