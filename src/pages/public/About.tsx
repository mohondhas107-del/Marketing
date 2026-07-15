import { Link } from 'react-router-dom';
import {
  Rocket, Target, Heart, Shield, Globe, Zap, ArrowRight,
  Users, Award, TrendingUp, Building2, Lightbulb, HandHeart, Sparkles,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const story = [
  'OmniReply AI started in a cramped apartment in Lisbon in 2023, when our founders — two e-commerce operators and an ML engineer — kept losing sales to a problem every small business knows: they could not answer customer messages fast enough. During the day they were packing orders. At night they were typing replies until 2 AM, and still missing the customers who messaged at 3.',
  'The first version of OmniReply was a simple WhatsApp bot that answered stock questions for their own store. It recovered so many abandoned carts that neighboring merchants started asking to use it. Within six months, the bot was handling conversations for fifty stores across three countries.',
  'Today, OmniReply AI automates over ten million messages a month across WhatsApp, Messenger, website chat, email, and voice for thousands of businesses worldwide. But the mission has not changed: make world-class customer experience accessible to every business, not just the ones that can afford a 200-person support team.',
];

const stats = [
  { icon: Users, value: '5,000+', label: 'Businesses served' },
  { icon: TrendingUp, value: '10M+', label: 'Messages automated' },
  { icon: Globe, value: '40+', label: 'Countries' },
  { icon: Award, value: '99.2%', label: 'AI accuracy' },
];

const values = [
  { icon: Heart, title: 'Customer obsession', desc: 'Every feature starts with a real customer problem. We build what helps businesses sell and support better — not what looks good in a press release.' },
  { icon: Shield, title: 'Trust & privacy', desc: 'Customer data is a responsibility, not a resource. Encryption, compliance, and transparency are baked into everything we ship.' },
  { icon: Zap, title: 'Bias for speed', desc: 'We ship fast, learn faster, and iterate in hours not quarters. Speed is a feature — for our product and our team.' },
  { icon: Lightbulb, title: 'Curiosity over ego', desc: 'We hire people who would rather be right than be proven right. The best idea wins, no matter where it comes from.' },
  { icon: HandHeart, title: 'Accessible by default', desc: 'Enterprise-grade AI should not require an enterprise budget. We democratize capabilities that were once reserved for the few.' },
  { icon: Globe, title: 'Global from day one', desc: 'We build for the world, not one market. 50+ languages, multi-region infrastructure, and customers on every continent.' },
];

const team = [
  { name: 'Elena Marchetti', role: 'Co-founder & CEO', initials: 'EM', bio: 'Former DTC brand operator. Built and scaled two e-commerce stores to seven figures before starting OmniReply.' },
  { name: 'Rafael Costa', role: 'Co-founder & CTO', initials: 'RC', bio: 'ML engineer turned founder. Previously built conversational AI systems at a leading European telecom.' },
  { name: 'Priya Nair', role: 'VP Product', initials: 'PN', bio: 'Ten years in SaaS product leadership. Obsessed with turning complex AI into tools anyone can use.' },
  { name: 'Marcus Reyes', role: 'VP Engineering', initials: 'MR', bio: 'Scaled messaging infrastructure to billions of events. Ex-fintech and adtech platform architect.' },
  { name: 'Aisha Bello', role: 'Head of Customer Success', initials: 'AB', bio: 'Helps businesses get live and growing in days, not months. Has onboarded over 1,000 OmniReply customers.' },
  { name: 'Tom Becker', role: 'Head of Sales', initials: 'TB', bio: 'Builds relationships with growing brands and enterprises across EMEA and North America.' },
];

export default function About() {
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
              <Building2 className="w-4 h-4" /> About us
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              We make great customer experience <span className="text-gradient">accessible to all</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI is on a mission to give every business — from solo founders to global brands — the power to answer every customer, on every channel, instantly.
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

        {/* Story */}
        <section className="py-20 lg:py-28">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-4"><Rocket className="w-4 h-4" /> Our story</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">From a Lisbon apartment to 40 countries</h2>
            </div>
            <div className="space-y-6">
              {story.map((p, i) => (
                <p key={i} className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-lg">{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <Target className="w-10 h-10 text-primary-500 mx-auto mb-5" />
              <h2 className="font-display text-3xl font-bold tracking-tight mb-4">Our mission</h2>
              <p className="text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                To ensure no business ever loses a customer because they could not respond in time — and no customer ever feels ignored by a brand they love.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-4"><Heart className="w-4 h-4" /> Our values</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">What we believe in</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Six principles that guide how we build, hire, and serve our customers.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => { const Icon = v.icon; return (
                <div key={v.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-primary-500" /></div>
                  <h3 className="font-display text-lg font-semibold mb-2">{v.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ); })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-4"><Users className="w-4 h-4" /> Our team</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The people behind OmniReply</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Operators, engineers, and designers united by one belief: AI should work for everyone.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((m) => (
                <div key={m.name} className="glass-card rounded-3xl p-7 text-center group hover:-translate-y-1 transition-transform">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform shadow-glow">{m.initials}</div>
                  <h3 className="font-display text-lg font-semibold">{m.name}</h3>
                  <p className="text-sm text-primary-500 font-medium mb-3">{m.role}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{m.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <Sparkles className="w-10 h-10 text-primary-500 mx-auto mb-4" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Join us on the mission</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Whether you're a customer or a future teammate, we’d love to hear from you.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Get started free <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">Contact us</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
