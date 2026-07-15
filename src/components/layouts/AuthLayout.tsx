import { type ReactNode } from 'react';
import { Bot, Sparkles } from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }: { children: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="min-h-screen flex">
      {/* Left: form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <div className="flex items-center gap-2.5 mb-8">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">OmniReply<span className="text-primary-500"> AI</span></span>
            </div>
            <h1 className="font-display text-3xl font-bold tracking-tight mb-2">{title}</h1>
            <p className="text-neutral-500 dark:text-neutral-400">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>

      {/* Right: visual */}
      <div className="hidden lg:flex flex-1 items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary-600 to-accent-600">
        <div className="absolute inset-0">
          <div className="mesh-blob bg-white/20" style={{ width: 400, height: 400, top: '10%', left: '10%' }} />
          <div className="mesh-blob bg-accent-300/30" style={{ width: 300, height: 300, bottom: '10%', right: '10%', animationDelay: '2s' }} />
        </div>
        <div className="relative z-10 text-center text-white p-12 max-w-lg">
          <Sparkles className="w-12 h-12 mx-auto mb-6 opacity-80" />
          <h2 className="font-display text-4xl font-bold leading-tight mb-4">
            Turn every conversation into a closed sale
          </h2>
          <p className="text-lg text-white/80 leading-relaxed">
            Join 5,000+ businesses using OmniReply AI to automate customer support and sales across
            WhatsApp, Messenger, voice, image, and website chat.
          </p>
          <div className="mt-10 flex items-center justify-center gap-8">
            {[['10M+', 'Messages'], ['99.2%', 'Accuracy'], ['24/7', 'Available']].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="font-display text-2xl font-bold">{v}</div>
                <div className="text-sm text-white/70">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
