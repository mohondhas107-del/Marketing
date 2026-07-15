import { Server, Plus, Cpu, MemoryStick, Globe, Activity, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';

const servers = [
  { name: 'web-prod-01', ip: '10.0.1.21', region: 'us-east-1', status: 'online', cpu: 42, mem: 58, uptime: '142d 8h', load: 'Medium' },
  { name: 'web-prod-02', ip: '10.0.1.22', region: 'us-east-1', status: 'online', cpu: 67, mem: 71, uptime: '142d 8h', load: 'High' },
  { name: 'api-prod-01', ip: '10.0.2.31', region: 'us-east-1', status: 'online', cpu: 35, mem: 44, uptime: '98d 4h', load: 'Low' },
  { name: 'api-prod-02', ip: '10.0.2.32', region: 'eu-west-1', status: 'online', cpu: 51, mem: 62, uptime: '98d 4h', load: 'Medium' },
  { name: 'db-master', ip: '10.0.3.10', region: 'us-east-1', status: 'online', cpu: 28, mem: 76, uptime: '210d 12h', load: 'Medium' },
  { name: 'db-replica-01', ip: '10.0.3.11', region: 'us-east-1', status: 'online', cpu: 22, mem: 68, uptime: '210d 12h', load: 'Low' },
  { name: 'ai-gpu-01', ip: '10.0.4.50', region: 'us-west-2', status: 'online', cpu: 81, mem: 88, uptime: '45d 2h', load: 'High' },
  { name: 'ai-gpu-02', ip: '10.0.4.51', region: 'us-west-2', status: 'maintenance', cpu: 0, mem: 0, uptime: '—', load: '—' },
  { name: 'cache-01', ip: '10.0.5.20', region: 'us-east-1', status: 'online', cpu: 18, mem: 52, uptime: '180d 6h', load: 'Low' },
  { name: 'worker-01', ip: '10.0.6.40', region: 'eu-west-1', status: 'offline', cpu: 0, mem: 0, uptime: '—', load: '—' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  online: 'success',
  maintenance: 'warning',
  offline: 'error',
};

const loadTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  Low: 'success',
  Medium: 'warning',
  High: 'error',
  '—': 'neutral',
};

export default function Servers() {
  return (
    <AdminPage
      title="Servers"
      subtitle="Monitor and manage infrastructure servers"
      icon={<Server className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Add Server
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Servers" value="10" icon={<Server className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Online" value="8" icon={<Server className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Avg CPU" value="38%" icon={<Cpu className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Avg Memory" value="57%" icon={<MemoryStick className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {servers.map((s) => (
          <GlassCard key={s.name} className="p-5 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  s.status === 'online' ? 'bg-success-500/10 text-success-500' : s.status === 'maintenance' ? 'bg-warning-500/10 text-warning-500' : 'bg-error-500/10 text-error-500'
                }`}>
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold font-mono text-sm">{s.name}</div>
                  <div className="text-xs text-neutral-500 font-mono">{s.ip}</div>
                </div>
              </div>
              <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Badge tone={statusTone[s.status]}>{s.status}</Badge>
              <Badge tone={loadTone[s.load]}>{s.load} load</Badge>
            </div>

            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="flex items-center gap-1.5 text-neutral-500"><Cpu className="w-3.5 h-3.5" /> CPU</span>
                  <span className="font-semibold">{s.cpu}%</span>
                </div>
                <Progress value={s.cpu} max={100} color={s.cpu > 70 ? 'bg-error-500' : s.cpu > 40 ? 'bg-warning-500' : 'bg-success-500'} size="sm" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="flex items-center gap-1.5 text-neutral-500"><MemoryStick className="w-3.5 h-3.5" /> Memory</span>
                  <span className="font-semibold">{s.mem}%</span>
                </div>
                <Progress value={s.mem} max={100} color={s.mem > 70 ? 'bg-error-500' : s.mem > 40 ? 'bg-warning-500' : 'bg-success-500'} size="sm" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50 text-xs">
              <span className="flex items-center gap-1.5 text-neutral-500">
                <Globe className="w-3.5 h-3.5" /> {s.region}
              </span>
              <span className="flex items-center gap-1.5 text-neutral-500">
                <Activity className="w-3.5 h-3.5" /> {s.uptime}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
