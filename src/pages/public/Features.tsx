import { Link } from 'react-router-dom';
import {
  Brain, PackageSearch, Boxes, ShoppingCart, BarChart3, Zap,
  Globe, Shield, Workflow, MessageSquare, Mic, Image, ArrowRight, Check,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const features = [
  { icon: Brain, title: 'AI Reply Engine', desc: 'Context-aware responses trained on your products, policies, and past conversations. Replies land in under 2 seconds with 99.2% accuracy — no scripts, no canned answers.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: PackageSearch, title: 'Product Recognition', desc: 'Customers send a photo of any item; AI identifies the exact product, suggests matching variants, and answers detailed spec questions instantly.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Boxes, title: 'Live Inventory Lookup', desc: 'Real-time stock checks across every warehouse and storefront. AI only promises what is actually available and can suggest backorder options.', color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: ShoppingCart, title: 'Sales Automation', desc: 'AI guides customers through checkout, applies promo codes, captures orders, processes payments, and sends follow-ups — entirely inside the chat thread.', color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: BarChart3, title: 'Analytics Dashboard', desc: 'Track response times, conversion rates, top products, CSAT scores, and revenue attributed to AI — across every channel in one unified view.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: Zap, title: 'Instant Human Handoff', desc: 'When AI detects complexity or frustration, it seamlessly escalates to a human agent with full conversation context — zero customer repetition.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Globe, title: '50+ Language Support', desc: 'AI detects the customer language and replies natively in 50+ languages. Serve global markets without hiring multilingual support staff.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Shield, title: 'Enterprise Security', desc: 'End-to-end encryption, SOC 2 Type II compliance, GDPR alignment, and granular role-based access controls keep every conversation protected.', color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: Workflow, title: 'Visual Workflow Builder', desc: 'Design custom AI routing with a drag-and-drop canvas. Branch by intent, tag conversations, and escalate visually — no code required.', color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: MessageSquare, title: 'Unified Omnichannel Inbox', desc: 'WhatsApp, Messenger, website chat, email, and voice in one inbox. AI responds on every channel while your team supervises from one screen.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Mic, title: 'Voice AI Analysis', desc: 'AI transcribes, analyzes sentiment, and summarizes voice calls in real time. Flag at-risk accounts and surface coaching opportunities automatically.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Image, title: 'Image Recognition', desc: 'Customers upload a photo of a defect, a damaged package, or a competitor product. AI classifies the image and triggers the right workflow.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
];

const stats = [
  { value: '10M+', label: 'Messages automated' },
  { value: '99.2%', label: 'Reply accuracy' },
  { value: '50+', label: 'Languages supported' },
  { value: '24/7', label: 'Always available' },
];

export default function Features() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '10%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <Zap className="w-4 h-4" /> Platform features
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Powerful features to <span className="text-gradient">automate every conversation</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              One platform that understands your products, speaks your customers' language, and closes sales across every channel — voice, text, and image.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Start free trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">
                Book a demo
              </Link>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass-card rounded-3xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display text-3xl sm:text-4xl font-bold text-gradient">{s.value}</div>
                  <div className="text-sm text-neutral-500 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Everything in the box</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Twelve core capabilities that work together as one intelligent system.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f, i) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform duration-300" style={{ animationDelay: `${(i % 3) * 0.1}s` }}>
                  <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-7 h-7 ${f.color}`} />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Ready to put it all to work?</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Start a 14-day free trial. Connect a channel in minutes and watch OmniReply AI handle your first conversations.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Get started free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">View pricing</Link>
              </div>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-500">
                {['No credit card required', 'Cancel anytime', '14-day free trial'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-success-500" /> {t}</span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
