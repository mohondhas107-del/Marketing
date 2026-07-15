import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail, Phone, MapPin, MessageSquare, Send, Check, ArrowRight,
  Building2, User, Clock, Globe, LifeBuoy, Sparkles,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@omnireply.ai', desc: 'We reply within one business day.' },
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-0142', desc: 'Mon–Fri, 9am–6pm PT.' },
  { icon: MapPin, label: 'Office', value: '548 Market St, San Francisco, CA 94104', desc: 'Drop by — coffee is on us.' },
];

const channels = [
  { icon: MessageSquare, label: 'WhatsApp', value: '+1 (415) 555-0199' },
  { icon: Globe, label: 'Website chat', value: 'Bottom-right of this page' },
  { icon: LifeBuoy, label: 'Support portal', value: 'help.omnireply.ai' },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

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
              <MessageSquare className="w-4 h-4" /> Contact
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Let's <span className="text-gradient">talk</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Questions about pricing, features, or a custom setup? Our team is here to help you find the right fit.
            </p>
          </div>
        </section>

        {/* Form + info */}
        <section className="pb-20 lg:pb-28">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-10 items-start">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-4xl p-8 sm:p-10">
                {submitted ? (
                  <div className="text-center py-12 animate-scale-in">
                    <div className="w-16 h-16 rounded-2xl bg-success-500/15 flex items-center justify-center mx-auto mb-5">
                      <Check className="w-8 h-8 text-success-500" />
                    </div>
                    <h2 className="font-display text-2xl font-bold mb-2">Message sent!</h2>
                    <p className="text-neutral-600 dark:text-neutral-400 mb-6">Thanks for reaching out. We’ll get back to you within one business day.</p>
                    <button onClick={() => setSubmitted(false)} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold transition-all hover:scale-105">Send another message</button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-display text-2xl font-bold mb-1">Send us a message</h2>
                    <p className="text-neutral-500 text-sm mb-7">Fill out the form and we’ll be in touch shortly.</p>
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
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Company <span className="text-neutral-400">(optional)</span></label>
                        <div className="relative">
                          <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                          <input placeholder="Acme Inc." className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">How can we help?</label>
                        <div className="relative">
                          <MessageSquare className="absolute left-3.5 top-4 w-4 h-4 text-neutral-400" />
                          <textarea required rows={5} placeholder="Tell us about your business and what you’re looking for…" className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all resize-none" />
                        </div>
                      </div>
                      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-[1.02] active:scale-95">
                        Send message <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2 space-y-6 lg:sticky lg:top-28">
              <div className="glass-card rounded-3xl p-7">
                <h3 className="font-display text-lg font-semibold mb-5">Contact information</h3>
                <div className="space-y-5">
                  {contactInfo.map((c) => { const Icon = c.icon; return (
                    <div key={c.label} className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary-500" /></div>
                      <div>
                        <div className="text-xs text-neutral-500 mb-0.5">{c.label}</div>
                        <div className="font-semibold text-sm">{c.value}</div>
                        <div className="text-xs text-neutral-500 mt-0.5">{c.desc}</div>
                      </div>
                    </div>
                  ); })}
                </div>
              </div>

              <div className="glass-card rounded-3xl p-7">
                <h3 className="font-display text-lg font-semibold mb-5">Other ways to reach us</h3>
                <div className="space-y-4">
                  {channels.map((c) => { const Icon = c.icon; return (
                    <div key={c.label} className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-primary-500" /></div>
                      <div><div className="text-xs text-neutral-500">{c.label}</div><div className="text-sm font-medium">{c.value}</div></div>
                    </div>
                  ); })}
                </div>
              </div>

              <div className="glass-strong rounded-3xl p-7 relative overflow-hidden">
                <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 200, height: 200, top: '-30%', right: '-10%' }} /></div>
                <Sparkles className="w-7 h-7 text-primary-500 mb-3" />
                <h3 className="font-display font-semibold mb-1">Prefer a live walkthrough?</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">Book a 30-minute personalized demo instead.</p>
                <Link to="/demo" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-500 hover:gap-2.5 transition-all">Book a demo <ArrowRight className="w-4 h-4" /></Link>
              </div>

              <div className="glass rounded-2xl p-5 flex items-center gap-3 text-sm text-neutral-500">
                <Clock className="w-5 h-5 text-success-500 shrink-0" />
                <span>Average response time: <strong className="text-neutral-700 dark:text-neutral-200">under 4 hours</strong></span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
