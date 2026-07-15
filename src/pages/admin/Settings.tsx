import { useState } from 'react';
import { Settings as SettingsIcon, Save, Building2, Shield, Gauge, Mail } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

const tabs = [
  { id: 'general', label: 'General', icon: Building2 },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'limits', label: 'Limits', icon: Gauge },
  { id: 'email', label: 'Email', icon: Mail },
];

export default function SettingsPage() {
  const [active, setActive] = useState('general');

  return (
    <AdminPage
      title="System Settings"
      subtitle="Configure platform-wide settings and preferences"
      icon={<SettingsIcon className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        <GlassCard className="p-3 h-fit lg:sticky lg:top-6">
          <div className="space-y-1">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active === t.id ? 'glass border-2 border-primary-500/50 text-primary-600 dark:text-primary-400' : 'text-neutral-500 hover:bg-primary-500/5'
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </div>
        </GlassCard>

        <div className="lg:col-span-3 space-y-5">
          {active === 'general' && (
            <GlassCard className="p-6">
              <h3 className="font-display text-lg font-bold mb-5">General Settings</h3>
              <div className="space-y-4">
                <Input label="Platform Name" defaultValue="OmniReply AI" />
                <Input label="Support Email" defaultValue="support@omnireply.io" icon={<Mail className="w-4 h-4" />} />
                <Input label="Platform URL" defaultValue="https://app.omnireply.io" />
                <Select
                  label="Default Language"
                  options={[
                    { value: 'en', label: 'English' },
                    { value: 'es', label: 'Spanish' },
                    { value: 'fr', label: 'French' },
                    { value: 'de', label: 'German' },
                    { value: 'ja', label: 'Japanese' },
                  ]}
                />
                <Select
                  label="Default Timezone"
                  options={[
                    { value: 'utc', label: 'UTC' },
                    { value: 'est', label: 'America/New_York (EST)' },
                    { value: 'pst', label: 'America/Los_Angeles (PST)' },
                    { value: 'gmt', label: 'Europe/London (GMT)' },
                    { value: 'cet', label: 'Europe/Paris (CET)' },
                  ]}
                />
                <Textarea label="Platform Description" defaultValue="AI-powered customer engagement platform for modern businesses." rows={3} />
              </div>
            </GlassCard>
          )}

          {active === 'security' && (
            <>
              <GlassCard className="p-6">
                <h3 className="font-display text-lg font-bold mb-5">Password Policy</h3>
                <div className="space-y-4">
                  <Select
                    label="Minimum Password Length"
                    options={[
                      { value: '8', label: '8 characters' },
                      { value: '12', label: '12 characters' },
                      { value: '16', label: '16 characters' },
                    ]}
                  />
                  <div className="space-y-3">
                    <label className="flex items-center justify-between p-3 rounded-xl glass">
                      <span className="text-sm font-medium">Require uppercase letters</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl glass">
                      <span className="text-sm font-medium">Require numbers</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl glass">
                      <span className="text-sm font-medium">Require special characters</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    </label>
                    <label className="flex items-center justify-between p-3 rounded-xl glass">
                      <span className="text-sm font-medium">Password expiration (90 days)</span>
                      <input type="checkbox" className="w-5 h-5 rounded" />
                    </label>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="font-display text-lg font-bold mb-5">Two-Factor Authentication</h3>
                <label className="flex items-center justify-between p-4 rounded-xl glass border-2 border-error-500/20">
                  <div>
                    <div className="font-semibold">Require 2FA for all admins</div>
                    <div className="text-sm text-neutral-500">Enforce two-factor authentication for admin accounts</div>
                  </div>
                  <input type="checkbox" defaultChecked className="w-6 h-6 rounded" />
                </label>
              </GlassCard>

              <GlassCard className="p-6">
                <h3 className="font-display text-lg font-bold mb-5">IP Whitelist</h3>
                <Textarea
                  label="Allowed IP Addresses (one per line)"
                  defaultValue={'192.168.1.0/24\n10.0.0.0/8\n203.0.113.42'}
                  rows={4}
                />
                <p className="text-xs text-neutral-500 mt-2">Leave empty to allow all IPs. Supports CIDR notation.</p>
              </GlassCard>
            </>
          )}

          {active === 'limits' && (
            <GlassCard className="p-6">
              <h3 className="font-display text-lg font-bold mb-5">Rate & Storage Limits</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="API Rate Limit (requests/min)" defaultValue="1000" type="number" />
                  <Input label="WebSocket Connections / tenant" defaultValue="500" type="number" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="File Upload Max Size (MB)" defaultValue="50" type="number" />
                  <Input label="Storage Limit / tenant (GB)" defaultValue="100" type="number" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Messages / tenant / day" defaultValue="100000" type="number" />
                  <Input label="AI requests / tenant / day" defaultValue="50000" type="number" />
                </div>
                <Select
                  label="Rate Limit Strategy"
                  options={[
                    { value: 'token', label: 'Token Bucket' },
                    { value: 'leaky', label: 'Leaky Bucket' },
                    { value: 'fixed', label: 'Fixed Window' },
                    { value: 'sliding', label: 'Sliding Window' },
                  ]}
                />
              </div>
            </GlassCard>
          )}

          {active === 'email' && (
            <GlassCard className="p-6">
              <h3 className="font-display text-lg font-bold mb-5">SMTP Configuration</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="SMTP Host" defaultValue="smtp.sendgrid.net" />
                  <Input label="SMTP Port" defaultValue="587" type="number" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="SMTP Username" defaultValue="apikey" />
                  <Input label="SMTP Password" type="password" defaultValue="••••••••••••" />
                </div>
                <Select
                  label="Encryption"
                  options={[
                    { value: 'tls', label: 'TLS' },
                    { value: 'ssl', label: 'SSL' },
                    { value: 'none', label: 'None' },
                  ]}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="From Email" defaultValue="noreply@omnireply.io" />
                  <Input label="From Name" defaultValue="OmniReply AI" />
                </div>
                <Textarea label="Email Footer" defaultValue="OmniReply AI — AI-powered customer engagement platform" rows={2} />
                <div className="flex gap-2 pt-2">
                  <Button variant="secondary" size="md">Send Test Email</Button>
                </div>
              </div>
            </GlassCard>
          )}
        </div>
      </div>
    </AdminPage>
  );
}
