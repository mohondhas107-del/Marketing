import { Link } from 'react-router-dom';
import {
  MessageSquare, Users, ShoppingCart, DollarSign, TrendingUp, Bot,
  Clock, CheckCircle2, ArrowRight, Activity, Star,
} from 'lucide-react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import StatCard from '../../components/ui/StatCard';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Progress from '../../components/ui/Progress';

const recentConversations = [
  { customer: 'Emma Wilson', channel: 'WhatsApp', msg: 'Do you have this dress in blue?', status: 'AI replied', time: '2m ago', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { customer: 'James Park', channel: 'Messenger', msg: 'What\'s the delivery time to Lagos?', status: 'AI replied', time: '5m ago', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { customer: 'Priya Nair', channel: 'Website', msg: 'Can I get a bulk discount?', status: 'Human handoff', time: '12m ago', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { customer: 'Marcus Okoye', channel: 'WhatsApp', msg: '[Image] Is this available?', status: 'AI replied', time: '18m ago', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { customer: 'Elena Rossi', channel: 'Voice', msg: '[Voice 0:12] Order status?', status: 'AI replied', time: '25m ago', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
];

const channelStats = [
  { name: 'WhatsApp', count: 1248, pct: 85, color: 'bg-emerald-500' },
  { name: 'Messenger', count: 892, pct: 61, color: 'bg-sky-500' },
  { name: 'Website', count: 634, pct: 43, color: 'bg-primary-500' },
  { name: 'Voice', count: 312, pct: 21, color: 'bg-rose-500' },
  { name: 'Email', count: 189, pct: 13, color: 'bg-accent-500' },
];

export default function DashboardHome() {
  return (
    <DashboardLayout>
      {/* Welcome banner */}
      <div className="glass-strong rounded-3xl p-6 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold mb-1">Welcome back, Sarah! 👋</h1>
          <p className="text-sm text-neutral-500">Here's what's happening with your business today.</p>
        </div>
        <Link to="/dashboard/inbox" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold shadow-glow hover:scale-105 transition-transform">
          Open Inbox <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="Conversations today" value="1,247" icon={<MessageSquare className="w-5 h-5" />} trend={12} trendLabel="vs yesterday" color="text-primary-500" />
        <StatCard title="AI resolved" value="89.2%" icon={<Bot className="w-5 h-5" />} trend={5} trendLabel="this week" color="text-emerald-500" />
        <StatCard title="Orders today" value="86" icon={<ShoppingCart className="w-5 h-5" />} trend={23} trendLabel="vs yesterday" color="text-amber-500" />
        <StatCard title="Revenue today" value="$12,480" icon={<DollarSign className="w-5 h-5" />} trend={18} trendLabel="vs yesterday" color="text-rose-500" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent conversations */}
        <div className="lg:col-span-2">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-lg font-bold">Recent conversations</h2>
              <Link to="/dashboard/conversations" className="text-sm text-primary-500 hover:underline">View all</Link>
            </div>
            <div className="space-y-3">
              {recentConversations.map((c, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-primary-500/5 transition-colors cursor-pointer">
                  <img src={c.avatar} alt={c.customer} className="w-10 h-10 rounded-full object-cover" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{c.customer}</span>
                      <Badge tone={c.channel === 'WhatsApp' ? 'success' : c.channel === 'Messenger' ? 'primary' : c.channel === 'Voice' ? 'error' : 'neutral'}>{c.channel}</Badge>
                    </div>
                    <p className="text-xs text-neutral-500 truncate mt-0.5">{c.msg}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <Badge tone={c.status === 'AI replied' ? 'success' : 'warning'}>{c.status}</Badge>
                    <p className="text-xs text-neutral-400 mt-1">{c.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Channel breakdown */}
        <div className="space-y-6">
          <GlassCard className="p-6">
            <h2 className="font-display text-lg font-bold mb-5">Channel breakdown</h2>
            <div className="space-y-4">
              {channelStats.map((ch) => (
                <div key={ch.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium">{ch.name}</span>
                    <span className="text-xs text-neutral-500">{ch.count}</span>
                  </div>
                  <Progress value={ch.count} max={1500} color={ch.color} size="sm" />
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-lg font-bold mb-4">AI performance</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Response time</span>
                <span className="font-semibold text-sm">1.2s avg</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Accuracy</span>
                <span className="font-semibold text-sm text-success-500">99.2%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Customer rating</span>
                <span className="font-semibold text-sm flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> 4.8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-neutral-500">Human handoffs</span>
                <span className="font-semibold text-sm">10.8%</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
