import { CreditCard, Download, Search } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const subscriptions = [
  { tenant: 'Acme Corp', plan: 'Enterprise', status: 'active', cycle: 'Monthly', nextBilling: 'Jan 12, 2025', amount: 12000, seats: 142 },
  { tenant: 'Globex Inc', plan: 'Pro', status: 'active', cycle: 'Monthly', nextBilling: 'Jan 3, 2025', amount: 4800, seats: 48 },
  { tenant: 'Initech', plan: 'Pro', status: 'active', cycle: 'Annual', nextBilling: 'Mar 18, 2025', amount: 46080, seats: 32 },
  { tenant: 'Umbrella Ltd', plan: 'Enterprise', status: 'active', cycle: 'Annual', nextBilling: 'Feb 22, 2025', amount: 144000, seats: 210 },
  { tenant: 'Stark Industries', plan: 'Enterprise', status: 'trialing', cycle: 'Monthly', nextBilling: 'Dec 1, 2024', amount: 0, seats: 178 },
  { tenant: 'Wayne Enterprises', plan: 'Pro', status: 'active', cycle: 'Monthly', nextBilling: 'Jan 14, 2025', amount: 4800, seats: 64 },
  { tenant: 'Soylent Co', plan: 'Starter', status: 'active', cycle: 'Monthly', nextBilling: 'Jan 5, 2025', amount: 1200, seats: 8 },
  { tenant: 'Cyberdyne', plan: 'Pro', status: 'past_due', cycle: 'Monthly', nextBilling: 'Dec 20, 2024', amount: 4800, seats: 28 },
  { tenant: 'Hooli', plan: 'Enterprise', status: 'active', cycle: 'Annual', nextBilling: 'Jun 15, 2025', amount: 144000, seats: 320 },
  { tenant: 'Pied Piper', plan: 'Pro', status: 'canceled', cycle: 'Monthly', nextBilling: '—', amount: 0, seats: 12 },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  trialing: 'warning',
  past_due: 'error',
  canceled: 'neutral',
};

const planTone: Record<string, 'error' | 'primary' | 'neutral'> = {
  Enterprise: 'error',
  Pro: 'primary',
  Starter: 'neutral',
};

export default function Subscriptions() {
  return (
    <AdminPage
      title="Subscriptions"
      subtitle="Manage all tenant subscription plans"
      icon={<CreditCard className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Active Subscriptions" value="1,198" icon={<CreditCard className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="MRR" value="$4.2M" icon={<CreditCard className="w-5 h-5" />} trend={15} color="text-primary-500" />
        <StatCard title="ARR" value="$50.4M" icon={<CreditCard className="w-5 h-5" />} trend={18} color="text-primary-500" />
        <StatCard title="Past Due" value="24" icon={<CreditCard className="w-5 h-5" />} trend={-5} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input placeholder="Search subscriptions..." icon={<Search className="w-4 h-4" />} />
          <Select
            options={[
              { value: 'all', label: 'All Plans' },
              { value: 'Enterprise', label: 'Enterprise' },
              { value: 'Pro', label: 'Pro' },
              { value: 'Starter', label: 'Starter' },
            ]}
          />
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'active', label: 'Active' },
              { value: 'trialing', label: 'Trialing' },
              { value: 'past_due', label: 'Past Due' },
              { value: 'canceled', label: 'Canceled' },
            ]}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'tenant', label: 'Tenant', render: (r) => <span className="font-semibold">{r.tenant}</span> },
          { key: 'plan', label: 'Plan', render: (r) => <Badge tone={planTone[r.plan]}>{r.plan}</Badge> },
          { key: 'seats', label: 'Seats', render: (r) => <span className="font-medium">{r.seats}</span> },
          { key: 'cycle', label: 'Billing Cycle', render: (r) => <span className="text-neutral-500">{r.cycle}</span> },
          { key: 'nextBilling', label: 'Next Billing', render: (r) => <span className="text-neutral-500">{r.nextBilling}</span> },
          { key: 'amount', label: 'Amount', render: (r) => <span className="font-bold">${r.amount.toLocaleString()}</span> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
        ]}
        data={subscriptions}
      />
    </AdminPage>
  );
}
