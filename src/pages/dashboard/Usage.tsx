import { Gauge, MessageSquare, Bot, Database, Zap, TrendingUp, ArrowUpRight, Download } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';

const usageMetrics = [
  { label: 'Conversations', icon: MessageSquare, value: 4191, limit: 10000, color: 'bg-primary-500', text: 'text-primary-500', unit: '' },
  { label: 'AI Messages', icon: Bot, value: 28430, limit: 50000, color: 'bg-success-500', text: 'text-success-500', unit: '' },
  { label: 'Storage', icon: Database, value: 8.4, limit: 20, color: 'bg-warning-500', text: 'text-warning-500', unit: ' GB' },
  { label: 'API Calls', icon: Zap, value: 193500, limit: 500000, color: 'bg-accent-500', text: 'text-accent-500', unit: '' },
];

const monthlyData = [
  { month: 'Jan', conv: 1820, ai: 9400 },
  { month: 'Feb', conv: 2140, ai: 11200 },
  { month: 'Mar', conv: 2380, ai: 13800 },
  { month: 'Apr', conv: 2710, ai: 16400 },
  { month: 'May', conv: 2980, ai: 18900 },
  { month: 'Jun', conv: 3320, ai: 21800 },
  { month: 'Jul', conv: 4191, ai: 28430 },
];

const channelUsage = [
  { channel: 'WhatsApp', value: 42, color: 'bg-success-500' },
  { channel: 'Website Chat', value: 28, color: 'bg-primary-500' },
  { channel: 'Messenger', value: 18, color: 'bg-accent-500' },
  { channel: 'Email', value: 12, color: 'bg-warning-500' },
];

export default function Usage() {
  const maxMonth = Math.max(...monthlyData.map((m) => m.ai));

  return (
    <DashboardPage
      title="Usage"
      subtitle="Monitor your plan usage and limits"
      icon={<Gauge className="w-5 h-5" />}
      action={
        <div className="flex gap-2">
          <Button variant="secondary"><Download className="w-4 h-4" /> Export</Button>
          <Button>Upgrade Plan</Button>
        </div>
      }
    >
      {/* Current plan banner */}
      <GlassCard hover={false} className="p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
              <Gauge className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">Growth Plan</h3>
                <Badge tone="primary">Active</Badge>
              </div>
              <p className="text-sm text-neutral-500">Renews on Aug 1, 2024 · $99/month</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div>
              <div className="text-xs text-neutral-400">Billing Period</div>
              <div className="font-semibold text-sm">Jul 1 – Jul 31</div>
            </div>
            <div>
              <div className="text-xs text-neutral-400">Days Left</div>
              <div className="font-semibold text-sm text-primary-500">16 days</div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Usage metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
        {usageMetrics.map((metric) => {
          const Icon = metric.icon;
          const pct = (metric.value / metric.limit) * 100;
          return (
            <GlassCard key={metric.label} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${metric.text.replace('text-', 'bg-')}/10 flex items-center justify-center ${metric.text}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{metric.label}</h3>
                    <p className="text-xs text-neutral-400">of {metric.limit.toLocaleString()}{metric.unit}</p>
                  </div>
                </div>
                <Badge tone={pct > 80 ? 'error' : pct > 60 ? 'warning' : 'success'}>
                  {Math.round(pct)}%
                </Badge>
              </div>
              <div className="flex items-baseline justify-between mb-3">
                <span className="font-display text-2xl font-bold">
                  {metric.value.toLocaleString()}{metric.unit}
                </span>
                <span className="text-sm text-neutral-400">/ {metric.limit.toLocaleString()}{metric.unit}</span>
              </div>
              <Progress value={metric.value} max={metric.limit} color={metric.color} size="lg" />
            </GlassCard>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Monthly chart */}
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold text-lg">Monthly Usage</h3>
              <p className="text-sm text-neutral-500">Conversations & AI messages over time</p>
            </div>
            <Badge tone="success"><TrendingUp className="w-3 h-3" /> +24.7%</Badge>
          </div>
          <div className="flex items-end justify-between gap-4 h-56">
            {monthlyData.map((m) => (
              <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex-1 flex items-end justify-center gap-1">
                  <div className="w-1/2 rounded-t-lg bg-primary-500/80 transition-all duration-700 hover:bg-primary-500 relative group" style={{ height: `${(m.conv / maxMonth) * 100}%` }}>
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{m.conv.toLocaleString()}</span>
                  </div>
                  <div className="w-1/2 rounded-t-lg bg-success-500/80 transition-all duration-700 hover:bg-success-500 relative group" style={{ height: `${(m.ai / maxMonth) * 100}%` }}>
                    <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{m.ai.toLocaleString()}</span>
                  </div>
                </div>
                <span className="text-xs text-neutral-500 font-medium">{m.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded bg-primary-500" /> Conversations
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="w-3 h-3 rounded bg-success-500" /> AI Messages
            </div>
          </div>
        </GlassCard>

        {/* Channel distribution */}
        <GlassCard className="p-6">
          <h3 className="font-semibold text-lg mb-4">Channel Distribution</h3>
          <div className="space-y-4">
            {channelUsage.map((ch) => (
              <div key={ch.channel}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{ch.channel}</span>
                  <span className="font-bold">{ch.value}%</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                  <div className={`${ch.color} h-2.5 rounded-full transition-all duration-700`} style={{ width: `${ch.value}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-200/40 dark:border-neutral-800/40">
            <div className="flex items-center gap-2 text-sm text-primary-500 font-semibold">
              <ArrowUpRight className="w-4 h-4" /> 42% growth this month
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Recent activity table */}
      <GlassCard hover={false} className="p-6">
        <h3 className="font-semibold text-lg mb-4">Recent API Calls</h3>
        <div className="space-y-2">
          {[
            { endpoint: 'POST /v1/messages', status: '200 OK', time: '2 sec ago', latency: '142ms' },
            { endpoint: 'GET /v1/conversations', status: '200 OK', time: '5 sec ago', latency: '89ms' },
            { endpoint: 'POST /v1/ai/reply', status: '200 OK', time: '8 sec ago', latency: '1.2s' },
            { endpoint: 'GET /v1/contacts', status: '200 OK', time: '12 sec ago', latency: '67ms' },
            { endpoint: 'POST /v1/webhooks', status: '201 Created', time: '15 sec ago', latency: '234ms' },
          ].map((call, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-neutral-500/5 hover:bg-primary-500/5 transition-colors">
              <code className="text-xs font-mono text-primary-600 dark:text-primary-400 flex-1">{call.endpoint}</code>
              <Badge tone="success">{call.status}</Badge>
              <span className="text-xs text-neutral-400 w-20">{call.latency}</span>
              <span className="text-xs text-neutral-400 w-24 text-right">{call.time}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </DashboardPage>
  );
}
