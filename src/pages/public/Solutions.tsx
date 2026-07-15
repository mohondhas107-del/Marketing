import { Link } from 'react-router-dom';
import {
  Target, ArrowRight, ShoppingBag, UtensilsCrossed, Wrench, Home, GraduationCap,
  Check, TrendingUp, Clock, Users, Globe,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const solutions = [
  { slug: 'ecommerce', icon: ShoppingBag, title: 'E-commerce & Retail', desc: 'Automate product questions, drive in-chat checkout, and cut cart abandonment with always-on AI sales agents.', color: 'text-primary-500', bg: 'bg-primary-500/10', points: ['In-chat checkout', 'Live inventory sync', 'Cart recovery'] },
  { slug: 'restaurant', icon: UtensilsCrossed, title: 'Restaurants & Food Service', desc: 'Take reservations, answer menu questions, and process takeout orders across WhatsApp and Messenger — 24/7.', color: 'text-warning-500', bg: 'bg-warning-500/10', points: ['Table reservations', 'Menu Q&A', 'Takeout orders'] },
  { slug: 'service-business', icon: Wrench, title: 'Service Businesses', desc: 'Qualify leads, schedule appointments, and send reminders automatically so no booking slips through the cracks.', color: 'text-accent-500', bg: 'bg-accent-500/10', points: ['Lead qualification', 'Appointment booking', 'Reminder automation'] },
  { slug: 'real-estate', icon: Home, title: 'Real Estate', desc: 'Capture and qualify property leads, schedule viewings, and answer listing questions the moment a prospect reaches out.', color: 'text-success-500', bg: 'bg-success-500/10', points: ['Listing Q&A', 'Viewing scheduling', 'Lead capture'] },
  { slug: 'education', icon: GraduationCap, title: 'Education & Training', desc: 'Answer student and parent inquiries, automate enrollment, and send course reminders across every channel.', color: 'text-rose-500', bg: 'bg-rose-500/10', points: ['Enrollment automation', 'Course Q&A', 'Parent communication'] },
];

const stats = [
  { icon: TrendingUp, value: '3.2×', label: 'Average conversion lift' },
  { icon: Clock, value: '60%', label: 'Less response time' },
  { icon: Users, value: '70%', label: 'Fewer repetitive tickets' },
  { icon: Globe, value: '50+', label: 'Languages covered' },
];

export default function Solutions() {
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
              <Target className="w-4 h-4" /> Solutions
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Built for <span className="text-gradient">your industry</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI adapts to how your business actually works. Explore tailored solutions for the channels, workflows, and customer journeys that matter to you.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="glass-card rounded-3xl p-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((s) => { const Icon = s.icon; return (
                <div key={s.label} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-3"><Icon className="w-6 h-6 text-primary-500" /></div>
                  <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
                  <div className="text-sm text-neutral-500 mt-1">{s.label}</div>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Solutions grid */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Find your solution</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Each solution comes with pre-built workflows, templates, and channel presets.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {solutions.map((s) => { const Icon = s.icon; return (
                <Link key={s.slug} to={`/solutions/${s.slug}`} className="glass-card rounded-3xl p-8 group hover:-translate-y-1 transition-transform block">
                  <div className={`w-14 h-14 rounded-2xl ${s.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}><Icon className={`w-7 h-7 ${s.color}`} /></div>
                  <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-5">{s.desc}</p>
                  <ul className="space-y-2 mb-6">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><Check className="w-4 h-4 text-success-500" /> {p}</li>
                    ))}
                  </ul>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-500 group-hover:gap-2.5 transition-all">Explore solution <ArrowRight className="w-4 h-4" /></span>
                </Link>
              ); })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Don't see your industry?</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">OmniReply AI is fully customizable. Book a demo and we’ll map your workflows together — no matter how niche your business.</p>
              <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Book a demo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
