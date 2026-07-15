import { useState } from 'react';
import { Mail, Save, Send, CheckCircle2, Server, Lock } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

export default function SmtpSettings() {
  const [showPassword, setShowPassword] = useState(false);
  const [enableSmtp, setEnableSmtp] = useState(true);
  const [enableTracking, setEnableTracking] = useState(true);

  return (
    <AdminPage
      title="SMTP Settings"
      subtitle="Email server configuration & delivery"
      icon={<Mail className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Sent (24h)" value="14,820" icon={<Mail className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Delivery Rate" value="97.8%" icon={<CheckCircle2 className="w-5 h-5" />} trend={1} color="text-success-500" />
        <StatCard title="Avg Send Time" value="1.2s" icon={<Server className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Queue" value="42" icon={<Mail className="w-5 h-5" />} color="text-neutral-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary-500" />
              <h3 className="font-display text-lg font-bold">SMTP Server</h3>
            </div>
            <Toggle checked={enableSmtp} onChange={setEnableSmtp} />
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="SMTP Host" defaultValue="smtp.sendgrid.net" />
              <Input label="SMTP Port" type="number" defaultValue="587" />
            </div>
            <Input label="SMTP Username" defaultValue="apikey" icon={<Mail className="w-4 h-4" />} />
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">SMTP Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  defaultValue="SG.••••••••••••••••••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  {showPassword ? '🙈' : <Lock className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Select
              label="Encryption"
              options={[
                { value: 'tls', label: 'TLS (recommended)' },
                { value: 'ssl', label: 'SSL' },
                { value: 'starttls', label: 'STARTTLS' },
                { value: 'none', label: 'None (not recommended)' },
              ]}
            />
            <Select
              label="Authentication"
              options={[
                { value: 'plain', label: 'PLAIN' },
                { value: 'login', label: 'LOGIN' },
                { value: 'cram-md5', label: 'CRAM-MD5' },
                { value: 'none', label: 'None' },
              ]}
            />
            <div className="flex items-center gap-2 p-3 rounded-xl glass">
              <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Connected</Badge>
              <span className="text-xs text-neutral-500">SMTP server responding</span>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Mail className="w-5 h-5 text-success-500" />
              <h3 className="font-display text-lg font-bold">Sender Configuration</h3>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="From Email" defaultValue="noreply@omnireply.io" />
                <Input label="From Name" defaultValue="OmniReply AI" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Reply-To Email" defaultValue="support@omnireply.io" />
                <Input label="Bounce Email" defaultValue="bounce@omnireply.io" />
              </div>
              <Input label="Return-Path" defaultValue="mail.omnireply.io" />
              <Textarea label="Default Email Footer" rows={3} defaultValue={'OmniReply AI — AI-powered customer engagement\nYou received this email because you have an OmniReply account.\n© 2024 OmniReply AI Inc.'} />
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Email Tracking</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Open Tracking</div>
                  <div className="text-xs text-neutral-500">Track when emails are opened</div>
                </div>
                <Toggle checked={enableTracking} onChange={setEnableTracking} />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Click Tracking</div>
                  <div className="text-xs text-neutral-500">Rewrite links to track clicks</div>
                </div>
                <Toggle checked={true} onChange={() => {}} />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Unsubscribe Header</div>
                  <div className="text-xs text-neutral-500">Add List-Unsubscribe header</div>
                </div>
                <Toggle checked={true} onChange={() => {}} />
              </label>
            </div>
          </GlassCard>
        </div>
      </div>

      <GlassCard className="p-6 mt-5">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-lg font-bold">Test Email</h3>
          <Button variant="secondary" size="md">
            <Send className="w-4 h-4" /> Send Test
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Test Recipient" placeholder="you@example.com" defaultValue="admin@omnireply.io" />
          <Input label="Test Subject" defaultValue="OmniReply SMTP Test" />
        </div>
      </GlassCard>
    </AdminPage>
  );
}
