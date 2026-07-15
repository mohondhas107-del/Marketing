import { Receipt, Download, Search, Filter } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const invoices = [
  { number: 'INV-2024-0012', tenant: 'Acme Corp', amount: 12000, status: 'paid', date: 'Dec 12, 2024', due: 'Dec 12, 2024' },
  { number: 'INV-2024-0011', tenant: 'Globex Inc', amount: 4800, status: 'paid', date: 'Dec 3, 2024', due: 'Dec 3, 2024' },
  { number: 'INV-2024-0010', tenant: 'Initech', amount: 46080, status: 'paid', date: 'Mar 18, 2024', due: 'Mar 18, 2024' },
  { number: 'INV-2024-0009', tenant: 'Umbrella Ltd', amount: 144000, status: 'paid', date: 'Feb 22, 2024', due: 'Feb 22, 2024' },
  { number: 'INV-2024-0008', tenant: 'Wayne Enterprises', amount: 4800, status: 'pending', date: 'Dec 14, 2024', due: 'Jan 14, 2025' },
  { number: 'INV-2024-0007', tenant: 'Soylent Co', amount: 1200, status: 'paid', date: 'Dec 5, 2024', due: 'Dec 5, 2024' },
  { number: 'INV-2024-0006', tenant: 'Cyberdyne', amount: 4800, status: 'overdue', date: 'Nov 20, 2024', due: 'Dec 20, 2024' },
  { number: 'INV-2024-0005', tenant: 'Hooli', amount: 144000, status: 'paid', date: 'Jun 15, 2024', due: 'Jun 15, 2024' },
  { number: 'INV-2024-0004', tenant: 'Pied Piper', amount: 4800, status: 'overdue', date: 'Oct 1, 2024', due: 'Nov 1, 2024' },
  { number: 'INV-2024-0003', tenant: 'Stark Industries', amount: 0, status: 'void', date: 'Nov 1, 2024', due: '—' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  paid: 'success',
  pending: 'warning',
  overdue: 'error',
  void: 'neutral',
};

export default function Invoices() {
  return (
    <AdminPage
      title="Invoices"
      subtitle="View and manage all billing invoices"
      icon={<Receipt className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export All
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Invoiced" value="$327K" icon={<Receipt className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Paid" value="$298K" icon={<Receipt className="w-5 h-5" />} trend={10} color="text-success-500" />
        <StatCard title="Pending" value="$4,800" icon={<Receipt className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Overdue" value="$9,600" icon={<Receipt className="w-5 h-5" />} trend={8} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input placeholder="Search by invoice number or tenant..." icon={<Search className="w-4 h-4" />} />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'paid', label: 'Paid' },
              { value: 'pending', label: 'Pending' },
              { value: 'overdue', label: 'Overdue' },
              { value: 'void', label: 'Void' },
            ]}
          />
          <Button variant="secondary" size="md">
            <Filter className="w-4 h-4" /> Date Range
          </Button>
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'number', label: 'Invoice #', render: (r) => <span className="font-mono font-semibold">{r.number}</span> },
          { key: 'tenant', label: 'Tenant', render: (r) => <span className="font-medium">{r.tenant}</span> },
          { key: 'amount', label: 'Amount', render: (r) => <span className="font-bold">${r.amount.toLocaleString()}</span> },
          { key: 'date', label: 'Issued', render: (r) => <span className="text-neutral-500">{r.date}</span> },
          { key: 'due', label: 'Due Date', render: (r) => <span className="text-neutral-500">{r.due}</span> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          {
            key: 'actions',
            label: '',
            render: (r) => (
              <Button variant="ghost" size="sm">
                <Download className="w-3.5 h-3.5" /> PDF
              </Button>
            ),
          },
        ]}
        data={invoices}
      />
    </AdminPage>
  );
}
