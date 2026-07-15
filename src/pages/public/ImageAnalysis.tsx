import { Link } from 'react-router-dom';
import {
  Image, Zap, ScanLine, Brain, BarChart3, Shield,
  Camera, PackageSearch, Check, ArrowRight, Eye, Cpu, FileImage, Layers,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const steps = [
  { icon: Camera, title: 'Customer sends a photo', desc: 'A customer uploads a photo — a product they want, a damaged package, or a competitor item — directly in any chat channel.' },
  { icon: ScanLine, title: 'AI classifies the image', desc: 'OmniReply AI runs computer-vision classification in milliseconds, identifying objects, defects, text (OCR), and context.' },
  { icon: Brain, title: 'AI triggers the right action', desc: 'Based on what it sees, the AI recommends a matching product, files a return, or answers a spec question — automatically.' },
];

const features = [
  { icon: PackageSearch, title: 'Product identification', desc: 'Match a customer photo to your catalog in milliseconds. Suggest the exact product plus variants, even from a partial or blurry image.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
  { icon: ScanLine, title: 'Damage & defect detection', desc: 'AI spots shipping damage, manufacturing defects, or wrong-item deliveries from a photo — and can auto-approve a return on the spot.', color: 'text-accent-500', bg: 'bg-accent-500/10' },
  { icon: FileImage, title: 'OCR text extraction', desc: 'Read serial numbers, receipts, labels, and warranty cards straight from images. No more customers typing out 20-digit codes.', color: 'text-success-500', bg: 'bg-success-500/10' },
  { icon: Layers, title: 'Object & scene recognition', desc: 'Identify multiple objects in a single image, understand the scene context, and respond about each one in the same reply.', color: 'text-warning-500', bg: 'bg-warning-500/10' },
  { icon: Cpu, title: 'Sub-second inference', desc: 'Edge-optimized vision models return results in under 800ms, so the conversation never stalls waiting for analysis.', color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { icon: Shield, title: 'Privacy-safe processing', desc: 'Images are processed in encrypted, isolated environments and purged after analysis. No data retained without consent.', color: 'text-primary-500', bg: 'bg-primary-500/10' },
];

const useCases = [
  { icon: PackageSearch, title: 'Visual product search', desc: 'Customers snap a photo of an item they saw online or in-store; AI finds the matching product in your catalog and shares a buy link.' },
  { icon: ScanLine, title: 'Automated returns', desc: 'A customer uploads a photo of a damaged item; AI verifies the defect, opens a return, and issues a refund or replacement — no agent needed.' },
  { icon: Eye, title: 'Competitor price matching', desc: 'Customers share a screenshot of a competitor offer; AI reads the price and applies your price-match policy instantly.' },
  { icon: FileImage, title: 'Receipt & warranty capture', desc: 'Customers photograph a receipt or warranty card; AI extracts the data, validates the purchase, and registers the warranty automatically.' },
];

const stats = [
  { value: '<800ms', label: 'Inference time' },
  { value: '96%', label: 'Match accuracy' },
  { value: '15K+', label: 'Object classes' },
  { value: 'OCR', label: 'Built-in text reading' },
];

export default function ImageAnalysis() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-accent-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-accent-600 dark:text-accent-400 mb-6 animate-fade-up">
                <Image className="w-4 h-4" /> Image Recognition AI
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Let customers shop with a <span className="text-gradient">photo</span>
              </h1>
              <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                OmniReply AI sees what your customers see. Upload a photo and the AI identifies products, detects damage, reads receipts, and recommends matching items — turning images into instant answers and sales.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row items-start gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/register" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95">
                  Start free trial <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/demo" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl glass font-semibold transition-all hover:scale-105">See it live</Link>
              </div>
            </div>

            {/* Image analysis visual */}
            <div className="relative animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <div className="glass-strong rounded-4xl p-6 shadow-glass-lg">
                <div className="aspect-square rounded-3xl bg-gradient-to-br from-neutral-200 to-neutral-300 dark:from-neutral-700 dark:to-neutral-800 relative overflow-hidden flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="w-16 h-16 text-neutral-400 mx-auto mb-3" />
                    <p className="text-sm text-neutral-500">Customer photo</p>
                  </div>
                  {/* Detection boxes */}
                  <div className="absolute top-[18%] left-[22%] w-32 h-40 border-2 border-accent-500 rounded-xl">
                    <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-accent-500 text-white text-[10px] font-semibold">product · 98%</span>
                  </div>
                  <div className="absolute bottom-[12%] right-[18%] w-24 h-20 border-2 border-primary-500 rounded-xl">
                    <span className="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-primary-500 text-white text-[10px] font-semibold">label · 95%</span>
                  </div>
                </div>
                <div className="mt-5 glass rounded-2xl p-4 space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Identified</span>
                    <span className="font-semibold text-primary-500">Linen Blazer · Navy</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">In stock</span>
                    <span className="font-semibold text-success-500">3 available</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Action</span>
                    <span className="font-semibold text-accent-500">Sent checkout link</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">How image recognition works</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">From a customer photo to an automated action in three steps.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((s, i) => { const Icon = s.icon; return (
                <div key={s.title} className="glass-card rounded-3xl p-8 relative">
                  <div className="absolute top-6 right-6 font-display text-5xl font-bold text-accent-500/10">{i + 1}</div>
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center mb-5"><Icon className="w-7 h-7 text-accent-500" /></div>
                  <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              ); })}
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
        <section className="py-20 lg:py-28 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Computer vision, ready to use</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Powerful vision models trained for commerce and support scenarios.</p>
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
        <section className="py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Real-world use cases</h2>
              <p className="mt-4 text-lg text-neutral-600 dark:text-neutral-400">Where image recognition pays off the fastest.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {useCases.map((u) => { const Icon = u.icon; return (
                <div key={u.title} className="glass-card rounded-3xl p-8 flex gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-accent-500/10 flex items-center justify-center shrink-0"><Icon className="w-7 h-7 text-accent-500" /></div>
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
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-accent-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">Let your customers shop with their camera</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">Add image recognition to any channel and turn photos into products, returns, and answers — instantly.</p>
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
