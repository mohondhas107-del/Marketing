import { Bot, Play, CheckCircle2, Database, Plus, TrendingUp, RefreshCw, FileText, Upload } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';

const accuracyData = [
  { week: 'W1', value: 72 },
  { week: 'W2', value: 78 },
  { week: 'W3', value: 81 },
  { week: 'W4', value: 85 },
  { week: 'W5', value: 87 },
  { week: 'W6', value: 91 },
  { week: 'W7', value: 93 },
  { week: 'W8', value: 94 },
];

const dataSources = [
  { id: 's1', name: 'Product Catalog', records: '12,847', status: 'synced', icon: Database },
  { id: 's2', name: 'FAQ Knowledge Base', records: '3,294', status: 'synced', icon: FileText },
  { id: 's3', name: 'Past Conversations', records: '89,432', status: 'synced', icon: FileText },
  { id: 's4', name: 'Order History', records: '24,193', status: 'synced', icon: Database },
  { id: 's5', name: 'Return Policy Docs', records: '847', status: 'synced', icon: FileText },
  { id: 's6', name: 'Shipping Info', records: '1,204', status: 'syncing', icon: FileText },
];

export default function AITraining() {
  const maxVal = Math.max(...accuracyData.map((d) => d.value));
  return (
    <DashboardPage
      title="AI Training"
      subtitle="Train and monitor your AI assistant"
      icon={<Bot className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Train New Model</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Model Accuracy" value="94.2%" icon={<TrendingUp className="w-5 h-5" />} trend={3.4} color="text-success-500" />
        <StatCard title="Training Data" value="131K" icon={<Database className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Last Trained" value="2h ago" icon={<RefreshCw className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Model Version" value="v3.2.1" icon={<Bot className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Training status */}
        <GlassCard className="p-6">
          <h3 className="font-semibold mb-4">Training Status</h3>
          <div className="flex flex-col items-center text-center py-6">
            <div className="relative w-32 h-32 mb-4">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-neutral-200 dark:text-neutral-800" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" strokeDasharray="282.7" strokeDashoffset="16.4" strokeLinecap="round" className="text-primary-500" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold font-display">94%</span>
                <span className="text-xs text-neutral-500">accuracy</span>
              </div>
            </div>
            <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Model is healthy</Badge>
            <p className="text-xs text-neutral-500 mt-3">Last training completed 2 hours ago</p>
          </div>
          <Button variant="secondary" className="w-full mt-4"><RefreshCw className="w-4 h-4" /> Retrain Model</Button>
        </GlassCard>

        {/* Accuracy chart */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-semibold">Accuracy Over Time</h3>
              <p className="text-sm text-neutral-500">Last 8 training cycles</p>
            </div>
            <Badge tone="success"><TrendingUp className="w-3 h-3" /> +22% improvement</Badge>
          </div>
          <div className="flex items-end justify-between gap-3 h-56">
            {accuracyData.map((d) => (
              <div key={d.week} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex-1 flex items-end">
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-primary-600 to-primary-400 transition-all duration-700 relative group"
                    style={{ height: `${(d.value / maxVal) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">{d.value}%</span>
                  </div>
                </div>
                <span className="text-xs text-neutral-500 font-medium">{d.week}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Data sources */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <h3 className="font-semibold text-lg mb-4">Training Data Sources</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {dataSources.map((s) => {
              const Icon = s.icon;
              return (
                <GlassCard key={s.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-sm">{s.name}</h4>
                        <Badge tone={s.status === 'synced' ? 'success' : 'warning'}>
                          {s.status === 'synced' ? <CheckCircle2 className="w-3 h-3" /> : <RefreshCw className="w-3 h-3 animate-spin" />}
                          {s.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-neutral-500">{s.records} records</p>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Upload new data */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Add Training Data</h3>
          <GlassCard hover={false} className="p-6">
            <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl p-8 text-center">
              <Upload className="w-10 h-10 mx-auto text-neutral-400 mb-3" />
              <p className="text-sm font-medium mb-1">Drop files here</p>
              <p className="text-xs text-neutral-500 mb-4">CSV, JSON, TXT up to 50MB</p>
              <Button variant="secondary" size="sm"><Upload className="w-3.5 h-3.5" /> Browse Files</Button>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium">Processing</span>
                  <span className="text-neutral-500">2,341 / 5,000</span>
                </div>
                <Progress value={2341} max={5000} color="bg-primary-500" size="sm" />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardPage>
  );
}
