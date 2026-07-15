import { useState } from 'react';
import { Activity, Search, Download, Filter, User, Globe, Clock, Shield } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const logs = [
  { admin: 'Alex Morgan', adminAvatar: '614810', action: 'login', resource: 'auth', detail: 'Logged in from Chrome', ip: '192.168.1.42', timestamp: 'Dec 8, 2024 14:22:18' },
  { admin: 'Jordan Lee', adminAvatar: '220453', action: 'update', resource: 'workspace', detail: 'Suspended workspace "SpamBot Corp"', ip: '10.0.0.18', timestamp: 'Dec 8, 2024 13:48:02' },
  { admin: 'Alex Morgan', adminAvatar: '614810', action: 'create', resource: 'admin_user', detail: 'Created admin account for Quinn Foster', ip: '192.168.1.42', timestamp: 'Dec 8, 2024 12:15:44' },
  { admin: 'Sam Taylor', adminAvatar: '415829', action: 'delete', resource: 'file', detail: 'Deleted file "malware.exe" from Cyberdyne', ip: '172.16.0.5', timestamp: 'Dec 8, 2024 11:30:12' },
  { admin: 'Jordan Lee', adminAvatar: '220453', action: 'update', resource: 'pricing_plan', detail: 'Updated Pro plan price to $99', ip: '10.0.0.18', timestamp: 'Dec 8, 2024 10:05:33' },
  { admin: 'Casey Brooks', adminAvatar: '733872', action: 'update', resource: 'ticket', detail: 'Resolved support ticket #4821', ip: '172.16.0.22', timestamp: 'Dec 8, 2024 09:42:08' },
  { admin: 'Alex Morgan', adminAvatar: '614810', action: 'update', resource: 'settings', detail: 'Updated OpenAI API key', ip: '192.168.1.42', timestamp: 'Dec 7, 2024 18:42:51' },
  { admin: 'Morgan Diaz', adminAvatar: '1681010', action: 'create', resource: 'email_template', detail: 'Created "Trial Expiring" template', ip: '10.0.0.34', timestamp: 'Dec 7, 2024 16:20:15' },
  { admin: 'Quinn Foster', adminAvatar: '1239291', action: 'ban', resource: 'workspace', detail: 'Banned workspace "BotFarm Inc"', ip: '172.16.0.48', timestamp: 'Dec 7, 2024 14:08:39' },
  { admin: 'Sam Taylor', adminAvatar: '415829', action: 'export', resource: 'payments', detail: 'Exported payment transactions CSV', ip: '172.16.0.5', timestamp: 'Dec 7, 2024 12:30:22' },
];

const actionTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  login: 'primary',
  create: 'success',
  update: 'warning',
  delete: 'error',
  ban: 'error',
  export: 'neutral',
};

const actionIcon: Record<string, typeof User> = {
  login: Shield,
  create: Activity,
  update: Activity,
  delete: Activity,
  ban: Shield,
  export: Download,
};

export default function ActivityLogs() {
  const [search, setSearch] = useState('');
  const [actionFilter, setActionFilter] = useState('all');

  const filtered = logs.filter((l) => {
    const ms = !search || l.admin.toLowerCase().includes(search.toLowerCase()) || l.detail.toLowerCase().includes(search.toLowerCase()) || l.resource.toLowerCase().includes(search.toLowerCase());
    const ma = actionFilter === 'all' || l.action === actionFilter;
    return ms && ma;
  });

  return (
    <AdminPage
      title="Activity Logs"
      subtitle="Admin action audit trail"
      icon={<Activity className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export Logs
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Actions (24h)" value="1,842" icon={<Activity className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Logins" value="48" icon={<Shield className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Critical Actions" value="12" icon={<Shield className="w-5 h-5" />} trend={-4} color="text-error-500" />
        <StatCard title="Exports" value="8" icon={<Download className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by admin, action, or resource..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Actions' },
              { value: 'login', label: 'Login' },
              { value: 'create', label: 'Create' },
              { value: 'update', label: 'Update' },
              { value: 'delete', label: 'Delete' },
              { value: 'ban', label: 'Ban' },
              { value: 'export', label: 'Export' },
            ]}
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'admin',
            label: 'Admin',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.adminAvatar}/pexels-photo-${r.adminAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.admin}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-medium">{r.admin}</span>
              </div>
            ),
          },
          {
            key: 'action',
            label: 'Action',
            render: (r) => {
              const Icon = actionIcon[r.action];
              return <Badge tone={actionTone[r.action]}><Icon className="w-3 h-3" /> {r.action}</Badge>;
            },
          },
          {
            key: 'resource',
            label: 'Resource',
            render: (r) => <span className="font-mono text-xs">{r.resource}</span>,
          },
          { key: 'detail', label: 'Detail', render: (r) => <span className="text-sm text-neutral-600 dark:text-neutral-400">{r.detail}</span> },
          { key: 'ip', label: 'IP Address', render: (r) => <span className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500"><Globe className="w-3.5 h-3.5" />{r.ip}</span> },
          { key: 'timestamp', label: 'Timestamp', render: (r) => <span className="inline-flex items-center gap-1.5 text-neutral-500 text-xs"><Clock className="w-3.5 h-3.5" />{r.timestamp}</span> },
        ]}
        data={filtered}
        empty="No activity logs found"
      />
    </AdminPage>
  );
}
