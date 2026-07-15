import { useState } from 'react';
import { Cpu, Save, Key, Eye, EyeOff, AlertTriangle, Zap } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';
import Progress from '../../components/ui/Progress';

export default function OpenAISettings() {
  const [showKey, setShowKey] = useState(false);
  const [enableFallback, setEnableFallback] = useState(true);
  const [enableStreaming, setEnableStreaming] = useState(true);
  const [enableModeration, setEnableModeration] = useState(true);

  return (
    <AdminPage
      title="OpenAI Settings"
      subtitle="LLM provider configuration & usage limits"
      icon={<Cpu className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Tokens (30d)" value="1.49B" icon={<Zap className="w-5 h-5" />} trend={31} color="text-primary-500" />
        <StatCard title="Cost (30d)" value="$22.6K" icon={<Cpu className="w-5 h-5" />} trend={18} color="text-error-500" />
        <StatCard title="Avg Latency" value="840ms" icon={<Cpu className="w-5 h-5" />} trend={-12} color="text-success-500" />
        <StatCard title="Error Rate" value="0.4%" icon={<AlertTriangle className="w-5 h-5" />} trend={-0.1} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Key className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">Provider Credentials</h3>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">OpenAI API Key</label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type={showKey ? 'text' : 'password'}
                    defaultValue="sk-proj-8j2nx9q4kp7m2v3r6t8w0y1z4a6b8c0d"
                    className="w-full pl-4 pr-11 py-3 rounded-xl glass text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                  <button
                    onClick={() => setShowKey(!showKey)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                  >
                    {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge tone="success">Valid</Badge>
                <span className="text-xs text-neutral-500">Last verified 2 hours ago</span>
              </div>
            </div>

            <Select
              label="Default Model"
              options={[
                { value: 'gpt-4o', label: 'GPT-4o (Most capable)' },
                { value: 'gpt-4o-mini', label: 'GPT-4o mini (Fast & affordable)' },
                { value: 'gpt-4-turbo', label: 'GPT-4 Turbo' },
                { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo (Legacy)' },
              ]}
            />

            <Select
              label="Fallback Provider"
              options={[
                { value: 'anthropic', label: 'Anthropic (Claude)' },
                { value: 'google', label: 'Google (Gemini)' },
                { value: 'none', label: 'No fallback' },
              ]}
            />

            <label className="flex items-center justify-between p-4 rounded-xl glass">
              <div>
                <div className="font-semibold text-sm">Enable Fallback</div>
                <div className="text-xs text-neutral-500">Switch to fallback on errors</div>
              </div>
              <Toggle checked={enableFallback} onChange={setEnableFallback} />
            </label>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Cpu className="w-5 h-5 text-success-500" />
            <h3 className="font-display text-lg font-bold">Model Parameters</h3>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Temperature</label>
                <span className="text-sm font-bold text-primary-500">0.7</span>
              </div>
              <input type="range" min="0" max="2" step="0.1" defaultValue="0.7" className="w-full accent-primary-500" />
              <div className="flex justify-between text-xs text-neutral-500 mt-1"><span>Precise</span><span>Creative</span></div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Max Tokens</label>
                <span className="text-sm font-bold text-primary-500">2048</span>
              </div>
              <input type="range" min="256" max="16384" step="256" defaultValue="2048" className="w-full accent-primary-500" />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Top P</label>
                <span className="text-sm font-bold text-primary-500">1.0</span>
              </div>
              <input type="range" min="0" max="1" step="0.1" defaultValue="1" className="w-full accent-primary-500" />
            </div>

            <Input label="Frequency Penalty" type="number" step="0.1" defaultValue="0" />
            <Input label="Presence Penalty" type="number" step="0.1" defaultValue="0" />

            <Textarea label="System Prompt Override" rows={3} defaultValue="You are a helpful AI assistant for OmniReply. Be concise, friendly, and accurate." />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Usage Limits</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-xl glass">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Monthly Budget</span>
                <span className="text-sm font-bold">$50,000</span>
              </div>
              <Progress value={22600} max={50000} color="bg-warning-500" size="md" />
              <div className="flex justify-between text-xs text-neutral-500 mt-1.5"><span>$22,600 used</span><span>45%</span></div>
            </div>
            <div className="p-4 rounded-xl glass">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Daily Token Limit</span>
                <span className="text-sm font-bold">50M tokens</span>
              </div>
              <Progress value={38} max={50} color="bg-primary-500" size="md" />
              <div className="flex justify-between text-xs text-neutral-500 mt-1.5"><span>38M used today</span><span>76%</span></div>
            </div>
            <Input label="Alert Threshold (%)" type="number" defaultValue="80" />
            <Input label="Hard Cutoff (%)" type="number" defaultValue="100" />
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Advanced Options</h3>
          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 rounded-xl glass">
              <div>
                <div className="font-semibold text-sm">Streaming Responses</div>
                <div className="text-xs text-neutral-500">Stream tokens as they generate</div>
              </div>
              <Toggle checked={enableStreaming} onChange={setEnableStreaming} />
            </label>
            <label className="flex items-center justify-between p-4 rounded-xl glass">
              <div>
                <div className="font-semibold text-sm">Content Moderation</div>
                <div className="text-xs text-neutral-500">Filter harmful content</div>
              </div>
              <Toggle checked={enableModeration} onChange={setEnableModeration} />
            </label>
            <Select
              label="Function Calling"
              options={[
                { value: 'enabled', label: 'Enabled' },
                { value: 'disabled', label: 'Disabled' },
              ]}
            />
            <Select
              label="Response Format"
              options={[
                { value: 'text', label: 'Plain text' },
                { value: 'json', label: 'JSON object' },
                { value: 'auto', label: 'Auto-detect' },
              ]}
            />
          </div>
        </GlassCard>
      </div>
    </AdminPage>
  );
}
