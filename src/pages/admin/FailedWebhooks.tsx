import { useState } from 'react';
import { Webhook, Search, RotateCw, Trash2, Eye, AlertTriangle, Zap } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const failedWebhooks = [
  { url: 'https://acme.com/webhooks/omnireply', workspace: 'Acme Corp', event: 'message.received', error: 'Connection timeout (30s)', attempts: 5, lastAttempt: 'Dec 8, 2024 14:22' },
  { url: 'https://globex.com/api/wh', workspace: 'Globex Inc', event: 'conversation.ended', error: 'HTTP 500 Internal Server Error', attempts: 3, lastAttempt: 'Dec 8, 2024 13:48' },
  { url: 'https://initech.io/hooks/ai', workspace: 'Initech', event: 'ai.response', error: 'SSL certificate invalid', attempts: 8, lastAttempt: 'Dec 8, 2024 12:15' },
  { url: 'https://umbrella.com/wb/evt', workspace: 'Umbrella Ltd', event: 'message.sent', error: 'DNS resolution failed', attempts: 4, lastAttempt: 'Dec 8, 2024 11:30' },
  { url: 'https://stark.com/api/v2/hooks', workspace: 'Stark Industries', event: 'contact.created', error: 'HTTP 401 Unauthorized', attempts: 6, lastAttempt: 'Dec 8, 2024 10:05' },
  { url: 'https://wayne.com/webhooks/msg', workspace: 'Wayne Enterprises', event: 'message.received', error: 'Connection refused', attempts: 3, lastAttempt: 'Dec 7, 2024 18:42' },
  { url: 'https://soylent.com/hook', workspace: 'Soylent Co', event: 'ai.response', error: 'Response too large (10MB limit)', attempts: 2, lastAttempt: 'Dec 7, 2024 16:20' },
  { url: 'https://cyberdyne.io/api/webhook', workspace: 'Cyberdyne', event: 'conversation.started', error: 'HTTP 502 Bad Gateway', attempts: 7, lastAttempt: 'Dec 7, 2024 14:08' },
];

const eventTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  'message.received': 'primary',
  'message.sent': 'success',
  'conversation.ended': 'neutral',
  'conversation.started': 'success',
  'ai.response': 'warning',
  'contact.created': 'primary',
};

export default function FailedWebhooks() {
  const [search, setSearch] = useState('');
  const [eventFilter, setEventFilter] = useState('all');

  const filtered = failedWebhooks.filter((w) => {
    const ms = !search || w.url.toLowerCase().includes(search.toLowerCase()) || w.workspace.toLowerCase().includes(search.toLowerCase()) || w.error.toLowerCase().includes(search.toLowerCase());
    const me = eventFilter === 'all' || w.event === eventFilter;
    return ms && me;
  });

  return (
    <AdminPage
      title="Failed Webhooks"
      subtitle="Failed webhook delivery log & diagnostics"
      icon={<Webhook className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Failed (24h)" value="128" icon={<AlertTriangle className="w-5 h-5" />} trend={-15} color="text-error-500" />
        <StatCard title="Total Attempts" value="1,842" icon={<Zap className="w-5 h-5" />} trend={8} color="text-primary-500" />
        <StatCard title="Avg Attempts" value="3.2" icon={<RotateCw className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Success Rate" value="93.1%" icon={<Webhook className="w-5 h-5" />} trend={2} color="text-success-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by URL, workspace, or error..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Events' },
              { value: 'message.received', label: 'message.received' },
              { value: 'message.sent', label: 'message.sent' },
              { value: 'conversation.started', label: 'conversation.started' },
              { value: 'conversation.ended', label: 'conversation.ended' },
              { value: 'ai.response', label: 'ai.response' },
              { value: 'contact.created', label: 'contact.created' },
            ]}
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'url',
            label: 'URL',
            render: (r) => (
              <div>
                <div className="font-mono text-xs truncate max-w-xs">{r.url}</div>
                <div className="text-xs text-neutral-500">{r.workspace}</div>
              </div>
            ),
          },
          { key: 'event', label: 'Event', render: (r) => <Badge tone={eventTone[r.event]}>{r.event}</Badge> },
          { key: 'error', label: 'Error', render: (r) => <span className="text-error-500 text-xs font-medium">{r.error}</span> },
          { key: 'attempts', label: 'Attempts', render: (r) => <Badge tone={r.attempts >= 5 ? 'error' : 'warning'}>{r.attempts}</Badge> },
          { key: 'lastAttempt', label: 'Last Attempt', render: (r) => <span className="text-neutral-500 text-xs">{r.lastAttempt}</span> },
          {
            key: 'actions',
            label: 'Actions',
            render: () => (
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-primary-500/10 text-primary-500" title="Retry">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-neutral-500/10 text-neutral-400" title="View payload">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-error-500/10 text-error-500" title="Discard">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
          },
        ]}
        data={filtered}
        empty="No failed webhooks"
      />
    </AdminPage>
  );
}
