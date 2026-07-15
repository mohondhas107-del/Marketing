import { Layers, Plus, Search, Globe, Code2 } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';

const flags = [
  { name: 'New AI Engine', key: 'ai_engine_v2', status: true, description: 'Enable the new GPT-4 powered AI engine for all conversations', env: 'production', rollout: 100 },
  { name: 'Dark Mode Beta', key: 'dark_mode_beta', status: true, description: 'Enable dark mode UI for beta testers', env: 'staging', rollout: 25 },
  { name: 'Voice Messages', key: 'voice_messages', status: true, description: 'Allow users to send voice messages in chat', env: 'production', rollout: 50 },
  { name: 'Advanced Analytics', key: 'advanced_analytics', status: false, description: 'Show detailed analytics dashboard to all tenants', env: 'production', rollout: 0 },
  { name: 'Multi-language UI', key: 'multi_lang_ui', status: true, description: 'Enable multi-language interface support', env: 'production', rollout: 100 },
  { name: 'Auto-translation', key: 'auto_translation', status: false, description: 'Automatically translate messages between languages', env: 'staging', rollout: 10 },
  { name: 'Team Workflows', key: 'team_workflows', status: true, description: 'Enable team-based workflow routing', env: 'production', rollout: 75 },
  { name: 'Custom Integrations', key: 'custom_integrations', status: false, description: 'Allow tenants to build custom integrations', env: 'development', rollout: 0 },
  { name: 'Sentiment Analysis', key: 'sentiment_analysis', status: true, description: 'Real-time sentiment analysis on messages', env: 'production', rollout: 100 },
  { name: 'Smart Suggestions', key: 'smart_suggestions', status: true, description: 'AI-powered reply suggestions for agents', env: 'production', rollout: 90 },
];

const envTone: Record<string, 'success' | 'warning' | 'error' | 'primary'> = {
  production: 'success',
  staging: 'warning',
  development: 'primary',
};

export default function FeatureFlags() {
  return (
    <AdminPage
      title="Feature Flags"
      subtitle="Control feature rollout across environments"
      icon={<Layers className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> New Flag
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Flags" value="10" icon={<Layers className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Enabled" value="7" icon={<Layers className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Disabled" value="3" icon={<Layers className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="In Production" value="6" icon={<Globe className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input placeholder="Search feature flags..." icon={<Search className="w-4 h-4" />} />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Environments' },
              { value: 'production', label: 'Production' },
              { value: 'staging', label: 'Staging' },
              { value: 'development', label: 'Development' },
            ]}
          />
        </div>
      </GlassCard>

      <div className="space-y-3">
        {flags.map((f) => (
          <GlassCard key={f.key} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0 flex-1">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  f.status ? 'bg-success-500/10 text-success-500' : 'bg-neutral-500/10 text-neutral-400'
                }`}>
                  <Layers className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{f.name}</span>
                    <Badge tone={envTone[f.env]}>{f.env}</Badge>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <code className="text-xs font-mono px-2 py-0.5 rounded-md bg-neutral-500/10 flex items-center gap-1">
                      <Code2 className="w-3 h-3" /> {f.key}
                    </code>
                  </div>
                  <p className="text-sm text-neutral-500">{f.description}</p>
                  {f.status && f.rollout < 100 && (
                    <div className="mt-3 max-w-xs">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-500">Rollout</span>
                        <span className="font-semibold">{f.rollout}%</span>
                      </div>
                      <div className="h-2 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-500 rounded-full transition-all" style={{ width: `${f.rollout}%` }} />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input type="checkbox" defaultChecked={f.status} className="sr-only peer" />
                <div className="w-12 h-6 bg-neutral-200 dark:bg-neutral-700 rounded-full peer-checked:bg-success-500 transition-colors" />
                <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-6" />
              </label>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
