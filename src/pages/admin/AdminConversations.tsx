import { useState } from 'react';
import { MessageSquare, Search, Bot, User, MessageCircle, Send, Instagram, Mail, Filter } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const conversations = [
  { workspace: 'Acme Corp', contact: 'James Wilson', contactAvatar: '614810', channel: 'whatsapp', handler: 'ai', status: 'open', date: '2 min ago' },
  { workspace: 'Globex Inc', contact: 'Maria Garcia', contactAvatar: '220453', channel: 'messenger', handler: 'ai', status: 'open', date: '8 min ago' },
  { workspace: 'Initech', contact: 'Robert Chen', contactAvatar: '415829', channel: 'instagram', handler: 'human', status: 'pending', date: '15 min ago' },
  { workspace: 'Umbrella Ltd', contact: 'Lisa Anderson', contactAvatar: '1043471', channel: 'whatsapp', handler: 'ai', status: 'open', date: '22 min ago' },
  { workspace: 'Stark Industries', contact: 'David Kim', contactAvatar: '733872', channel: 'email', handler: 'human', status: 'resolved', date: '1 hour ago' },
  { workspace: 'Wayne Enterprises', contact: 'Sarah Brown', contactAvatar: '1681010', channel: 'whatsapp', handler: 'ai', status: 'open', date: '1 hour ago' },
  { workspace: 'Soylent Co', contact: 'Michael Lee', contactAvatar: '762020', channel: 'messenger', handler: 'ai', status: 'resolved', date: '2 hours ago' },
  { workspace: 'Cyberdyne', contact: 'Emma Davis', contactAvatar: '1239291', channel: 'whatsapp', handler: 'human', status: 'escalated', date: '3 hours ago' },
  { workspace: 'Hooli', contact: 'Tom Harris', contactAvatar: '568521', channel: 'instagram', handler: 'ai', status: 'open', date: '4 hours ago' },
  { workspace: 'Pied Piper', contact: 'Nina Patel', contactAvatar: '845012', channel: 'email', handler: 'ai', status: 'pending', date: '5 hours ago' },
];

const channelMeta: Record<string, { icon: typeof MessageCircle; tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral' }> = {
  whatsapp: { icon: MessageCircle, tone: 'success' },
  messenger: { icon: Send, tone: 'primary' },
  instagram: { icon: Instagram, tone: 'warning' },
  email: { icon: Mail, tone: 'neutral' },
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  open: 'success',
  pending: 'warning',
  resolved: 'neutral',
  escalated: 'error',
};

export default function AdminConversations() {
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState('all');
  const [handlerFilter, setHandlerFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = conversations.filter((c) => {
    const ms = !search || c.contact.toLowerCase().includes(search.toLowerCase()) || c.workspace.toLowerCase().includes(search.toLowerCase());
    const mc = channelFilter === 'all' || c.channel === channelFilter;
    const mh = handlerFilter === 'all' || c.handler === handlerFilter;
    const mt = statusFilter === 'all' || c.status === statusFilter;
    return ms && mc && mh && mt;
  });

  return (
    <AdminPage
      title="Conversations"
      subtitle="Platform-wide conversation monitoring"
      icon={<MessageSquare className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Conversations" value="1.2M" icon={<MessageSquare className="w-5 h-5" />} trend={22} color="text-primary-500" />
        <StatCard title="Open Now" value="8,420" icon={<MessageSquare className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="AI Handled" value="74%" icon={<Bot className="w-5 h-5" />} trend={6} color="text-primary-500" />
        <StatCard title="Escalated" value="312" icon={<User className="w-5 h-5" />} trend={-4} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by contact or workspace..."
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
              { value: 'all', label: 'All Handlers' },
              { value: 'ai', label: 'AI' },
              { value: 'human', label: 'Human' },
            ]}
            value={handlerFilter}
            onChange={(e) => setHandlerFilter(e.target.value)}
          />
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'open', label: 'Open' },
              { value: 'pending', label: 'Pending' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'escalated', label: 'Escalated' },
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
            key: 'contact',
            label: 'Contact',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.contactAvatar}/pexels-photo-${r.contactAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.contact}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-medium">{r.contact}</span>
              </div>
            ),
          },
          {
            key: 'channel',
            label: 'Channel',
            render: (r) => {
              const meta = channelMeta[r.channel];
              const Icon = meta.icon;
              return <Badge tone={meta.tone}><Icon className="w-3 h-3" /> {r.channel}</Badge>;
            },
          },
          {
            key: 'handler',
            label: 'Handler',
            render: (r) => (
              <span className="inline-flex items-center gap-1.5">
                {r.handler === 'ai' ? <Bot className="w-4 h-4 text-primary-500" /> : <User className="w-4 h-4 text-warning-500" />}
                {r.handler === 'ai' ? 'AI' : 'Human'}
              </span>
            ),
          },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'date', label: 'Date', render: (r) => <span className="text-neutral-500">{r.date}</span> },
        ]}
        data={filtered}
        empty="No conversations found"
      />
    </AdminPage>
  );
}
