import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Check, ArrowRight, MessageCircle, Send, Mic, Image as ImageIcon, Globe, Mail } from 'lucide-react';
import Button from '../../components/ui/Button';

const steps = [
  { label: 'Company info', icon: Bot },
  { label: 'Connect channels', icon: Globe },
  { label: 'Upload products', icon: ImageIcon },
  { label: 'AI training', icon: Bot },
];

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', color: 'text-emerald-500' },
  { icon: Send, label: 'Messenger', color: 'text-sky-500' },
  { icon: Mic, label: 'Voice', color: 'text-rose-500' },
  { icon: ImageIcon, label: 'Image AI', color: 'text-amber-500' },
  { icon: Globe, label: 'Website', color: 'text-primary-500' },
  { icon: Mail, label: 'Email', color: 'text-accent-500' },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-base)]">
      <div className="w-full max-w-2xl">
        <div className="flex items-center gap-2.5 mb-8 justify-center">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">OmniReply<span className="text-primary-500"> AI</span></span>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between mb-10 max-w-md mx-auto">
          {steps.map((s, i) => {
            const Icon = s.icon;
            const done = i < step;
            const active = i === step;
            return (
              <div key={s.label} className="flex items-center">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                  done ? 'bg-success-500 text-white' : active ? 'bg-primary-600 text-white shadow-glow' : 'glass text-neutral-400'
                }`}>
                  {done ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                {i < steps.length - 1 && <div className={`w-12 h-0.5 mx-1 ${i < step ? 'bg-success-500' : 'bg-neutral-300 dark:bg-neutral-700'}`} />}
              </div>
            );
          })}
        </div>

        <div className="glass-strong rounded-3xl p-8">
          {step === 0 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Tell us about your business</h2>
              <p className="text-sm text-neutral-500">This helps us configure your AI model.</p>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Company name</label>
                  <input className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40" placeholder="Lumen Fashion" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Industry</label>
                    <select className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40">
                      <option>Fashion & Apparel</option>
                      <option>Electronics</option>
                      <option>Food & Beverage</option>
                      <option>Health & Beauty</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Team size</label>
                    <select className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40">
                      <option>1-5</option>
                      <option>6-20</option>
                      <option>21-50</option>
                      <option>50+</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Connect your channels</h2>
              <p className="text-sm text-neutral-500">Choose which channels you want to connect now. You can add more later.</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <button key={ch.label} className="glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:scale-105 transition-transform">
                      <Icon className={`w-7 h-7 ${ch.color}`} />
                      <span className="text-sm font-medium">{ch.label}</span>
                      <span className="text-xs text-primary-500">Connect</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold">Upload your product catalog</h2>
              <p className="text-sm text-neutral-500">Upload a CSV or connect your store. AI will learn your products.</p>
              <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl p-10 text-center hover:border-primary-500 transition-colors cursor-pointer">
                <ImageIcon className="w-10 h-10 mx-auto text-neutral-400 mb-3" />
                <p className="text-sm font-medium">Drop your CSV here or click to browse</p>
                <p className="text-xs text-neutral-400 mt-1">Supports CSV, XLSX, or API connection</p>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-success-500/10 flex items-center justify-center">
                <Check className="w-8 h-8 text-success-500" />
              </div>
              <h2 className="font-display text-2xl font-bold">You're all set!</h2>
              <p className="text-sm text-neutral-500">Your AI is being trained on your data. You can start using OmniReply AI right away.</p>
            </div>
          )}

          <div className="flex items-center justify-between mt-8">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="text-sm text-neutral-500 hover:text-primary-500 font-medium">← Back</button>
            ) : <span />}
            {step < 3 ? (
              <Button onClick={() => setStep(step + 1)}>Continue <ArrowRight className="w-4 h-4" /></Button>
            ) : (
              <Link to="/dashboard"><Button>Go to dashboard <ArrowRight className="w-4 h-4" /></Button></Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
