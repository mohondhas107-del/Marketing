import { useState } from 'react';
import { Globe, Save, Key, Eye, EyeOff, CheckCircle2, AlertTriangle, Webhook, MessageCircle } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Badge from '../../components/ui/Badge';

export default function MetaSettings() {
  const [showSecret, setShowSecret] = useState(false);
  const [showToken, setShowToken] = useState(false);

  return (
    <AdminPage
      title="Meta Settings"
      subtitle="Facebook & WhatsApp Business API configuration"
      icon={<Globe className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="WhatsApp Accounts" value="6,210" icon={<MessageCircle className="w-5 h-5" />} trend={9} color="text-success-500" />
        <StatCard title="Messenger Pages" value="4,128" icon={<MessageCircle className="w-5 h-5" />} trend={6} color="text-primary-500" />
        <StatCard title="API Status" value="Healthy" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Webhook Events" value="842K" icon={<Webhook className="w-5 h-5" />} trend={22} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Key className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">App Credentials</h3>
          </div>
          <div className="space-y-4">
            <Input label="App ID" defaultValue="1084291701234567" />
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">App Secret</label>
              <div className="relative">
                <input
                  type={showSecret ? 'text' : 'password'}
                  defaultValue="a8b2c4d6e0f2a4b6c8d0e2f4a6b8c0d2"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
                <button
                  onClick={() => setShowSecret(!showSecret)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Webhook Verify Token</label>
              <div className="relative">
                <input
                  type={showToken ? 'text' : 'password'}
                  defaultValue="omnireply_verify_token_8j2nx9"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
                <button
                  onClick={() => setShowToken(!showToken)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Select
              label="Graph API Version"
              options={[
                { value: 'v21.0', label: 'v21.0 (Latest)' },
                { value: 'v20.0', label: 'v20.0' },
                { value: 'v19.0', label: 'v19.0' },
                { value: 'v18.0', label: 'v18.0 (Deprecated)' },
              ]}
            />
            <div className="flex items-center gap-2 p-3 rounded-xl glass">
              <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Verified</Badge>
              <span className="text-sm text-neutral-500">Webhook endpoint verified</span>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <MessageCircle className="w-5 h-5 text-success-500" />
              <h3 className="font-display text-lg font-bold">WhatsApp Business</h3>
            </div>
            <div className="space-y-4">
              <Input label="Business Account ID" defaultValue="102938475610" />
              <Input label="Phone Number ID" defaultValue="108472910384567" />
              <Input label="WhatsApp Business Verification Token" defaultValue="waba_verify_8j2nx9" />
              <Input label="System User Access Token" type="password" defaultValue="••••••••••••••••••" />
              <Select
                label="Default Message Template Language"
                options={[
                  { value: 'en_US', label: 'English (US)' },
                  { value: 'en_GB', label: 'English (UK)' },
                  { value: 'es_ES', label: 'Spanish' },
                  { value: 'fr_FR', label: 'French' },
                  { value: 'de_DE', label: 'German' },
                  { value: 'pt_BR', label: 'Portuguese (BR)' },
                ]}
              />
              <Select
                label="Cloud API Version"
                options={[
                  { value: 'v21.0', label: 'v21.0' },
                  { value: 'v20.0', label: 'v20.0' },
                ]}
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Webhook className="w-5 h-5 text-warning-500" />
              <h3 className="font-display text-lg font-bold">Webhook Configuration</h3>
            </div>
            <div className="space-y-4">
              <Input label="Webhook Callback URL" defaultValue="https://api.omnireply.io/webhooks/meta" />
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">Subscribed Fields</label>
                <div className="grid grid-cols-2 gap-2">
                  {['messages', 'message_deliveries', 'message_reads', 'message_reactions', 'messaging_postbacks', 'messaging_referrals', 'standby', 'message_echoes'].map((field) => (
                    <label key={field} className="flex items-center gap-2 p-2 rounded-lg glass text-xs">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded accent-primary-500" />
                      <span className="font-mono">{field}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminPage>
  );
}
