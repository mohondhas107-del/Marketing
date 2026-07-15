import { Activity, Cpu, MemoryStick, HardDrive, Wifi, Server, Clock, RefreshCw } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';

const services = [
  { name: 'API Gateway', status: 'operational', response: 42, uptime: '99.99%' },
  { name: 'Database (Postgres)', status: 'operational', response: 18, uptime: '99.98%' },
  { name: 'AI Engine', status: 'degraded', response: 340, uptime: '99.21%' },
  { name: 'WebSocket Server', status: 'operational', response: 12, uptime: '99.95%' },
  { name: 'Redis Cache', status: 'operational', response: 4, uptime: '99.99%' },
  { name: 'Queue Worker', status: 'operational', response: 85, uptime: '99.87%' },
];

const uptimeHistory = Array.from({ length: 24 }, (_, i) => {
  const v = 95 + Math.sin(i / 3) * 3 + Math.random() * 2;
  return Math.min(100, Math.max(94, v));
});

export default function Health() {
  return (
    <AdminPage
      title="System Health"
      subtitle="Real-time monitoring of platform infrastructure"
      icon={<Activity className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <RefreshCw className="w-4 h-4" /> Refresh
        </Button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <GlassCard className="p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">CPU Usage</div>
              <div className="text-xs text-neutral-500">8 cores · 3.2 GHz</div>
            </div>
          </div>
          <Progress value={47} max={100} color="bg-primary-500" size="lg" />
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-neutral-500">47% used</span>
            <span className="font-semibold">3.76 GHz</span>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500">
              <MemoryStick className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Memory</div>
              <div className="text-xs text-neutral-500">64 GB total</div>
            </div>
          </div>
          <Progress value={38} max={100} color="bg-success-500" size="lg" />
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-neutral-500">24.3 GB used</span>
            <span className="font-semibold">38%</span>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-warning-500/10 flex items-center justify-center text-warning-500">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Disk Storage</div>
              <div className="text-xs text-neutral-500">2 TB SSD</div>
            </div>
          </div>
          <Progress value={62} max={100} color="bg-warning-500" size="lg" />
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-neutral-500">1.24 TB used</span>
            <span className="font-semibold">62%</span>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-error-500/10 flex items-center justify-center text-error-500">
              <Wifi className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Network I/O</div>
              <div className="text-xs text-neutral-500">10 Gbps capacity</div>
            </div>
          </div>
          <Progress value={28} max={100} color="bg-error-500" size="lg" />
          <div className="flex justify-between mt-2 text-sm">
            <span className="text-neutral-500">2.8 Gbps</span>
            <span className="font-semibold">28%</span>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg font-bold">Uptime — Last 24 Hours</h3>
              <p className="text-sm text-neutral-500">Platform availability percentage</p>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-success-500" />
              <span className="font-semibold text-success-500">99.96%</span>
            </div>
          </div>
          <div className="flex items-end gap-1.5 h-48">
            {uptimeHistory.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group">
                <div className="w-full flex-1 flex items-end relative">
                  <div
                    className={`w-full rounded-t-md transition-all ${v > 99 ? 'bg-success-500' : v > 97 ? 'bg-warning-500' : 'bg-error-500'}`}
                    style={{ height: `${v}%` }}
                  />
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {v.toFixed(2)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-neutral-500">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span>Now</span>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm text-neutral-500">Avg Response</span>
              <span className="font-bold">84ms</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm text-neutral-500">Error Rate</span>
              <span className="font-bold text-success-500">0.02%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm text-neutral-500">Active Connections</span>
              <span className="font-bold">12,847</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm text-neutral-500">Requests / sec</span>
              <span className="font-bold">3,210</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm text-neutral-500">Last Incident</span>
              <span className="font-bold text-neutral-500">14d ago</span>
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-bold">Service Status</h3>
            <p className="text-sm text-neutral-500">Real-time service health</p>
          </div>
          <Badge tone="warning">1 degraded</Badge>
        </div>
        <div className="space-y-3">
          {services.map((s) => (
            <div key={s.name} className="flex items-center justify-between p-4 rounded-2xl glass">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  s.status === 'operational' ? 'bg-success-500/10 text-success-500' : 'bg-warning-500/10 text-warning-500'
                }`}>
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-xs text-neutral-500">Uptime: {s.uptime}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-xs text-neutral-500">Response</div>
                  <div className={`font-semibold ${s.response > 200 ? 'text-warning-500' : 'text-success-500'}`}>{s.response}ms</div>
                </div>
                <Badge tone={s.status === 'operational' ? 'success' : 'warning'}>
                  {s.status === 'operational' ? 'Operational' : 'Degraded'}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </AdminPage>
  );
}
