import { useState } from 'react';
import { AlertTriangle, Search, RotateCw, Trash2, MessageCircle, Send, Instagram, Mail, Eye } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const failedMessages = [
  { workspace: 'Acme Corp', recipient: '+1 415 555 0192', channel: 'whatsapp', error: 'Recipient not opted in', timestamp: 'Dec 8, 2024 14:22', retries: 3 },
  { workspace: 'Globex Inc', recipient: 'maria@gmail.com', channel: 'email', error: 'SMTP timeout', timestamp: 'Dec 8, 2024 13:48', retries: 2 },
  { workspace: 'Initech', recipient: '@initech.official', channel: 'instagram', error: 'Rate limit exceeded', timestamp: 'Dec 8, 2024 12:15', retries: 5 },
  { workspace: 'Umbrella Ltd', recipient: '+1 212 555 0148', channel: 'whatsapp', error: 'Template not approved', timestamp: 'Dec 8, 2024 11:30', retries: 1 },
  { workspace: 'Stark Industries', recipient: 'david@stark.com', channel: 'email', error: 'Mailbox full', timestamp: 'Dec 8, 2024 10:05', retries: 2 },
  { workspace: 'Wayne Enterprises', recipient: '+1 212 555 0199', channel: 'whatsapp', error: 'Invalid phone number', timestamp: 'Dec 7, 2024 18:42', retries: 4 },
  { workspace: 'Soylent Co', recipient: 'Acme Official', channel: 'messenger', error: 'Page access token expired', timestamp: 'Dec 7, 2024 16:20', retries: 3 },
  { workspace: 'Cyberdyne', recipient: '+1 408 555 0163', channel: 'whatsapp', error: '24-hour window expired', timestamp: 'Dec 7, 2024 14:08', retries: 1 },
];

const channelMeta: Record<string, { icon: typeof MessageCircle; tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral' }> = {
  whatsapp: { icon: MessageCircle, tone: 'success' },
  messenger: { icon: Send, tone: 'primary' },
  instagram: { icon: Instagram, tone: 'warning' },
  email: { icon: Mail, tone: 'neutral' },
};

export default function FailedMessages() {
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');

  const filtered = failedMessages.filter((f) => {
    const ms = !search || f.workspace.toLowerCase().includes(search.toLowerCase()) || f.recipient.toLowerCase().includes(search.toLowerCase()) || f.error.toLowerCase().includes(search.toLowerCase());
    const mc = channelFilter === 'all' || f.channel === channelFilter;
    return ms && mc;
  });

  return (
    <AdminPage
      title="Failed Messages"
      subtitle="Message delivery failures & retry management"
      icon={<AlertTriangle className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Failed (24h)" value="842" icon={<AlertTriangle className="w-5 h-5" />} trend={-8} color="text-error-500" />
        <StatCard title="Retry Success" value="68%" icon={<RotateCw className="w-5 h-5" />} trend={4} color="text-success-500" />
        <StatCard title="Permanently Failed" value="184" icon={<AlertTriangle className="w-5 h-5" />} trend={12} color="text-error-500" />
        <StatCard title="Failure Rate" value="0.7%" icon={<AlertTriangle className="w-5 h-5" />} trend={-0.2} color="text-warning-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by workspace, recipient, or error..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Channels' },
              { value: 'whatsapp', label: 'WhatsApp' },
              { value: 'messenger', label: 'Messenger' },
              { value: 'instagram', label: 'Instagram' },
              { value: 'email', label: 'Email' },
            ]}
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'workspace', label: 'Workspace' },
          { key: 'recipient', label: 'Recipient', render: (r) => <span className="font-mono text-xs">{r.recipient}</span> },
          {
            key: 'channel',
            label: 'Channel',
            render: (r) => {
              const meta = channelMeta[r.channel];
              const Icon = meta.icon;
              return <Badge tone={meta.tone}><Icon className="w-3 h-3" /> {r.channel}</Badge>;
            },
          },
          { key: 'error', label: 'Error', render: (r) => <span className="text-error-500 text-xs font-medium">{r.error}</span> },
          { key: 'retries', label: 'Retries', render: (r) => <Badge tone={r.retries >= 4 ? 'error' : 'warning'}>{r.retries}</Badge> },
          { key: 'timestamp', label: 'Timestamp', render: (r) => <span className="text-neutral-500 text-xs">{r.timestamp}</span> },
          {
            key: 'actions',
            label: 'Actions',
            render: () => (
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-primary-500/10 text-primary-500" title="Retry">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-neutral-500/10 text-neutral-400" title="View">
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
        empty="No failed messages"
      />

      <div className="flex justify-end mt-5">
        <Button variant="danger" size="md">
          <RotateCw className="w-4 h-4" /> Retry All Failed
        </Button>
      </div>
    </AdminPage>
  );
}
