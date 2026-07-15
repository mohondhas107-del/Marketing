import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Scale, Mail } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'acceptance', title: '1. Acceptance of Terms',
    body: ['By accessing or using OmniReply AI ("we", "us", or "our") website, platform, and services (the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, you may not access or use the Services. These Terms form a legally binding agreement between you and OmniReply AI.', 'If you are using the Services on behalf of an organization, you represent and warrant that you have the authority to bind that organization to these Terms.'],
  },
  {
    id: 'eligibility', title: '2. Eligibility',
    body: ['You must be at least 16 years old to use the Services. By using the Services, you represent that you meet this requirement and that you have the legal capacity to enter into these Terms.'],
  },
  {
    id: 'accounts', title: '3. Accounts',
    body: ['To access most features, you must create an account. You agree to provide accurate, current, and complete information during registration and to keep it updated.', 'You are responsible for safeguarding your password and for all activity that occurs under your account. Notify us immediately of any unauthorized use or security breach. We are not liable for losses caused by unauthorized access to your account.', 'We reserve the right to suspend or terminate accounts that violate these Terms or applicable law.'],
  },
  {
    id: 'acceptable-use', title: '4. Acceptable Use',
    body: ['You agree not to use the Services to:', 'Violate any applicable law, regulation, or third-party rights.', 'Send unsolicited communications, spam, or malicious content through any channel.', 'Infringe intellectual property rights or distribute harmful code.', 'Attempt to access, probe, or disrupt our systems or another user\u2019s data.', 'Use the AI to generate deceptive, defamatory, discriminatory, or harassing content.', 'Reverse engineer, decompile, or attempt to extract our proprietary models or source code.', 'A more detailed list of permitted and prohibited uses is available in our Acceptable Use Policy.'],
  },
  {
    id: 'your-content', title: '5. Your Content',
    body: ['You retain ownership of all data and content you upload or generate through the Services ("Your Content"). You grant us a limited license to use Your Content solely to provide, operate, and improve the Services, including training and refining our AI models.', 'You are responsible for ensuring you have the rights to share any customer conversation data processed through the Services, and for complying with applicable privacy laws when collecting that data.', 'You may export or delete Your Content at any time from your dashboard. Upon account termination, we will delete Your Content subject to our retention policy.'],
  },
  {
    id: 'subscriptions', title: '6. Subscriptions and Billing',
    body: ['Paid plans are billed in advance on a monthly or annual basis as selected at checkout. Fees are non-refundable except as expressly stated in our Refund Policy.', 'You authorize us to charge your payment method for all fees incurred. If a payment fails, we may suspend access to the Services until payment is resolved.', 'We may change our fees upon at least 30 days\u2019 notice. Price changes take effect at the start of your next billing cycle.', 'You may cancel your subscription at any time from your dashboard. Cancellation takes effect at the end of the current billing period, and you retain access until then.'],
  },
  {
    id: 'trial', title: '7. Free Trial',
    body: ['We may offer a free trial for a limited period. Trial access is subject to these Terms and may be limited in features or usage. Only one trial per organization is permitted. Unused trial benefits expire at the end of the trial and cannot be rolled over.'],
  },
  {
    id: 'intellectual-property', title: '8. Intellectual Property',
    body: ['The Services, including software, design, models, documentation, and trademarks, are owned by OmniReply AI and protected by intellectual property laws. These Terms do not grant you any right to our trademarks or proprietary technology.', 'Feedback you provide is voluntary, and we may use it without restriction or compensation.'],
  },
  {
    id: 'disclaimers', title: '9. Disclaimers',
    body: ['The Services are provided "as is" and "as available" without warranties of any kind, express or implied. We do not warrant that the Services will be uninterrupted, error-free, secure, or that AI-generated responses will always be accurate or appropriate.', 'You are responsible for reviewing AI-generated content before sending it to your customers. We are not liable for the consequences of relying on AI output.'],
  },
  {
    id: 'limitation', title: '10. Limitation of Liability',
    body: ['To the maximum extent permitted by law, OmniReply AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or for lost profits, lost data, or business interruption, arising from your use of the Services.', 'Our total aggregate liability for any claim shall not exceed the amount you paid us in the 12 months preceding the claim, or $100, whichever is greater.'],
  },
  {
    id: 'indemnification', title: '11. Indemnification',
    body: ['You agree to indemnify and hold harmless OmniReply AI and its affiliates from any claims, damages, losses, or expenses (including legal fees) arising from your use of the Services, your violation of these Terms, or your infringement of third-party rights.'],
  },
  {
    id: 'termination', title: '12. Termination',
    body: ['You may terminate your account at any time. We may suspend or terminate your access immediately if you violate these Terms or pose a risk to our Services or other users.', 'Upon termination, all licenses granted to you cease. Provisions that by their nature should survive termination — including ownership, disclaimers, liability, and indemnification — remain in effect.'],
  },
  {
    id: 'governing-law', title: '13. Governing Law and Disputes',
    body: ['These Terms are governed by the laws of the State of California, USA, without regard to conflict-of-law principles. Any dispute will be resolved by binding arbitration in San Francisco, California, except for small-claims matters. You waive any right to a class action.', 'We may seek injunctive relief in any court of competent jurisdiction to protect our intellectual property or confidential information.'],
  },
  {
    id: 'changes', title: '14. Changes to These Terms',
    body: ['We may modify these Terms at any time. We will notify you of material changes at least 30 days before they take effect. Your continued use of the Services after the effective date constitutes acceptance of the revised Terms.'],
  },
  {
    id: 'contact', title: '15. Contact Us',
    body: ['If you have questions about these Terms, contact us at:', 'Email: legal@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA'],
  },
];

const related = [
  { name: 'Privacy Policy', slug: '/privacy-policy' },
  { name: 'Acceptable Use Policy', slug: '/acceptable-use' },
  { name: 'Refund Policy', slug: '/refund-policy' },
];

export default function Terms() {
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
              <Scale className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Terms of Service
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
                <h3 className="font-display font-semibold mb-1">Legal questions?</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Contact our legal team at <a href="mailto:legal@omnireply.ai" className="text-primary-500 font-medium hover:underline">legal@omnireply.ai</a> for any questions about these Terms.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
