import { Link } from 'react-router-dom';
import { Bot, ArrowLeft, type LucideIcon } from 'lucide-react';

interface Props {
  code: string;
  title: string;
  message: string;
  icon: LucideIcon;
}

export default function ErrorPage({ code, title, message, icon: Icon }: Props) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-base)] relative overflow-hidden">
      <div className="mesh-bg">
        <div className="mesh-blob bg-primary-400/30" style={{ width: 400, height: 400, top: '10%', left: '10%' }} />
        <div className="mesh-blob bg-accent-400/30" style={{ width: 300, height: 300, bottom: '10%', right: '10%', animationDelay: '2s' }} />
      </div>
      <div className="relative z-10 text-center max-w-md">
        <div className="flex items-center gap-2.5 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">OmniReply<span className="text-primary-500"> AI</span></span>
        </div>
        <div className="w-20 h-20 mx-auto rounded-3xl glass-strong flex items-center justify-center mb-6">
          <Icon className="w-10 h-10 text-primary-500" />
        </div>
        <h1 className="font-display text-7xl font-extrabold text-gradient mb-3">{code}</h1>
        <h2 className="font-display text-xl font-bold mb-2">{title}</h2>
        <p className="text-neutral-500 dark:text-neutral-400 mb-8">{message}</p>
        <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-semibold shadow-glow hover:scale-105 transition-transform">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>
      </div>
    </div>
  );
}
