import { Globe, Copy, Check, Palette, MessageSquare, Code } from 'lucide-react';
import { useState } from 'react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';

export default function WebsiteChat() {
  const [primaryColor, setPrimaryColor] = useState('#6366f1');
  const [copied, setCopied] = useState(false);

  const embedCode = `<script src="https://cdn.omnireply.ai/widget.js"></script>
<script>
  OmniReply.init({
    widgetId: 'wr_8f3k2m9x',
    position: 'bottom-right',
    color: '${primaryColor}'
  });
</script>`;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardPage
      title="Website Chat"
      subtitle="Embed OmniReply chat widget on your website"
      icon={<Globe className="w-5 h-5" />}
      action={<Badge tone="success"><Check className="w-3 h-3" /> Widget Active</Badge>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Widget Status" value="Active" icon={<Globe className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Chats Today" value="342" icon={<MessageSquare className="w-5 h-5" />} trend={9.2} color="text-primary-500" />
        <StatCard title="Unique Visitors" value="4,892" icon={<Globe className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Conversion Rate" value="12.4%" icon={<Check className="w-5 h-5" />} trend={2.1} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Widget preview */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Widget Preview</h3>
          <div className="rounded-2xl bg-neutral-100 dark:bg-neutral-900 p-6 h-80 relative overflow-hidden border border-neutral-200/30 dark:border-neutral-800/30">
            {/* Mock website */}
            <div className="space-y-2">
              <div className="h-3 w-3/4 rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="h-3 w-1/2 rounded bg-neutral-300 dark:bg-neutral-700" />
              <div className="h-3 w-2/3 rounded bg-neutral-300 dark:bg-neutral-700" />
            </div>
            {/* Chat widget mock */}
            <div className="absolute bottom-4 right-4 w-64">
              <div className="rounded-2xl shadow-xl overflow-hidden" style={{ backgroundColor: 'white' }}>
                <div className="p-3 flex items-center gap-2" style={{ backgroundColor: primaryColor }}>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold">O</div>
                  <div>
                    <div className="text-white text-sm font-semibold">OmniReply Assistant</div>
                    <div className="text-white/70 text-xs">● Online</div>
                  </div>
                </div>
                <div className="p-3 space-y-2 bg-white">
                  <div className="text-xs p-2 rounded-lg bg-neutral-100 text-neutral-700">Hi! How can I help you today? 😊</div>
                  <div className="text-xs p-2 rounded-lg text-white ml-8" style={{ backgroundColor: primaryColor }}>I need help with my order</div>
                </div>
                <div className="p-2 flex items-center gap-2 border-t border-neutral-200">
                  <div className="flex-1 h-8 rounded-lg bg-neutral-100" />
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: primaryColor }}>
                    <MessageSquare className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Customization */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Customization</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Primary Color</label>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-12 h-12 rounded-xl cursor-pointer border-0 bg-transparent"
                />
                <Input value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="flex-1" />
              </div>
              <div className="flex gap-2 mt-3">
                {['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#0ea5e9'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setPrimaryColor(c)}
                    className="w-8 h-8 rounded-lg border-2 border-white shadow-md transition-transform hover:scale-110"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
            <Input label="Widget Title" defaultValue="OmniReply Assistant" />
            <Select
              label="Position"
              options={[
                { value: 'br', label: 'Bottom Right' },
                { value: 'bl', label: 'Bottom Left' },
                { value: 'tr', label: 'Top Right' },
                { value: 'tl', label: 'Top Left' },
              ]}
            />
            <Textarea label="Greeting Message" placeholder="Hi! How can I help you today?" rows={3} />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Show on mobile</span>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <Button className="w-full"><Palette className="w-4 h-4" /> Save Changes</Button>
          </div>
        </GlassCard>
      </div>

      {/* Embed code */}
      <GlassCard hover={false} className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold">Embed Code</h3>
          </div>
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? <><Check className="w-3.5 h-3.5" /> Copied!</> : <><Copy className="w-3.5 h-3.5" /> Copy Code</>}
          </Button>
        </div>
        <pre className="text-xs font-mono p-4 rounded-xl bg-neutral-900 text-neutral-100 overflow-x-auto">
          <code>{embedCode}</code>
        </pre>
        <p className="text-sm text-neutral-500 mt-4">
          Paste this code before the closing <code className="text-primary-500 font-mono">&lt;/body&gt;</code> tag on every page where you want the chat widget to appear.
        </p>
      </GlassCard>
    </DashboardPage>
  );
}
