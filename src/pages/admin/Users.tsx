import { useState } from 'react';
import { Users as UsersIcon, Search, UserPlus, Download } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const users = [
  { name: 'Sarah Chen', email: 'sarah@acme.com', tenant: 'Acme Corp', role: 'Admin', status: 'active', lastActive: '2 min ago', avatar: '614810' },
  { name: 'Mike Johnson', email: 'mike@globex.com', tenant: 'Globex Inc', role: 'Manager', status: 'active', lastActive: '15 min ago', avatar: '220453' },
  { name: 'Jenny Park', email: 'jenny@initech.com', tenant: 'Initech', role: 'Agent', status: 'active', lastActive: '1 hour ago', avatar: '415829' },
  { name: 'Tom Wilson', email: 'tom@umbrella.com', tenant: 'Umbrella Ltd', role: 'Admin', status: 'inactive', lastActive: '3 days ago', avatar: '1043471' },
  { name: 'Kate Martinez', email: 'kate@stark.com', tenant: 'Stark Industries', role: 'Manager', status: 'active', lastActive: '5 min ago', avatar: '733872' },
  { name: 'Alex Turner', email: 'alex@wayne.com', tenant: 'Wayne Enterprises', role: 'Agent', status: 'active', lastActive: '20 min ago', avatar: '1681010' },
  { name: 'Emma Davis', email: 'emma@soylent.com', tenant: 'Soylent Co', role: 'Viewer', status: 'suspended', lastActive: '1 week ago', avatar: '762020' },
  { name: 'Ryan Lee', email: 'ryan@cyberdyne.com', tenant: 'Cyberdyne', role: 'Agent', status: 'active', lastActive: 'Just now', avatar: '1239291' },
  { name: 'Lisa Wang', email: 'lisa@hooli.com', tenant: 'Hooli', role: 'Manager', status: 'active', lastActive: '45 min ago', avatar: '568521' },
  { name: 'David Kim', email: 'david@piedpiper.com', tenant: 'Pied Piper', role: 'Agent', status: 'active', lastActive: '2 hours ago', avatar: '845012' },
];

const roleTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  Admin: 'error',
  Manager: 'primary',
  Agent: 'success',
  Viewer: 'neutral',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  inactive: 'neutral',
  suspended: 'error',
};

export default function Users() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = users.filter((u) => {
    const ms = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const mr = roleFilter === 'all' || u.role === roleFilter;
    const mt = statusFilter === 'all' || u.status === statusFilter;
    return ms && mr && mt;
  });

  return (
    <AdminPage
      title="All Users"
      subtitle="Manage every user across all tenants"
      icon={<UsersIcon className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="primary" size="md">
            <UserPlus className="w-4 h-4" /> Invite User
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Users" value="48,210" icon={<UsersIcon className="w-5 h-5" />} trend={8} color="text-primary-500" />
        <StatCard title="Active Today" value="12,847" icon={<UsersIcon className="w-5 h-5" />} trend={5} color="text-success-500" />
        <StatCard title="Admins" value="142" icon={<UsersIcon className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="Suspended" value="38" icon={<UsersIcon className="w-5 h-5" />} trend={-12} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search users by name or email..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Roles' },
              { value: 'Admin', label: 'Admin' },
              { value: 'Manager', label: 'Manager' },
              { value: 'Agent', label: 'Agent' },
              { value: 'Viewer', label: 'Viewer' },
            ]}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          />
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'inactive', label: 'Inactive' },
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
            label: 'User',
            render: (r) => (
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-neutral-500">{r.email}</div>
                </div>
              </div>
            ),
          },
          { key: 'tenant', label: 'Tenant' },
          { key: 'role', label: 'Role', render: (r) => <Badge tone={roleTone[r.role]}>{r.role}</Badge> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'lastActive', label: 'Last Active', render: (r) => <span className="text-neutral-500">{r.lastActive}</span> },
        ]}
        data={filtered}
        empty="No users found"
      />
    </AdminPage>
  );
}
