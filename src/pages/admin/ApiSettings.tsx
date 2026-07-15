import { useState } from 'react';
import { Key, Save, Globe, Zap, Shield, Copy, RefreshCw } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

export default function ApiSettings() {
  const [enableCors, setEnableCors] = useState(true);
  const [enableRateLimit, setEnableRateLimit] = useState(true);
  const [enableWebhooks, setEnableWebhooks] = useState(true);
  const [enablePublicApi, setEnablePublicApi] = useState(true);

  return (
    <AdminPage
      title="API Settings"
      subtitle="Configure platform API access & security"
      icon={<Key className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Key className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">API Configuration</h3>
          </div>
          <div className="space-y-4">
            <Input label="API Version" defaultValue="v2" />
            <Input label="Base URL" defaultValue="https://api.omnireply.io" icon={<Globe className="w-4 h-4" />} />
            <Select
              label="API Protocol"
              options={[
                { value: 'rest', label: 'REST' },
                { value: 'graphql', label: 'GraphQL' },
                { value: 'both', label: 'REST + GraphQL' },
              ]}
            />
            <Select
              label="Authentication Method"
              options={[
                { value: 'bearer', label: 'Bearer Token' },
                { value: 'apikey', label: 'API Key (Header)' },
                { value: 'oauth2', label: 'OAuth 2.0' },
              ]}
            />
            <div className="p-4 rounded-xl glass border-2 border-primary-500/20">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">Master API Key</span>
                <Badge tone="primary">Production</Badge>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 px-3 py-2 rounded-lg glass font-mono text-xs">omr_live_sk_8j2nx9q4kp7m2v3r6t8w0y1z</code>
                <button className="p-2 rounded-lg glass hover:bg-primary-500/10 text-primary-500"><Copy className="w-4 h-4" /></button>
                <button className="p-2 rounded-lg glass hover:bg-primary-500/10 text-primary-500"><RefreshCw className="w-4 h-4" /></button>
              </div>
              <p className="text-xs text-neutral-500 mt-2">This key has full platform access. Keep it secure.</p>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Zap className="w-5 h-5 text-warning-500" />
              <h3 className="font-display text-lg font-bold">Rate Limiting</h3>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Enable Rate Limiting</div>
                  <div className="text-xs text-neutral-500">Protect API from abuse</div>
                </div>
                <Toggle checked={enableRateLimit} onChange={setEnableRateLimit} />
              </label>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Requests / min" type="number" defaultValue="1000" />
                <Input label="Burst Limit" type="number" defaultValue="200" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Input label="Requests / day" type="number" defaultValue="100000" />
                <Input label="Concurrent connections" type="number" defaultValue="50" />
              </div>
              <Select
                label="Rate Limit Strategy"
                options={[
                  { value: 'token', label: 'Token Bucket' },
                  { value: 'leaky', label: 'Leaky Bucket' },
                  { value: 'sliding', label: 'Sliding Window' },
                ]}
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Shield className="w-5 h-5 text-error-500" />
              <h3 className="font-display text-lg font-bold">CORS & Security</h3>
            </div>
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Enable CORS</div>
                  <div className="text-xs text-neutral-500">Allow cross-origin requests</div>
                </div>
                <Toggle checked={enableCors} onChange={setEnableCors} />
              </label>
              <Textarea
                label="Allowed Origins (one per line)"
                defaultValue={'https://app.omnireply.io\nhttps://admin.omnireply.io\nhttps://*.omnireply.io'}
                rows={4}
              />
              <Select
                label="IP Whitelist Mode"
                options={[
                  { value: 'none', label: 'No restriction' },
                  { value: 'whitelist', label: 'Whitelist only' },
                  { value: 'blacklist', label: 'Blacklist specific IPs' },
                ]}
              />
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-success-500" />
              <h3 className="font-display text-lg font-bold">Webhooks</h3>
            </div>
            <Toggle checked={enableWebhooks} onChange={setEnableWebhooks} />
          </div>
          <div className="space-y-4">
            <Input label="Webhook Signature Secret" type="password" defaultValue="••••••••••••••" />
            <Select
              label="Default Retry Policy"
              options={[
                { value: 'exponential', label: 'Exponential backoff (5 attempts)' },
                { value: 'linear', label: 'Linear (3 attempts)' },
                { value: 'none', label: 'No retries' },
              ]}
            />
            <Input label="Webhook Timeout (seconds)" type="number" defaultValue="30" />
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-primary-500" />
              <h3 className="font-display text-lg font-bold">Public API Access</h3>
            </div>
            <Toggle checked={enablePublicApi} onChange={setEnablePublicApi} />
          </div>
          <div className="space-y-4">
            <Select
              label="API Documentation Visibility"
              options={[
                { value: 'public', label: 'Public (no auth)' },
                { value: 'auth', label: 'Authenticated only' },
                { value: 'private', label: 'Private' },
              ]}
            />
            <Input label="API Documentation URL" defaultValue="https://docs.omnireply.io" />
            <Input label="Developer Portal URL" defaultValue="https://developers.omnireply.io" />
            <div className="flex items-center gap-2 p-3 rounded-xl glass">
              <Badge tone="success">200 OK</Badge>
              <span className="text-sm text-neutral-500">API status: operational</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </AdminPage>
  );
}
