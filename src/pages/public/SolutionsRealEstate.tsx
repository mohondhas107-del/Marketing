import { Link } from 'react-router-dom';
import {
  Home, ArrowRight, Clock, TrendingDown, Users, Building2,
  Zap, CalendarDays, MessageSquare, Globe, KeyRound, MapPin, Camera, Mail, Repeat,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const challenges = [
  { icon: Clock, title: 'Speed-to-lead wins deals', desc: 'The first agent to respond usually gets the client. Most agencies take hours to reply to property inquiries.' },
  { icon: Users, title: 'After-hours inquiries go cold', desc: 'Buyers browsing listings at night message several agents. If you reply in the morning, you’re already too late.' },
  { icon: TrendingDown, title: 'Qualifying takes too long', desc: 'Agents spend hours weeding out unqualified leads from serious buyers before any viewing is scheduled.' },
  { icon: Building2, title: 'Listing questions repeated endlessly', desc: 'Price, square footage, parking, schools — the same questions on every listing drain agent time.' },
];

const howItHelps = [
  { icon: Zap, title: 'Instant lead response', desc: 'AI replies the moment a prospect messages about a listing — day or night — keeping you first in line.' },
  { icon: MessageSquare, title: 'Listing Q&A automation', desc: 'AI answers price, size, amenities, and neighborhood questions instantly, pulling from your listing data.' },
  { icon: CalendarDays, title: 'Viewing scheduling', desc: 'AI shows available viewing slots and books them directly in chat, syncing to your calendar automatically.' },
  { icon: Camera, title: 'Photo-based property match', desc: 'A buyer sends a photo of a style they like; AI finds similar listings in your portfolio to recommend.' },
  { icon: Globe, title: 'Multilingual for foreign buyers', desc: 'AI replies in 50+ languages, so international investors get answers without a translation delay.' },
  { icon: Repeat, title: 'Nurture & follow-up campaigns', desc: 'AI follows up with cold leads automatically, sending new listings that match their criteria over time.' },
];

const features = [
  { icon: MessageSquare, title: 'WhatsApp & web chat capture', desc: 'Catch leads on every channel from one inbox.' },
  { icon: CalendarDays, title: 'Calendar & CRM sync', desc: 'Viewings and leads flow into your CRM automatically.' },
  { icon: MapPin, title: 'Location-aware answers', desc: 'AI shares directions, nearby schools, and transit info.' },
  { icon: KeyRound, title: 'Mortgage & FAQ automation', desc: 'AI handles common financing questions instantly.' },
  { icon: Mail, title: 'Drip campaigns', desc: 'Automated listing updates re-engage dormant buyers.' },
  { icon: Globe, title: '50+ languages', desc: 'Serve international buyers in their native language.' },
];

const stats = [
  { value: '5×', label: 'Faster lead response' },
  { value: '40%', label: 'More viewings booked' },
  { value: '70%', label: 'Less admin time' },
  { value: '24/7', label: 'Inquiry coverage' },
];

export default function SolutionsRealEstate() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-success-500/20" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-success-600 dark:text-success-400 mb-6 animate-fade-up">
              <Home className="w-4 h-4" /> Real Estate
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Be first to every <span className="text-gradient">property lead</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI responds to listing inquiries in seconds, answers property questions, qualifies buyers, and schedules viewings — so you win the deal before competitors even reply.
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The real estate challenge</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">In property, the fastest response usually wins the client.</p>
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Capture, qualify, and schedule — automatically, on every inquiry.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItHelps.map((h) => { const Icon = h.icon; return (
                <div key={h.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-success-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-success-500" /></div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Platform features for real estate</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Tuned for agencies, brokerages, and independent agents.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-success-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-success-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-success-500/20" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Win every listing inquiry</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Respond to property leads in seconds and book more viewings with AI that never sleeps.</p>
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
