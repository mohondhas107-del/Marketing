import { useState } from 'react';
import { HelpCircle, Plus, Clock, CheckCircle2, AlertCircle, X, Send, Paperclip, MessageSquare, Search } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';
import Avatar from '../../components/ui/Avatar';

interface Ticket {
  id: string;
  subject: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'pending' | 'resolved' | 'closed';
  created: string;
  lastReply: string;
  avatar: string;
  requester: string;
}

const tickets: Ticket[] = [
  { id: 'TK-4291', subject: 'AI agent not responding to WhatsApp messages', category: 'Bug', priority: 'urgent', status: 'open', created: '2 hours ago', lastReply: '12 min ago', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Sarah Chen' },
  { id: 'TK-4290', subject: 'Need help setting up Stripe integration', category: 'Integration', priority: 'medium', status: 'pending', created: '5 hours ago', lastReply: '1 hour ago', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Marcus Webb' },
  { id: 'TK-4289', subject: 'Can I upgrade my plan mid-billing cycle?', category: 'Billing', priority: 'low', status: 'open', created: '8 hours ago', lastReply: '3 hours ago', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Priya Patel' },
  { id: 'TK-4288', subject: 'Webhook delivery failures to our endpoint', category: 'API', priority: 'high', status: 'pending', created: '1 day ago', lastReply: '6 hours ago', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Tomás Rivera' },
  { id: 'TK-4287', subject: 'Feature request: Slack integration for agent notifications', category: 'Feature', priority: 'low', status: 'open', created: '1 day ago', lastReply: '1 day ago', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Yuki Tanaka' },
  { id: 'TK-4286', subject: 'Dashboard analytics not loading properly', category: 'Bug', priority: 'medium', status: 'resolved', created: '2 days ago', lastReply: '1 day ago', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Olivia Brooks' },
  { id: 'TK-4285', subject: 'Export contacts to CSV format', category: 'How-to', priority: 'low', status: 'resolved', created: '3 days ago', lastReply: '2 days ago', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'David Kim' },
  { id: 'TK-4284', subject: 'Chat widget not showing on mobile devices', category: 'Bug', priority: 'high', status: 'closed', created: '4 days ago', lastReply: '3 days ago', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', requester: 'Liam Murphy' },
];

const priorityConfig = {
  low: { tone: 'neutral' as const, color: 'text-neutral-500' },
  medium: { tone: 'warning' as const, color: 'text-warning-500' },
  high: { tone: 'error' as const, color: 'text-error-500' },
  urgent: { tone: 'error' as const, color: 'text-error-500' },
};

const statusConfig = {
  open: { tone: 'primary' as const, icon: <MessageSquare className="w-3 h-3" />, label: 'Open' },
  pending: { tone: 'warning' as const, icon: <Clock className="w-3 h-3" />, label: 'Pending' },
  resolved: { tone: 'success' as const, icon: <CheckCircle2 className="w-3 h-3" />, label: 'Resolved' },
  closed: { tone: 'neutral' as const, icon: <AlertCircle className="w-3 h-3" />, label: 'Closed' },
};

export default function Support() {
  const [showForm, setShowForm] = useState(false);

  const open = tickets.filter((t) => t.status === 'open').length;
  const resolved = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed').length;

  return (
    <DashboardPage
      title="Support"
      subtitle="Get help and track your support tickets"
      icon={<HelpCircle className="w-5 h-5" />}
      action={<Button onClick={() => setShowForm(!showForm)}><Plus className="w-4 h-4" /> New Ticket</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Tickets" value={tickets.length} icon={<HelpCircle className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Open" value={open} icon={<MessageSquare className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Resolved" value={resolved} icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Avg Response" value="2.4h" icon={<Clock className="w-5 h-5" />} color="text-primary-500" />
      </div>

      {/* Quick help cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        {[
          { icon: HelpCircle, title: 'Knowledge Base', desc: 'Browse 200+ articles', color: 'text-primary-500', bg: 'bg-primary-500/10' },
          { icon: MessageSquare, title: 'Live Chat', desc: 'Chat with our team', color: 'text-success-500', bg: 'bg-success-500/10' },
          { icon: Send, title: 'Email Support', desc: 'support@omnireply.ai', color: 'text-warning-500', bg: 'bg-warning-500/10' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title} className="p-5 flex items-center gap-4 cursor-pointer">
              <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-neutral-400">{item.desc}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {showForm && (
        <GlassCard hover={false} className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Create Support Ticket</h3>
            <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Subject" placeholder="Briefly describe the issue" className="sm:col-span-2" />
            <Select label="Category" options={[
              { value: 'bug', label: 'Bug Report' },
              { value: 'integration', label: 'Integration Help' },
              { value: 'billing', label: 'Billing Question' },
              { value: 'feature', label: 'Feature Request' },
              { value: 'howto', label: 'How-to Question' },
              { value: 'api', label: 'API / Webhooks' },
            ]} />
            <Select label="Priority" options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' },
              { value: 'urgent', label: 'Urgent' },
            ]} />
            <Textarea label="Description" placeholder="Provide as much detail as possible..." className="sm:col-span-2" rows={5} />
          </div>
          <div className="flex items-center justify-between mt-5">
            <Button variant="secondary" size="sm"><Paperclip className="w-4 h-4" /> Attach File</Button>
            <div className="flex gap-2">
              <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button><Send className="w-4 h-4" /> Submit Ticket</Button>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Search bar */}
      <div className="relative mb-4">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
        <input
          placeholder="Search tickets by ID, subject, or category..."
          className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
        />
      </div>

      {/* Ticket list */}
      <div className="space-y-3">
        {tickets.map((ticket) => {
          const priority = priorityConfig[ticket.priority];
          const status = statusConfig[ticket.status];
          return (
            <GlassCard key={ticket.id} className="p-5">
              <div className="flex items-start gap-4">
                <Avatar src={ticket.avatar} alt={ticket.requester} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="font-mono text-xs text-neutral-400">{ticket.id}</span>
                    <Badge tone={status.tone}>{status.icon}{status.label}</Badge>
                    <Badge tone={priority.tone} className="capitalize">{ticket.priority}</Badge>
                    <Badge tone="neutral">{ticket.category}</Badge>
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{ticket.subject}</h3>
                  <div className="flex items-center gap-3 text-xs text-neutral-400">
                    <span>{ticket.requester}</span>
                    <span>·</span>
                    <span>Created {ticket.created}</span>
                    <span>·</span>
                    <span>Last reply {ticket.lastReply}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">View</Button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
