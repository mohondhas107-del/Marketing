import { Gift, Plus, Copy, Trash2, Tag, Percent, DollarSign } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const coupons = [
  { code: 'WELCOME20', type: 'percentage', value: 20, usage: 1240, maxUsage: 5000, status: 'active', expiry: 'Mar 31, 2025' },
  { code: 'BLACKFRI50', type: 'percentage', value: 50, usage: 3820, maxUsage: 5000, status: 'expired', expiry: 'Nov 30, 2024' },
  { code: 'FLAT100', type: 'fixed', value: 100, usage: 480, maxUsage: 1000, status: 'active', expiry: 'Jan 31, 2025' },
  { code: 'ENTERPRISE30', type: 'percentage', value: 30, usage: 84, maxUsage: 200, status: 'active', expiry: 'Dec 31, 2025' },
  { code: 'STARTUP15', type: 'percentage', value: 15, usage: 2100, maxUsage: 10000, status: 'active', expiry: 'Jun 30, 2025' },
  { code: 'LOYALTY200', type: 'fixed', value: 200, usage: 0, maxUsage: 500, status: 'scheduled', expiry: 'Jan 1, 2025' },
  { code: 'CYBER24', type: 'percentage', value: 40, usage: 1850, maxUsage: 2000, status: 'active', expiry: 'Dec 31, 2024' },
  { code: 'EARLYBIRD', type: 'percentage', value: 25, usage: 320, maxUsage: 500, status: 'disabled', expiry: 'Feb 28, 2025' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  expired: 'error',
  scheduled: 'warning',
  disabled: 'neutral',
};

export default function Coupons() {
  return (
    <AdminPage
      title="Coupons"
      subtitle="Manage discount codes and promotional offers"
      icon={<Gift className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Create Coupon
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Coupons" value="8" icon={<Gift className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active" value="5" icon={<Gift className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Redemptions" value="9,894" icon={<Tag className="w-5 h-5" />} trend={24} color="text-primary-500" />
        <StatCard title="Discount Given" value="$284K" icon={<DollarSign className="w-5 h-5" />} trend={18} color="text-error-500" />
      </div>

      <GlassCard className="p-6 mb-6">
        <h3 className="font-display font-bold mb-4">Create New Coupon</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1.5">Coupon Code</label>
            <input
              className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              placeholder="SUMMER25"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Discount Type</label>
            <select className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50">
              <option>Percentage</option>
              <option>Fixed Amount</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Value</label>
            <input
              className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              placeholder="25"
              type="number"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1.5">Expiry Date</label>
            <input
              className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              type="date"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4" /> Generate Coupon
          </Button>
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'code',
            label: 'Code',
            render: (r) => (
              <div className="flex items-center gap-2">
                <code className="font-mono font-bold text-primary-600 dark:text-primary-400">{r.code}</code>
                <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            ),
          },
          {
            key: 'value',
            label: 'Discount',
            render: (r) => (
              <span className="font-semibold">
                {r.type === 'percentage' ? `${r.value}%` : `$${r.value}`}
              </span>
            ),
          },
          {
            key: 'usage',
            label: 'Usage',
            render: (r) => (
              <div className="flex items-center gap-2">
                <div className="flex-1 max-w-[100px]">
                  <div className="h-2 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary-500 rounded-full"
                      style={{ width: `${(r.usage / r.maxUsage) * 100}%` }}
                    />
                  </div>
                </div>
                <span className="text-xs text-neutral-500 whitespace-nowrap">{r.usage}/{r.maxUsage}</span>
              </div>
            ),
          },
          { key: 'expiry', label: 'Expiry', render: (r) => <span className="text-neutral-500">{r.expiry}</span> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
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
        data={coupons}
      />
    </AdminPage>
  );
}
