import { useState } from 'react';
import { Bot, Plus, Cpu, Zap, CheckCircle2, MessageSquare, Brain, MoreVertical, Trash2, Pencil } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Toggle from '../../components/ui/Toggle';

interface Agent {
  id: string;
  name: string;
  department: string;
  tone: string;
  status: boolean;
  confidence: number;
  conversations: number;
  avatarColor: string;
}

const initialAgents: Agent[] = [
  { id: 'a1', name: 'Sales Assistant', department: 'Sales', tone: 'Professional & Persuasive', status: true, confidence: 94, conversations: 1284, avatarColor: 'from-primary-400 to-accent-400' },
  { id: 'a2', name: 'Support Hero', department: 'Customer Support', tone: 'Empathetic & Friendly', status: true, confidence: 91, conversations: 2156, avatarColor: 'from-success-400 to-emerald-500' },
  { id: 'a3', name: 'Onboarding Guide', department: 'Success', tone: 'Warm & Encouraging', status: true, confidence: 88, conversations: 642, avatarColor: 'from-warning-400 to-orange-500' },
  { id: 'a4', name: 'Billing Bot', department: 'Finance', tone: 'Precise & Formal', status: false, confidence: 96, conversations: 418, avatarColor: 'from-violet-400 to-purple-500' },
  { id: 'a5', name: 'Lead Qualifier', department: 'Marketing', tone: 'Energetic & Curious', status: true, confidence: 87, conversations: 893, avatarColor: 'from-pink-400 to-rose-500' },
  { id: 'a6', name: 'Returns Specialist', department: 'Operations', tone: 'Calm & Solution-Oriented', status: false, confidence: 90, conversations: 567, avatarColor: 'from-cyan-400 to-blue-500' },
];

const departments = ['Sales', 'Customer Support', 'Success', 'Finance', 'Marketing', 'Operations'];

export default function AIAgents() {
  const [agents, setAgents] = useState(initialAgents);

  const toggleAgent = (id: string) => {
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, status: !a.status } : a)));
  };

  const active = agents.filter((a) => a.status).length;
  const avgConfidence = Math.round(agents.reduce((sum, a) => sum + a.confidence, 0) / agents.length);

  return (
    <DashboardPage
      title="AI Agents"
      subtitle="Configure and manage your AI-powered conversational agents"
      icon={<Bot className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Create Agent</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Total Agents" value={agents.length} icon={<Bot className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active Now" value={active} icon={<Zap className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Avg Confidence" value={`${avgConfidence}%`} icon={<Brain className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {agents.map((agent) => (
          <GlassCard key={agent.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${agent.avatarColor} flex items-center justify-center shadow-glow`}>
                <Bot className="w-6 h-6 text-white" />
              </div>
              <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <h3 className="font-semibold text-lg mb-1">{agent.name}</h3>
            <div className="flex items-center gap-2 mb-4">
              <Badge tone="primary">{agent.department}</Badge>
              <Badge tone={agent.status ? 'success' : 'neutral'}>
                {agent.status ? <CheckCircle2 className="w-3 h-3" /> : null}
                {agent.status ? 'Active' : 'Paused'}
              </Badge>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-4 line-clamp-1">
              <MessageSquare className="w-3.5 h-3.5 inline mr-1" />
              {agent.tone}
            </p>

            <div className="space-y-3 mb-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-neutral-500">Confidence</span>
                  <span className="font-bold">{agent.confidence}%</span>
                </div>
                <div className="w-full h-2 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-700"
                    style={{ width: `${agent.confidence}%` }}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-neutral-500 flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" /> Conversations</span>
                <span className="font-bold">{agent.conversations.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
              <Toggle checked={agent.status} onChange={() => toggleAgent(agent.id)} size="sm" />
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}

        {/* Create new agent card */}
        <button className="glass rounded-3xl p-6 border-2 border-dashed border-neutral-200/60 dark:border-neutral-800/60 flex flex-col items-center justify-center min-h-[280px] hover:border-primary-500/50 hover:bg-primary-500/5 transition-all group">
          <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Plus className="w-7 h-7 text-primary-500" />
          </div>
          <span className="font-semibold text-sm">Create New Agent</span>
          <span className="text-xs text-neutral-400 mt-1">Configure a new AI persona</span>
        </button>
      </div>

      <div className="hidden">{departments.join(',')}</div>
      <Cpu className="hidden" />
    </DashboardPage>
  );
}
