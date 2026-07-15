import { useState } from 'react';
import { Check, Sparkles, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const plans = [
  { name: 'Starter', icon: Sparkles, monthly: 29, yearly: 24, desc: 'For small businesses getting started with AI automation.', features: ['1,000 AI conversations / mo', '2 channels (WhatsApp + Website)', 'Product recognition (100 products)', 'Live inventory lookup', 'Email support', 'Basic analytics'], cta: 'Start free trial', highlight: false },
  { name: 'Growth', icon: Building2, monthly: 99, yearly: 82, desc: 'For scaling teams that need full omnichannel coverage.', features: ['10,000 AI conversations / mo', 'All channels included', 'Unlimited product recognition', 'Sales automation & checkout', 'Workflow builder', 'Priority support', 'Advanced analytics & exports', 'Multi-language (50+ languages)'], cta: 'Start free trial', highlight: true },
  { name: 'Enterprise', icon: Building2, monthly: null, yearly: null, desc: 'For high-volume operations with custom requirements.', features: ['Unlimited AI conversations', 'All channels + custom integrations', 'Dedicated AI model training', 'Custom workflows & API access', 'SSO & advanced security controls', 'Dedicated account manager', 'SLA guarantee (99.9% uptime)', 'On-premise deployment option'], cta: 'Contact sales', highlight: false },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '10%', right: '-5%' }} /></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">Pricing</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Simple, transparent <span className="text-gradient">pricing</span></h2>
          <p className="reveal reveal-delay-2 mt-5 text-lg text-neutral-600 dark:text-neutral-400">Start with a 14-day free trial. No credit card required. Cancel anytime.</p>
          <div className="reveal reveal-delay-3 mt-8 inline-flex items-center gap-3 glass rounded-2xl p-1.5">
            <button onClick={() => setYearly(false)} className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${!yearly ? 'bg-primary-600 text-white shadow-glow' : 'text-neutral-600 dark:text-neutral-300'}`}>Monthly</button>
            <button onClick={() => setYearly(true)} className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all ${yearly ? 'bg-primary-600 text-white shadow-glow' : 'text-neutral-600 dark:text-neutral-300'}`}>Yearly<span className="ml-1.5 text-xs text-emerald-500">Save 20%</span></button>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, i) => { const Icon = plan.icon; const price = yearly ? plan.yearly : plan.monthly; return (
            <div key={plan.name} className={`reveal reveal-delay-${i + 1} relative glass-card rounded-3xl p-8 ${plan.highlight ? 'ring-2 ring-primary-500 shadow-glow-lg lg:scale-105' : ''}`}>
              {plan.highlight && <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-600 text-white text-xs font-semibold shadow-glow">Most popular</div>}
              <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5"><Icon className="w-6 h-6 text-primary-500" /></div>
              <h3 className="font-display text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-5">{plan.desc}</p>
              <div className="mb-6">{price !== null ? (<div className="flex items-end gap-1"><span className="font-display text-4xl font-extrabold">${price}</span><span className="text-neutral-500 mb-1.5 text-sm">/mo</span></div>) : (<span className="font-display text-3xl font-bold">Custom</span>)}</div>
              <ul className="space-y-3 mb-8">{plan.features.map((f) => (<li key={f} className="flex items-start gap-2.5 text-sm"><Check className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" /><span className="text-neutral-700 dark:text-neutral-300">{f}</span></li>))}</ul>
              <Link to="/register"><button className={`w-full py-3 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 ${plan.highlight ? 'bg-primary-600 hover:bg-primary-700 text-white shadow-glow' : 'glass text-neutral-800 dark:text-neutral-100'}`}>{plan.cta}</button></Link>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}
