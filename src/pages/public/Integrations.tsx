import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plug, Search, Check, ArrowRight, ShoppingBag, Store, Zap as ZapIcon,
  MessageSquare, Table2, CreditCard, Mail, Calendar, Slack, Github,
  Chrome, Database, Webhook, Code2, Filter,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const categories = ['All', 'E-commerce', 'Communication', 'Productivity', 'Payments', 'Developer'];

const integrations = [
  { name: 'Shopify', icon: ShoppingBag, category: 'E-commerce', desc: 'Sync products, orders, and inventory in real time with your Shopify store.', color: 'text-success-500', bg: 'bg-success-500/10', popular: true },
  { name: 'WooCommerce', icon: Store, category: 'E-commerce', desc: 'Connect your WordPress store for live product and order syncing.', color: 'text-primary-500', bg: 'bg-primary-500/10', popular: false },
  { name: 'Zapier', icon: ZapIcon, category: 'Productivity', desc: 'Connect OmniReply to 6,000+ apps with automated Zap workflows.', color: 'text-warning-500', bg: 'bg-warning-500/10', popular: true },
  { name: 'Slack', icon: Slack, category: 'Communication', desc: 'Get instant alerts and handoffs routed to your team Slack channels.', color: 'text-rose-500', bg: 'bg-rose-500/10', popular: true },
  { name: 'Google Sheets', icon: Table2, category: 'Productivity', desc: 'Auto-log conversations, orders, and leads into Google Sheets rows.', color: 'text-success-500', bg: 'bg-success-500/10', popular: false },
  { name: 'Stripe', icon: CreditCard, category: 'Payments', desc: 'Accept payments and manage subscriptions inside any chat channel.', color: 'text-primary-500', bg: 'bg-primary-500/10', popular: true },
  { name: 'Gmail', icon: Mail, category: 'Communication', desc: 'Let OmniReply AI draft and send email replies from your Gmail inbox.', color: 'text-accent-500', bg: 'bg-accent-500/10', popular: false },
  { name: 'Google Calendar', icon: Calendar, category: 'Productivity', desc: 'Let customers book appointments directly through the AI assistant.', color: 'text-primary-500', bg: 'bg-primary-500/10', popular: false },
  { name: 'Make (Integromat)', icon: ZapIcon, category: 'Productivity', desc: 'Build complex visual automations connecting OmniReply to any app.', color: 'text-warning-500', bg: 'bg-warning-500/10', popular: false },
  { name: 'GitHub', icon: Github, category: 'Developer', desc: 'Track issues and trigger AI responses from repository events.', color: 'text-neutral-700 dark:text-neutral-300', bg: 'bg-neutral-500/10', popular: false },
  { name: 'Google Analytics', icon: Filter, category: 'Productivity', desc: 'Send conversation events to GA4 for unified marketing attribution.', color: 'text-warning-500', bg: 'bg-warning-500/10', popular: false },
  { name: 'Chrome Extension', icon: Chrome, category: 'Developer', desc: 'Bring OmniReply AI into any web app or CRM with a browser extension.', color: 'text-accent-500', bg: 'bg-accent-500/10', popular: false },
  { name: 'Airtable', icon: Database, category: 'Productivity', desc: 'Sync contacts and conversation records into Airtable bases automatically.', color: 'text-rose-500', bg: 'bg-rose-500/10', popular: false },
  { name: 'Webhooks', icon: Webhook, category: 'Developer', desc: 'Send and receive real-time event data with custom webhook endpoints.', color: 'text-primary-500', bg: 'bg-primary-500/10', popular: true },
  { name: 'REST API', icon: Code2, category: 'Developer', desc: 'Full programmatic access to conversations, contacts, and AI actions.', color: 'text-success-500', bg: 'bg-success-500/10', popular: true },
  { name: 'BigCommerce', icon: Store, category: 'E-commerce', desc: 'Sync catalog and orders from your BigCommerce storefront.', color: 'text-accent-500', bg: 'bg-accent-500/10', popular: false },
];

export default function Integrations() {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');
  const [connected, setConnected] = useState<string[]>(['Shopify', 'Stripe']);

  const filtered = integrations.filter((i) =>
    (active === 'All' || i.category === active) &&
    i.name.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = (name: string) =>
    setConnected((c) => (c.includes(name) ? c.filter((n) => n !== name) : [...c, name]));

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <Plug className="w-4 h-4" /> Integrations
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Connect OmniReply to <span className="text-gradient">everything you use</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Sync your store, payments, calendars, and productivity tools in a few clicks. Build custom workflows with our API and webhooks.
            </p>
          </div>
        </section>

        {/* Search + filter + grid */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-6">
            {/* Search bar */}
            <div className="max-w-xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search integrations…"
                  className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all"
                />
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${active === c ? 'bg-primary-600 text-white shadow-glow' : 'glass text-neutral-600 dark:text-neutral-300 hover:scale-105'}`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((i) => { const Icon = i.icon; const isConnected = connected.includes(i.name); return (
                <div key={i.name} className="glass-card rounded-3xl p-7 flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl ${i.bg} flex items-center justify-center`}><Icon className={`w-7 h-7 ${i.color}`} /></div>
                    {i.popular && <span className="px-2.5 py-1 rounded-full bg-warning-500/15 text-warning-600 dark:text-warning-400 text-xs font-medium">Popular</span>}
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-1">{i.name}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-5 flex-1">{i.desc}</p>
                  <button
                    onClick={() => toggle(i.name)}
                    className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 ${isConnected ? 'glass text-neutral-700 dark:text-neutral-200' : 'bg-primary-600 hover:bg-primary-700 text-white shadow-glow'}`}
                  >
                    {isConnected ? <><Check className="w-4 h-4 text-success-500" /> Connected</> : <>Connect <ArrowRight className="w-4 h-4" /></>}
                  </button>
                </div>
              ); })}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mx-auto mb-4"><Search className="w-8 h-8 text-neutral-400" /></div>
                <p className="text-neutral-500">No integrations found for "{query}".</p>
              </div>
            )}
          </div>
        </section>

        {/* API CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '-20%', left: '20%' }} /></div>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-medium text-accent-600 dark:text-accent-400 mb-4"><Code2 className="w-3.5 h-3.5" /> For developers</div>
                  <h2 className="font-display text-3xl font-bold tracking-tight mb-4">Don't see your tool? Build it.</h2>
                  <p className="text-neutral-600 dark:text-neutral-400 mb-6 leading-relaxed">Use our REST API and webhooks to connect OmniReply AI to any system — internal tools, custom CRMs, or proprietary platforms.</p>
                  <Link to="/register" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                    Explore the API <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="glass rounded-2xl p-5 font-mono text-xs leading-relaxed overflow-x-auto">
                  <div className="text-neutral-400 mb-1"># Send a message via API</div>
                  <div><span className="text-primary-500">POST</span> /v1/messages</div>
                  <div className="mt-2 text-neutral-500">{'{'}</div>
                  <div className="pl-4"><span className="text-accent-500">"channel"</span>: <span className="text-success-500">"whatsapp"</span>,</div>
                  <div className="pl-4"><span className="text-accent-500">"to"</span>: <span className="text-success-500">"+34600000000"</span>,</div>
                  <div className="pl-4"><span className="text-accent-500">"body"</span>: <span className="text-success-500">"Your order has shipped!"</span></div>
                  <div className="text-neutral-500">{'}'}</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
