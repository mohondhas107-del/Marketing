import { useState } from 'react';
import { DollarSign, Search, Download, TrendingUp, Clock, RotateCcw, CreditCard, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const transactions = [
  { id: 'txn_8J2nX9', workspace: 'Acme Corp', amount: 1200, method: 'card', status: 'paid', date: 'Dec 1, 2024' },
  { id: 'txn_4Kp7M2', workspace: 'Globex Inc', amount: 99, method: 'card', status: 'paid', date: 'Dec 1, 2024' },
  { id: 'txn_9Qx1Z3', workspace: 'Initech', amount: 99, method: 'paypal', status: 'pending', date: 'Dec 1, 2024' },
  { id: 'txn_2Wv5R8', workspace: 'Umbrella Ltd', amount: 1200, method: 'card', status: 'paid', date: 'Nov 30, 2024' },
  { id: 'txn_6Bn3T1', workspace: 'Stark Industries', amount: 999, method: 'bank_transfer', status: 'paid', date: 'Nov 30, 2024' },
  { id: 'txn_1Fm8K4', workspace: 'Wayne Enterprises', amount: 99, method: 'card', status: 'refunded', date: 'Nov 29, 2024' },
  { id: 'txn_7Gd2L9', workspace: 'Soylent Co', amount: 29, method: 'card', status: 'paid', date: 'Nov 29, 2024' },
  { id: 'txn_3Hs6V0', workspace: 'Cyberdyne', amount: 99, method: 'card', status: 'failed', date: 'Nov 28, 2024' },
  { id: 'txn_5Tj1W7', workspace: 'Hooli', amount: 99, method: 'paypal', status: 'paid', date: 'Nov 28, 2024' },
  { id: 'txn_8Rq4N2', workspace: 'Pied Piper', amount: 29, method: 'card', status: 'paid', date: 'Nov 27, 2024' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  paid: 'success',
  pending: 'warning',
  refunded: 'neutral',
  failed: 'error',
};

const methodTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  card: 'primary',
  paypal: 'warning',
  bank_transfer: 'neutral',
};

export default function Payments() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = transactions.filter((t) => {
    const ms = !search || t.id.toLowerCase().includes(search.toLowerCase()) || t.workspace.toLowerCase().includes(search.toLowerCase());
    const mt = statusFilter === 'all' || t.status === statusFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="Payments"
      subtitle="Payment transactions & revenue tracking"
      icon={<DollarSign className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Revenue" value="$482,310" icon={<DollarSign className="w-5 h-5" />} trend={18} color="text-success-500" />
        <StatCard title="Pending" value="$12,840" icon={<Clock className="w-5 h-5" />} trend={4} color="text-warning-500" />
        <StatCard title="Refunded" value="$3,420" icon={<RotateCcw className="w-5 h-5" />} trend={-2} color="text-neutral-500" />
        <StatCard title="Failed" value="$1,980" icon={<CreditCard className="w-5 h-5" />} trend={-5} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by transaction ID or workspace..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'paid', label: 'Paid' },
              { value: 'pending', label: 'Pending' },
              { value: 'refunded', label: 'Refunded' },
              { value: 'failed', label: 'Failed' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'id', label: 'Transaction ID', render: (r) => <span className="font-mono text-xs font-semibold">{r.id}</span> },
          { key: 'workspace', label: 'Workspace' },
          { key: 'amount', label: 'Amount', render: (r) => <span className="font-bold">${r.amount.toLocaleString()}</span> },
          { key: 'method', label: 'Method', render: (r) => <Badge tone={methodTone[r.method]}>{r.method}</Badge> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'date', label: 'Date', render: (r) => <span className="text-neutral-500">{r.date}</span> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No transactions found"
      />
    </AdminPage>
  );
}
