import { useState } from 'react';
import {
  Workflow, Plus, Zap, ArrowRight, MoreVertical, Trash2, Pencil, Play, Repeat,
  Clock, TrendingUp, Tag, MessageSquare, AlertTriangle, CheckCircle, Send,
  User, Mail, Star, Bell,
} from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Toggle from '../../components/ui/Toggle';

interface Automation {
  id: string;
  name: string;
  trigger: string;
  action: string;
  triggerIcon: string;
  actionIcon: string;
  status: boolean;
  runs: number;
  lastRun: string;
}

const initialAutomations: Automation[] = [
  { id: 'au1', name: 'Auto-assign VIP tickets', trigger: 'When tag is VIP', action: 'Assign to Senior Agent', triggerIcon: 'tag', actionIcon: 'user', status: true, runs: 1284, lastRun: '2 min ago' },
  { id: 'au2', name: 'Welcome new customers', trigger: 'When conversation starts', action: 'Send welcome message', triggerIcon: 'message', actionIcon: 'send', status: true, runs: 3421, lastRun: '5 min ago' },
  { id: 'au3', name: 'Escalate angry sentiment', trigger: 'When sentiment is negative', action: 'Escalate to human agent', triggerIcon: 'alert', actionIcon: 'user', status: true, runs: 87, lastRun: '12 min ago' },
  { id: 'au4', name: 'Follow-up after 24h', trigger: 'When no response in 24h', action: 'Send follow-up email', triggerIcon: 'clock', actionIcon: 'mail', status: true, runs: 567, lastRun: '1 hour ago' },
  { id: 'au5', name: 'Collect feedback post-resolution', trigger: 'When conversation is resolved', action: 'Send CSAT survey', triggerIcon: 'check', actionIcon: 'star', status: true, runs: 2189, lastRun: '2 hours ago' },
  { id: 'au6', name: 'Tag repeat customers', trigger: 'When customer has 3+ orders', action: 'Add VIP tag', triggerIcon: 'repeat', actionIcon: 'tag', status: false, runs: 342, lastRun: '1 day ago' },
  { id: 'au7', name: 'Notify Slack on escalation', trigger: 'When escalated to human', action: 'Send Slack notification', triggerIcon: 'alert', actionIcon: 'bell', status: true, runs: 145, lastRun: '3 hours ago' },
];

const iconMap: Record<string, typeof Zap> = {
  tag: Tag, message: MessageSquare, alert: AlertTriangle, clock: Clock,
  check: CheckCircle, repeat: Repeat, send: Send, user: User, mail: Mail,
  star: Star, bell: Bell,
};

export default function Automations() {
  const [automations, setAutomations] = useState(initialAutomations);

  const toggleAutomation = (id: string) => {
    setAutomations((prev) => prev.map((a) => (a.id === id ? { ...a, status: !a.status } : a)));
  };

  const active = automations.filter((a) => a.status).length;
  const totalRuns = automations.reduce((sum, a) => sum + a.runs, 0);

  return (
    <DashboardPage
      title="Automations"
      subtitle="Build rules that work around the clock"
      icon={<Workflow className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Create Automation</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Total Automations" value={automations.length} icon={<Workflow className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active Rules" value={active} icon={<Zap className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Runs" value={totalRuns.toLocaleString()} icon={<TrendingUp className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {automations.map((auto) => {
          const TriggerIcon = iconMap[auto.triggerIcon] || Zap;
          const ActionIcon = iconMap[auto.actionIcon] || Zap;
          return (
            <GlassCard key={auto.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${auto.status ? 'bg-primary-500/10 text-primary-500' : 'bg-neutral-500/10 text-neutral-400'}`}>
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm">{auto.name}</h3>
                    <p className="text-xs text-neutral-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {auto.lastRun}
                    </p>
                  </div>
                </div>
                <Toggle checked={auto.status} onChange={() => toggleAutomation(auto.id)} size="sm" />
              </div>

              {/* Trigger → Action flow */}
              <div className="flex items-center gap-3 mb-4 p-3 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                    <TriggerIcon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium truncate">{auto.trigger}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 flex-shrink-0" />
                <div className="flex items-center gap-2 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-success-500/10 flex items-center justify-center text-success-500 flex-shrink-0">
                    <ActionIcon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-medium truncate">{auto.action}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
                <Badge tone={auto.status ? 'success' : 'neutral'}>
                  <Play className="w-3 h-3" /> {auto.runs.toLocaleString()} runs
                </Badge>
                <div className="flex gap-1">
                  <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"
                    onClick={() => setAutomations(automations.filter((a) => a.id !== auto.id))}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors">
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </GlassCard>
          );
        })}

        {/* Create card */}
        <button className="glass rounded-3xl p-6 border-2 border-dashed border-neutral-200/60 dark:border-neutral-800/60 flex flex-col items-center justify-center min-h-[200px] hover:border-primary-500/50 hover:bg-primary-500/5 transition-all group">
          <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Plus className="w-7 h-7 text-primary-500" />
          </div>
          <span className="font-semibold text-sm">Create Automation</span>
          <span className="text-xs text-neutral-400 mt-1">Set up a new trigger-action rule</span>
        </button>
      </div>
    </DashboardPage>
  );
}
