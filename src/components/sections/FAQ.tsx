import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How does OmniReply AI learn about my products?', a: 'You upload your product catalog (CSV, API, or manual entry). The AI trains on your product names, descriptions, prices, and specifications. It also learns from past customer conversations to improve accuracy over time.' },
  { q: 'Can the AI handle complex or sensitive conversations?', a: 'Yes. OmniReply AI detects when a conversation requires human judgment — complaints, refunds, nuanced questions — and seamlessly hands off to a human agent with full context. You set the escalation rules.' },
  { q: 'Which channels are supported?', a: 'WhatsApp Business API, Facebook Messenger, Instagram DMs, website live chat, voice messages, SMS, email, and Telegram. New channels are added regularly based on customer demand.' },
  { q: 'How accurate is the AI image recognition?', a: 'Our visual recognition model achieves 99.2% accuracy on product identification when trained on your catalog. It handles variations in lighting, angle, and partial views.' },
  { q: 'Is my customer data secure?', a: 'All data is encrypted in transit and at rest. We are SOC 2 Type II compliant, offer SSO on Enterprise plans, and never share your data with third parties. You own your data and can export it anytime.' },
  { q: 'What happens if I exceed my conversation limit?', a: 'You will be notified when you reach 80% of your limit. Additional conversations are billed at $0.05 each on Starter and Growth plans. Enterprise plans include unlimited conversations.' },
  { q: 'Can I customize the AI personality and tone?', a: 'Absolutely. You can define your brand voice, tone, greeting messages, do-not-say rules, and custom responses for specific scenarios — all through the dashboard without any code.' },
  { q: 'How long does setup take?', a: 'Most businesses are live within 1-2 hours. Connect your channels, upload your product catalog, set your AI preferences, and you are ready. Our team assists with onboarding on Growth and Enterprise plans.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">FAQ</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Frequently asked <span className="text-gradient">questions</span></h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className={`reveal reveal-delay-${Math.min(i + 1, 5)} glass-card rounded-2xl overflow-hidden`}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
                <span className="font-display font-semibold text-base">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-primary-500 shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid transition-all duration-400 ease-out ${open === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden"><p className="px-5 pb-5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{f.a}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
