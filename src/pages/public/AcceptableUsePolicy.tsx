import { Link } from 'react-router-dom';
import { FileText, ArrowRight, ShieldAlert, Mail, Check, X } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'purpose', title: '1. Purpose',
    body: ['This Acceptable Use Policy ("AUP") sets out the rules for using OmniReply AI\’s website, platform, and services (the "Services"). It is designed to protect our users, our infrastructure, and the integrity of the channels we connect to.', 'By using the Services, you agree to comply with this AUP. Violations may result in suspension or termination of your account, as well as legal action where applicable. This AUP supplements but does not replace our Terms of Service.'],
  },
  {
    id: 'permitted', title: '2. Permitted Uses',
    body: ['You may use the Services to:', 'Automate customer support, sales, and communication across connected channels for your own business or a business you are authorized to represent.', 'Train AI models on your own product catalogs, FAQs, and historical conversation data to which you have lawful access.', 'Analyze conversation data, including voice and image content, to improve your customer experience, provided you have the necessary rights and consents.', 'Integrate the Services with third-party tools via our API and webhooks in accordance with those tools\’ terms of service.'],
  },
  {
    id: 'prohibited', title: '3. Prohibited Uses',
    body: ['You may not use the Services to:', 'Send unsolicited commercial messages, spam, or mass broadcasts to individuals who have not opted in or consented under applicable law and channel policies.', 'Generate or distribute content that is illegal, deceptive, fraudulent, defamatory, harassing, threatening, or that promotes violence or discrimination.', 'Process personal data you do not have the right to process, or in violation of applicable privacy laws such as the GDPR or CCPA.', 'Impersonate another person or entity, or misrepresent your affiliation with a person or entity.', 'Infringe the intellectual property, privacy, or other rights of any third party.', 'Upload or transmit viruses, malware, or any other malicious code or harmful content.', 'Attempt to gain unauthorized access to our systems, user accounts, or data, or to disrupt or overload the Services.', 'Reverse engineer, decompile, disassemble, or otherwise attempt to derive the source code or inner workings of our AI models or platform.', 'Resell, sublicense, or rent access to the Services without our prior written consent.', 'Use the Services to build a competing product or service.', 'Circumvent rate limits, security features, or usage restrictions implemented by the Services or any connected channel.'],
  },
  {
    id: 'channel-policies', title: '4. Channel-Specific Policies',
    body: ['When you connect a channel such as WhatsApp, Messenger, or Instagram, you must also comply with that channel\u2019s own acceptable use and business policies. Violating a channel\u2019s policies can result in the channel suspending your access, independent of any action we take.', 'We are not responsible for actions taken by third-party channels against your account. We provide tools to help you stay compliant, such as template message management and consent tracking, but compliance is ultimately your responsibility.'],
  },
  {
    id: 'content-responsibility', title: '5. Content and AI Output Responsibility',
    body: ['You are responsible for all content sent through the Services under your account, including AI-generated responses. We recommend reviewing AI responses before they are sent to your customers, particularly for high-stakes scenarios such as medical, legal, or financial advice.', 'The Services are not a substitute for professional advice. You must not use the AI to provide medical, legal, financial, or other regulated professional advice unless you are qualified and licensed to do so.'],
  },
  {
    id: 'security', title: '6. Security Responsibilities',
    body: ['You are responsible for securing your account credentials and for all activity under your account. You must:', 'Use strong, unique passwords and enable multi-factor authentication where available.', 'Promptly report any suspected unauthorized access or security incident to us.', 'Not share your account credentials with unauthorized individuals.', 'Use the role-based access controls provided to limit team member permissions appropriately.'],
  },
  {
    id: 'enforcement', title: '7. Enforcement',
    body: ['We monitor for violations of this AUP through automated and manual methods. If we identify a violation, we may take one or more of the following actions:', 'Issue a warning and request corrective action.', 'Suspend specific features or the entire account pending remediation.', 'Terminate the account for repeated or severe violations.', 'Report illegal activity to the appropriate authorities.', 'In cases of suspected illegality, we may preserve and disclose information as required by law.'],
  },
  {
    id: 'reporting', title: '8. Reporting Violations',
    body: ['If you become aware of a violation of this AUP — whether by another user or affecting your own account — please report it to us at abuse@omnireply.ai. Include as much detail as possible, including account identifiers and relevant message content. We investigate all credible reports and take action where warranted.', 'Reports can be made anonymously. We protect the identity of reporters to the extent permitted by law.'],
  },
  {
    id: 'changes', title: '9. Changes to This Policy',
    body: ['We may update this AUP as new risks emerge or as our Services evolve. We will notify you of material changes at least 14 days before they take effect. Continued use of the Services after the effective date constitutes acceptance of the revised AUP.'],
  },
  {
    id: 'contact', title: '10. Contact Us',
    body: ['For questions about this AUP or to report a violation:', 'Email: abuse@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA'],
  },
];

const related = [
  { name: 'Terms of Service', slug: '/terms' },
  { name: 'Privacy Policy', slug: '/privacy-policy' },
  { name: 'Cookie Policy', slug: '/cookie-policy' },
];

const doDont = [
  { type: 'do', text: 'Use the Services to automate legitimate customer support and sales for your own business.' },
  { type: 'do', text: 'Obtain proper consent before messaging customers on any channel.' },
  { type: 'do', text: 'Review AI-generated responses before sending them in high-stakes contexts.' },
  { type: 'dont', text: 'Send spam or unsolicited commercial messages to people who have not opted in.' },
  { type: 'dont', text: 'Use the AI to provide regulated professional advice you are not licensed to give.' },
  { type: 'dont', text: 'Attempt to reverse engineer or extract our proprietary AI models.' },
];

export default function AcceptableUsePolicy() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-error-500/15" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-error-600 dark:text-error-400 mb-6 animate-fade-up">
              <ShieldAlert className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Acceptable Use Policy
            </h1>
            <p className="mt-5 text-neutral-500 animate-fade-up" style={{ animationDelay: '0.2s' }}>Last updated: July 1, 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="glass rounded-2xl p-5 mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-neutral-500 hover:text-error-500 transition-colors">{s.title.replace(/^\d+\.\s/, '')}</a>
              ))}
            </div>

            {/* Do / Don't */}
            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {doDont.map((item, i) => (
                <div key={i} className={`glass-card rounded-2xl p-5 flex items-start gap-3 ${item.type === 'do' ? 'border-l-4 border-success-500' : 'border-l-4 border-error-500'}`}>
                  {item.type === 'do'
                    ? <Check className="w-5 h-5 text-success-500 shrink-0 mt-0.5" />
                    : <X className="w-5 h-5 text-error-500 shrink-0 mt-0.5" />}
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-error-500" /> {s.title}</h2>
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
                  <Link key={r.slug} to={r.slug} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm font-medium hover:text-error-500 transition-all hover:scale-105">
                    {r.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 glass-card rounded-3xl p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-error-500/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-error-500" /></div>
              <div>
                <h3 className="font-display font-semibold mb-1">Report a violation</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Report abuse or AUP violations to <a href="mailto:abuse@omnireply.ai" className="text-error-500 font-medium hover:underline">abuse@omnireply.ai</a>. Reports can be made anonymously.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
