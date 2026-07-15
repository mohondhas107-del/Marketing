import { Link } from 'react-router-dom';
import {
  GraduationCap, ArrowRight, Clock, TrendingDown, Users, BookOpen,
  Zap, CalendarDays, MessageSquare, Globe, Bell, ClipboardList, FileText, Repeat, PhoneCall,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const challenges = [
  { icon: Users, title: 'Overwhelmed admissions teams', desc: 'During enrollment season, admissions desks drown in repetitive questions about programs, fees, and deadlines.' },
  { icon: PhoneCall, title: 'After-hours inquiries go unanswered', desc: 'Working parents ask questions in the evening. Schools that reply the next day lose interested families.' },
  { icon: Clock, title: 'Reminders are manual and inconsistent', desc: 'Staff individually text or email parents about deadlines, events, and fees — it’s slow and error-prone.' },
  { icon: TrendingDown, title: 'Enrollment drops without follow-up', desc: 'Interested applicants who don’t get a timely nudge often enroll elsewhere. Manual follow-ups don’t scale.' },
];

const howItHelps = [
  { icon: Zap, title: 'Instant inquiry responses', desc: 'AI answers questions about programs, tuition, deadlines, and requirements instantly — 24/7, in any language.' },
  { icon: ClipboardList, title: 'Automated enrollment qualification', desc: 'AI collects applicant details, checks eligibility, and routes qualified leads to your admissions team.' },
  { icon: CalendarDays, title: 'Open-house & interview booking', desc: 'Prospective students and parents book campus visits and interviews directly in chat, synced to your calendar.' },
  { icon: Bell, title: 'Parent & student reminders', desc: 'AI sends automated reminders for fees, deadlines, parent-teacher meetings, and exam dates — no manual work.' },
  { icon: FileText, title: 'Course & curriculum Q&A', desc: 'AI answers detailed questions about syllabi, prerequisites, schedules, and faculty from your course catalog.' },
  { icon: Globe, title: 'Multilingual for international students', desc: 'AI replies in 50+ languages, helping international applicants navigate enrollment without language barriers.' },
];

const features = [
  { icon: MessageSquare, title: 'WhatsApp & web chat inquiries', desc: 'Meet families on the channels they already use.' },
  { icon: CalendarDays, title: 'Visit & interview scheduling', desc: 'Automated booking synced to staff calendars.' },
  { icon: Bell, title: 'Reminder broadcasts', desc: 'Send fee and deadline reminders to hundreds at once.' },
  { icon: BookOpen, title: 'Knowledge base sync', desc: 'AI learns from your handbook and course catalog.' },
  { icon: Repeat, title: 'Application follow-ups', desc: 'Nudge incomplete applications automatically.' },
  { icon: Globe, title: '50+ languages', desc: 'Support international and multilingual families.' },
];

const stats = [
  { value: '3×', label: 'Faster inquiry response' },
  { value: '35%', label: 'Higher enrollment conversion' },
  { value: '80%', label: 'Less admin workload' },
  { value: '24/7', label: 'Always available' },
];

export default function SolutionsEducation() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-rose-500/15" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-rose-600 dark:text-rose-400 mb-6 animate-fade-up">
              <GraduationCap className="w-4 h-4" /> Education & Training
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Automate admissions & <span className="text-gradient">student communication</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              OmniReply AI answers student and parent questions 24/7, automates enrollment, schedules visits, and sends reminders — so your staff focuses on teaching, not triaging inbox overload.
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">The education challenge</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Admissions and parent communication overwhelm small staff teams.</p>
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
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From first inquiry to enrolled student — automated end to end.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {howItHelps.map((h) => { const Icon = h.icon; return (
                <div key={h.title} className="glass-card rounded-3xl p-7 group hover:-translate-y-1 transition-transform">
                  <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"><Icon className="w-7 h-7 text-rose-500" /></div>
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
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Platform features for education</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">For schools, universities, bootcamps, and training providers.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => { const Icon = f.icon; return (
                <div key={f.title} className="glass-card rounded-3xl p-6 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-rose-500/10 flex items-center justify-center shrink-0"><Icon className="w-5 h-5 text-rose-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-rose-500/15" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Answer every student question instantly</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Let OmniReply AI handle admissions inquiries and reminders so your team can focus on education.</p>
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
