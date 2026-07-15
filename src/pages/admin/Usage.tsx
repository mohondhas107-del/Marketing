import { useState } from 'react';
import { Gauge, Search, MessageSquare, Bot, HardDrive, Code, TrendingUp } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const usageByWorkspace = [
  { workspace: 'Acme Corp', conversations: 124800, aiMessages: 84200, storage: 42.8, apiCalls: 1240000, avatar: '614810' },
  { workspace: 'Globex Inc', conversations: 84200, aiMessages: 62100, storage: 18.4, apiCalls: 842000, avatar: '220453' },
  { workspace: 'Initech', conversations: 52340, aiMessages: 38900, storage: 12.2, apiCalls: 523000, avatar: '415829' },
  { workspace: 'Umbrella Ltd', conversations: 189200, aiMessages: 142000, storage: 68.4, apiCalls: 1892000, avatar: '1043471' },
  { workspace: 'Stark Industries', conversations: 32040, aiMessages: 24800, storage: 22.1, apiCalls: 320400, avatar: '733872' },
  { workspace: 'Wayne Enterprises', conversations: 98710, aiMessages: 71200, storage: 34.8, apiCalls: 987100, avatar: '1681010' },
  { workspace: 'Soylent Co', conversations: 14280, aiMessages: 9800, storage: 4.2, apiCalls: 142800, avatar: '762020' },
  { workspace: 'Cyberdyne', conversations: 6420, aiMessages: 4200, storage: 8.6, apiCalls: 64200, avatar: '1239291' },
];

export default function Usage() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('conversations');

  const filtered = usageByWorkspace.filter((u) => !search || u.workspace.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminPage
      title="Usage"
      subtitle="Platform-wide resource consumption"
      icon={<Gauge className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Conversations" value="1.24M" icon={<MessageSquare className="w-5 h-5" />} trend={22} color="text-primary-500" />
        <StatCard title="AI Messages" value="892K" icon={<Bot className="w-5 h-5" />} trend={28} color="text-success-500" />
        <StatCard title="Storage Used" value="842 GB" icon={<HardDrive className="w-5 h-5" />} trend={14} color="text-warning-500" />
        <StatCard title="API Calls (30d)" value="12.4M" icon={<Code className="w-5 h-5" />} trend={31} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-display text-lg font-bold mb-5">Usage Distribution</h3>
          <div className="space-y-4">
            {[
              { label: 'Conversations', value: 1.24, max: 2, unit: 'M', color: 'bg-primary-500' },
              { label: 'AI Messages', value: 892, max: 1000, unit: 'K', color: 'bg-success-500' },
              { label: 'Storage (GB)', value: 842, max: 1000, unit: 'GB', color: 'bg-warning-500' },
              { label: 'API Calls (M)', value: 12.4, max: 20, unit: 'M', color: 'bg-error-500' },
            ].map((m) => (
              <div key={m.label}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-medium">{m.label}</span>
                  <span className="text-neutral-500">{m.value}{m.unit} / {m.max}{m.unit}</span>
                </div>
                <Progress value={m.value} max={m.max} color={m.color} size="md" />
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Top Consumers</h3>
          <div className="space-y-3">
            {usageByWorkspace.slice(0, 5).sort((a, b) => b.conversations - a.conversations).map((u, i) => (
              <div key={u.workspace} className="flex items-center gap-3">
                <span className="text-xs font-bold text-neutral-400 w-5">{i + 1}</span>
                <img
                  src={`https://images.pexels.com/photos/${u.avatar}/pexels-photo-${u.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={u.workspace}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{u.workspace}</div>
                  <div className="text-xs text-neutral-500">{u.conversations.toLocaleString()} convos</div>
                </div>
                <Badge tone={i === 0 ? 'error' : 'neutral'}>{((u.conversations / usageByWorkspace.reduce((s, x) => s + x.conversations, 0)) * 100).toFixed(0)}%</Badge>
              </div>
            ))}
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
              { value: 'conversations', label: 'Sort: Conversations' },
              { value: 'storage', label: 'Sort: Storage' },
              { value: 'apiCalls', label: 'Sort: API Calls' },
            ]}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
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
          { key: 'conversations', label: 'Conversations', render: (r) => r.conversations.toLocaleString() },
          { key: 'aiMessages', label: 'AI Messages', render: (r) => r.aiMessages.toLocaleString() },
          { key: 'storage', label: 'Storage', render: (r) => <span>{r.storage} GB</span> },
          { key: 'apiCalls', label: 'API Calls', render: (r) => <span className="inline-flex items-center gap-1.5"><Code className="w-3.5 h-3.5 text-neutral-400" />{r.apiCalls.toLocaleString()}</span> },
        ]}
        data={filtered}
        empty="No usage data found"
      />
    </AdminPage>
  );
}
