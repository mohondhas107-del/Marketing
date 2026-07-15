import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <div className="reveal relative glass-strong rounded-[2.5rem] p-10 sm:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="mesh-blob bg-primary-400/40" style={{ width: 300, height: 300, top: '-20%', left: '10%' }} />
            <div className="mesh-blob bg-accent-400/40" style={{ width: 250, height: 250, bottom: '-20%', right: '10%', animationDelay: '2s' }} />
          </div>
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6"><Sparkles className="w-4 h-4" />Get started today</div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-2xl mx-auto">Ready to turn every conversation into a <span className="text-gradient">closed sale?</span></h2>
          <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto">Join thousands of businesses using OmniReply AI to automate support, boost sales, and delight customers 24/7.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">Start your 14-day free trial<ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></Link>
            <a href="#features" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl glass text-neutral-800 dark:text-neutral-100 font-semibold hover:scale-105 active:scale-95 transition-transform">Explore features</a>
          </div>
          <p className="mt-5 text-sm text-neutral-500">No credit card required · Cancel anytime · Setup in minutes</p>
        </div>
      </div>
    </section>
  );
}
