import { Bot, Wrench, Clock } from 'lucide-react';

export default function Maintenance() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-base)] relative overflow-hidden">
      <div className="mesh-bg">
        <div className="mesh-blob bg-amber-400/30" style={{ width: 400, height: 400, top: '10%', left: '10%' }} />
        <div className="mesh-blob bg-primary-400/30" style={{ width: 300, height: 300, bottom: '10%', right: '10%', animationDelay: '2s' }} />
      </div>
      <div className="relative z-10 text-center max-w-md">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">OmniReply<span className="text-primary-500"> AI</span></span>
        </div>
        <div className="w-20 h-20 mx-auto rounded-3xl glass-strong flex items-center justify-center mb-6 animate-float-medium">
          <Wrench className="w-10 h-10 text-amber-500" />
        </div>
        <h1 className="font-display text-3xl font-bold mb-3">Under maintenance</h1>
        <p className="text-neutral-500 dark:text-neutral-400 mb-6">
          We're performing scheduled maintenance to improve your experience. We'll be back shortly.
        </p>
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-neutral-600 dark:text-neutral-300">
          <Clock className="w-4 h-4 text-amber-500" />
          Estimated time: 30 minutes
        </div>
      </div>
    </div>
  );
}
