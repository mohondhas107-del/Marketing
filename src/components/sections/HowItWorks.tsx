import { MessageSquare, Brain, ShoppingCart, BarChart3 } from 'lucide-react';

const steps = [
  { icon: MessageSquare, step: '01', title: 'Customer reaches out', desc: 'A message arrives on WhatsApp, Messenger, website chat, voice, or email — all routed into one unified inbox.' },
  { icon: Brain, step: '02', title: 'AI understands & responds', desc: 'OmniReply AI analyzes intent, checks your product catalog and inventory, and crafts a context-perfect reply in seconds.' },
  { icon: ShoppingCart, step: '03', title: 'Sale closes in conversation', desc: 'AI guides the customer through product selection, answers questions, applies offers, and captures the order — all in chat.' },
  { icon: BarChart3, step: '04', title: 'Track & optimize', desc: 'Every interaction is logged. Monitor performance, identify trends, and continuously improve your AI accuracy.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '20%', left: '-10%' }} /></div>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">How it works</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">From message to sale in <span className="text-gradient">four steps</span></h2>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-300/40 to-transparent -translate-y-1/2" />
          <div className="grid lg:grid-cols-4 gap-8">
            {steps.map((s, i) => { const Icon = s.icon; return (
              <div key={s.step} className={`reveal reveal-delay-${i + 1} relative glass-card rounded-3xl p-8 text-center`}>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow mb-5"><Icon className="w-8 h-8 text-white" /></div>
                <div className="font-display text-5xl font-extrabold text-primary-200 dark:text-primary-900 absolute top-4 right-6">{s.step}</div>
                <h3 className="font-display text-lg font-semibold mb-2 mt-2">{s.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{s.desc}</p>
              </div>
            ); })}
          </div>
        </div>
      </div>
    </section>
  );
}
