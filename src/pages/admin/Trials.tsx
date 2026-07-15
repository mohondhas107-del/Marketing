import { useState } from 'react';
import { Clock, Search, CheckCircle2, XCircle, AlertCircle, Calendar, TrendingUp } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const trials = [
  { workspace: 'Pied Piper', owner: 'David Kim', ownerAvatar: '845012', plan: 'Pro', startDate: 'Dec 4, 2024', endDate: 'Dec 18, 2024', daysLeft: 8, status: 'active', usage: 62 },
  { workspace: 'Stark Industries', owner: 'Kate Martinez', ownerAvatar: '733872', plan: 'Enterprise', startDate: 'Nov 1, 2024', endDate: 'Dec 1, 2024', daysLeft: 0, status: 'expired', usage: 94 },
  { workspace: 'Quantum Labs', owner: 'Sophia Lin', ownerAvatar: '614810', plan: 'Pro', startDate: 'Nov 20, 2024', endDate: 'Dec 4, 2024', daysLeft: 0, status: 'converted', usage: 88 },
  { workspace: 'Nimbus Co', owner: 'Ethan Wright', ownerAvatar: '568521', plan: 'Business', startDate: 'Dec 8, 2024', endDate: 'Dec 22, 2024', daysLeft: 12, status: 'active', usage: 34 },
  { workspace: 'Vertex AI', owner: 'Olivia Park', ownerAvatar: '762020', plan: 'Pro', startDate: 'Nov 28, 2024', endDate: 'Dec 12, 2024', daysLeft: 4, status: 'active', usage: 81 },
  { workspace: 'Helios Tech', owner: 'Marcus Chen', ownerAvatar: '1239291', plan: 'Starter', startDate: 'Nov 15, 2024', endDate: 'Nov 29, 2024', daysLeft: 0, status: 'expired', usage: 22 },
  { workspace: 'Orbit Digital', owner: 'Priya Patel', ownerAvatar: '1681010', plan: 'Enterprise', startDate: 'Dec 2, 2024', endDate: 'Dec 16, 2024', daysLeft: 6, status: 'active', usage: 71 },
  { workspace: 'Flux Studio', owner: 'Jordan Hayes', ownerAvatar: '1043471', plan: 'Pro', startDate: 'Nov 25, 2024', endDate: 'Dec 9, 2024', daysLeft: 1, status: 'active', usage: 90 },
];

const statusTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  expired: 'error',
  converted: 'primary',
};

export default function Trials() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = trials.filter((t) => {
    const ms = !search || t.workspace.toLowerCase().includes(search.toLowerCase()) || t.owner.toLowerCase().includes(search.toLowerCase());
    const mt = statusFilter === 'all' || t.status === statusFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="Trials"
      subtitle="Trial workspace accounts & conversion tracking"
      icon={<Clock className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Active Trials" value="86" icon={<Clock className="w-5 h-5" />} trend={22} color="text-warning-500" />
        <StatCard title="Converted (30d)" value="142" icon={<CheckCircle2 className="w-5 h-5" />} trend={31} color="text-success-500" />
        <StatCard title="Expired (30d)" value="38" icon={<XCircle className="w-5 h-5" />} trend={-8} color="text-error-500" />
        <StatCard title="Conversion Rate" value="42%" icon={<TrendingUp className="w-5 h-5" />} trend={6} color="text-primary-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search trials by workspace or owner..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'expired', label: 'Expired' },
              { value: 'converted', label: 'Converted' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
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
                  src={`https://images.pexels.com/photos/${r.ownerAvatar}/pexels-photo-${r.ownerAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.owner}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{r.workspace}</div>
                  <div className="text-xs text-neutral-500">{r.owner}</div>
                </div>
              </div>
            ),
          },
          { key: 'plan', label: 'Trial Plan', render: (r) => <Badge tone="primary">{r.plan}</Badge> },
          { key: 'endDate', label: 'Trial Ends', render: (r) => <span className="inline-flex items-center gap-1.5 text-neutral-500"><Calendar className="w-3.5 h-3.5" />{r.endDate}</span> },
          {
            key: 'daysLeft',
            label: 'Days Left',
            render: (r) => (
              <span className={r.daysLeft <= 2 && r.daysLeft > 0 ? 'text-error-500 font-bold' : r.daysLeft === 0 ? 'text-neutral-500' : 'font-semibold'}>
                {r.daysLeft > 0 ? `${r.daysLeft} days` : 'Ended'}
              </span>
            ),
          },
          {
            key: 'usage',
            label: 'Usage',
            render: (r) => (
              <div className="w-28">
                <Progress value={r.usage} max={100} color={r.usage >= 80 ? 'bg-error-500' : 'bg-primary-500'} size="sm" />
              </div>
            ),
          },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
        ]}
        data={filtered}
        empty="No trials found"
      />
    </AdminPage>
  );
}
