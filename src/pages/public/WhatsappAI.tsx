import { Link } from 'react-router-dom';
import {
  MessageCircle, Zap, Globe, ShoppingCart, BarChart3, Shield,
  Bot, Users, Clock, Check, ArrowRight, Smartphone, Languages, PackageSearch,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const steps = [
  { icon: Smartphone, title: 'Connect your number', desc: 'Link your existing WhatsApp Business number in under five minutes. No new phone, no SIM swaps, no downtime.' },
  { icon: Bot, title: 'Train the AI on your business', desc: 'Upload your product catalog, FAQ, and past chats. OmniReply AI learns your tone, policies, and inventory in minutes.' },
  { icon: MessageCircle, title: 'Automate every chat', desc: 'AI replies to customer messages 24/7 — answering questions, recommending products, and closing sales inside WhatsApp.' },
];

const features = [
  { icon: Zap, title: 'Instant replies under 2 seconds', desc: 'Customers never wait. AI responds the moment a message arrives, day or night.' },
  { icon: PackageSearch, title: 'Photo-based product search', desc: 'Customers send a photo; AI identifies the product and shares details, variants, and stock.' },
  { icon: ShoppingCart, title: 'In-chat checkout', desc: 'AI walks customers through ordering, applies discounts, and captures payment — without leaving WhatsApp.' },
  { icon: Languages, title: '50+ languages detected automatically', desc: 'AI replies in the customer language. Serve global markets from a single number.' },
  { icon: BarChart3, title: 'Conversation analytics', desc: 'Track response times, conversion, top products, and CSAT for every WhatsApp thread.' },
  { icon: Shield, title: 'WhatsApp Business API compliant', desc: 'Official API integration with template message approval and end-to-end encryption.' },
];

const benefits = [
  { icon: Clock, stat: '24/7', label: 'Always-on availability', desc: 'Never miss a sale outside business hours.' },
  { icon: Users, stat: '70%', label: 'Less agent workload', desc: 'AI deflects repetitive questions automatically.' },
  { icon: Zap, stat: '<2s', label: 'Average reply time', desc: 'From first message to helpful answer.' },
  { icon: Globe, stat: '50+', label: 'Languages spoken', desc: 'Native replies without hiring translators.' },
];

export default function WhatsappAI() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-success-500/20" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-success-600 dark:text-success-400 mb-6 animate-fade-up">
                <MessageCircle className="w-4 h-4" /> WhatsApp AI Agent
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Turn WhatsApp into your <span className="text-gradient">top sales channel</span>
              </h1>
              <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                OmniReply AI answers every WhatsApp message in under two seconds — recommending products, checking stock, and closing orders inside the chat. Your customers get instant help; you get more sales, 24/7.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-start gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Start free trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">See it live</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-500 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                {['Official WhatsApp API', 'No code required', '14-day free trial'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-success-500" /> {t}</span>
                ))}
              </div>
            </div>

            {/* Chat preview */}
            <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass-strong rounded-4xl p-5 shadow-glass-lg max-w-sm mx-auto">
                <div className="flex items-center gap-3 pb-4 border-b border-neutral-200/50 dark:border-neutral-800/50">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-success-500 to-success-600 flex items-center justify-center text-white font-bold">OM</div>
                  <div>
                    <div className="font-semibold text-sm">OmniStore</div>
                    <div className="text-xs text-success-500 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-success-500" /> online</div>
                  </div>
                </div>
                <div className="space-y-3 py-5">
                  <div className="flex justify-start"><div className="glass rounded-2xl rounded-tl-md px-4 py-2.5 text-sm max-w-[80%]">Hi! Do you have the navy linen blazer in size M?</div></div>
                  <div className="flex justify-end"><div className="bg-primary-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 text-sm max-w-[80%]">Yes! We have 3 in stock at $129. Want me to reserve one for you?</div></div>
                  <div className="flex justify-start"><div className="glass rounded-2xl rounded-tl-md px-4 py-2.5 text-sm max-w-[80%]">Perfect. Can you ship to Madrid?</div></div>
                  <div className="flex justify-end"><div className="bg-primary-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 text-sm max-w-[80%]">Absolutely — free shipping to Madrid, arrives in 2 days. Here is your checkout link 🔗</div></div>
                </div>
                <div className="flex items-center gap-2 glass rounded-2xl px-4 py-2.5">
                  <input className="flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400" placeholder="Type a message…" />
                  <MessageCircle className="w-5 h-5 text-primary-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">How it works</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From zero to automated WhatsApp sales in three simple steps.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => { const Icon = s.icon; return (
                <div key={s.title} className="glass-card rounded-3xl p-8 relative">
                  <div className="absolute top-6 right-6 font-display text-5xl font-bold text-primary-500/10">{i + 1}</div>
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5"><Icon className="w-7 h-7 text-primary-500" /></div>
                  <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Built for WhatsApp commerce</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Everything you need to sell, support, and scale on the world's most-used messenger.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 rounded-2xl bg-success-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Icon className="w-6 h-6 text-success-500" /></div>
                  <h3 className="font-display text-lg font-semibold mb-2">{f.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">What you get</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Real, measurable outcomes from day one.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b) => { const Icon = b.icon; return (
                <div key={b.label} className="glass-card rounded-3xl p-7 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-success-500/10 flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6 text-success-500" /></div>
                  <div className="font-display text-3xl font-bold text-gradient">{b.stat}</div>
                  <div className="font-semibold text-sm mt-1">{b.label}</div>
                  <p className="text-xs text-neutral-500 mt-1.5">{b.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-success-500/20" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Start selling on WhatsApp today</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Connect your number in minutes and let OmniReply AI handle the conversations while you focus on growth.</p>
              <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Get started free <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
