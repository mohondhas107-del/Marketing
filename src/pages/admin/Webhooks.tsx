import { useState } from 'react';
import { Webhook, Plus, Copy, Trash2, Send, Check, X, Clock } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';

const webhooks = [
  { url: 'https://api.acme.com/webhooks/omnireply', events: ['message.created', 'conversation.resolved'], status: 'active', lastDelivery: '2 min ago', success: 99.8 },
  { url: 'https://hooks.globex.com/v2/omnireply', events: ['tenant.updated', 'user.created'], status: 'active', lastDelivery: '15 min ago', success: 100 },
  { url: 'https://api.initech.com/hooks/events', events: ['message.created', 'ai.classified'], status: 'active', lastDelivery: '1 hour ago', success: 98.2 },
  { url: 'https://staging.umbrella.com/webhook', events: ['conversation.resolved', 'ticket.created'], status: 'inactive', lastDelivery: '3 days ago', success: 94.5 },
  { url: 'https://api.stark.com/v1/webhooks/omni', events: ['message.created', 'conversation.resolved', 'ai.classified', 'ticket.created'], status: 'active', lastDelivery: '5 min ago', success: 99.9 },
  { url: 'https://hooks.wayne.com/omnireply/events', events: ['billing.updated'], status: 'failing', lastDelivery: '2 hours ago', success: 78.4 },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  inactive: 'neutral',
  failing: 'error',
};

export default function Webhooks() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Webhooks"
      subtitle="Manage webhook endpoints for event delivery"
      icon={<Webhook className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> Create Webhook
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Webhooks" value="6" icon={<Webhook className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active" value="4" icon={<Webhook className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Failing" value="1" icon={<Webhook className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="Deliveries (24h)" value="48.2K" icon={<Send className="w-5 h-5" />} trend={12} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <h3 className="font-display text-lg font-bold mb-4">Create New Webhook</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="md:col-span-2">
              <Input label="Endpoint URL" placeholder="https://your-app.com/webhooks/omnireply" />
            </div>
            <Select
              label="Event Type"
              options={[
                { value: 'all', label: 'All Events' },
                { value: 'message', label: 'Message Events' },
                { value: 'conversation', label: 'Conversation Events' },
                { value: 'tenant', label: 'Tenant Events' },
                { value: 'billing', label: 'Billing Events' },
              ]}
            />
            <Select
              label="Content Type"
              options={[
                { value: 'json', label: 'application/json' },
                { value: 'form', label: 'application/x-www-form-urlencoded' },
              ]}
            />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="rounded" />
              <span>message.created</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" defaultChecked className="rounded" />
              <span>conversation.resolved</span>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" className="rounded" />
              <span>ai.classified</span>
            </label>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button variant="primary" size="md">
              <Webhook className="w-4 h-4" /> Create Webhook
            </Button>
          </div>
        </GlassCard>
      )}

      <div className="space-y-3">
        {webhooks.map((w, i) => (
          <GlassCard key={i} className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0 flex-1">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  w.status === 'active' ? 'bg-success-500/10 text-success-500' : w.status === 'failing' ? 'bg-error-500/10 text-error-500' : 'bg-neutral-500/10 text-neutral-500'
                }`}>
                  <Webhook className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <code className="text-sm font-mono font-semibold truncate">{w.url}</code>
                    <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 shrink-0">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {w.events.map((e) => (
                      <code key={e} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-600 dark:text-primary-400">
                        {e}
                      </code>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-500">
                    <Clock className="w-3 h-3" /> {w.lastDelivery}
                  </div>
                  <div className={`text-xs font-semibold ${w.success > 95 ? 'text-success-500' : 'text-error-500'}`}>
                    {w.success}% success
                  </div>
                </div>
                <Badge tone={statusTone[w.status]}>
                  {w.status === 'active' ? <Check className="w-3 h-3" /> : w.status === 'failing' ? <X className="w-3 h-3" /> : null}
                  {w.status}
                </Badge>
                <button className="text-error-500 hover:text-error-600 p-1.5 rounded-lg hover:bg-error-500/10">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
