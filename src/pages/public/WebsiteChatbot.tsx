import { Link } from 'react-router-dom';
import {
  Globe, Zap, Palette, Code2, Shield,
  Bot, Check, ArrowRight, MessageSquare, Sliders, MousePointerClick, Wand2,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const features = [
  { icon: Zap, title: 'Instant deployment', desc: 'Paste one script tag and your AI chatbot is live on your site in under five minutes. No developer required.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Palette, title: 'Full visual customization', desc: 'Match your brand with custom colors, fonts, widget position, welcome message, and avatar — all from a no-code editor.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Bot, title: 'Trained on your content', desc: 'Point OmniReply AI at your help center, product pages, and FAQs. It learns your answers and stays in sync as content changes.', color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: Sliders, title: 'Proactive triggers', desc: 'Set rules to pop the widget based on time on page, scroll depth, exit intent, or URL — engaging visitors at the right moment.', color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: Code2, title: 'Developer API & webhooks', desc: 'For advanced teams: customize behavior with a full JavaScript API, webhooks, and custom data passthrough to your backend.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: Shield, title: 'Privacy & GDPR compliant', desc: 'Consent banners, data residency options, and automatic PII redaction keep your widget compliant out of the box.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
];

const customization = [
  { icon: Palette, title: 'Brand colors & fonts', desc: 'Pick exact hex codes, upload your logo, and choose from display fonts. The widget inherits your identity perfectly.' },
  { icon: MousePointerClick, title: 'Widget position & shape', desc: 'Choose bottom-right, bottom-left, or inline embed. Rounded, square, pill — every corner is yours to control.' },
  { icon: MessageSquare, title: 'Custom welcome flow', desc: 'Craft a multi-step welcome message, quick-reply buttons, and a pre-chat form to capture leads before the first AI reply.' },
  { icon: Wand2, title: 'Tone & personality', desc: 'Set the AI voice — friendly, formal, witty, or concise — and it adapts its replies to match your brand personality.' },
];

export default function WebsiteChatbot() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
                <Globe className="w-4 h-4" /> Website Chatbot
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                An AI chatbot that lives on <span className="text-gradient">your website</span>
              </h1>
              <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                Deploy a fully customizable AI widget on your site in five minutes. It answers visitor questions, captures leads, and routes complex chats to your team — all in your brand's look and voice.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-start gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Start free trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">See a live demo</Link>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-neutral-500 animate-fade-up" style={{ animationDelay: '0.4s' }}>
                {['One-line install', 'No code required', '14-day free trial'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5"><Check className="w-4 h-4 text-primary-500" /> {t}</span>
                ))}
              </div>
            </div>

            {/* Widget preview - mock browser */}
            <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass-strong rounded-4xl p-3 shadow-glass-lg">
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-3 py-2">
                  <div className="w-3 h-3 rounded-full bg-error-400" />
                  <div className="w-3 h-3 rounded-full bg-warning-400" />
                  <div className="w-3 h-3 rounded-full bg-success-400" />
                  <div className="flex-1 ml-3 glass rounded-lg px-3 py-1 text-xs text-neutral-500">yourstore.com</div>
                </div>
                {/* Page mock */}
                <div className="rounded-2xl bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 p-6 min-h-[300px] relative">
                  <div className="h-3 w-1/3 bg-neutral-300 dark:bg-neutral-700 rounded mb-3" />
                  <div className="h-2 w-2/3 bg-neutral-200 dark:bg-neutral-700/60 rounded mb-2" />
                  <div className="h-2 w-1/2 bg-neutral-200 dark:bg-neutral-700/60 rounded mb-6" />
                  <div className="grid grid-cols-3 gap-3">
                    {[0, 1, 2].map((i) => <div key={i} className="aspect-square rounded-xl bg-neutral-200 dark:bg-neutral-700/50" />)}
                  </div>
                  {/* Chat widget */}
                  <div className="absolute bottom-4 right-4 w-60 glass-strong rounded-2xl p-3 shadow-glass-lg">
                    <div className="flex items-center gap-2 pb-2.5 border-b border-neutral-200/50 dark:border-neutral-800/50">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center"><Bot className="w-4 h-4 text-white" /></div>
                      <div className="text-xs"><div className="font-semibold">OmniStore Assistant</div><div className="text-success-500 text-[10px]">● online</div></div>
                    </div>
                    <div className="py-2.5 space-y-2">
                      <div className="glass rounded-xl rounded-tl-sm px-3 py-2 text-[11px] max-w-[85%]">Hi! How can I help you today?</div>
                      <div className="bg-primary-600 text-white rounded-xl rounded-tr-sm px-3 py-2 text-[11px] max-w-[85%] ml-auto">Do you ship internationally?</div>
                      <div className="glass rounded-xl rounded-tl-sm px-3 py-2 text-[11px] max-w-[85%]">Yes! We ship to 80+ countries with tracked delivery 🌍</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Everything a great website chatbot needs</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From instant setup to deep customization — built for marketing and support teams alike.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className={`w-14 h-14 rounded-2xl ${f.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}><Icon className={`w-7 h-7 ${f.color}`} /></div>
                  <h3 className="font-display text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Customization */}
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Make it unmistakably yours</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">A no-code editor gives you total control over how the widget looks, sounds, and behaves.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {customization.map((c) => { const Icon = c.icon; return (
                <div key={c.title} className="glass-card rounded-3xl p-8 flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center shrink-0"><Icon className="w-7 h-7 text-primary-500" /></div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">{c.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{c.desc}</p>
                  </div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Add an AI chatbot to your site today</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">One script tag, five minutes, zero developers. Watch your visitors get instant answers and your inbox get lighter.</p>
              <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                Get started free <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
