import { Link } from 'react-router-dom';
import {
  Wrench, ArrowRight, Clock, TrendingDown, Users, PhoneCall,
  Zap, CalendarDays, MessageSquare, Bell, ClipboardList, Star, Wallet, FileText, Repeat,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const challenges = [
  { icon: PhoneCall, title: 'Leads slip through the cracks', desc: 'When you’re on a job, you can’t answer the phone. New customers call the next business on the list.' },
  { icon: Clock, title: 'Scheduling is a time sink', desc: 'Back-and-forth texts to find a good slot eat hours every week that could be spent billable.' },
  { icon: Users, title: 'No-shows waste capacity', desc: 'A missed appointment with no reminder costs you the job slot and the revenue — repeatedly.' },
  { icon: TrendingDown, title: 'Repeat business isn’t nurtured', desc: 'Past customers forget to book maintenance. Without follow-ups, you lose the easiest revenue.' },
];

const howItHelps = [
  { icon: Zap, title: 'Instant lead capture, 24/7', desc: 'AI replies the second a lead messages you, qualifies the job, and captures contact details — even on weekends.' },
  { icon: ClipboardList, title: 'Automated lead qualification', desc: 'AI asks the right questions — service type, urgency, location — and scores the lead before you ever respond.' },
  { icon: CalendarDays, title: 'Self-service booking', desc: 'AI shows your real-time availability and lets customers book a slot directly in chat. No phone tag required.' },
  { icon: Bell, title: 'Appointment reminders', desc: 'AI sends automated reminders 24 hours and 1 hour before each job, slashing no-shows dramatically.' },
  { icon: Repeat, title: 'Recurring service follow-ups', desc: 'AI automatically nudges past customers when it’s time for their next service — maintenance, tune-ups, inspections.' },
  { icon: Star, title: 'Review collection', desc: 'After each completed job, AI requests a review on Google or Trustpilot, turning happy customers into social proof.' },
];

const features = [
  { icon: MessageSquare, title: 'WhatsApp & SMS automation', desc: 'Reach customers where they already are.' },
  { icon: CalendarDays, title: 'Calendar sync', desc: 'Bookings sync with Google Calendar or your scheduling tool.' },
  { icon: Wallet, title: 'Deposit & invoice collection', desc: 'AI sends payment links and invoices in chat.' },
  { icon: FileText, title: 'Quote generation', desc: 'AI drafts quotes from your service catalog instantly.' },
  { icon: Bell, title: 'Reminder campaigns', desc: 'Automated reminders cut no-shows by half.' },
  { icon: Repeat, title: 'Win-back automation', desc: 'Re-engage dormant customers with seasonal offers.' },
];

const stats = [
  { value: '2.5×', label: 'More booked jobs' },
  { value: '50%', label: 'Fewer no-shows' },
  { value: '8h', label: 'Saved per week' },
  { value: '24/7', label: 'Lead capture' },
];

export default function SolutionsServiceBusiness() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-accent-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-accent-600 dark:text-accent-400 mb-6 animate-fade-up">
              <Wrench className="w-4 h-4" /> Service Businesses
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Book more jobs, <span className="text-gradient">never miss a lead</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI captures every inbound lead, qualifies the job, schedules the appointment, and sends reminders — so your calendar stays full while you focus on the work.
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The service business challenge</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Time on the tools means time away from the phone — and lost jobs.</p>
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From first message to confirmed booking — on autopilot.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItHelps.map((h) => { const Icon = h.icon; return (
                <div key={h.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-accent-500" /></div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Platform features for service businesses</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Built for plumbers, electricians, cleaners, landscapers, and more.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-accent-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Keep your calendar full</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Let OmniReply AI capture leads and book jobs while you're on the tools. Set it up in minutes.</p>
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
