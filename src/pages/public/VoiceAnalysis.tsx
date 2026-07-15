import { Link } from 'react-router-dom';
import {
  Mic, Brain, BarChart3, FileText,
  Headphones, TrendingDown, Smile, ArrowRight, AudioLines, Languages, AlertTriangle,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const features = [
  { icon: AudioLines, title: 'Real-time transcription', desc: 'Every call is transcribed live with industry-leading accuracy, even with accents, background noise, or multiple speakers.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: Smile, title: 'Sentiment analysis', desc: 'AI reads emotional cues in tone and word choice, scoring each call positive, neutral, or at-risk — and flagging churn signals.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: Brain, title: 'Call summarization', desc: 'Get a clean, structured summary of every call — key points, action items, and outcomes — without replaying a single minute.', color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: AlertTriangle, title: 'Risk & compliance flagging', desc: 'Automatically detect compliance issues, refund requests, and escalations so supervisors can intervene before problems grow.', color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: Languages, title: '50+ language transcription', desc: 'Transcribe and analyze calls in over fifty languages with native-level accuracy and automatic language detection.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: BarChart3, title: 'Trend analytics', desc: 'Track sentiment trends, call volume, repeat issues, and team performance over time with built-in dashboards.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
];

const useCases = [
  { icon: Headphones, title: 'Customer support teams', desc: 'Surface coaching opportunities, catch at-risk customers early, and shrink after-call wrap-up from minutes to seconds.' },
  { icon: TrendingDown, title: 'Churn prevention', desc: 'AI flags calls with negative sentiment and churn signals in real time, routing them to retention specialists instantly.' },
  { icon: FileText, title: 'Quality assurance', desc: 'Auto-score 100% of calls against your QA rubric instead of sampling 2%. Find training gaps across the whole team.' },
  { icon: Brain, title: 'Sales call intelligence', desc: 'Analyze win/loss patterns, objection handling, and talk-to-listen ratios. Turn top reps’ playbook into AI coaching.' },
];

const stats = [
  { value: '98%', label: 'Transcription accuracy' },
  { value: '50+', label: 'Languages supported' },
  { value: '0min', label: 'Manual wrap-up time' },
  { value: '100%', label: 'Calls auto-scored' },
];

export default function VoiceAnalysis() {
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
                <Mic className="w-4 h-4" /> Voice AI Analysis
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Understand every call with <span className="text-gradient">voice AI</span>
              </h1>
              <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                OmniReply AI transcribes, summarizes, and analyzes every customer call in real time. Catch churn signals, score quality automatically, and turn hours of recordings into actionable insight — without listening to a single one.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-start gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Start free trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">Book a demo</Link>
              </div>
            </div>

            {/* Waveform visual */}
            <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass-strong rounded-4xl p-7 shadow-glass-lg">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-primary-500/10 flex items-center justify-center"><Mic className="w-5 h-5 text-primary-500" /></div>
                    <div><div className="font-semibold text-sm">Live call analysis</div><div className="text-xs text-neutral-500">Call #4821 · 03:42</div></div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-success-500/15 text-success-600 text-xs font-medium flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-success-500 animate-pulse" /> Recording</span>
                </div>
                {/* Waveform */}
                <div className="flex items-center justify-center gap-1 h-24 mb-5">
                  {[40, 65, 80, 50, 90, 70, 35, 85, 60, 45, 75, 95, 55, 40, 70, 85, 50, 30, 60, 80, 45, 65, 90, 50, 35, 70].map((h, i) => (
                    <div key={i} className="w-1.5 rounded-full bg-gradient-to-t from-primary-500 to-accent-500 animate-pulse" style={{ height: `${h}%`, animationDelay: `${i * 0.05}s` }} />
                  ))}
                </div>
                <div className="glass rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Sentiment</span>
                    <span className="font-semibold text-warning-500 flex items-center gap-1.5"><Smile className="w-4 h-4" /> Neutral</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Language</span>
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">Spanish (es-ES)</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Summary</span>
                    <span className="font-semibold text-primary-500">3 action items</span>
                  </div>
                </div>
              </div>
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

        {/* Features */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Voice intelligence, built in</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Six layers of analysis applied to every call, automatically.</p>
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

        {/* Use cases */}
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Where voice AI makes the difference</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From support desks to sales floors — turn call audio into your richest data source.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {useCases.map((u) => { const Icon = u.icon; return (
                <div key={u.title} className="glass-card rounded-3xl p-8 flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center shrink-0"><Icon className="w-7 h-7 text-primary-500" /></div>
                  <div>
                    <h3 className="font-display text-lg font-semibold mb-2">{u.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{u.desc}</p>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Listen to every call — automatically</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Stop sampling 2% of calls. OmniReply AI analyzes 100% and surfaces what matters before it costs you a customer.</p>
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
