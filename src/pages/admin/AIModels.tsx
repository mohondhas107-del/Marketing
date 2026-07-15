import { Bot, Plus, Activity, Cpu, Calendar, TrendingUp } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

const models = [
  { name: 'GPT-4 Turbo', version: 'v2.1', accuracy: 94.2, status: 'production', trained: 'Dec 1, 2024', latency: '1.2s', requests: '2.4M' },
  { name: 'Claude 3 Opus', version: 'v1.8', accuracy: 93.8, status: 'production', trained: 'Nov 20, 2024', latency: '1.5s', requests: '1.8M' },
  { name: 'GPT-4o mini', version: 'v3.0', accuracy: 89.5, status: 'production', trained: 'Dec 8, 2024', latency: '0.4s', requests: '5.2M' },
  { name: 'Llama 3 70B', version: 'v2.4', accuracy: 88.1, status: 'staging', trained: 'Dec 5, 2024', latency: '0.8s', requests: '420K' },
  { name: 'Mistral Large', version: 'v1.2', accuracy: 86.7, status: 'staging', trained: 'Nov 28, 2024', latency: '0.6s', requests: '180K' },
  { name: 'Gemini Pro', version: 'v1.5', accuracy: 91.3, status: 'production', trained: 'Dec 10, 2024', latency: '0.9s', requests: '1.1M' },
  { name: 'Custom-Finetune', version: 'v0.9', accuracy: 96.1, status: 'training', trained: 'In progress', latency: '—', requests: '0' },
];

const performanceData = [
  { model: 'GPT-4 Turbo', accuracy: 94.2 },
  { model: 'Claude 3 Opus', accuracy: 93.8 },
  { model: 'Gemini Pro', accuracy: 91.3 },
  { model: 'GPT-4o mini', accuracy: 89.5 },
  { model: 'Llama 3 70B', accuracy: 88.1 },
  { model: 'Mistral Large', accuracy: 86.7 },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'primary'> = {
  production: 'success',
  staging: 'warning',
  training: 'primary',
  deprecated: 'error',
};

export default function AIModels() {
  const maxAcc = Math.max(...performanceData.map((m) => m.accuracy));

  return (
    <AdminPage
      title="AI Models"
      subtitle="Manage and monitor AI model performance"
      icon={<Bot className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Deploy Model
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Active Models" value="6" icon={<Bot className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Avg Accuracy" value="91.2%" icon={<Activity className="w-5 h-5" />} trend={3} color="text-success-500" />
        <StatCard title="Total Requests" value="11.1M" icon={<Cpu className="w-5 h-5" />} trend={22} color="text-primary-500" />
        <StatCard title="Avg Latency" value="0.9s" icon={<TrendingUp className="w-5 h-5" />} trend={-12} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Model Performance Comparison</h3>
          <div className="space-y-4">
            {performanceData.map((m) => (
              <div key={m.model}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium">{m.model}</span>
                  <span className="font-bold">{m.accuracy}%</span>
                </div>
                <div className="h-3 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary-500 to-primary-400 transition-all duration-700"
                    style={{ width: `${(m.accuracy / maxAcc) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Accuracy Trend (90 days)</h3>
          <div className="flex items-end gap-2 h-48 mb-4">
            {Array.from({ length: 30 }, (_, i) => {
              const v = 88 + Math.sin(i / 4) * 2 + (i / 30) * 4;
              return (
                <div key={i} className="flex-1 bg-primary-500/60 hover:bg-error-500 rounded-t transition-colors" style={{ height: `${v}%` }} />
              );
            })}
          </div>
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <div>
              <div className="text-xs text-neutral-500">Best Model</div>
              <div className="font-bold text-sm">GPT-4 Turbo</div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Improvement</div>
              <div className="font-bold text-sm text-success-500">+6.2%</div>
            </div>
            <div>
              <div className="text-xs text-neutral-500">Training Runs</div>
              <div className="font-bold text-sm">142</div>
            </div>
          </div>
        </GlassCard>
      </div>

      <DataTable
        columns={[
          { key: 'name', label: 'Model', render: (r) => (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <div className="font-semibold">{r.name}</div>
                <div className="text-xs text-neutral-500">{r.version}</div>
              </div>
            </div>
          ) },
          { key: 'accuracy', label: 'Accuracy', render: (r) => (
            <div className="flex items-center gap-2">
              <div className="w-16 h-2 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                <div className="h-full bg-success-500 rounded-full" style={{ width: `${r.accuracy}%` }} />
              </div>
              <span className="font-semibold text-sm">{r.accuracy}%</span>
            </div>
          ) },
          { key: 'latency', label: 'Avg Latency', render: (r) => <span className="font-medium">{r.latency}</span> },
          { key: 'requests', label: 'Requests', render: (r) => <span className="font-medium">{r.requests}</span> },
          { key: 'trained', label: 'Last Trained', render: (r) => (
            <span className="text-neutral-500 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> {r.trained}
            </span>
          ) },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
        ]}
        data={models}
      />
    </AdminPage>
  );
}
