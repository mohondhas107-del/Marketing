import { BarChart3, DollarSign, TrendingUp, Download, Crown } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const monthlyRevenue = [
  { month: 'Jan', value: 312 },
  { month: 'Feb', value: 328 },
  { month: 'Mar', value: 345 },
  { month: 'Apr', value: 362 },
  { month: 'May', value: 378 },
  { month: 'Jun', value: 391 },
  { month: 'Jul', value: 405 },
  { month: 'Aug', value: 412 },
  { month: 'Sep', value: 418 },
  { month: 'Oct', value: 425 },
  { month: 'Nov', value: 432 },
  { month: 'Dec', value: 448 },
];

const planBreakdown = [
  { plan: 'Enterprise', tenants: 142, mrr: 1704000, pct: 40, color: 'bg-error-500' },
  { plan: 'Pro', tenants: 684, mrr: 3283200, pct: 38, color: 'bg-primary-500' },
  { plan: 'Starter', tenants: 372, mrr: 446400, pct: 22, color: 'bg-success-500' },
];

const topByRevenue = [
  { name: 'Hooli', plan: 'Enterprise', mrr: 12000, arr: 144000, growth: 18 },
  { name: 'Umbrella Ltd', plan: 'Enterprise', mrr: 12000, arr: 144000, growth: 12 },
  { name: 'Acme Corp', plan: 'Enterprise', mrr: 12000, arr: 144000, growth: 22 },
  { name: 'Stark Industries', plan: 'Enterprise', mrr: 12000, arr: 144000, growth: -3 },
  { name: 'Globex Inc', plan: 'Pro', mrr: 4800, arr: 57600, growth: 8 },
  { name: 'Initech', plan: 'Pro', mrr: 4800, arr: 57600, growth: 5 },
  { name: 'Wayne Enterprises', plan: 'Pro', mrr: 4800, arr: 57600, growth: 15 },
  { name: 'Cyberdyne', plan: 'Pro', mrr: 4800, arr: 57600, growth: -8 },
];

const maxBar = Math.max(...monthlyRevenue.map((m) => m.value));

export default function Revenue() {
  return (
    <AdminPage
      title="Revenue Reports"
      subtitle="Financial performance and revenue analytics"
      icon={<BarChart3 className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export Report
        </Button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="MRR" value="$4.48M" icon={<DollarSign className="w-5 h-5" />} trend={15} trendLabel="vs last month" color="text-success-500" />
        <StatCard title="ARR" value="$53.7M" icon={<TrendingUp className="w-5 h-5" />} trend={18} trendLabel="vs last year" color="text-primary-500" />
        <StatCard title="ARPU" value="$3,842" icon={<DollarSign className="w-5 h-5" />} trend={6} color="text-primary-500" />
        <StatCard title="Churn Rate" value="2.1%" icon={<TrendingUp className="w-5 h-5" />} trend={-0.4} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-lg font-bold">Monthly Revenue</h3>
              <p className="text-sm text-neutral-500">Revenue in thousands (USD)</p>
            </div>
            <Badge tone="success">+43.6% YoY</Badge>
          </div>
          <div className="flex items-end justify-between gap-3 h-64">
            {monthlyRevenue.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2 group">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-success-600 to-success-400 rounded-t-lg transition-all duration-700 group-hover:from-error-600 group-hover:to-error-400 relative"
                    style={{ height: `${(m.value / maxBar) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${m.value}k
                    </span>
                  </div>
                </div>
                <span className="text-xs text-neutral-500 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Revenue by Plan</h3>
          <div className="space-y-5">
            {planBreakdown.map((p) => (
              <div key={p.plan}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${p.color}`} />
                    <span className="font-medium">{p.plan}</span>
                  </div>
                  <span className="font-bold">${(p.mrr / 1000).toFixed(0)}K</span>
                </div>
                <div className="h-2.5 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden mb-1">
                  <div className={`${p.color} h-full rounded-full transition-all duration-700`} style={{ width: `${p.pct}%` }} />
                </div>
                <div className="text-xs text-neutral-500">{p.tenants} tenants · {p.pct}% of MRR</div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-500">Net Revenue</span>
              <span className="font-bold text-success-500">$4.48M</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-neutral-500">Gross Margin</span>
              <span className="font-bold">82%</span>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-bold">Top Tenants by Revenue</h3>
            <p className="text-sm text-neutral-500">Highest MRR contributors</p>
          </div>
          <Badge tone="primary">
            <Crown className="w-3 h-3" /> Top 8
          </Badge>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Tenant', render: (r) => <span className="font-semibold">{r.name}</span> },
            { key: 'plan', label: 'Plan', render: (r) => <Badge tone={r.plan === 'Enterprise' ? 'error' : 'primary'}>{r.plan}</Badge> },
            { key: 'mrr', label: 'MRR', render: (r) => <span className="font-bold">${r.mrr.toLocaleString()}</span> },
            { key: 'arr', label: 'ARR', render: (r) => <span className="font-medium">${r.arr.toLocaleString()}</span> },
            { key: 'growth', label: 'Growth', render: (r) => <span className={`font-semibold ${r.growth >= 0 ? 'text-success-500' : 'text-error-500'}`}>{r.growth >= 0 ? '+' : ''}{r.growth}%</span> },
          ]}
          data={topByRevenue}
        />
      </GlassCard>
    </AdminPage>
  );
}
