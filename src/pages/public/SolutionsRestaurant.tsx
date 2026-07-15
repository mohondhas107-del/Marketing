import { Link } from 'react-router-dom';
import {
  UtensilsCrossed, ArrowRight, Clock, TrendingDown, Users, PhoneCall,
  Zap, CalendarDays, MessageSquare, Globe, BookOpen, ShoppingBag, Bell, ChefHat, Truck,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const challenges = [
  { icon: PhoneCall, title: 'Missed calls = missed revenue', desc: 'During the dinner rush, every unanswered call is a lost reservation or takeout order that goes to a competitor.' },
  { icon: TrendingDown, title: 'No-shows eat into margins', desc: 'Reservations that don’t show up leave empty tables. Without automated reminders, no-show rates stay high.' },
  { icon: Users, title: 'Front-of-house stretched thin', desc: 'Staff juggle in-person guests, phone orders, and chat inquiries all at once — something always slips.' },
  { icon: Clock, title: 'After-hours inquiries go cold', desc: 'Diners asking about menus or hours after you close never get a reply, and often book elsewhere by morning.' },
];

const howItHelps = [
  { icon: Zap, title: 'Instant replies, 24/7', desc: 'AI answers menu, hours, and location questions instantly — even at 2 AM — so no hungry customer waits.' },
  { icon: CalendarDays, title: 'Automated reservations', desc: 'AI books tables directly in WhatsApp or Messenger, checks availability in real time, and confirms the booking.' },
  { icon: ShoppingBag, title: 'Takeout & delivery orders', desc: 'AI takes full orders in chat, confirms pickup times, and routes delivery details to your kitchen system.' },
  { icon: Bell, title: 'Reservation reminders', desc: 'AI sends automated reminders 24 hours before a booking, cutting no-shows by up to 60%.' },
  { icon: BookOpen, title: 'Menu Q&A with photos', desc: 'Diners ask about allergens or send a photo of a dish; AI answers ingredients, calories, and recommendations.' },
  { icon: Globe, title: 'Tourist-friendly, multilingual', desc: 'AI replies in 50+ languages, so international visitors can book and order without a language barrier.' },
];

const features = [
  { icon: MessageSquare, title: 'WhatsApp & Messenger ordering', desc: 'Take orders on the channels diners already use daily.' },
  { icon: CalendarDays, title: 'Booking calendar sync', desc: 'Reservations sync with your existing reservation system.' },
  { icon: ChefHat, title: 'Daily specials automation', desc: 'Broadcast today’s specials to your subscriber list in one click.' },
  { icon: Truck, title: 'Delivery integration', desc: 'Route delivery orders to your POS or delivery partner.' },
  { icon: Bell, title: 'Reminder campaigns', desc: 'Automated SMS and chat reminders slash no-show rates.' },
  { icon: Globe, title: 'Multilingual menu', desc: 'AI translates and explains your menu in 50+ languages.' },
];

const stats = [
  { value: '40%', label: 'Fewer no-shows' },
  { value: '24/7', label: 'Ordering available' },
  { value: '0', label: 'Missed calls' },
  { value: '50+', label: 'Languages served' },
];

export default function SolutionsRestaurant() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-warning-500/20" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-warning-600 dark:text-warning-400 mb-6 animate-fade-up">
              <UtensilsCrossed className="w-4 h-4" /> Restaurants & Food Service
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Take reservations & orders <span className="text-gradient">around the clock</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI answers menu questions, books tables, and takes takeout orders across WhatsApp and Messenger — so you never miss a hungry customer, even during the rush or after hours.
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The restaurant challenge</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Every missed interaction is revenue walking out the door.</p>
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From first inquiry to confirmed booking — fully automated.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItHelps.map((h) => { const Icon = h.icon; return (
                <div key={h.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-warning-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-warning-500" /></div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Platform features for restaurants</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Everything tuned for the way restaurants run.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-warning-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-warning-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-warning-500/20" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Never miss a reservation again</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Let OmniReply AI take bookings and orders 24/7 while your team focuses on the dining room.</p>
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
