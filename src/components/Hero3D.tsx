import { useEffect, useRef, useState } from 'react';
import {
  MessageCircle, Send, Mic, Image as ImageIcon, Globe, Mail, Bot, Sparkles, ArrowRight,
} from 'lucide-react';
import ParticleField from './ParticleField';

const channels = [
  { icon: MessageCircle, label: 'WhatsApp', color: '#10b981', bg: 'rgba(16,185,129,0.12)', ring: 'rgba(16,185,129,0.4)', angle: 0 },
  { icon: Send,          label: 'Messenger', color: '#38bdf8', bg: 'rgba(56,189,248,0.12)', ring: 'rgba(56,189,248,0.4)', angle: 60 },
  { icon: Mic,           label: 'Voice',     color: '#f43f5e', bg: 'rgba(244,63,94,0.12)',  ring: 'rgba(244,63,94,0.4)',  angle: 120 },
  { icon: ImageIcon,     label: 'Image AI',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', ring: 'rgba(245,158,11,0.4)', angle: 180 },
  { icon: Globe,         label: 'Website',   color: '#3385fc', bg: 'rgba(51,133,252,0.12)', ring: 'rgba(51,133,252,0.4)', angle: 240 },
  { icon: Mail,          label: 'Email',     color: '#06b0d6', bg: 'rgba(6,176,214,0.12)',  ring: 'rgba(6,176,214,0.4)',  angle: 300 },
];

const CONVERSATIONS = [
  { from: 'WhatsApp', msg: 'Do you have this in size M?', reply: 'Yes! 3 in stock. Reserve one?' },
  { from: 'Messenger', msg: 'What\'s the delivery time?', reply: '2-3 business days — free shipping!' },
  { from: 'Voice', msg: '[Voice note: 0:08]', reply: 'Got your order! Confirming now.' },
  { from: 'Image AI', msg: '[Image sent]', reply: 'Identified: Nike Air Max. Available in 7,8,9.' },
  { from: 'Website', msg: 'Can I return if it doesn\'t fit?', reply: '30-day hassle-free returns.' },
  { from: 'Email', msg: 'Need bulk pricing for 50 units', reply: 'Sending your quote in 5 mins!' },
];

type Bubble = {
  id: number;
  x: number;
  y: number;
  msg: string;
  reply: string;
  color: string;
  phase: 'in' | 'reply' | 'out';
  angle: number;
};

export default function Hero3D() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const bubbleIdRef = useRef(0);
  const convIndexRef = useRef(0);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!sceneRef.current) return;
      const rect = sceneRef.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left - rect.width / 2) / rect.width,
        y: (e.clientY - rect.top - rect.height / 2) / rect.height,
      });
    };
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Auto-spawn conversation bubbles
  useEffect(() => {
    const spawn = () => {
      const conv = CONVERSATIONS[convIndexRef.current % CONVERSATIONS.length];
      convIndexRef.current++;
      const ch = channels.find(c => c.label === conv.from) || channels[0];
      const rad = (ch.angle * Math.PI) / 180;
      const r = 190;
      const x = Math.cos(rad) * r;
      const y = Math.sin(rad) * r * 0.55;

      const id = ++bubbleIdRef.current;
      setBubbles(prev => [...prev.slice(-3), { id, x, y, msg: conv.msg, reply: conv.reply, color: ch.color, phase: 'in', angle: ch.angle }]);

      setTimeout(() => setBubbles(prev => prev.map(b => b.id === id ? { ...b, phase: 'reply' } : b)), 1600);
      setTimeout(() => setBubbles(prev => prev.map(b => b.id === id ? { ...b, phase: 'out' } : b)), 3400);
      setTimeout(() => setBubbles(prev => prev.filter(b => b.id !== id)), 4200);
    };

    spawn();
    const t = setInterval(spawn, 2800);
    return () => clearInterval(t);
  }, []);

  const parallax = Math.min(scrollY / 800, 1);
  const tiltX = mouse.y * 10;
  const tiltY = -mouse.x * 10;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20">
      {/* Mesh blobs */}
      <div className="mesh-bg">
        <div className="mesh-blob bg-primary-400" style={{ width: 520, height: 520, top: '-8%', left: '3%' }} />
        <div className="mesh-blob bg-accent-400" style={{ width: 420, height: 420, top: '25%', right: '2%', animationDelay: '2s' }} />
        <div className="mesh-blob bg-primary-300" style={{ width: 380, height: 380, bottom: '-5%', left: '28%', animationDelay: '4s' }} />
      </div>
      <ParticleField className="absolute inset-0 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left copy */}
        <div className="text-center lg:text-left">
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-scale-in" style={{ animationDelay: '.1s', opacity: 0 }}>
            <Sparkles className="w-4 h-4" />
            AI-Powered Omnichannel Platform
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-extrabold leading-[1.06] tracking-tight animate-fade-up" style={{ animationDelay: '.2s', opacity: 0 }}>
            One AI inbox for<br /><span className="text-gradient">every conversation</span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-neutral-600 dark:text-neutral-300 max-w-xl mx-auto lg:mx-0 animate-fade-up" style={{ animationDelay: '.35s', opacity: 0 }}>
            OmniReply AI unifies WhatsApp, Messenger, voice, image, and website chat into a single intelligent inbox — with AI replies, product recognition, inventory lookup, and sales automation built in.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: '.5s', opacity: 0 }}>
            <a href="/register" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
              Start free trial
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl glass text-neutral-800 dark:text-neutral-100 font-semibold hover:scale-105 active:scale-95 transition-transform">
              See how it works
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start animate-fade-in" style={{ animationDelay: '.7s', opacity: 0 }}>
            {[['10M+','Messages handled'],['99.2%','AI accuracy'],['24/7','Always on']].map(([v,l],i) => (
              <div key={i} className="flex items-center gap-4">
                {i > 0 && <div className="w-px h-10 bg-neutral-300 dark:bg-neutral-700" />}
                <div className="text-center lg:text-left">
                  <div className="font-display text-2xl font-bold">{v}</div>
                  <div className="text-sm text-neutral-500">{l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: 3D Orbit Scene */}
        <div ref={sceneRef} className="relative h-[420px] sm:h-[500px] lg:h-[560px] flex items-center justify-center perspective-2000" style={{ transform: `translateY(${parallax * 40}px)` }}>

          {/* ─── Outer orbit ring ─── */}
          <div className="absolute preserve-3d"
            style={{
              width: 440, height: 440,
              transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
              transition: 'transform 0.25s ease-out',
            }}>
            {/* Dashed orbital path */}
            <svg className="absolute inset-0 w-full h-full animate-spin-slow" style={{ animationDuration: '60s' }} viewBox="0 0 440 440">
              <ellipse cx="220" cy="220" rx="215" ry="215" fill="none" stroke="rgba(51,133,252,0.15)" strokeWidth="1" strokeDasharray="6 10" />
            </svg>
            {/* Inner glow ring */}
            <svg className="absolute inset-0 w-full h-full animate-spin-reverse" style={{ animationDuration: '45s' }} viewBox="0 0 440 440">
              <ellipse cx="220" cy="220" rx="180" ry="180" fill="none" stroke="rgba(6,176,214,0.12)" strokeWidth="1.5" strokeDasharray="3 14" />
            </svg>
          </div>

          {/* ─── Channel icons orbiting ─── */}
          <div className="absolute inset-0 preserve-3d"
            style={{
              transform: `rotateX(${tiltX * 0.35}deg) rotateY(${tiltY * 0.35}deg)`,
              transition: 'transform 0.25s ease-out',
            }}>
            {channels.map((ch, i) => {
              const rad = (ch.angle * Math.PI) / 180;
              const rx = 192, ry = 108;
              const cx = Math.cos(rad) * rx;
              const cy = Math.sin(rad) * ry;
              const z = Math.sin(rad) * 30;
              const scale = 0.88 + (z + 30) / 200;
              const Icon = ch.icon;
              return (
                <div key={ch.label} className="absolute top-1/2 left-1/2 preserve-3d"
                  style={{
                    transform: `translate(-50%,-50%) translate3d(${cx}px,${cy}px,${z}px) scale(${scale})`,
                    transition: 'transform 0.3s ease-out',
                    zIndex: Math.round(z + 50),
                  }}>
                  {/* Icon card */}
                  <div className="relative flex flex-col items-center">
                    <div className="relative w-[60px] h-[60px] rounded-[18px] flex items-center justify-center animate-float-medium"
                      style={{
                        background: ch.bg,
                        backdropFilter: 'blur(14px)',
                        border: `1.5px solid ${ch.ring}`,
                        boxShadow: `0 8px 28px 0 ${ch.ring}, inset 0 1px 0 rgba(255,255,255,0.2)`,
                        animationDelay: `${i * 0.7}s`,
                      }}>
                      <Icon style={{ width: 28, height: 28, color: ch.color }} />
                      {/* Inner gloss */}
                      <div className="absolute inset-0 rounded-[18px] pointer-events-none"
                        style={{ background: 'linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 60%)' }} />
                    </div>
                    <span className="mt-2 text-[11px] font-semibold text-neutral-600 dark:text-neutral-300 whitespace-nowrap"
                      style={{ textShadow: '0 1px 4px rgba(0,0,0,0.15)' }}>
                      {ch.label}
                    </span>

                    {/* Connector line to center */}
                    <svg className="absolute pointer-events-none"
                      style={{
                        width: Math.abs(cx) * 2,
                        height: Math.abs(cy) * 2,
                        left: cx < 0 ? 30 : -Math.abs(cx) * 2 + 30,
                        top: cy < 0 ? 30 : -Math.abs(cy) * 2 + 30,
                        opacity: 0.18,
                      }}>
                      <line x1={cx < 0 ? 0 : Math.abs(cx) * 2} y1={cy < 0 ? 0 : Math.abs(cy) * 2}
                        x2={Math.abs(cx)} y2={Math.abs(cy)}
                        stroke={ch.color} strokeWidth="1" strokeDasharray="3 5" />
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ─── Animated message bubbles ─── */}
          {bubbles.map((b) => {
            const isLeft = b.x < 0;
            const isTop = b.y < 0;
            const bx = b.x * 0.55 + (isLeft ? -20 : 20);
            const by = b.y * 0.55 + (isTop ? -18 : 18);

            return (
              <div key={b.id} className="absolute pointer-events-none z-30 preserve-3d"
                style={{
                  top: '50%', left: '50%',
                  transform: `translate(calc(-50% + ${bx}px), calc(-50% + ${by}px))`,
                }}>
                {/* Incoming message */}
                <div style={{
                  maxWidth: 180,
                  transition: 'all 0.6s cubic-bezier(0.16,1,0.3,1)',
                  opacity: b.phase === 'out' ? 0 : 1,
                  transform: b.phase === 'in' ? 'scale(1) translateY(0)' : b.phase === 'out' ? 'scale(0.8) translateY(-10px)' : 'scale(1) translateY(0)',
                }}>
                  <div className="glass rounded-2xl px-3.5 py-2.5"
                    style={{ borderColor: `${b.color}40`, boxShadow: `0 4px 20px ${b.color}25` }}>
                    <p className="text-[11px] font-medium text-neutral-700 dark:text-neutral-200 leading-snug">{b.msg}</p>
                  </div>
                  {/* AI reply bubble */}
                  {(b.phase === 'reply' || b.phase === 'out') && (
                    <div className="mt-1.5 ml-3 rounded-2xl px-3.5 py-2.5 animate-scale-in"
                      style={{
                        background: `linear-gradient(135deg, ${b.color}22, ${b.color}10)`,
                        border: `1px solid ${b.color}35`,
                        backdropFilter: 'blur(12px)',
                      }}>
                      <p className="text-[11px] leading-snug" style={{ color: b.color, fontWeight: 600 }}>{b.reply}</p>
                      <p className="text-[9px] mt-0.5 opacity-60" style={{ color: b.color }}>AI replied</p>
                    </div>
                  )}
                  {b.phase === 'in' && (
                    <div className="mt-1.5 ml-3 flex items-center gap-1 px-3 py-2">
                      <span className="text-[9px] font-medium" style={{ color: b.color }}>AI thinking</span>
                      {[0,1,2].map(d => (
                        <div key={d} className="w-1 h-1 rounded-full animate-bounce" style={{ background: b.color, animationDelay: `${d*0.15}s` }} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* ─── Central AI orb ─── */}
          <div className="relative z-20 preserve-3d"
            style={{
              transform: `rotateX(${tiltX * 0.4}deg) rotateY(${tiltY * 0.4}deg)`,
              transition: 'transform 0.25s ease-out',
            }}>
            {/* Outer glow pulse */}
            <div className="absolute -inset-8 rounded-full animate-pulse-glow opacity-40"
              style={{ background: 'radial-gradient(circle, rgba(51,133,252,0.3) 0%, transparent 70%)' }} />
            {/* Glass ring */}
            <div className="absolute -inset-4 rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, rgba(51,133,252,0.2), rgba(6,176,214,0.2), rgba(51,133,252,0.2))',
                backdropFilter: 'blur(6px)',
                border: '1px solid rgba(51,133,252,0.25)',
                animation: 'spin-slow 20s linear infinite',
              }} />
            {/* Main orb */}
            <div className="relative w-[130px] h-[130px] sm:w-[148px] sm:h-[148px] lg:w-[160px] lg:h-[160px] rounded-full flex items-center justify-center"
              style={{
                background: 'radial-gradient(circle at 38% 30%, #60afff 0%, #1c66f0 42%, #0f3fa8 100%)',
                boxShadow: '0 0 0 6px rgba(51,133,252,0.15), 0 0 60px 10px rgba(51,133,252,0.35), inset 0 2px 6px rgba(255,255,255,0.25), inset 0 -2px 8px rgba(0,0,30,0.3)',
              }}>
              <Bot className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 text-white drop-shadow-lg" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,80,0.3))' }} />
              {/* Top gloss */}
              <div className="absolute inset-0 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle at 35% 25%, rgba(255,255,255,0.35) 0%, transparent 55%)' }} />
              {/* Bottom reflection */}
              <div className="absolute inset-0 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle at 65% 80%, rgba(6,176,214,0.2) 0%, transparent 50%)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-400 animate-fade-in" style={{ animationDelay: '1s', opacity: 0 }}>
        <span className="text-[10px] font-semibold tracking-[0.2em] uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-neutral-300 dark:border-neutral-600 flex justify-center pt-1.5">
          <div className="w-1 h-2 rounded-full bg-neutral-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
