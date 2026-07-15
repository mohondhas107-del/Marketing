import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlayCircle, ArrowRight, Check, User, Mail, Building2, Phone, MessageSquare,
  Calendar, Clock, Sparkles, ShieldCheck,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const benefits = [
  { icon: Clock, title: '30 minutes, zero fluff', desc: 'A focused walkthrough tailored to your business — not a generic sales pitch.' },
  { icon: Sparkles, title: 'See it live on your channels', desc: 'Watch OmniReply AI handle a real conversation on WhatsApp or your website.' },
  { icon: ShieldCheck, title: 'No commitment, no pressure', desc: 'Get a custom plan recommendation. Decide when you are ready.' },
];

export default function Demo() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
        <Navbar />
        <main className="pt-36 pb-20 flex items-center justify-center px-6">
          <div className="glass-card rounded-4xl p-10 sm:p-14 max-w-lg text-center animate-scale-in">
            <div className="w-16 h-16 rounded-2xl bg-success-500/15 flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8 text-success-500" />
            </div>
            <h2 className="font-display text-2xl font-bold mb-3">Demo request received!</h2>
            <p className="text-neutral-600 dark:text-neutral-400 mb-6">
              Thanks for reaching out. One of our product specialists will email you within one business day to schedule your personalized walkthrough.
            </p>
            <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold transition-all hover:scale-105">
              Back to home <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-12 lg:pt-44 lg:pb-16 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <PlayCircle className="w-4 h-4" /> Live demo
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              See OmniReply AI in <span className="text-gradient">action</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Book a personalized walkthrough and watch OmniReply AI handle real customer conversations on your channels.
            </p>
          </div>
        </section>

        {/* Form + video */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">
            {/* Video placeholder */}
            <div className="lg:sticky lg:top-28">
              <div className="relative rounded-4xl overflow-hidden glass-strong aspect-video flex items-center justify-center group cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-accent-600/20" />
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 rounded-full bg-primary-600 flex items-center justify-center mx-auto mb-4 shadow-glow group-hover:scale-110 transition-transform">
                    <PlayCircle className="w-10 h-10 text-white" />
                  </div>
                  <p className="text-white font-display font-semibold text-lg">Watch a 2-min product tour</p>
                  <p className="text-white/70 text-sm mt-1">No form required to preview</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {benefits.map((b) => { const Icon = b.icon; return (
                  <div key={b.title} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary-500" /></div>
                    <div><h3 className="font-display font-semibold text-sm mb-0.5">{b.title}</h3><p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">{b.desc}</p></div>
                  </div>
                ); })}
              </div>
            </div>

            {/* Form */}
            <div className="glass-card rounded-4xl p-8 sm:p-10">
              <h2 className="font-display text-2xl font-bold mb-1">Request your demo</h2>
              <p className="text-neutral-500 text-sm mb-7">Fill out the form and we'll be in touch within one business day.</p>
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Full name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                      <input required placeholder="Jane Cooper" className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Work email</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                      <input required type="email" placeholder="jane@company.com" className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                    </div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Company</label>
                    <div className="relative">
                      <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                      <input required placeholder="Acme Inc." className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Phone <span className="text-neutral-400">(optional)</span></label>
                    <div className="relative">
                      <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                      <input type="tel" placeholder="+1 555 000 0000" className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">What would you like to see? <span className="text-neutral-400">(optional)</span></label>
                  <div className="relative">
                    <MessageSquare className="absolute left-3.5 top-4 w-4 h-4 text-neutral-400" />
                    <textarea rows={4} placeholder="Tell us about your channels, volume, or specific use cases…" className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all resize-none" />
                  </div>
                </div>
                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-[1.02] active:scale-95">
                  Request demo <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xs text-neutral-500 text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> We respect your privacy. No spam, ever.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
