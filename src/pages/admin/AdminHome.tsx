import {
  Users, Building2, DollarSign, Server, Activity, AlertTriangle,
  TrendingUp, Cpu, HardDrive, Wifi, Shield, Bot,
} from 'lucide-react';
import AdminLayout from '../../components/layouts/AdminLayout';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Progress from '../../components/ui/Progress';

const systemMetrics = [
  { label: 'CPU Usage', value: 42, max: 100, color: 'bg-primary-500', display: '42%' },
  { label: 'Memory', value: 68, max: 100, color: 'bg-accent-500', display: '6.8 / 10 GB' },
  { label: 'Storage', value: 31, max: 100, color: 'bg-emerald-500', display: '310 / 1000 GB' },
  { label: 'Bandwidth', value: 55, max: 100, color: 'bg-amber-500', display: '5.5 / 10 Gbps' },
];

const recentActivity = [
  { user: 'admin@omnireply.ai', action: 'Updated AI model v2.4', time: '5m ago', type: 'system' },
  { user: 'sarah@lumen.co', action: 'Upgraded to Growth plan', time: '12m ago', type: 'billing' },
  { user: 'system', action: 'Auto-backup completed', time: '1h ago', type: 'system' },
  { user: 'marcus@techhub.ng', action: 'New tenant registered', time: '2h ago', type: 'user' },
  { user: 'admin@omnireply.ai', action: 'Resolved incident #INC-204', time: '3h ago', type: 'incident' },
  { user: 'system', action: 'AI training job completed for tenant #42', time: '4h ago', type: 'ai' },
];

const tenants = [
  { name: 'Lumen Fashion', plan: 'Growth', users: 12, status: 'active', mrr: 99 },
  { name: 'TechHub Nigeria', plan: 'Enterprise', users: 45, status: 'active', mrr: 499 },
  { name: 'SpiceRoot', plan: 'Growth', users: 8, status: 'active', mrr: 99 },
  { name: 'GearUp Sports', plan: 'Starter', users: 3, status: 'trial', mrr: 0 },
  { name: 'Bella Casa', plan: 'Enterprise', users: 28, status: 'active', mrr: 499 },
];

export default function AdminHome() {
  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="font-display text-2xl lg:text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">System overview and platform health monitoring.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total tenants" value="5,247" icon={<Building2 className="w-5 h-5" />} trend={8} trendLabel="this month" color="text-primary-500" />
        <StatCard title="Total users" value="48,920" icon={<Users className="w-5 h-5" />} trend={12} trendLabel="this month" color="text-accent-500" />
        <StatCard title="Monthly revenue" value="$284,500" icon={<DollarSign className="w-5 h-5" />} trend={18} trendLabel="vs last month" color="text-emerald-500" />
        <StatCard title="Active servers" value="12 / 12" icon={<Server className="w-5 h-5" />} color="text-amber-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        {/* System health */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold">System health</h2>
              <Badge tone="success"><span className="w-1.5 h-1.5 rounded-full bg-success-500 animate-pulse" /> All systems operational</Badge>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {systemMetrics.map((m) => (
                <div key={m.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{m.label}</span>
                    <span className="text-xs text-neutral-500">{m.display}</span>
                  </div>
                  <Progress value={m.value} max={m.max} color={m.color} size="md" />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-neutral-200/30 dark:border-neutral-800/30">
              <div className="text-center">
                <div className="w-10 h-10 mx-auto rounded-xl bg-emerald-500/10 flex items-center justify-center mb-2">
                  <Wifi className="w-5 h-5 text-emerald-500" />
                </div>
                <p className="text-xs text-neutral-500">API latency</p>
                <p className="font-semibold text-sm">42ms</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto rounded-xl bg-primary-500/10 flex items-center justify-center mb-2">
                  <Bot className="w-5 h-5 text-primary-500" />
                </div>
                <p className="text-xs text-neutral-500">AI uptime</p>
                <p className="font-semibold text-sm">99.97%</p>
              </div>
              <div className="text-center">
                <div className="w-10 h-10 mx-auto rounded-xl bg-amber-500/10 flex items-center justify-center mb-2">
                  <Shield className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-xs text-neutral-500">Security score</p>
                <p className="font-semibold text-sm">A+</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Recent activity */}
        <div>
          <GlassCard className="p-6">
            <h2 className="font-display text-lg font-bold mb-5">Recent activity</h2>
            <div className="space-y-3">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    a.type === 'billing' ? 'bg-emerald-500/10 text-emerald-500' :
                    a.type === 'user' ? 'bg-primary-500/10 text-primary-500' :
                    a.type === 'incident' ? 'bg-error-500/10 text-error-500' :
                    a.type === 'ai' ? 'bg-accent-500/10 text-accent-500' :
                    'bg-neutral-500/10 text-neutral-500'
                  }`}>
                    {a.type === 'billing' ? <DollarSign className="w-4 h-4" /> :
                     a.type === 'user' ? <Users className="w-4 h-4" /> :
                     a.type === 'incident' ? <AlertTriangle className="w-4 h-4" /> :
                     a.type === 'ai' ? <Bot className="w-4 h-4" /> :
                     <Activity className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm leading-tight">{a.action}</p>
                    <p className="text-xs text-neutral-400 mt-0.5">{a.user} · {a.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Top tenants */}
      <GlassCard className="p-6">
        <h2 className="font-display text-lg font-bold mb-5">Top tenants by MRR</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-200/50 dark:border-neutral-800/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-neutral-500 uppercase">Tenant</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-neutral-500 uppercase">Plan</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-neutral-500 uppercase">Users</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-neutral-500 uppercase">Status</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-neutral-500 uppercase">MRR</th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((t, i) => (
                <tr key={i} className="border-b border-neutral-200/30 dark:border-neutral-800/30 hover:bg-primary-500/5 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium">{t.name}</td>
                  <td className="px-4 py-3"><Badge tone={t.plan === 'Enterprise' ? 'primary' : t.plan === 'Growth' ? 'success' : 'neutral'}>{t.plan}</Badge></td>
                  <td className="px-4 py-3 text-sm">{t.users}</td>
                  <td className="px-4 py-3"><Badge tone={t.status === 'active' ? 'success' : 'warning'}>{t.status}</Badge></td>
                  <td className="px-4 py-3 text-sm text-right font-semibold">${t.mrr}/mo</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </AdminLayout>
  );
}
