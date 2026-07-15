import { Brain, Package, Boxes, ShoppingCart, BarChart3, Zap, Globe, Shield, Workflow } from 'lucide-react';

const features = [
  { icon: Brain, title: 'AI Reply Engine', desc: 'Context-aware responses trained on your products, policies, and past conversations — replies in under 2 seconds.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Package, title: 'Product Recognition', desc: 'Customers send a photo; AI identifies the product, suggests variants, and answers spec questions instantly.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Boxes, title: 'Live Inventory Lookup', desc: 'Real-time stock checks across warehouses. AI knows what is available before it promises a sale.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { icon: ShoppingCart, title: 'Sales Automation', desc: 'AI guides customers through checkout, applies discounts, captures orders, and follows up — all in chat.', color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Track response times, conversion rates, top products, and customer satisfaction across every channel.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: Zap, title: 'Instant Handoff', desc: 'When AI detects complexity, it seamlessly hands off to a human agent with full context — no repetition.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Globe, title: 'Multi-Language', desc: 'AI detects and replies in 50+ languages. Serve global customers without hiring multilingual staff.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Shield, title: 'Enterprise Security', desc: 'End-to-end encryption, SOC 2 compliance, and granular access controls keep customer data protected.', color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { icon: Workflow, title: 'Workflow Builder', desc: 'Design custom AI workflows with a drag-and-drop builder. Route, tag, and escalate conversations visually.', color: 'text-amber-500', bg: 'bg-amber-500/10' },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5"><Zap className="w-4 h-4" />Features</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Everything you need to <span className="text-gradient">automate support & sales</span></h2>
          <p className="reveal reveal-delay-2 mt-5 text-lg text-neutral-600 dark:text-neutral-400">A complete AI platform that handles conversations end-to-end — from first message to closed sale — across every channel your customers use.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => { const Icon = f.icon; return (
            <div key={f.title} className={`reveal reveal-delay-${(i % 3) + 1} glass-card rounded-3xl p-7 group`}>
              <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}><Icon className={`w-7 h-7 ${f.color}`} /></div>
              <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}
