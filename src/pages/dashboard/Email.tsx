import { Mail, CheckCircle2, Server, Plus, Edit3, Trash2, Bell } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';

const emailTemplates = [
  { id: 'et1', name: 'Order Confirmation', subject: 'Your order #{{order_id}} is confirmed!', status: 'active' },
  { id: 'et2', name: 'Shipping Notification', subject: 'Your order has shipped!', status: 'active' },
  { id: 'et3', name: 'Password Reset', subject: 'Reset your password', status: 'active' },
  { id: 'et4', name: 'Welcome Email', subject: 'Welcome to OmniReply, {{name}}!', status: 'active' },
  { id: 'et5', name: 'Cart Abandonment', subject: 'You left something behind...', status: 'draft' },
];

const autoReplyRules = [
  { id: 'ar1', condition: 'Subject contains "refund"', action: 'Forward to billing team', status: 'active' },
  { id: 'ar2', condition: 'From VIP customers', action: 'Priority response within 1h', status: 'active' },
  { id: 'ar3', condition: 'After business hours', action: 'Send away message', status: 'active' },
  { id: 'ar4', condition: 'Subject contains "invoice"', action: 'Auto-attach latest invoice', status: 'paused' },
];

export default function Email() {
  return (
    <DashboardPage
      title="Email"
      subtitle="Configure your email channel and SMTP settings"
      icon={<Mail className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Add Template</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Connection" value="Connected" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Emails Today" value="542" icon={<Mail className="w-5 h-5" />} trend={4.2} color="text-primary-500" />
        <StatCard title="Auto-Replied" value="324" icon={<Mail className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Response Rate" value="89%" icon={<Mail className="w-5 h-5" />} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* SMTP config */}
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Server className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold">SMTP Configuration</h3>
          </div>
          <div className="space-y-4">
            <Input label="SMTP Host" defaultValue="smtp.gmail.com" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Port" defaultValue="587" />
              <Select
                label="Encryption"
                options={[
                  { value: 'tls', label: 'TLS' },
                  { value: 'ssl', label: 'SSL' },
                  { value: 'none', label: 'None' },
                ]}
              />
            </div>
            <Input label="Username" defaultValue="support@omnireply.ai" />
            <Input label="Password" type="password" defaultValue="••••••••••••" />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Enable SMTP</span>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1">Save Settings</Button>
              <Button variant="secondary">Test Connection</Button>
            </div>
          </div>
        </GlassCard>

        {/* Auto-reply rules */}
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold">Auto-Reply Rules</h3>
            </div>
            <Button variant="ghost" size="sm"><Plus className="w-3.5 h-3.5" /> Add Rule</Button>
          </div>
          <div className="space-y-3">
            {autoReplyRules.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="text-xs text-neutral-500 mb-1">If:</div>
                    <div className="text-sm font-medium">{r.condition}</div>
                  </div>
                  <Badge tone={r.status === 'active' ? 'success' : 'neutral'}>{r.status}</Badge>
                </div>
                <div className="text-xs text-neutral-500 mb-1">Then:</div>
                <div className="text-sm text-primary-500 font-medium">{r.action}</div>
                <div className="flex gap-2 mt-3">
                  <button className="text-neutral-400 hover:text-primary-500 transition-colors"><Edit3 className="w-3.5 h-3.5" /></button>
                  <button className="text-neutral-400 hover:text-error-500 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Email templates */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Email Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {emailTemplates.map((t) => (
            <GlassCard key={t.id} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <Mail className="w-5 h-5" />
                </div>
                <Badge tone={t.status === 'active' ? 'success' : 'neutral'}>{t.status}</Badge>
              </div>
              <h4 className="font-semibold text-sm mb-1">{t.name}</h4>
              <p className="text-xs text-neutral-500 mb-4 truncate">{t.subject}</p>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" className="flex-1"><Edit3 className="w-3.5 h-3.5" /> Edit</Button>
                <Button variant="ghost" size="sm" className="!text-error-500"><Trash2 className="w-3.5 h-3.5" /></Button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </DashboardPage>
  );
}
