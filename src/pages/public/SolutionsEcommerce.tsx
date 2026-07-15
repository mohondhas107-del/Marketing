import { Link } from 'react-router-dom';
import {
  ShoppingBag, ArrowRight, ShoppingCart, PackageSearch, Boxes, BarChart3,
  Zap, Globe, Tags, TrendingDown, Clock, Users, Undo2, Truck, CreditCard, MessageSquare,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const challenges = [
  { icon: Clock, title: 'Slow response times kill sales', desc: 'Shoppers who wait more than 5 minutes for a reply are 80% less likely to buy. Most stores can’t respond that fast at scale.' },
  { icon: TrendingDown, title: 'Cart abandonment runs rampant', desc: '70% of carts are abandoned online. Without a way to re-engage shoppers in-chat, that revenue disappears.' },
  { icon: Users, title: 'Support teams overwhelmed', desc: 'Repetitive questions about stock, sizing, and shipping consume agents — leaving complex issues waiting in the queue.' },
  { icon: Globe, title: 'Global shoppers, language gaps', desc: 'International visitors drop off when they can’t get answers in their language. Hiring multilingual staff isn’t scalable.' },
];

const howItHelps = [
  { icon: Zap, title: 'Instant replies, 24/7', desc: 'AI answers product, stock, and shipping questions in under 2 seconds — day or night, peak season or off.' },
  { icon: ShoppingCart, title: 'In-chat checkout', desc: 'AI guides shoppers through ordering, applies promo codes, and sends payment links without leaving the conversation.' },
  { icon: PackageSearch, title: 'Photo-based product search', desc: 'Customers send a photo; AI finds the matching product in your catalog and shares variants and a buy link.' },
  { icon: Boxes, title: 'Live inventory sync', desc: 'AI checks real-time stock before promising a sale, and can suggest backorders or alternatives when items are out.' },
  { icon: Tags, title: 'Cart recovery automation', desc: 'AI follows up with abandoned-cart shoppers on WhatsApp or Messenger with a personalized nudge and discount.' },
  { icon: Undo2, title: 'Automated returns', desc: 'Customers send a photo of a damaged item; AI verifies the defect and issues a refund or replacement instantly.' },
];

const features = [
  { icon: MessageSquare, title: 'Omnichannel inbox', desc: 'WhatsApp, Messenger, website chat, and email in one place.' },
  { icon: BarChart3, title: 'Revenue attribution', desc: 'See exactly how much revenue AI conversations generate.' },
  { icon: Truck, title: 'Shipping & tracking', desc: 'AI answers "where is my order?" with live tracking data.' },
  { icon: CreditCard, title: 'Stripe & Shopify sync', desc: 'Payments and orders synced with your store in real time.' },
  { icon: Globe, title: '50+ languages', desc: 'Serve global shoppers with native-language replies.' },
  { icon: Tags, title: 'Promo & discount engine', desc: 'AI applies the right code at the right moment to close the sale.' },
];

const stats = [
  { value: '3.2×', label: 'More conversions' },
  { value: '45%', label: 'Less cart abandonment' },
  { value: '70%', label: 'Fewer support tickets' },
  { value: '24/7', label: 'Always selling' },
];

export default function SolutionsEcommerce() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <ShoppingBag className="w-4 h-4" /> E-commerce & Retail
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Turn every chat into a <span className="text-gradient">closed sale</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI handles product questions, checks stock, recovers carts, and processes orders inside the conversation — so your store sells around the clock without growing headcount.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Start free trial <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">Book a demo</Link>
            </div>
          </div>
        </section>

        {/* Stats */}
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

        {/* Challenges */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The e-commerce challenge</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Online stores lose revenue to problems AI can solve today.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {challenges.map((c) => { const Icon = c.icon; return (
                <div key={c.title} className="glass-card rounded-3xl p-7 flex gap-5">
                  <div className="w-12 h-12 rounded-2xl bg-error-500/10 flex items-center justify-center shrink-0"><Icon className="w-6 h-6 text-error-500" /></div>
                  <div><h3 className="font-display text-lg font-semibold mb-1.5">{c.title}</h3><p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{c.desc}</p></div>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* How OmniReply helps */}
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">How OmniReply AI helps</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Six ways AI turns your store into a 24/7 sales engine.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItHelps.map((h) => { const Icon = h.icon; return (
                <div key={h.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-primary-500" /></div>
                  <h3 className="font-display text-lg font-semibold mb-2">{h.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{h.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Platform features for e-commerce</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Everything wired up and ready for your store.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary-500" /></div>
                  <div><h3 className="font-display font-semibold mb-1">{f.title}</h3><p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p></div>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Start selling in chat today</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Connect your Shopify or WooCommerce store in minutes and watch OmniReply AI recover carts and close orders.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Get started free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">View pricing</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
