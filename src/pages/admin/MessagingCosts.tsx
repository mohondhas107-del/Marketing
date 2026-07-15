import { useState } from 'react';
import { Send, Search, MessageCircle, DollarSign, TrendingUp, Globe } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const messagingCosts = [
  { workspace: 'Acme Corp', provider: 'whatsapp', messagesSent: 248100, cost: 1240, avatar: '614810' },
  { workspace: 'Globex Inc', provider: 'whatsapp', messagesSent: 142300, cost: 711, avatar: '220453' },
  { workspace: 'Initech', provider: 'messenger', messagesSent: 52340, cost: 0, avatar: '415829' },
  { workspace: 'Umbrella Ltd', provider: 'whatsapp', messagesSent: 381200, cost: 1906, avatar: '1043471' },
  { workspace: 'Stark Industries', provider: 'whatsapp', messagesSent: 89040, cost: 445, avatar: '733872' },
  { workspace: 'Wayne Enterprises', provider: 'twilio_sms', messagesSent: 67120, cost: 3356, avatar: '1681010' },
  { workspace: 'Soylent Co', provider: 'messenger', messagesSent: 14280, cost: 0, avatar: '762020' },
  { workspace: 'Cyberdyne', provider: 'whatsapp', messagesSent: 42030, cost: 210, avatar: '1239291' },
  { workspace: 'Hooli', provider: 'twilio_sms', messagesSent: 48100, cost: 2405, avatar: '568521' },
  { workspace: 'Pied Piper', provider: 'whatsapp', messagesSent: 9200, cost: 46, avatar: '845012' },
];

const providerTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  whatsapp: 'success',
  messenger: 'primary',
  twilio_sms: 'warning',
};

const providerMeta: Record<string, { label: string; icon: typeof MessageCircle }> = {
  whatsapp: { label: 'WhatsApp', icon: MessageCircle },
  messenger: { label: 'Messenger', icon: Send },
  twilio_sms: { label: 'Twilio SMS', icon: Globe },
};

export default function MessagingCosts() {
  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState('all');

  const filtered = messagingCosts.filter((m) => {
    const ms = !search || m.workspace.toLowerCase().includes(search.toLowerCase());
    const mp = providerFilter === 'all' || m.provider === providerFilter;
    return ms && mp;
  });

  const totalCost = messagingCosts.reduce((s, m) => s + m.cost, 0);
  const totalMsgs = messagingCosts.reduce((s, m) => s + m.messagesSent, 0);

  return (
    <AdminPage
      title="Messaging Costs"
      subtitle="WhatsApp & messaging provider cost tracking"
      icon={<Send className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Cost (30d)" value={`$${(totalCost / 1000).toFixed(1)}K`} icon={<DollarSign className="w-5 h-5" />} trend={12} color="text-error-500" />
        <StatCard title="Messages Sent" value={(totalMsgs / 1000000).toFixed(2) + 'M'} icon={<Send className="w-5 h-5" />} trend={18} color="text-primary-500" />
        <StatCard title="Avg Cost / Msg" value="$0.005" icon={<MessageCircle className="w-5 h-5" />} trend={-3} color="text-warning-500" />
        <StatCard title="WhatsApp Share" value="68%" icon={<MessageCircle className="w-5 h-5" />} trend={5} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-sm font-bold mb-4">Cost by Provider</h3>
          <div className="space-y-3">
            {[
              { provider: 'whatsapp', label: 'WhatsApp', cost: 4558, color: 'bg-success-500' },
              { provider: 'twilio_sms', label: 'Twilio SMS', cost: 5761, color: 'bg-warning-500' },
              { provider: 'messenger', label: 'Messenger', cost: 0, color: 'bg-primary-500' },
            ].map((p) => (
              <div key={p.provider}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">{p.label}</span>
                  <span className="font-bold">${p.cost.toLocaleString()}</span>
                </div>
                <Progress value={p.cost} max={5761} color={p.color} size="sm" />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-display text-sm font-bold mb-4">Daily Cost Trend</h3>
          <div className="flex items-end justify-between gap-2 h-40">
            {[420, 380, 510, 460, 620, 580, 740, 690, 810, 760, 880, 920, 840, 980].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-error-500 to-warning-400 rounded-t transition-all hover:opacity-80"
                  style={{ height: `${(v / 980) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <span className="text-xs text-neutral-500">Last 14 days</span>
            <span className="flex items-center gap-1.5 text-sm font-bold"><TrendingUp className="w-4 h-4 text-error-500" /> +12%</span>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search workspaces..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Providers' },
              { value: 'whatsapp', label: 'WhatsApp' },
              { value: 'messenger', label: 'Messenger' },
              { value: 'twilio_sms', label: 'Twilio SMS' },
            ]}
            value={providerFilter}
            onChange={(e) => setProviderFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'workspace',
            label: 'Workspace',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.workspace}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-semibold">{r.workspace}</span>
              </div>
            ),
          },
          {
            key: 'provider',
            label: 'Provider',
            render: (r) => {
              const meta = providerMeta[r.provider];
              const Icon = meta.icon;
              return <Badge tone={providerTone[r.provider]}><Icon className="w-3 h-3" /> {meta.label}</Badge>;
            },
          },
          { key: 'messagesSent', label: 'Messages Sent', render: (r) => r.messagesSent.toLocaleString() },
          { key: 'cost', label: 'Cost', render: (r) => <span className="font-bold">${r.cost.toLocaleString()}</span> },
          {
            key: 'perMsg',
            label: 'Cost / Msg',
            render: (r) => <span className="text-neutral-500">${r.messagesSent > 0 ? (r.cost / r.messagesSent).toFixed(4) : '0.0000'}</span>,
          },
        ]}
        data={filtered}
        empty="No messaging costs found"
      />
    </AdminPage>
  );
}
