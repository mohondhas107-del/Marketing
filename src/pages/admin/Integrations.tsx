import { GitBranch, Plus, Search, Check, X, Webhook, Plug, MessageSquare, Mail, Code } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Form';

const integrations = [
  { name: 'Slack', category: 'Communication', status: 'connected', webhook: 'https://hooks.slack.com/services/T0••••/B0••••/••••', icon: MessageSquare, color: 'bg-purple-500' },
  { name: 'GitHub', category: 'Developer', status: 'connected', webhook: 'https://api.github.com/repos/omnireply/••••/hooks/••••', icon: Code, color: 'bg-neutral-700' },
  { name: 'WhatsApp Business', category: 'Messaging', status: 'connected', webhook: 'https://graph.facebook.com/v18/••••/webhooks', icon: MessageSquare, color: 'bg-success-500' },
  { name: 'SendGrid', category: 'Email', status: 'connected', webhook: 'https://api.sendgrid.com/v3/webhooks/••••', icon: Mail, color: 'bg-primary-500' },
  { name: 'Twilio', category: 'Messaging', status: 'disconnected', webhook: '—', icon: MessageSquare, color: 'bg-error-500' },
  { name: 'Discord', category: 'Communication', status: 'disconnected', webhook: '—', icon: MessageSquare, color: 'bg-indigo-500' },
  { name: 'Microsoft Teams', category: 'Communication', status: 'connected', webhook: 'https://outlook.office.com/webhook/••••', icon: MessageSquare, color: 'bg-blue-500' },
  { name: 'Zendesk', category: 'Support', status: 'connected', webhook: 'https://omnireply.zendesk.com/api/v2/webhooks/••••', icon: MessageSquare, color: 'bg-emerald-500' },
  { name: 'Intercom', category: 'Support', status: 'disconnected', webhook: '—', icon: MessageSquare, color: 'bg-blue-600' },
  { name: 'Linear', category: 'Project Management', status: 'connected', webhook: 'https://api.linear.app/webhooks/••••', icon: GitBranch, color: 'bg-indigo-600' },
  { name: 'Notion', category: 'Productivity', status: 'disconnected', webhook: '—', icon: MessageSquare, color: 'bg-neutral-600' },
  { name: 'Telegram', category: 'Messaging', status: 'connected', webhook: 'https://api.telegram.org/bot••••/webhook', icon: MessageSquare, color: 'bg-sky-500' },
];

export default function Integrations() {
  return (
    <AdminPage
      title="Integrations"
      subtitle="Connect and manage third-party integrations"
      icon={<GitBranch className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Browse Marketplace
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Integrations" value="12" icon={<Plug className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Connected" value="8" icon={<Check className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Disconnected" value="4" icon={<X className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="Categories" value="6" icon={<GitBranch className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <Input placeholder="Search integrations..." icon={<Search className="w-4 h-4" />} />
      </GlassCard>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {integrations.map((int) => (
          <GlassCard key={int.name} className="p-5 group">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl ${int.color} flex items-center justify-center text-white`}>
                <int.icon className="w-6 h-6" />
              </div>
              <Badge tone={int.status === 'connected' ? 'success' : 'neutral'}>
                {int.status === 'connected' ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                {int.status}
              </Badge>
            </div>

            <div className="mb-3">
              <div className="font-display font-bold">{int.name}</div>
              <div className="text-xs text-neutral-500">{int.category}</div>
            </div>

            {int.status === 'connected' ? (
              <div className="mb-4">
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1">
                  <Webhook className="w-3 h-3" /> Webhook URL
                </div>
                <code className="text-[10px] font-mono px-2 py-1 rounded-md bg-neutral-500/10 block truncate">
                  {int.webhook}
                </code>
              </div>
            ) : (
              <div className="mb-4 text-xs text-neutral-400 italic">Not configured</div>
            )}

            <Button
              variant={int.status === 'connected' ? 'secondary' : 'primary'}
              size="sm"
              className="w-full"
            >
              {int.status === 'connected' ? 'Configure' : 'Connect'}
            </Button>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
