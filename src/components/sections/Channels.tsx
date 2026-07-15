import { MessageCircle, Send, Mic, Image as ImageIcon, Globe, Mail, Phone } from 'lucide-react';

const channels = [
  { icon: MessageCircle, name: 'WhatsApp', desc: 'Business API integration with rich media support', color: 'from-emerald-400 to-emerald-600' },
  { icon: Send, name: 'Messenger', desc: 'Facebook & Instagram Messenger unified', color: 'from-sky-400 to-sky-600' },
  { icon: Mic, name: 'Voice', desc: 'Speech-to-text AI handles voice messages & calls', color: 'from-rose-400 to-rose-600' },
  { icon: ImageIcon, name: 'Image AI', desc: 'Visual product recognition from customer photos', color: 'from-amber-400 to-amber-600' },
  { icon: Globe, name: 'Website Chat', desc: 'Embeddable live chat widget with AI first-response', color: 'from-primary-400 to-primary-600' },
  { icon: Mail, name: 'Email', desc: 'AI-drafted email replies with human review queue', color: 'from-accent-400 to-accent-600' },
  { icon: Phone, name: 'SMS / Voice Call', desc: 'Text and automated voice call support', color: 'from-violet-400 to-violet-600' },
  { icon: MessageCircle, name: 'Telegram', desc: 'Bot integration for Telegram channels', color: 'from-blue-400 to-blue-600' },
];

export default function Channels() {
  return (
    <section id="channels" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">Channels</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">One inbox for <span className="text-gradient">every platform</span></h2>
          <p className="reveal reveal-delay-2 mt-5 text-lg text-neutral-600 dark:text-neutral-400">Connect all your customer channels in minutes. OmniReply AI responds consistently across every touchpoint.</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {channels.map((ch, i) => { const Icon = ch.icon; return (
            <div key={ch.name + i} className={`reveal reveal-delay-${(i % 4) + 1} glass-card rounded-3xl p-6 text-center group`}>
              <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${ch.color} flex items-center justify-center shadow-lg mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform`}><Icon className="w-7 h-7 text-white" /></div>
              <h3 className="font-display font-semibold text-base mb-1">{ch.name}</h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{ch.desc}</p>
            </div>
          ); })}
        </div>
      </div>
    </section>
  );
}
