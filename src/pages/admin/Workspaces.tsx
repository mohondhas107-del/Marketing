import { useState } from 'react';
import { Building2, Search, Plus, Users as UsersIcon, Calendar, MoreVertical, Download } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const workspaces = [
  { name: 'Acme Corp', domain: 'acme.com', owner: 'Sarah Chen', ownerAvatar: '614810', plan: 'Enterprise', status: 'active', users: 142, created: 'Jan 12, 2023' },
  { name: 'Globex Inc', domain: 'globex.com', owner: 'Mike Johnson', ownerAvatar: '220453', plan: 'Pro', status: 'active', users: 48, created: 'Mar 3, 2023' },
  { name: 'Initech', domain: 'initech.com', owner: 'Jenny Park', ownerAvatar: '415829', plan: 'Pro', status: 'active', users: 32, created: 'Apr 18, 2023' },
  { name: 'Umbrella Ltd', domain: 'umbrella.com', owner: 'Tom Wilson', ownerAvatar: '1043471', plan: 'Enterprise', status: 'active', users: 210, created: 'Feb 22, 2023' },
  { name: 'Stark Industries', domain: 'stark.com', owner: 'Kate Martinez', ownerAvatar: '733872', plan: 'Enterprise', status: 'trial', users: 178, created: 'Nov 1, 2024' },
  { name: 'Wayne Enterprises', domain: 'wayne.com', owner: 'Alex Turner', ownerAvatar: '1681010', plan: 'Pro', status: 'active', users: 64, created: 'Jun 14, 2023' },
  { name: 'Soylent Co', domain: 'soylent.com', owner: 'Emma Davis', ownerAvatar: '762020', plan: 'Starter', status: 'active', users: 8, created: 'Aug 5, 2024' },
  { name: 'Cyberdyne', domain: 'cyberdyne.com', owner: 'Ryan Lee', ownerAvatar: '1239291', plan: 'Pro', status: 'suspended', users: 28, created: 'Jul 20, 2023' },
  { name: 'Hooli', domain: 'hooli.com', owner: 'Lisa Wang', ownerAvatar: '568521', plan: 'Pro', status: 'active', users: 56, created: 'Sep 9, 2024' },
  { name: 'Pied Piper', domain: 'piedpiper.com', owner: 'David Kim', ownerAvatar: '845012', plan: 'Starter', status: 'trial', users: 12, created: 'Dec 4, 2024' },
];

const planTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  Enterprise: 'error',
  Pro: 'primary',
  Starter: 'neutral',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  trial: 'warning',
  suspended: 'error',
};

export default function Workspaces() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = workspaces.filter((w) => {
    const ms = !search || w.name.toLowerCase().includes(search.toLowerCase()) || w.domain.includes(search.toLowerCase());
    const mp = planFilter === 'all' || w.plan === planFilter;
    const mt = statusFilter === 'all' || w.status === statusFilter;
    return ms && mp && mt;
  });

  return (
    <AdminPage
      title="Workspaces"
      subtitle="All workspaces and tenants on the platform"
      icon={<Building2 className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4" /> New Workspace
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Workspaces" value="1,284" icon={<Building2 className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Active" value="1,198" icon={<Building2 className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="On Trial" value="86" icon={<Calendar className="w-5 h-5" />} trend={22} color="text-warning-500" />
        <StatCard title="Suspended" value="42" icon={<Building2 className="w-5 h-5" />} trend={-5} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search workspaces by name or domain..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Plans' },
              { value: 'Enterprise', label: 'Enterprise' },
              { value: 'Pro', label: 'Pro' },
              { value: 'Starter', label: 'Starter' },
            ]}
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
          />
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'trial', label: 'Trial' },
              { value: 'suspended', label: 'Suspended' },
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
            label: 'Workspace',
            render: (r) => (
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-neutral-500">{r.domain}</div>
              </div>
            ),
          },
          {
            key: 'owner',
            label: 'Owner',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.ownerAvatar}/pexels-photo-${r.ownerAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.owner}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-sm">{r.owner}</span>
              </div>
            ),
          },
          { key: 'plan', label: 'Plan', render: (r) => <Badge tone={planTone[r.plan]}>{r.plan}</Badge> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'users', label: 'Users', render: (r) => <span className="inline-flex items-center gap-1.5"><UsersIcon className="w-3.5 h-3.5 text-neutral-400" />{r.users}</span> },
          { key: 'created', label: 'Created', render: (r) => <span className="text-neutral-500">{r.created}</span> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No workspaces found"
      />
    </AdminPage>
  );
}
