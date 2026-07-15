import { ListChecks, Activity, Cpu, Server, Clock, CheckCircle2, XCircle, AlertCircle, Zap } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Progress from '../../components/ui/Progress';

const queues = [
  { name: 'message.outbound', pending: 342, processing: 28, completed: 128420, failed: 12, workers: 8, activeWorkers: 7, throughput: '1.2K/min' },
  { name: 'message.inbound', pending: 89, processing: 14, completed: 98210, failed: 3, workers: 6, activeWorkers: 6, throughput: '980/min' },
  { name: 'ai.request', pending: 1240, processing: 42, completed: 84200, failed: 28, workers: 12, activeWorkers: 10, throughput: '2.4K/min' },
  { name: 'webhook.delivery', pending: 62, processing: 8, completed: 42100, failed: 18, workers: 4, activeWorkers: 4, throughput: '420/min' },
  { name: 'email.send', pending: 218, processing: 12, completed: 38400, failed: 5, workers: 3, activeWorkers: 3, throughput: '180/min' },
  { name: 'file.process', pending: 14, processing: 3, completed: 8420, failed: 1, workers: 2, activeWorkers: 2, throughput: '48/min' },
];

const workers = [
  { id: 'worker-01', queue: 'ai.request', status: 'busy', uptime: '14d 2h', processed: 18240, cpu: 78, mem: 62 },
  { id: 'worker-02', queue: 'ai.request', status: 'busy', uptime: '14d 2h', processed: 17980, cpu: 82, mem: 58 },
  { id: 'worker-03', queue: 'ai.request', status: 'idle', uptime: '14d 2h', processed: 16120, cpu: 12, mem: 34 },
  { id: 'worker-04', queue: 'message.outbound', status: 'busy', uptime: '7d 8h', processed: 24820, cpu: 54, mem: 48 },
  { id: 'worker-05', queue: 'message.outbound', status: 'busy', uptime: '7d 8h', processed: 24100, cpu: 61, mem: 52 },
  { id: 'worker-06', queue: 'webhook.delivery', status: 'idle', uptime: '3d 12h', processed: 8420, cpu: 8, mem: 28 },
  { id: 'worker-07', queue: 'email.send', status: 'error', uptime: '0d 2h', processed: 3120, cpu: 0, mem: 0 },
];

const workerStatusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  busy: 'success',
  idle: 'neutral',
  error: 'error',
};

export default function QueueMonitor() {
  const totalPending = queues.reduce((s, q) => s + q.pending, 0);
  const totalProcessing = queues.reduce((s, q) => s + q.processing, 0);
  const totalCompleted = queues.reduce((s, q) => s + q.completed, 0);
  const totalFailed = queues.reduce((s, q) => s + q.failed, 0);

  return (
    <AdminPage
      title="Queue Monitor"
      subtitle="Message queue health & worker status"
      icon={<ListChecks className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Pending" value={totalPending.toLocaleString()} icon={<Clock className="w-5 h-5" />} trend={4} color="text-warning-500" />
        <StatCard title="Processing" value={totalProcessing.toLocaleString()} icon={<Activity className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Completed (24h)" value={totalCompleted.toLocaleString()} icon={<CheckCircle2 className="w-5 h-5" />} trend={22} color="text-success-500" />
        <StatCard title="Failed (24h)" value={totalFailed.toLocaleString()} icon={<XCircle className="w-5 h-5" />} trend={-8} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Queue Overview</h3>
          <div className="space-y-4">
            {queues.map((q) => (
              <div key={q.name} className="p-4 rounded-xl glass">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <ListChecks className="w-4 h-4 text-primary-500" />
                    <span className="font-mono text-sm font-semibold">{q.name}</span>
                  </div>
                  <Badge tone={q.failed > 10 ? 'error' : 'success'}>{q.throughput}</Badge>
                </div>
                <div className="grid grid-cols-4 gap-3 mb-3">
                  <div className="text-center">
                    <div className="text-lg font-bold text-warning-500">{q.pending}</div>
                    <div className="text-xs text-neutral-500">Pending</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary-500">{q.processing}</div>
                    <div className="text-xs text-neutral-500">Processing</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-success-500">{(q.completed / 1000).toFixed(1)}K</div>
                    <div className="text-xs text-neutral-500">Done</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-error-500">{q.failed}</div>
                    <div className="text-xs text-neutral-500">Failed</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <Server className="w-3.5 h-3.5" />
                  {q.activeWorkers}/{q.workers} workers active
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Worker Status</h3>
          <div className="space-y-3">
            {workers.map((w) => (
              <div key={w.id} className="flex items-center gap-3 p-3 rounded-xl glass">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  w.status === 'busy' ? 'bg-success-500/10 text-success-500' :
                  w.status === 'idle' ? 'bg-neutral-500/10 text-neutral-400' :
                  'bg-error-500/10 text-error-500'
                }`}>
                  {w.status === 'busy' ? <Activity className="w-5 h-5" /> : w.status === 'idle' ? <Clock className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-semibold">{w.id}</span>
                    <Badge tone={workerStatusTone[w.status]}>{w.status}</Badge>
                  </div>
                  <div className="text-xs text-neutral-500">{w.queue} · {w.processed.toLocaleString()} processed · {w.uptime} uptime</div>
                </div>
                <div className="hidden sm:flex flex-col items-end gap-1 w-20">
                  <span className="text-xs text-neutral-500 flex items-center gap-1"><Cpu className="w-3 h-3" /> {w.cpu}%</span>
                  <Progress value={w.cpu} max={100} color={w.cpu > 80 ? 'bg-error-500' : 'bg-primary-500'} size="sm" />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-lg font-bold">Throughput (last 60 min)</h3>
          <Badge tone="success"><Zap className="w-3 h-3" /> Live</Badge>
        </div>
        <div className="flex items-end justify-between gap-1 h-32">
          {Array.from({ length: 60 }, (_, i) => {
            const h = 40 + Math.sin(i / 5) * 30 + Math.random() * 20;
            return (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-primary-500 to-accent-400 rounded-t transition-all hover:opacity-70"
                style={{ height: `${Math.min(h, 100)}%` }}
              />
            );
          })}
        </div>
      </GlassCard>
    </AdminPage>
  );
}
