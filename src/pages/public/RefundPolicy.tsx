import { Link } from 'react-router-dom';
import { FileText, ArrowRight, Receipt, Mail } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const sections = [
  {
    id: 'overview', title: '1. Overview',
    body: ['We want you to be confident in your choice of OmniReply AI. This Refund Policy explains when and how you can request a refund for our paid subscriptions. We aim to make the process fair and straightforward.'],
  },
  {
    id: 'money-back', title: '2. 14-Day Money-Back Guarantee',
    body: ['All new paid subscriptions are covered by a 14-day money-back guarantee. If you are not satisfied with the Services within the first 14 days of your paid subscription, you may request a full refund of your first payment — no questions asked.', 'To request a refund under this guarantee, email billing@omnireply.ai with your account email and the word "Refund" in the subject line. We will process the refund within 5-10 business days to your original payment method.'],
  },
  {
    id: 'free-trial', title: '3. Free Trials',
    body: ['Free trials do not require payment information and therefore are not eligible for or in need of refunds. If you convert from a trial to a paid plan, the 14-day money-back guarantee applies from the date of your first paid charge.'],
  },
  {
    id: 'after-guarantee', title: '4. Refunds After the Guarantee Period',
    body: ['After the 14-day guarantee period, subscriptions are non-refundable. Fees are billed in advance and are not prorated for partial months if you cancel mid-cycle. You retain full access to the Services until the end of your current billing period.', 'We may, at our discretion, issue a partial refund for annual subscriptions in cases of significant service outage or documented onboarding failure. Such requests are reviewed case by case.'],
  },
  {
    id: 'overages', title: '5. Conversation Overages',
    body: ['If you exceed your plan\’s monthly conversation limit, overage charges accrue at $0.02 per additional conversation. Overage charges are non-refundable once incurred, as they reflect usage already delivered. You can upgrade your plan at any time to avoid future overages.'],
  },
  {
    id: 'service-outages', title: '6. Service Outages',
    body: ['If we fail to meet our 99.9% uptime SLA (Enterprise plan), you are entitled to service credits as outlined in your Enterprise agreement. These credits apply to future billing and are not issued as cash refunds unless required by law.'],
  },
  {
    id: 'duplicate-charges', title: '7. Duplicate or Erroneous Charges',
    body: ['If you are charged in error — such as a duplicate charge, a charge after cancellation, or a billing system malfunction — contact us immediately at billing@omnireply.ai. We will investigate and issue a full refund for any confirmed erroneous charge within 5 business days.'],
  },
  {
    id: 'chargebacks', title: '8. Chargebacks',
    body: ['Please contact us before initiating a chargeback with your bank or card issuer. We resolve most billing disputes within 2 business days. Initiating a fraudulent chargeback may result in account suspension and a ban from future purchases.'],
  },
  {
    id: 'how-to-request', title: '9. How to Request a Refund',
    body: ['To request a refund:', 'Email billing@omnireply.ai from the email address associated with your account.', 'Include your account name and the reason for your request.', 'Our team will respond within 2 business days with a confirmation or follow-up questions.', 'Approved refunds are credited to your original payment method within 5-10 business days, depending on your bank.'],
  },
  {
    id: 'non-refundable', title: '10. Non-Refundable Items',
    body: ['The following are not eligible for refunds:', 'Subscriptions canceled after the 14-day guarantee period.', 'Conversation overage charges for usage already delivered.', 'Professional services, custom AI model training, or one-time setup fees once work has commenced.', 'Taxes and regulatory fees collected on behalf of third parties.'],
  },
  {
    id: 'cancellation', title: '11. Cancellation vs. Refund',
    body: ['Canceling your subscription stops future billing but does not automatically generate a refund. To receive a refund, you must submit a request as described above. Canceling is done from your dashboard under Settings → Billing.'],
  },
  {
    id: 'changes', title: '12. Changes to This Policy',
    body: ['We may update this Refund Policy from time to time. Changes do not affect refund requests submitted before the change takes effect. The "last updated" date below indicates the most recent revision.'],
  },
  {
    id: 'contact', title: '13. Contact Us',
    body: ['For refund requests or billing questions:', 'Email: billing@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA'],
  },
];

const related = [
  { name: 'Terms of Service', slug: '/terms' },
  { name: 'Privacy Policy', slug: '/privacy-policy' },
  { name: 'Pricing', slug: '/pricing' },
];

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-success-500/20" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-success-600 dark:text-success-400 mb-6 animate-fade-up">
              <Receipt className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Refund Policy
            </h1>
            <p className="mt-5 text-neutral-500 animate-fade-up" style={{ animationDelay: '0.2s' }}>Last updated: July 1, 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="glass rounded-2xl p-5 mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-neutral-500 hover:text-success-500 transition-colors">{s.title.replace(/^\d+\.\s/, '')}</a>
              ))}
            </div>

            {/* Highlight box */}
            <div className="glass-card rounded-3xl p-7 mb-10 border-l-4 border-success-500">
              <h2 className="font-display text-lg font-semibold mb-2 flex items-center gap-2"><Receipt className="w-5 h-5 text-success-500" /> 14-day money-back guarantee</h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">Not satisfied within your first 14 days? Email <a href="mailto:billing@omnireply.ai" className="text-success-500 font-medium hover:underline">billing@omnireply.ai</a> and we will refund your first payment in full — no questions asked.</p>
            </div>

            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-success-500" /> {s.title}</h2>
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
                  <Link key={r.slug} to={r.slug} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm font-medium hover:text-success-500 transition-all hover:scale-105">
                    {r.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 glass-card rounded-3xl p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-success-500/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-success-500" /></div>
              <div>
                <h3 className="font-display font-semibold mb-1">Billing questions?</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Contact our billing team at <a href="mailto:billing@omnireply.ai" className="text-success-500 font-medium hover:underline">billing@omnireply.ai</a> for refund requests, invoices, or payment issues.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
