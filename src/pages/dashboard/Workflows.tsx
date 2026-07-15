import { Workflow, Plus, Zap, GitBranch, CheckCircle2, Pause, Edit3, Trash2, ArrowRight } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

interface WorkflowItem {
  id: string;
  name: string;
  trigger: string;
  status: 'active' | 'paused' | 'draft';
  steps: number;
  runs: number;
}

const workflows: WorkflowItem[] = [
  { id: 'w1', name: 'New Customer Welcome', trigger: 'New contact created', status: 'active', steps: 4, runs: 1284 },
  { id: 'w2', name: 'Abandoned Cart Recovery', trigger: 'Cart abandoned 1h', status: 'active', steps: 6, runs: 847 },
  { id: 'w3', name: 'Order Status Notification', trigger: 'Order status changed', status: 'active', steps: 3, runs: 3291 },
  { id: 'w4', name: 'Feedback Collection', trigger: 'Order delivered + 3 days', status: 'active', steps: 5, runs: 1567 },
  { id: 'w5', name: 'VIP Customer Upgrade', trigger: '10+ orders completed', status: 'active', steps: 4, runs: 234 },
  { id: 'w6', name: 'Holiday Promotion Series', trigger: 'Scheduled: Dec 1', status: 'paused', steps: 8, runs: 0 },
  { id: 'w7', name: 'Re-engagement Campaign', trigger: 'No activity 30 days', status: 'paused', steps: 5, runs: 412 },
  { id: 'w8', name: 'Product Review Request', trigger: 'Product delivered', status: 'draft', steps: 3, runs: 0 },
];

const statusConfig = {
  active: { tone: 'success' as const, icon: <CheckCircle2 className="w-3 h-3" />, label: 'Active' },
  paused: { tone: 'warning' as const, icon: <Pause className="w-3 h-3" />, label: 'Paused' },
  draft: { tone: 'neutral' as const, icon: <Edit3 className="w-3 h-3" />, label: 'Draft' },
};

export default function Workflows() {
  return (
    <DashboardPage
      title="Workflows"
      subtitle="Automate your customer interactions"
      icon={<Workflow className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Create Workflow</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Workflows" value="24" icon={<Workflow className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active" value="12" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Runs" value="8,392" icon={<Zap className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Avg Steps" value="4.2" icon={<GitBranch className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {workflows.map((w) => (
          <GlassCard key={w.id} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="w-11 h-11 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                <Workflow className="w-5 h-5" />
              </div>
              <Badge tone={statusConfig[w.status].tone}>
                {statusConfig[w.status].icon}
                {statusConfig[w.status].label}
              </Badge>
            </div>
            <h3 className="font-semibold text-sm mb-2">{w.name}</h3>
            <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-4">
              <Zap className="w-3.5 h-3.5 text-warning-500" />
              <span className="font-medium">Trigger:</span> {w.trigger}
            </div>

            {/* Steps preview */}
            <div className="flex items-center gap-1 mb-4">
              {Array.from({ length: w.steps }).map((_, i) => (
                <div key={i} className="flex items-center">
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-primary-500 text-white' : 'bg-neutral-500/10 text-neutral-500'}`}>
                    {i + 1}
                  </div>
                  {i < w.steps - 1 && <ArrowRight className="w-3 h-3 text-neutral-400 mx-0.5" />}
                </div>
              ))}
              {w.steps > 6 && <span className="text-xs text-neutral-400 ml-1">+{w.steps - 6}</span>}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
              <span className="text-xs text-neutral-500">{w.runs.toLocaleString()} runs</span>
              <div className="flex gap-1">
                <button className="text-neutral-400 hover:text-primary-500 transition-colors p-1"><Edit3 className="w-4 h-4" /></button>
                <button className="text-neutral-400 hover:text-error-500 transition-colors p-1"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardPage>
  );
}
