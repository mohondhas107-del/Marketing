import { useState } from 'react';
import { Globe, Search, MessageCircle, Send, Instagram, Mail, MoreVertical, Plus } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const channels = [
  { workspace: 'Acme Corp', channel: 'whatsapp', handle: '+1 415 555 0192', status: 'connected', date: 'Jan 12, 2023' },
  { workspace: 'Acme Corp', channel: 'messenger', handle: 'Acme Official', status: 'connected', date: 'Jan 15, 2023' },
  { workspace: 'Globex Inc', channel: 'whatsapp', handle: '+44 20 7946 0823', status: 'connected', date: 'Mar 3, 2023' },
  { workspace: 'Initech', channel: 'instagram', handle: '@initech.official', status: 'connected', date: 'Apr 18, 2023' },
  { workspace: 'Umbrella Ltd', channel: 'whatsapp', handle: '+1 212 555 0148', status: 'connected', date: 'Feb 22, 2023' },
  { workspace: 'Umbrella Ltd', channel: 'messenger', handle: 'Umbrella Care', status: 'disconnected', date: 'Feb 25, 2023' },
  { workspace: 'Stark Industries', channel: 'whatsapp', handle: '+1 310 555 0177', status: 'connected', date: 'Nov 1, 2024' },
  { workspace: 'Wayne Enterprises', channel: 'email', handle: 'support@wayne.com', status: 'connected', date: 'Jun 14, 2023' },
  { workspace: 'Soylent Co', channel: 'instagram', handle: '@soylentlife', status: 'error', date: 'Aug 5, 2024' },
  { workspace: 'Cyberdyne', channel: 'whatsapp', handle: '+1 408 555 0163', status: 'connected', date: 'Jul 20, 2023' },
  { workspace: 'Hooli', channel: 'messenger', handle: 'Hooli Support', status: 'connected', date: 'Sep 9, 2024' },
  { workspace: 'Pied Piper', channel: 'email', handle: 'hello@piedpiper.com', status: 'connected', date: 'Dec 4, 2024' },
];

const channelMeta: Record<string, { icon: typeof MessageCircle; tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral' }> = {
  whatsapp: { icon: MessageCircle, tone: 'success' },
  messenger: { icon: Send, tone: 'primary' },
  instagram: { icon: Instagram, tone: 'warning' },
  email: { icon: Mail, tone: 'neutral' },
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  connected: 'success',
  disconnected: 'neutral',
  error: 'error',
};

export default function ConnectedChannels() {
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = channels.filter((c) => {
    const ms = !search || c.workspace.toLowerCase().includes(search.toLowerCase()) || c.handle.toLowerCase().includes(search.toLowerCase());
    const mc = channelFilter === 'all' || c.channel === channelFilter;
    const mt = statusFilter === 'all' || c.status === statusFilter;
    return ms && mc && mt;
  });

  return (
    <AdminPage
      title="Connected Channels"
      subtitle="All messaging channels across the platform"
      icon={<Globe className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Add Channel
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Channels" value="12,840" icon={<Globe className="w-5 h-5" />} trend={11} color="text-primary-500" />
        <StatCard title="WhatsApp" value="6,210" icon={<MessageCircle className="w-5 h-5" />} trend={9} color="text-success-500" />
        <StatCard title="Messenger" value="4,128" icon={<Send className="w-5 h-5" />} trend={6} color="text-primary-500" />
        <StatCard title="With Errors" value="184" icon={<Globe className="w-5 h-5" />} trend={-3} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by workspace or handle..."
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
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'connected', label: 'Connected' },
              { value: 'disconnected', label: 'Disconnected' },
              { value: 'error', label: 'Error' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'workspace', label: 'Workspace' },
          {
            key: 'channel',
            label: 'Channel',
            render: (r) => {
              const meta = channelMeta[r.channel];
              const Icon = meta.icon;
              return (
                <Badge tone={meta.tone}>
                  <Icon className="w-3 h-3" /> {r.channel}
                </Badge>
              );
            },
          },
          { key: 'handle', label: 'Phone / Page' },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'date', label: 'Connected', render: (r) => <span className="text-neutral-500">{r.date}</span> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No channels found"
      />
    </AdminPage>
  );
}
