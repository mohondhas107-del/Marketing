import { Link } from 'react-router-dom';
import {
  MessageSquare, Zap, Globe, ShoppingCart, BarChart3, Shield,
  Bot, Users, Clock, Check, ArrowRight, Send, Languages, PackageSearch,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const steps = [
  { icon: Send, title: 'Connect your Page', desc: 'Link your Facebook Page and Instagram Business account in a few clicks. OmniReply AI starts listening to every incoming DM instantly.' },
  { icon: Bot, title: 'Train on your catalog', desc: 'Import your products, FAQs, and brand voice. The AI learns to answer like your best agent in under ten minutes.' },
  { icon: MessageSquare, title: 'Automate every DM', desc: 'AI replies to Messenger and Instagram messages 24/7 — qualifying leads, sharing products, and booking orders.' },
];

const features = [
  { icon: Zap, title: 'Instant replies under 2 seconds', desc: 'Every DM gets an immediate, helpful answer — no typing indicators that go silent.' },
  { icon: PackageSearch, title: 'Visual product search', desc: 'Customers send a photo from your feed; AI finds the matching product and shares a checkout link.' },
  { icon: ShoppingCart, title: 'In-chat ordering', desc: 'AI captures orders, applies promo codes, and sends payment links — all inside the Messenger thread.' },
  { icon: Languages, title: '50+ languages auto-detected', desc: 'AI replies in the language the customer writes in. Expand globally from one inbox.' },
  { icon: BarChart3, title: 'Unified analytics', desc: 'See response times, conversion, top products, and revenue across Messenger and Instagram DMs.' },
  { icon: Shield, title: 'Meta API compliant', desc: 'Official Messenger and Instagram Messaging API integration with full policy compliance.' },
];

const benefits = [
  { icon: Clock, stat: '24/7', label: 'Round-the-clock coverage', desc: 'Capture every lead, even at 2 AM.' },
  { icon: Users, stat: '65%', label: 'Less agent workload', desc: 'AI handles repetitive questions for you.' },
  { icon: Zap, stat: '<2s', label: 'Average reply time', desc: 'From DM to helpful response.' },
  { icon: Globe, stat: '50+', label: 'Languages spoken', desc: 'Native replies, no translators needed.' },
];

export default function MessengerAI() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-accent-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-accent-600 dark:text-accent-400 mb-6 animate-fade-up">
                <MessageSquare className="w-4 h-4" /> Messenger AI Agent
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Automate every <span className="text-gradient">Messenger & Instagram DM</span>
              </h1>
              <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                OmniReply AI replies to every Facebook Messenger and Instagram DM in under two seconds — turning comments, stories replies, and direct messages into product recommendations and closed orders.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-start gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Start free trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">See it live</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-500 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                {['Meta API compliant', 'Messenger + Instagram', '14-day free trial'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-accent-500" /> {t}</span>
                ))}
              </div>
            </div>

            {/* Chat preview */}
            <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass-strong rounded-4xl p-5 shadow-glass-lg max-w-sm mx-auto">
                <div className="flex items-center gap-3 pb-4 border-b border-neutral-200/50 dark:border-neutral-800/50">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center text-white font-bold">OM</div>
                  <div>
                    <div className="font-semibold text-sm">OmniStore</div>
                    <div className="text-xs text-accent-500 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-accent-500" /> active now</div>
                  </div>
                </div>
                <div className="space-y-3 py-5">
                  <div className="flex justify-start"><div className="glass rounded-2xl rounded-tl-md px-4 py-2.5 text-sm max-w-[80%]">Saw your story — is the ceramic mug still available?</div></div>
                  <div className="flex justify-end"><div className="bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 text-sm max-w-[80%]">Yes! We have 12 in stock, 4 colors. Which one caught your eye? 🎨</div></div>
                  <div className="flex justify-start"><div className="glass rounded-2xl rounded-tl-md px-4 py-2.5 text-sm max-w-[80%]">The sage green one!</div></div>
                  <div className="flex justify-end"><div className="bg-gradient-to-br from-accent-500 to-accent-600 text-white rounded-2xl rounded-tr-md px-4 py-2.5 text-sm max-w-[80%]">Great pick — $24 each. Here is your checkout link with 10% off 🎁</div></div>
                </div>
                <div className="flex items-center gap-2 glass rounded-2xl px-4 py-2.5">
                  <input className="flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400" placeholder="Message OmniStore…" />
                  <Send className="w-5 h-5 text-accent-500" />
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Connect, train, and automate — live in under fifteen minutes.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => { const Icon = s.icon; return (
                <div key={s.title} className="glass-card rounded-3xl p-8 relative">
                  <div className="absolute top-6 right-6 font-display text-5xl font-bold text-accent-500/10">{i + 1}</div>
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center mb-5"><Icon className="w-7 h-7 text-accent-500" /></div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Built for social commerce</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Turn your social DMs into a revenue engine with AI that understands products and people.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-12 h-12 rounded-2xl bg-accent-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"><Icon className="w-6 h-6 text-accent-500" /></div>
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Measurable impact from your very first day live.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b) => { const Icon = b.icon; return (
                <div key={b.label} className="glass-card rounded-3xl p-7 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-accent-500/10 flex items-center justify-center mx-auto mb-4"><Icon className="w-6 h-6 text-accent-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Turn your DMs into revenue</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Connect your Page in minutes and let OmniReply AI convert social conversations into sales, around the clock.</p>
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
