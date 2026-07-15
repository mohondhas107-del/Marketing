import { useState } from 'react';
import { FileText, Search, Download, Filter } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const logs = [
  { timestamp: '2024-12-15 14:32:18', user: 'admin@omnireply.io', action: 'CREATE', resource: 'tenant:acme-corp', ip: '192.168.1.42', status: 'success' },
  { timestamp: '2024-12-15 14:28:05', user: 'sarah@acme.com', action: 'UPDATE', resource: 'user:u_8821', ip: '10.0.12.108', status: 'success' },
  { timestamp: '2024-12-15 14:15:42', user: 'system', action: 'DELETE', resource: 'session:s_2901', ip: '127.0.0.1', status: 'success' },
  { timestamp: '2024-12-15 14:02:11', user: 'mike@globex.com', action: 'LOGIN', resource: 'auth:login', ip: '203.0.113.45', status: 'success' },
  { timestamp: '2024-12-15 13:58:33', user: 'unknown', action: 'LOGIN', resource: 'auth:login', ip: '198.51.100.12', status: 'failed' },
  { timestamp: '2024-12-15 13:45:20', user: 'admin@omnireply.io', action: 'UPDATE', resource: 'billing:sub_5521', ip: '192.168.1.42', status: 'success' },
  { timestamp: '2024-12-15 13:30:08', user: 'jenny@initech.com', action: 'EXPORT', resource: 'data:conversations', ip: '10.0.44.221', status: 'success' },
  { timestamp: '2024-12-15 13:22:55', user: 'admin@omnireply.io', action: 'CREATE', resource: 'apikey:ak_3321', ip: '192.168.1.42', status: 'success' },
  { timestamp: '2024-12-15 13:10:42', user: 'system', action: 'UPDATE', resource: 'ai:model-gpt4', ip: '127.0.0.1', status: 'success' },
  { timestamp: '2024-12-15 12:55:18', user: 'tom@umbrella.com', action: 'DELETE', resource: 'webhook:wh_8821', ip: '10.0.78.142', status: 'success' },
  { timestamp: '2024-12-15 12:40:05', user: 'admin@omnireply.io', action: 'UPDATE', resource: 'settings:security', ip: '192.168.1.42', status: 'success' },
  { timestamp: '2024-12-15 12:28:33', user: 'kate@stark.com', action: 'LOGIN', resource: 'auth:login', ip: '203.0.113.88', status: 'success' },
  { timestamp: '2024-12-15 12:15:20', user: 'unknown', action: 'LOGIN', resource: 'auth:login', ip: '198.51.100.77', status: 'failed' },
  { timestamp: '2024-12-15 11:58:42', user: 'admin@omnireply.io', action: 'CREATE', resource: 'feature-flag:ff_22', ip: '192.168.1.42', status: 'success' },
];

const actionTone: Record<string, 'success' | 'warning' | 'error' | 'primary' | 'neutral'> = {
  CREATE: 'success',
  UPDATE: 'primary',
  DELETE: 'error',
  LOGIN: 'neutral',
  EXPORT: 'warning',
};

export default function AuditLogs() {
  const [actionFilter, setActionFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = logs.filter((l) => {
    const matchesAction = actionFilter === 'all' || l.action === actionFilter;
    const matchesSearch = !search || l.user.toLowerCase().includes(search.toLowerCase()) || l.resource.toLowerCase().includes(search.toLowerCase()) || l.ip.includes(search);
    return matchesAction && matchesSearch;
  });

  return (
    <AdminPage
      title="Audit Logs"
      subtitle="Track all administrative actions across the platform"
      icon={<FileText className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export Logs
        </Button>
      }
    >
      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by user, resource, or IP..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Actions' },
              { value: 'CREATE', label: 'Create' },
              { value: 'UPDATE', label: 'Update' },
              { value: 'DELETE', label: 'Delete' },
              { value: 'LOGIN', label: 'Login' },
              { value: 'EXPORT', label: 'Export' },
            ]}
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
          />
          <Button variant="secondary" size="md">
            <Filter className="w-4 h-4" /> Advanced
          </Button>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Events', value: '14,820', tone: 'neutral' as const },
          { label: 'Successful', value: '14,712', tone: 'success' as const },
          { label: 'Failed', value: '108', tone: 'error' as const },
          { label: 'Critical Actions', value: '342', tone: 'warning' as const },
        ].map((s) => (
          <GlassCard key={s.label} className="p-4">
            <div className="text-xs text-neutral-500 mb-1">{s.label}</div>
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-bold">{s.value}</span>
              <Badge tone={s.tone}>●</Badge>
            </div>
          </GlassCard>
        ))}
      </div>

      <DataTable
        columns={[
          { key: 'timestamp', label: 'Timestamp', render: (r) => <span className="font-mono text-xs">{r.timestamp}</span> },
          { key: 'user', label: 'User', render: (r) => <span className="font-medium">{r.user}</span> },
          { key: 'action', label: 'Action', render: (r) => <Badge tone={actionTone[r.action] || 'neutral'}>{r.action}</Badge> },
          { key: 'resource', label: 'Resource', render: (r) => <code className="text-xs px-2 py-0.5 rounded-md bg-neutral-500/10">{r.resource}</code> },
          { key: 'ip', label: 'IP Address', render: (r) => <span className="font-mono text-xs">{r.ip}</span> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={r.status === 'success' ? 'success' : 'error'}>{r.status}</Badge> },
        ]}
        data={filtered}
        empty="No logs match your filters"
      />
    </AdminPage>
  );
}
