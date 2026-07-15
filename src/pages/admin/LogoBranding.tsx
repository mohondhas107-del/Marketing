import { useState } from 'react';
import { Image as ImageIcon, Save, Upload, Eye, Trash2, Download, Check } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#ef4444', '#f97316', '#f59e0b', '#10b981', '#06b6d4', '#3b82f6', '#64748b'];

export default function LogoBranding() {
  const [primary, setPrimary] = useState('#6366f1');
  const [accent, setAccent] = useState('#8b5cf6');
  const [darkMode, setDarkMode] = useState(false);

  return (
    <AdminPage
      title="Logo & Branding"
      subtitle="Brand identity & visual customization"
      icon={<ImageIcon className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Branding
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Logo</h3>
          <div className="space-y-5">
            <div className="p-8 rounded-2xl glass flex flex-col items-center gap-4">
              <div className="w-32 h-32 rounded-3xl glass flex items-center justify-center">
                <div className="text-center">
                  <div className="font-display text-3xl font-bold text-primary-500">OR</div>
                  <div className="text-xs text-neutral-500 mt-1">OmniReply AI</div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="primary" size="sm">
                  <Upload className="w-4 h-4" /> Upload Logo
                </Button>
                <Button variant="secondary" size="sm">
                  <Download className="w-4 h-4" /> Export
                </Button>
                <button className="px-3 py-1.5 rounded-lg text-error-500 hover:bg-error-500/10 text-xs font-semibold inline-flex items-center gap-1.5">
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
              <p className="text-xs text-neutral-500">Recommended: 512×512px, PNG or SVG, max 2MB</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-neutral-400">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">logo-dark.png</div>
                  <div className="text-xs text-neutral-500">48 KB · 512×512px</div>
                </div>
                <Badge tone="success"><Check className="w-3 h-3" /> Active</Badge>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl glass">
                <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-neutral-400">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold">logo-light.png</div>
                  <div className="text-xs text-neutral-500">46 KB · 512×512px</div>
                </div>
                <Badge tone="neutral">Light variant</Badge>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Favicon</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center">
                <div className="font-display text-xl font-bold text-primary-500">OR</div>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold mb-1">favicon.ico</div>
                <div className="text-xs text-neutral-500">8 KB · 32×32px</div>
              </div>
              <Button variant="secondary" size="sm">
                <Upload className="w-4 h-4" /> Replace
              </Button>
            </div>
            <p className="text-xs text-neutral-500">Recommended: 32×32px or 16×16px, ICO or PNG format</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Brand Colors</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Primary Color</label>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl ring-2 ring-white/50 shadow-lg" style={{ backgroundColor: primary }} />
                  <Input defaultValue={primary} className="font-mono" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setPrimary(c)}
                      className={`w-8 h-8 rounded-lg transition-all hover:scale-110 ${primary === c ? 'ring-2 ring-offset-2 ring-neutral-400' : ''}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Accent Color</label>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl ring-2 ring-white/50 shadow-lg" style={{ backgroundColor: accent }} />
                  <Input defaultValue={accent} className="font-mono" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setAccent(c)}
                      className={`w-8 h-8 rounded-lg transition-all hover:scale-110 ${accent === c ? 'ring-2 ring-offset-2 ring-neutral-400' : ''}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-display text-lg font-bold">Live Preview</h3>
              <Toggle checked={darkMode} onChange={setDarkMode} label={darkMode ? 'Dark' : 'Light'} size="sm" />
            </div>
            <div className={`rounded-2xl p-6 transition-all ${darkMode ? 'bg-neutral-900' : 'bg-neutral-50'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: primary }}>
                  OR
                </div>
                <div>
                  <div className={`font-display font-bold ${darkMode ? 'text-white' : 'text-neutral-900'}`}>OmniReply AI</div>
                  <div className={`text-xs ${darkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>Customer Engagement</div>
                </div>
              </div>
              <button
                className="w-full py-3 rounded-xl text-white font-semibold text-sm transition-all hover:scale-[1.02]"
                style={{ backgroundColor: primary }}
              >
                Get Started
              </button>
              <button
                className="w-full py-3 rounded-xl font-semibold text-sm mt-2 transition-all hover:scale-[1.02]"
                style={{ backgroundColor: accent + '20', color: accent }}
              >
                Learn More
              </button>
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminPage>
  );
}
