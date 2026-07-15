import { Key, Plus, Copy, Eye, EyeOff, Trash2, RefreshCw } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const apiKeys = [
  { name: 'Production API', key: 'sk_live_••••••••••••••••••', masked: 'sk_live_••••••••••••••••••', created: 'Jan 12, 2024', lastUsed: '2 min ago', status: 'active', requests: '2.4M' },
  { name: 'Staging API', key: 'sk_test_••••••••••••••••••', masked: 'sk_test_••••••••••••••••••', created: 'Mar 3, 2024', lastUsed: '1 hour ago', status: 'active', requests: '128K' },
  { name: 'Mobile App', key: 'sk_live_••••••••••••••••••', masked: 'sk_live_••••••••••••••••••', created: 'Jun 14, 2024', lastUsed: '5 min ago', status: 'active', requests: '847K' },
  { name: 'Webhook Sync', key: 'sk_live_••••••••••••••••••', masked: 'sk_live_••••••••••••••••••', created: 'Sep 2, 2024', lastUsed: '3 days ago', status: 'inactive', requests: '12K' },
  { name: 'Legacy Integration', key: 'sk_live_••••••••••••••••••', masked: 'sk_live_••••••••••••••••••', created: 'Feb 1, 2023', lastUsed: '2 months ago', status: 'revoked', requests: '5.2M' },
];

export default function ApiKeys() {
  return (
    <AdminPage
      title="API Keys"
      subtitle="Manage API credentials for platform integrations"
      icon={<Key className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Generate New Key
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Keys" value="5" icon={<Key className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active Keys" value="3" icon={<Key className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Requests" value="8.6M" icon={<RefreshCw className="w-5 h-5" />} trend={18} color="text-primary-500" />
        <StatCard title="Revoked" value="1" icon={<Key className="w-5 h-5" />} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6 border-2 border-error-500/20">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-error-500/10 flex items-center justify-center text-error-500 shrink-0">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold mb-1">Keep your API keys secure</h3>
            <p className="text-sm text-neutral-500">
              Never share API keys publicly, commit them to version control, or expose them in client-side code.
              Revoked keys cannot be reactivated — a new key must be generated instead.
            </p>
          </div>
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'name', label: 'Name', render: (r) => <span className="font-semibold">{r.name}</span> },
          {
            key: 'key',
            label: 'API Key',
            render: (r) => (
              <div className="flex items-center gap-2">
                <code className="text-xs px-2 py-1 rounded-md bg-neutral-500/10 font-mono">{r.masked}</code>
                <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
                  {r.status === 'active' ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
                <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            ),
          },
          { key: 'requests', label: 'Requests', render: (r) => <span className="font-medium">{r.requests}</span> },
          { key: 'created', label: 'Created', render: (r) => <span className="text-neutral-500">{r.created}</span> },
          { key: 'lastUsed', label: 'Last Used', render: (r) => <span className="text-neutral-500">{r.lastUsed}</span> },
          {
            key: 'status',
            label: 'Status',
            render: (r) => <Badge tone={r.status === 'active' ? 'success' : r.status === 'inactive' ? 'warning' : 'error'}>{r.status}</Badge>,
          },
          {
            key: 'actions',
            label: '',
            render: () => (
              <button className="text-error-500 hover:text-error-600 p-1.5 rounded-lg hover:bg-error-500/10">
                <Trash2 className="w-4 h-4" />
              </button>
            ),
          },
        ]}
        data={apiKeys}
      />
    </AdminPage>
  );
}
