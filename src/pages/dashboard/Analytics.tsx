import { BarChart3, MessageSquare, Clock, Smile, TrendingUp, Download } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const barData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 82 },
  { day: 'Wed', value: 71 },
  { day: 'Thu', value: 94 },
  { day: 'Fri', value: 88 },
  { day: 'Sat', value: 54 },
  { day: 'Sun', value: 42 },
];

const channelData = [
  { channel: 'WhatsApp', convos: 1284, resolved: 1098, rate: '85.5%', avgTime: '1.2m' },
  { channel: 'Messenger', convos: 876, resolved: 712, rate: '81.3%', avgTime: '1.8m' },
  { channel: 'Email', convos: 542, resolved: 489, rate: '90.2%', avgTime: '4.5m' },
  { channel: 'Website', convos: 1102, resolved: 945, rate: '85.7%', avgTime: '0.9m' },
  { channel: 'Instagram', convos: 387, resolved: 298, rate: '77.0%', avgTime: '2.1m' },
];

const columns = [
  { key: 'channel', label: 'Channel' },
  { key: 'convos', label: 'Conversations' },
  { key: 'resolved', label: 'Resolved' },
  { key: 'rate', label: 'Resolution Rate', render: (r: any) => <Badge tone="success">{r.rate}</Badge> },
  { key: 'avgTime', label: 'Avg Response' },
];

export default function Analytics() {
  const maxBar = Math.max(...barData.map((b) => b.value));
  return (
    <DashboardPage
      title="Analytics"
      subtitle="Performance insights across all channels"
      icon={<BarChart3 className="w-5 h-5" />}
      action={<Button variant="secondary"><Download className="w-4 h-4" /> Export Report</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Conversations" value="4,191" icon={<MessageSquare className="w-5 h-5" />} trend={12.5} trendLabel="vs last week" color="text-primary-500" />
        <StatCard title="AI Resolution Rate" value="84.2%" icon={<TrendingUp className="w-5 h-5" />} trend={3.8} trendLabel="vs last week" color="text-success-500" />
        <StatCard title="Avg Response Time" value="1.4m" icon={<Clock className="w-5 h-5" />} trend={-8.2} trendLabel="vs last week" color="text-warning-500" />
        <StatCard title="CSAT Score" value="4.7/5" icon={<Smile className="w-5 h-5" />} trend={2.1} trendLabel="vs last week" color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-lg">Conversations This Week</h3>
              <p className="text-sm text-neutral-500">Daily volume across all channels</p>
            </div>
            <Badge tone="success"><TrendingUp className="w-3 h-3" /> +12.5%</Badge>
          </div>
          <div className="flex items-end justify-between gap-3 h-64">
            {barData.map((b) => (
              <div key={b.day} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-xl bg-gradient-to-t from-primary-600 to-primary-400 transition-all duration-700 hover:from-primary-500 hover:to-primary-300 relative group"
                    style={{ height: `${(b.value / maxBar) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">{b.value}</span>
                  </div>
                </div>
                <span className="text-xs text-neutral-500 font-medium">{b.day}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-semibold text-lg mb-4">Resolution Breakdown</h3>
          <div className="space-y-4">
            {[
              { label: 'AI Resolved', value: 73, color: 'bg-primary-500', tone: 'primary' as const },
              { label: 'Human Resolved', value: 18, color: 'bg-success-500', tone: 'success' as const },
              { label: 'Escalated', value: 6, color: 'bg-warning-500', tone: 'warning' as const },
              { label: 'Abandoned', value: 3, color: 'bg-error-500', tone: 'error' as const },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{r.label}</span>
                  <span className="font-bold">{r.value}%</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                  <div className={`${r.color} h-2.5 rounded-full transition-all duration-700`} style={{ width: `${r.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-200/40 dark:border-neutral-800/40">
            <div className="text-sm text-neutral-500 mb-1">Total Resolved</div>
            <div className="text-3xl font-bold font-display">3,542</div>
          </div>
        </GlassCard>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-4">Channel Performance</h3>
        <DataTable columns={columns} data={channelData} />
      </div>
    </DashboardPage>
  );
}
