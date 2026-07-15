import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Building2, ArrowRight, ChevronDown, Zap } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const plans = [
  {
    name: 'Starter', icon: Sparkles, monthly: 29, yearly: 24,
    desc: 'For small businesses getting started with AI automation.',
    features: ['1,000 AI conversations / mo', '2 channels (WhatsApp + Website)', 'Product recognition (100 products)', 'Live inventory lookup', 'Email support', 'Basic analytics'],
    cta: 'Start free trial', highlight: false,
  },
  {
    name: 'Growth', icon: Building2, monthly: 99, yearly: 82,
    desc: 'For scaling teams that need full omnichannel coverage.',
    features: ['10,000 AI conversations / mo', 'All channels included', 'Unlimited product recognition', 'Sales automation & in-chat checkout', 'Visual workflow builder', 'Priority support', 'Advanced analytics & exports', 'Multi-language (50+ languages)'],
    cta: 'Start free trial', highlight: true,
  },
  {
    name: 'Enterprise', icon: Building2, monthly: null, yearly: null,
    desc: 'For high-volume operations with custom requirements.',
    features: ['Unlimited AI conversations', 'All channels + custom integrations', 'Dedicated AI model training', 'Custom workflows & API access', 'SSO & advanced security controls', 'Dedicated account manager', 'SLA guarantee (99.9% uptime)', 'On-premise deployment option'],
    cta: 'Contact sales', highlight: false,
  },
];

const faqs = [
  { q: 'Is there a free trial?', a: 'Yes. Every paid plan starts with a 14-day free trial — no credit card required. You can connect a channel and test real conversations before you ever pay.' },
  { q: 'What counts as an "AI conversation"?', a: 'A conversation is a unique customer thread across a 24-hour window. All messages within that thread — questions, product lookups, order capture — count as one conversation, regardless of length.' },
  { q: 'Can I change plans or cancel anytime?', a: 'Absolutely. Upgrade, downgrade, or cancel from your dashboard at any time. Changes take effect immediately and we prorate the difference automatically.' },
  { q: 'Do you offer discounts for non-profits or education?', a: 'Yes — registered non-profits and accredited educational institutions receive 30% off any plan. Contact our sales team with your credentials to apply the discount.' },
  { q: 'What happens if I exceed my conversation limit?', a: 'We never cut off your AI mid-month. You will receive a notification as you approach your limit, and overages are billed at $0.02 per additional conversation. You can also upgrade instantly.' },
  { q: 'Do you store my customer data?', a: 'Conversation data is stored encrypted and used only to power your AI. We are SOC 2 Type II compliant and GDPR-aligned. You can export or delete your data at any time. See our Privacy Policy for details.' },
  { q: 'Can I bring my own AI model?', a: 'On the Enterprise plan, yes. You can connect a fine-tuned model via our API, or have our team train a dedicated model on your historical conversations and product data.' },
  { q: 'What channels are included?', a: 'Growth and Enterprise include WhatsApp, Messenger, Instagram, website chat, email, and voice. The Starter plan includes WhatsApp and website chat, with the option to add channels individually.' },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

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
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <Zap className="w-4 h-4" /> Pricing
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Simple, transparent <span className="text-gradient">pricing</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Start with a 14-day free trial. No credit card required. Cancel anytime. Pick the plan that fits your conversation volume.
            </p>
            <div className="mt-8 inline-flex items-center gap-3 glass rounded-2xl p-1.5 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <button onClick={() => setYearly(false)} className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${!yearly ? 'bg-primary-600 text-white shadow-glow' : 'text-neutral-600 dark:text-neutral-300'}`}>Monthly</button>
              <button onClick={() => setYearly(true)} className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${yearly ? 'bg-primary-600 text-white shadow-glow' : 'text-neutral-600 dark:text-neutral-300'}`}>Yearly<span className="ml-1.5 text-xs text-success-500">Save 20%</span></button>
            </div>
          </div>
        </section>

        {/* Plans */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {plans.map((plan) => { const Icon = plan.icon; const price = yearly ? plan.yearly : plan.monthly; return (
                <div key={plan.name} className={`relative glass-card rounded-3xl p-8 ${plan.highlight ? 'ring-2 ring-primary-500 shadow-glow-lg lg:scale-105' : ''}`}>
                  {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold shadow-glow">Most popular</div>}
                  <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5"><Icon className="w-6 h-6 text-primary-500" /></div>
                  <h3 className="font-display text-xl font-bold mb-1">{plan.name}</h3>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5">{plan.desc}</p>
                  <div className="mb-6">{price !== null ? (<div className="flex items-end gap-1"><span className="font-display text-4xl font-extrabold">${price}</span><span className="text-neutral-500 mb-1.5 text-sm">/mo</span></div>) : (<span className="font-display text-3xl font-bold">Custom</span>)}</div>
                  <ul className="space-y-3 mb-8">{plan.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm"><Check className="w-5 h-5 text-success-500 shrink-0 mt-0.5" /><span className="text-neutral-700 dark:text-neutral-300">{f}</span></li>))}</ul>
                  <Link to={plan.name === 'Enterprise' ? '/contact' : '/register'}><button className={`w-full py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 ${plan.highlight ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-glow' : 'glass text-neutral-800 dark:text-neutral-100'}`}>{plan.cta}</button></Link>
                </div>
              ); })}
            </div>

            <p className="text-center text-sm text-neutral-500 mt-10">
              All plans include a 14-day free trial. No credit card required. Prices in USD.
            </p>
          </div>
        </section>

        {/* Comparison strip */}
        <section className="py-12">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-card rounded-3xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              {[
                { t: 'No credit card', d: 'to start your trial' },
                { t: 'Cancel anytime', d: 'no contracts, no lock-in' },
                { t: 'SOC 2 compliant', d: 'your data stays safe' },
                { t: '24/7 support', d: 'on Growth & Enterprise' },
              ].map((x) => (
                <div key={x.t}>
                  <div className="font-display font-semibold text-primary-600 dark:text-primary-400">{x.t}</div>
                  <div className="text-xs text-neutral-500 mt-1">{x.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Pricing FAQ</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Everything you need to know about plans and billing.</p>
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div key={i} className="glass-card rounded-2xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between px-6 py-5 text-left">
                    <span className="font-display font-semibold text-sm sm:text-base">{f.q}</span>
                    <ChevronDown className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && <div className="px-6 pb-5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{f.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Still have questions?</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Talk to our team. We'll help you pick the right plan and get you set up in minutes.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Book a demo <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">Contact sales</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
