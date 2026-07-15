import { Tag, Plus, Copy, Trash2, Edit3, Calendar } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';
import { Input, Select } from '../../components/ui/Form';

interface Discount {
  id: string;
  code: string;
  type: 'percentage' | 'fixed' | 'bogo';
  value: string;
  usage: number;
  limit: number;
  status: 'active' | 'expired' | 'scheduled';
  expiry: string;
}

const discounts: Discount[] = [
  { id: 'd1', code: 'SUMMER20', type: 'percentage', value: '20% OFF', usage: 342, limit: 500, status: 'active', expiry: 'Aug 31, 2024' },
  { id: 'd2', code: 'WELCOME10', type: 'percentage', value: '10% OFF', usage: 1284, limit: 2000, status: 'active', expiry: 'Dec 31, 2024' },
  { id: 'd3', code: 'FREESHIP', type: 'fixed', value: 'Free Shipping', usage: 876, limit: 1000, status: 'active', expiry: 'Jul 31, 2024' },
  { id: 'd4', code: 'BOGO50', type: 'bogo', value: 'Buy 1 Get 1 50% Off', usage: 234, limit: 500, status: 'active', expiry: 'Jul 20, 2024' },
  { id: 'd5', code: 'FLASH15', type: 'percentage', value: '15% OFF', usage: 89, limit: 100, status: 'expired', expiry: 'Jul 1, 2024' },
  { id: 'd6', code: 'VIP25', type: 'percentage', value: '25% OFF', usage: 0, limit: 200, status: 'scheduled', expiry: 'Aug 1, 2024' },
  { id: 'd7', code: 'SAVE50', type: 'fixed', value: '$50 OFF', usage: 156, limit: 300, status: 'active', expiry: 'Sep 15, 2024' },
  { id: 'd8', code: 'SPRING30', type: 'percentage', value: '30% OFF', usage: 567, limit: 600, status: 'expired', expiry: 'Jun 30, 2024' },
];

const statusConfig = {
  active: { tone: 'success' as const, label: 'Active' },
  expired: { tone: 'neutral' as const, label: 'Expired' },
  scheduled: { tone: 'warning' as const, label: 'Scheduled' },
};
const typeTone: Record<string, 'primary' | 'success' | 'warning'> = {
  percentage: 'primary', fixed: 'warning', bogo: 'success',
};

export default function Discounts() {
  const columns = [
    { key: 'code', label: 'Code', render: (r: any) => (
      <div className="flex items-center gap-2">
        <span className="font-mono font-bold text-primary-500 bg-primary-500/10 px-2.5 py-1 rounded-lg">{r.code}</span>
        <button className="text-neutral-400 hover:text-primary-500 transition-colors"><Copy className="w-3.5 h-3.5" /></button>
      </div>
    ) },
    { key: 'type', label: 'Type', render: (r: any) => <Badge tone={typeTone[r.type]}>{r.type}</Badge> },
    { key: 'value', label: 'Value', render: (r: any) => <span className="font-semibold">{r.value}</span> },
    {
      key: 'usage',
      label: 'Usage',
      render: (r: any) => (
        <div className="min-w-[120px]">
          <div className="text-xs text-neutral-500 mb-1">{r.usage} / {r.limit}</div>
          <div className="w-full h-1.5 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
            <div className="bg-primary-500 h-1.5 rounded-full" style={{ width: `${(r.usage / r.limit) * 100}%` }} />
          </div>
        </div>
      ),
    },
    { key: 'status', label: 'Status', render: (r: any) => <Badge tone={statusConfig[r.status as keyof typeof statusConfig].tone}>{statusConfig[r.status as keyof typeof statusConfig].label}</Badge> },
    { key: 'expiry', label: 'Expiry', render: (r: any) => <span className="flex items-center gap-1 text-neutral-500"><Calendar className="w-3.5 h-3.5" /> {r.expiry}</span> },
    {
      key: 'actions',
      label: '',
      render: () => (
        <div className="flex gap-1">
          <button className="text-neutral-400 hover:text-primary-500 transition-colors p-1"><Edit3 className="w-4 h-4" /></button>
          <button className="text-neutral-400 hover:text-error-500 transition-colors p-1"><Trash2 className="w-4 h-4" /></button>
        </div>
      ),
    },
  ];

  return (
    <DashboardPage
      title="Discounts"
      subtitle="Create and manage discount codes"
      icon={<Tag className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Create Discount</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Discounts" value="24" icon={<Tag className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active Codes" value="12" icon={<Tag className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Redemptions" value="3,847" icon={<Tag className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Scheduled" value="3" icon={<Tag className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard hover={false} className="p-6 lg:col-span-1">
          <h3 className="font-semibold text-sm mb-4">Create Discount Code</h3>
          <div className="space-y-4">
            <Input label="Code" placeholder="e.g. SUMMER20" />
            <Select
              label="Discount Type"
              options={[
                { value: 'percentage', label: 'Percentage Off' },
                { value: 'fixed', label: 'Fixed Amount Off' },
                { value: 'bogo', label: 'Buy One Get One' },
              ]}
            />
            <Input label="Value" placeholder="e.g. 20" />
            <Input label="Usage Limit" type="number" placeholder="500" />
            <Input label="Expiry Date" type="date" />
            <Button className="w-full"><Plus className="w-4 h-4" /> Create Code</Button>
          </div>
        </GlassCard>

        <div className="lg:col-span-2">
          <DataTable columns={columns} data={discounts} />
        </div>
      </div>
    </DashboardPage>
  );
}
