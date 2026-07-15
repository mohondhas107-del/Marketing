import { useState } from 'react';
import { Bot, Search, Plus, MessageSquare, Activity, Cpu, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const agents = [
  { workspace: 'Acme Corp', name: 'Sales Assistant', model: 'GPT-4o', status: 'active', conversations: 12480, accuracy: 96, avatar: '614810' },
  { workspace: 'Globex Inc', name: 'Support Bot', model: 'GPT-4o mini', status: 'active', conversations: 8421, accuracy: 94, avatar: '220453' },
  { workspace: 'Initech', name: 'FAQ Concierge', model: 'Claude 3.5 Sonnet', status: 'active', conversations: 5234, accuracy: 91, avatar: '415829' },
  { workspace: 'Umbrella Ltd', name: 'Order Tracker', model: 'GPT-4o', status: 'active', conversations: 18920, accuracy: 98, avatar: '1043471' },
  { workspace: 'Stark Industries', name: 'Lead Qualifier', model: 'GPT-4o', status: 'paused', conversations: 3204, accuracy: 89, avatar: '733872' },
  { workspace: 'Wayne Enterprises', name: 'Helpdesk AI', model: 'Claude 3 Opus', status: 'active', conversations: 9871, accuracy: 95, avatar: '1681010' },
  { workspace: 'Soylent Co', name: 'Checkout Helper', model: 'GPT-4o mini', status: 'active', conversations: 1428, accuracy: 92, avatar: '762020' },
  { workspace: 'Cyberdyne', name: 'Technical Bot', model: 'GPT-4o', status: 'error', conversations: 642, accuracy: 78, avatar: '1239291' },
  { workspace: 'Hooli', name: 'Onboarding Guide', model: 'Claude 3.5 Sonnet', status: 'active', conversations: 4520, accuracy: 93, avatar: '568521' },
  { workspace: 'Pied Piper', name: 'Community Mod', model: 'GPT-4o mini', status: 'training', conversations: 318, accuracy: 81, avatar: '845012' },
];

const statusTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  paused: 'warning',
  error: 'error',
  training: 'primary',
};

const modelTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  'GPT-4o': 'primary',
  'GPT-4o mini': 'neutral',
  'Claude 3.5 Sonnet': 'success',
  'Claude 3 Opus': 'warning',
};

export default function AdminAIAgents() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = agents.filter((a) => {
    const ms = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.workspace.toLowerCase().includes(search.toLowerCase());
    const mt = statusFilter === 'all' || a.status === statusFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="AI Agents"
      subtitle="Platform-wide AI agent deployment & health"
      icon={<Bot className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Deploy Agent
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Agents" value="3,842" icon={<Bot className="w-5 h-5" />} trend={18} color="text-primary-500" />
        <StatCard title="Active Now" value="3,601" icon={<Activity className="w-5 h-5" />} trend={7} color="text-success-500" />
        <StatCard title="Conversations (30d)" value="1.2M" icon={<MessageSquare className="w-5 h-5" />} trend={22} color="text-primary-500" />
        <StatCard title="Avg Accuracy" value="93.4%" icon={<Cpu className="w-5 h-5" />} trend={3} color="text-warning-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search agents by name or workspace..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'paused', label: 'Paused' },
              { value: 'error', label: 'Error' },
              { value: 'training', label: 'Training' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'name',
            label: 'Agent',
            render: (r) => (
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-neutral-500">{r.workspace}</div>
                </div>
              </div>
            ),
          },
          { key: 'model', label: 'Model', render: (r) => <Badge tone={modelTone[r.model]}>{r.model}</Badge> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'conversations', label: 'Conversations', render: (r) => <span className="inline-flex items-center gap-1.5"><MessageSquare className="w-3.5 h-3.5 text-neutral-400" />{r.conversations.toLocaleString()}</span> },
          { key: 'accuracy', label: 'Accuracy', render: (r) => <span className={r.accuracy >= 90 ? 'text-success-500 font-semibold' : 'text-warning-500 font-semibold'}>{r.accuracy}%</span> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No agents found"
      />
    </AdminPage>
  );
}
