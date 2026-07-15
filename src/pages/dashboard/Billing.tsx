import { CreditCard, Download, Check, Zap, Crown, Building } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';
import DataTable from '../../components/ui/DataTable';

const invoices = [
  { id: 'INV-2024-007', date: 'Jul 1, 2024', amount: '$99.00', status: 'paid' },
  { id: 'INV-2024-006', date: 'Jun 1, 2024', amount: '$99.00', status: 'paid' },
  { id: 'INV-2024-005', date: 'May 1, 2024', amount: '$99.00', status: 'paid' },
  { id: 'INV-2024-004', date: 'Apr 1, 2024', amount: '$49.00', status: 'paid' },
  { id: 'INV-2024-003', date: 'Mar 1, 2024', amount: '$49.00', status: 'paid' },
  { id: 'INV-2024-002', date: 'Feb 1, 2024', amount: '$49.00', status: 'paid' },
  { id: 'INV-2024-001', date: 'Jan 1, 2024', amount: '$49.00', status: 'paid' },
];

const usageStats = [
  { label: 'Conversations', used: 4191, limit: 10000, color: 'bg-primary-500' },
  { label: 'AI Messages', used: 28430, limit: 50000, color: 'bg-success-500' },
  { label: 'Broadcasts', used: 24, limit: 100, color: 'bg-warning-500' },
  { label: 'Team Members', used: 7, limit: 10, color: 'bg-primary-500' },
];

export default function Billing() {
  const columns = [
    { key: 'id', label: 'Invoice', render: (r: any) => <span className="font-mono font-semibold text-primary-500">{r.id}</span> },
    { key: 'date', label: 'Date' },
    { key: 'amount', label: 'Amount', render: (r: any) => <span className="font-bold">{r.amount}</span> },
    { key: 'status', label: 'Status', render: (r: any) => <Badge tone="success"><Check className="w-3 h-3" /> Paid</Badge> },
    {
      key: 'action',
      label: '',
      render: () => <Button variant="ghost" size="sm"><Download className="w-3.5 h-3.5" /> Download</Button>,
    },
  ];

  return (
    <DashboardPage
      title="Billing"
      subtitle="Manage your subscription and payment details"
      icon={<CreditCard className="w-5 h-5" />}
      action={<Button variant="secondary"><Download className="w-4 h-4" /> Download All</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Current Plan" value="Pro" icon={<Crown className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Monthly Cost" value="$99" icon={<CreditCard className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Next Billing" value="Aug 1" icon={<Zap className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Payment Method" value="Visa" icon={<CreditCard className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Current plan */}
        <GlassCard className="p-6 lg:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Pro Plan</h3>
              <p className="text-xs text-neutral-500">Renews Aug 1, 2024</p>
            </div>
          </div>
          <div className="text-4xl font-bold font-display mb-1">$99<span className="text-base font-normal text-neutral-500">/mo</span></div>
          <ul className="space-y-2 mt-4 mb-6">
            {['10,000 conversations/mo', '50,000 AI messages', '100 broadcasts', '10 team members', 'Priority support'].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-success-500 flex-shrink-0" /> {f}
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <Button className="flex-1">Upgrade</Button>
            <Button variant="secondary">Cancel</Button>
          </div>
        </GlassCard>

        {/* Usage stats */}
        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">Usage This Month</h3>
          <div className="space-y-5">
            {usageStats.map((u) => (
              <div key={u.label}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">{u.label}</span>
                  <span className="text-neutral-500">{u.used.toLocaleString()} / {u.limit.toLocaleString()}</span>
                </div>
                <Progress value={u.used} max={u.limit} color={u.color} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Payment method */}
      <GlassCard className="p-6 mb-6">
        <h3 className="font-semibold mb-4">Payment Method</h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-10 rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-600 flex items-center justify-center text-white">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold">Visa ending in 4242</div>
              <div className="text-xs text-neutral-500">Expires 08/26 · Primary card</div>
            </div>
          </div>
          <Button variant="secondary">Update</Button>
        </div>
      </GlassCard>

      {/* Invoice history */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Invoice History</h3>
        <DataTable columns={columns} data={invoices} />
      </div>
    </DashboardPage>
  );
}
