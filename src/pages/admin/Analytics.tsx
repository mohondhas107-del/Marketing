import { useState } from 'react';
import { BarChart3, Building2, MessageSquare, Sparkles, DollarSign, Download } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const monthlyConversations = [
  { month: 'Jan', value: 42 },
  { month: 'Feb', value: 48 },
  { month: 'Mar', value: 55 },
  { month: 'Apr', value: 61 },
  { month: 'May', value: 58 },
  { month: 'Jun', value: 67 },
  { month: 'Jul', value: 74 },
  { month: 'Aug', value: 72 },
  { month: 'Sep', value: 81 },
  { month: 'Oct', value: 88 },
  { month: 'Nov', value: 94 },
  { month: 'Dec', value: 102 },
];

const topTenants = [
  { name: 'Acme Corp', plan: 'Enterprise', conversations: '128,450', resolution: 94, mrr: '$12,000' },
  { name: 'Globex Inc', plan: 'Pro', conversations: '98,210', resolution: 91, mrr: '$4,800' },
  { name: 'Initech', plan: 'Pro', conversations: '76,540', resolution: 89, mrr: '$4,800' },
  { name: 'Umbrella Ltd', plan: 'Enterprise', conversations: '65,320', resolution: 96, mrr: '$12,000' },
  { name: 'Stark Industries', plan: 'Enterprise', conversations: '54,890', resolution: 92, mrr: '$12,000' },
  { name: 'Wayne Enterprises', plan: 'Pro', conversations: '43,210', resolution: 88, mrr: '$4,800' },
  { name: 'Soylent Co', plan: 'Starter', conversations: '32,100', resolution: 84, mrr: '$1,200' },
  { name: 'Cyberdyne', plan: 'Pro', conversations: '28,760', resolution: 90, mrr: '$4,800' },
];

const maxBar = Math.max(...monthlyConversations.map((m) => m.value));

export default function Analytics() {
  const [range, setRange] = useState('30d');

  return (
    <AdminPage
      title="System Analytics"
      subtitle="Platform-wide metrics across all tenants"
      icon={<BarChart3 className="w-5 h-5" />}
      action={
        <div className="flex items-center gap-2">
          <div className="flex glass rounded-xl p-1">
            {['7d', '30d', '90d', '1y'].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  range === r ? 'bg-primary-600 text-white' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <Button variant="secondary" size="md">
            <Download className="w-4 h-4" /> Export
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Tenants" value="1,284" icon={<Building2 className="w-5 h-5" />} trend={12} trendLabel="vs last period" color="text-primary-500" />
        <StatCard title="Total Conversations" value="2.4M" icon={<MessageSquare className="w-5 h-5" />} trend={8} trendLabel="vs last period" color="text-primary-500" />
        <StatCard title="AI Resolution Rate" value="91.2%" icon={<Sparkles className="w-5 h-5" />} trend={3} trendLabel="vs last period" color="text-success-500" />
        <StatCard title="Avg Revenue / Tenant" value="$3,842" icon={<DollarSign className="w-5 h-5" />} trend={-2} trendLabel="vs last period" color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-lg font-bold">Conversations Overview</h3>
              <p className="text-sm text-neutral-500">Monthly conversation volume (thousands)</p>
            </div>
            <Badge tone="success">+18.4% YoY</Badge>
          </div>
          <div className="flex items-end justify-between gap-3 h-64">
            {monthlyConversations.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-lg transition-all duration-700 hover:from-error-600 hover:to-error-400 group relative"
                    style={{ height: `${(m.value / maxBar) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                      {m.value}k
                    </span>
                  </div>
                </div>
                <span className="text-xs text-neutral-500 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-4">Channel Breakdown</h3>
          <div className="space-y-4">
            {[
              { name: 'Web Chat', pct: 42, color: 'bg-primary-500' },
              { name: 'WhatsApp', pct: 28, color: 'bg-success-500' },
              { name: 'Email', pct: 18, color: 'bg-warning-500' },
              { name: 'SMS', pct: 8, color: 'bg-error-500' },
              { name: 'Slack', pct: 4, color: 'bg-neutral-500' },
            ].map((c) => (
              <div key={c.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{c.name}</span>
                  <span className="text-neutral-500">{c.pct}%</span>
                </div>
                <div className="h-2.5 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                  <div className={`${c.color} h-full rounded-full transition-all duration-700`} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <div className="flex items-center justify-between text-sm">
              <span className="text-neutral-500">Peak hour</span>
              <span className="font-semibold">2:00 PM UTC</span>
            </div>
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-neutral-500">Avg response time</span>
              <span className="font-semibold">1.2s</span>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-bold">Top Tenants by Activity</h3>
            <p className="text-sm text-neutral-500">Highest volume tenants this period</p>
          </div>
          <Badge tone="primary">{topTenants.length} tenants</Badge>
        </div>
        <DataTable
          columns={[
            { key: 'name', label: 'Tenant', render: (r) => <span className="font-semibold">{r.name}</span> },
            { key: 'plan', label: 'Plan', render: (r) => <Badge tone={r.plan === 'Enterprise' ? 'primary' : r.plan === 'Pro' ? 'success' : 'neutral'}>{r.plan}</Badge> },
            { key: 'conversations', label: 'Conversations' },
            { key: 'resolution', label: 'Resolution Rate', render: (r) => <span className="font-semibold text-success-500">{r.resolution}%</span> },
            { key: 'mrr', label: 'MRR', render: (r) => <span className="font-bold">{r.mrr}</span> },
          ]}
          data={topTenants}
        />
      </GlassCard>
    </AdminPage>
  );
}
