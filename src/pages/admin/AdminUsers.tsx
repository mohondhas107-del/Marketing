import { useState } from 'react';
import { Users as UsersIcon, Search, UserPlus, Shield, Mail, Clock, MoreVertical, X, Check, Download } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import DataTable from '../../components/ui/DataTable';

const admins = [
  { name: 'Alex Morgan', email: 'alex@omnireply.io', role: 'Super Admin', lastLogin: '2 min ago', avatar: '614810', twoFactor: true, status: 'active' },
  { name: 'Jordan Lee', email: 'jordan@omnireply.io', role: 'Admin', lastLogin: '1 hour ago', avatar: '220453', twoFactor: true, status: 'active' },
  { name: 'Sam Taylor', email: 'sam@omnireply.io', role: 'Admin', lastLogin: '3 hours ago', avatar: '415829', twoFactor: true, status: 'active' },
  { name: 'Riley Chen', email: 'riley@omnireply.io', role: 'Moderator', lastLogin: '1 day ago', avatar: '1043471', twoFactor: false, status: 'active' },
  { name: 'Casey Brooks', email: 'casey@omnireply.io', role: 'Support', lastLogin: '5 min ago', avatar: '733872', twoFactor: true, status: 'active' },
  { name: 'Morgan Diaz', email: 'morgan@omnireply.io', role: 'Admin', lastLogin: '2 days ago', avatar: '1681010', twoFactor: true, status: 'active' },
  { name: 'Avery Park', email: 'avery@omnireply.io', role: 'Support', lastLogin: '1 week ago', avatar: '762020', twoFactor: false, status: 'inactive' },
  { name: 'Quinn Foster', email: 'quinn@omnireply.io', role: 'Moderator', lastLogin: '4 hours ago', avatar: '1239291', twoFactor: true, status: 'active' },
];

const roleTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  'Super Admin': 'error',
  'Admin': 'primary',
  'Moderator': 'warning',
  'Support': 'success',
};

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [twoFA, setTwoFA] = useState(true);

  const filtered = admins.filter((a) => {
    const ms = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase());
    const mr = roleFilter === 'all' || a.role === roleFilter;
    return ms && mr;
  });

  return (
    <AdminPage
      title="Admin Users"
      subtitle="Platform administrator accounts & roles"
      icon={<UsersIcon className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" /> Export
          </Button>
          <Button variant="primary" size="md" onClick={() => setShowForm(true)}>
            <UserPlus className="w-4 h-4" /> Add Admin
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Admins" value="24" icon={<UsersIcon className="w-5 h-5" />} trend={3} color="text-primary-500" />
        <StatCard title="Super Admins" value="2" icon={<Shield className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="2FA Enabled" value="20" icon={<Shield className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="Inactive" value="4" icon={<Clock className="w-5 h-5" />} color="text-warning-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg font-bold">Create Admin User</h3>
            <button onClick={() => setShowForm(false)} className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Full Name" placeholder="Jane Doe" />
              <Input label="Email Address" placeholder="jane@omnireply.io" icon={<Mail className="w-4 h-4" />} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Role"
                options={[
                  { value: 'Super Admin', label: 'Super Admin (full access)' },
                  { value: 'Admin', label: 'Admin' },
                  { value: 'Moderator', label: 'Moderator' },
                  { value: 'Support', label: 'Support' },
                ]}
              />
              <Input label="Temporary Password" type="password" placeholder="••••••••" />
            </div>
            <label className="flex items-center justify-between p-4 rounded-xl glass">
              <div>
                <div className="font-semibold text-sm">Require 2FA Setup</div>
                <div className="text-xs text-neutral-500">User must set up 2FA on first login</div>
              </div>
              <Toggle checked={twoFA} onChange={setTwoFA} />
            </label>
            <div className="flex gap-2">
              <Button variant="primary" size="md" onClick={() => setShowForm(false)}>
                <Check className="w-4 h-4" /> Create Admin
              </Button>
              <Button variant="secondary" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </div>
        </GlassCard>
      )}

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search admins by name or email..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Roles' },
              { value: 'Super Admin', label: 'Super Admin' },
              { value: 'Admin', label: 'Admin' },
              { value: 'Moderator', label: 'Moderator' },
              { value: 'Support', label: 'Support' },
            ]}
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'name',
            label: 'Admin',
            render: (r) => (
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold flex items-center gap-1.5">
                    {r.name}
                    {r.twoFactor && <Shield className="w-3.5 h-3.5 text-success-500" />}
                  </div>
                  <div className="text-xs text-neutral-500">{r.email}</div>
                </div>
              </div>
            ),
          },
          { key: 'role', label: 'Role', render: (r) => <Badge tone={roleTone[r.role]}>{r.role}</Badge> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'active' ? 'success' : 'neutral'}>{r.status}</Badge> },
          { key: 'lastLogin', label: 'Last Login', render: (r) => <span className="inline-flex items-center gap-1.5 text-neutral-500"><Clock className="w-3.5 h-3.5" />{r.lastLogin}</span> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No admins found"
      />
    </AdminPage>
  );
}
