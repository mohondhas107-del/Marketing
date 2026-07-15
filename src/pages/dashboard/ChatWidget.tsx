import { useState } from 'react';
import { Globe, Copy, Check, Send, MessageSquare, Bot, Palette, Code, Eye, Smartphone } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Tabs from '../../components/ui/Tabs';

export default function ChatWidget() {
  const [activeTab, setActiveTab] = useState('design');
  const [title, setTitle] = useState('OmniReply Support');
  const [welcomeMsg, setWelcomeMsg] = useState('Hi! How can we help you today?');
  const [color, setColor] = useState('#6366f1');
  const [position, setPosition] = useState('bottom-right');
  const [showAgentAvatar, setShowAgentAvatar] = useState(true);
  const [copied, setCopied] = useState(false);

  const embedCode = `<script src="https://cdn.omnireply.ai/widget.js"></script>
<script>
  OmniReplyWidget.init({
    workspaceId: 'wrk_8x2k9m',
    title: '${title}',
    color: '${color}',
    position: '${position}',
    welcomeMessage: '${welcomeMsg}'
  });
</script>`;

  const copyCode = () => {
    navigator.clipboard?.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardPage
      title="Chat Widget"
      subtitle="Customize and embed your live chat widget"
      icon={<Globe className="w-5 h-5" />}
      action={<Badge tone="success"><Check className="w-3 h-3" /> Active</Badge>}
    >
      <div className="mb-6">
        <Tabs
          tabs={[
            { label: 'Design', value: 'design', icon: <Palette className="w-4 h-4" /> },
            { label: 'Embed Code', value: 'embed', icon: <Code className="w-4 h-4" /> },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {activeTab === 'design' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Customization form */}
          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-5">Widget Appearance</h3>
            <div className="space-y-5">
              <Input
                label="Widget Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                icon={<MessageSquare className="w-4 h-4" />}
              />
              <Textarea
                label="Welcome Message"
                value={welcomeMsg}
                onChange={(e) => setWelcomeMsg(e.target.value)}
                rows={3}
              />
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Brand Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-12 h-12 rounded-xl border-2 border-neutral-200/40 dark:border-neutral-800/40 cursor-pointer"
                  />
                  <Input value={color} onChange={(e) => setColor(e.target.value)} className="flex-1" />
                  <div className="flex gap-2">
                    {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        className="w-9 h-9 rounded-lg border-2 border-white/50 dark:border-neutral-800 transition-transform hover:scale-110"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <Select
                label="Position"
                options={[
                  { value: 'bottom-right', label: 'Bottom Right' },
                  { value: 'bottom-left', label: 'Bottom Left' },
                  { value: 'top-right', label: 'Top Right' },
                  { value: 'top-left', label: 'Top Left' },
                ]}
                value={position}
                onChange={(e) => setPosition(e.target.value)}
              />
              <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div>
                  <div className="font-semibold text-sm">Show Agent Avatar</div>
                  <div className="text-xs text-neutral-500">Display agent photo in chat</div>
                </div>
                <Toggle checked={showAgentAvatar} onChange={setShowAgentAvatar} size="sm" />
              </div>
              <Button className="w-full"><Check className="w-4 h-4" /> Save Settings</Button>
            </div>
          </GlassCard>

          {/* Live preview */}
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-lg">Live Preview</h3>
              <Badge tone="primary"><Eye className="w-3 h-3" /> Real-time</Badge>
            </div>
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-950 h-[480px] border border-neutral-200/40 dark:border-neutral-800/40">
              {/* Mock website */}
              <div className="absolute inset-0 p-6 opacity-30">
                <div className="h-8 w-32 rounded-lg bg-neutral-300 dark:bg-neutral-700 mb-4" />
                <div className="h-4 w-full rounded bg-neutral-300 dark:bg-neutral-700 mb-2" />
                <div className="h-4 w-3/4 rounded bg-neutral-300 dark:bg-neutral-700 mb-6" />
                <div className="grid grid-cols-3 gap-3">
                  <div className="h-24 rounded-xl bg-neutral-300 dark:bg-neutral-700" />
                  <div className="h-24 rounded-xl bg-neutral-300 dark:bg-neutral-700" />
                  <div className="h-24 rounded-xl bg-neutral-300 dark:bg-neutral-700" />
                </div>
              </div>

              {/* Chat widget preview */}
              <div className={`absolute ${position.includes('bottom') ? 'bottom-4' : 'top-4'} ${position.includes('right') ? 'right-4' : 'left-4'} w-72`}>
                <div className="rounded-2xl shadow-2xl overflow-hidden" style={{ backgroundColor: 'white' }}>
                  {/* Header */}
                  <div className="p-4 flex items-center gap-3" style={{ backgroundColor: color }}>
                    <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                      {showAgentAvatar ? <Bot className="w-5 h-5 text-white" /> : <MessageSquare className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{title}</div>
                      <div className="text-white/80 text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-300" /> Online
                      </div>
                    </div>
                  </div>
                  {/* Messages */}
                  <div className="p-4 space-y-3 bg-white">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Bot className="w-3.5 h-3.5" style={{ color }} />
                      </div>
                      <div className="rounded-xl rounded-tl-sm px-3 py-2 text-xs max-w-[80%]" style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>
                        {welcomeMsg}
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="rounded-xl rounded-tr-sm px-3 py-2 text-xs text-white max-w-[80%]" style={{ backgroundColor: color }}>
                        I need help with my order
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${color}20` }}>
                        <Bot className="w-3.5 h-3.5" style={{ color }} />
                      </div>
                      <div className="rounded-xl rounded-tl-sm px-3 py-2 text-xs max-w-[80%]" style={{ backgroundColor: '#f3f4f6', color: '#374151' }}>
                        Of course! Could you share your order number?
                      </div>
                    </div>
                  </div>
                  {/* Input */}
                  <div className="p-3 border-t border-neutral-100 bg-white flex items-center gap-2">
                    <div className="flex-1 px-3 py-2 rounded-lg bg-neutral-100 text-xs text-neutral-400">Type a message...</div>
                    <button className="w-8 h-8 rounded-lg flex items-center justify-center text-white" style={{ backgroundColor: color }}>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4 text-xs text-neutral-400">
              <Smartphone className="w-4 h-4" /> Preview updates in real-time as you customize
            </div>
          </GlassCard>
        </div>
      )}

      {activeTab === 'embed' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard hover={false} className="lg:col-span-2 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-lg">Embed Code</h3>
              <Button variant="secondary" size="sm" onClick={copyCode}>
                {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy</>}
              </Button>
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">
              Paste this snippet before the closing <code className="px-1.5 py-0.5 rounded bg-neutral-500/10 text-xs font-mono">&lt;/body&gt;</code> tag on your website.
            </p>
            <pre className="p-5 rounded-2xl bg-neutral-900 text-neutral-100 text-xs font-mono overflow-x-auto leading-relaxed">
              {embedCode}
            </pre>
          </GlassCard>

          <div className="space-y-4">
            <GlassCard hover={false} className="p-6">
              <h3 className="font-semibold text-sm mb-3">Installation Steps</h3>
              <div className="space-y-3">
                {[
                  { n: '1', t: 'Copy the embed code', d: 'Use the copy button above' },
                  { n: '2', t: 'Paste before </body>', d: 'Add to every page you want chat on' },
                  { n: '3', t: 'Publish your site', d: 'The widget appears instantly' },
                ].map((step) => (
                  <div key={step.n} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 text-xs font-bold flex-shrink-0">
                      {step.n}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{step.t}</div>
                      <div className="text-xs text-neutral-400">{step.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard hover={false} className="p-6">
              <h3 className="font-semibold text-sm mb-3">Widget Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Active widgets</span>
                  <span className="font-bold">3</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Chats this month</span>
                  <span className="font-bold">1,102</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-500">Avg CSAT</span>
                  <span className="font-bold text-success-500">4.7/5</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </DashboardPage>
  );
}
