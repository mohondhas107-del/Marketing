import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, LifeBuoy, BookOpen, CreditCard, Settings, Bot, BarChart3,
  Plug, ShieldCheck, ArrowRight, ChevronRight, TrendingUp, MessageSquare,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const categories = [
  { icon: Bot, title: 'Getting started', desc: 'Set up your account, connect channels, and train your AI.', count: 24, color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Settings, title: 'Account & settings', desc: 'Manage your profile, team members, and preferences.', count: 18, color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: CreditCard, title: 'Billing & plans', desc: 'Understand invoices, upgrade plans, and manage payment.', count: 15, color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: BarChart3, title: 'Analytics & reports', desc: 'Track performance, export data, and build dashboards.', count: 12, color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: Plug, title: 'Integrations', desc: 'Connect Shopify, Stripe, Zapier, and 6,000+ apps.', count: 31, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: ShieldCheck, title: 'Security & privacy', desc: 'Learn how we protect your data and stay compliant.', count: 9, color: 'text-primary-500', bg: 'bg-primary-500/10' },
];

const popular = [
  { title: 'How to connect your WhatsApp Business number', category: 'Getting started', views: '12.4k' },
  { title: 'Training your AI on products and FAQs', category: 'Getting started', views: '9.8k' },
  { title: 'Understanding conversation billing', category: 'Billing & plans', views: '8.1k' },
  { title: 'Setting up in-chat checkout with Stripe', category: 'Integrations', views: '7.6k' },
  { title: 'Creating custom workflows with the builder', category: 'Getting started', views: '6.9k' },
  { title: 'Exporting analytics data to CSV', category: 'Analytics & reports', views: '5.2k' },
];

export default function Help() {
  const [query, setQuery] = useState('');
  const filtered = popular.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero / search */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <LifeBuoy className="w-4 h-4" /> Help Center
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              How can we <span className="text-gradient">help you?</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Search our knowledge base or browse by category.
            </p>
            <div className="mt-8 relative animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles, e.g. 'connect WhatsApp'…"
                className="w-full pl-14 pr-5 py-4 rounded-2xl glass-strong text-base focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-neutral-500">
              <span>Popular:</span>
              {['WhatsApp setup', 'Billing', 'Integrations'].map((t) => (
                <button key={t} onClick={() => setQuery(t)} className="px-3 py-1 rounded-lg glass hover:text-primary-500 transition-colors">{t}</button>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-2xl font-bold mb-8">Browse by category</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((c) => { const Icon = c.icon; return (
                <div key={c.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform cursor-pointer">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl ${c.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}><Icon className={`w-7 h-7 ${c.color}`} /></div>
                    <span className="text-xs text-neutral-500 glass px-2.5 py-1 rounded-full">{c.count} articles</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-1.5">{c.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4">{c.desc}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary-500 group-hover:gap-2 transition-all">Browse articles <ChevronRight className="w-4 h-4" /></span>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Popular articles */}
        <section className="py-16 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="w-5 h-5 text-primary-500" />
              <h2 className="font-display text-2xl font-bold">Popular articles</h2>
            </div>
            <div className="glass-card rounded-3xl divide-y divide-neutral-200/50 dark:divide-neutral-800/50">
              {filtered.map((a) => (
                <div key={a.title} className="flex items-center justify-between p-5 hover:bg-primary-500/5 transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><BookOpen className="w-5 h-5 text-primary-500" /></div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm truncate group-hover:text-primary-500 transition-colors">{a.title}</h3>
                      <p className="text-xs text-neutral-500 mt-0.5">{a.category} · {a.views} views</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-primary-500 group-hover:translate-x-1 transition-all shrink-0" />
                </div>
              ))}
              {filtered.length === 0 && <div className="p-10 text-center text-neutral-500">No articles match "{query}".</div>}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <MessageSquare className="w-10 h-10 text-primary-500 mx-auto mb-4" />
              <h2 className="font-display text-3xl font-bold tracking-tight mb-3">Can't find what you need?</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Our support team is here to help. Reach out and we’ll get back to you within one business day.</p>
              <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Contact support <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
