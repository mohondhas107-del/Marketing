import { useState } from 'react';
import { MessageSquare, Search, Filter, Bot, User, ArrowUpRight } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import DataTable from '../../components/ui/DataTable';

interface Conversation {
  id: string;
  customer: string;
  avatar: string;
  channel: string;
  status: 'ai' | 'human' | 'escalated';
  lastMessage: string;
  time: string;
}

const allConversations: Conversation[] = [
  { id: 'cv1', customer: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'WhatsApp', status: 'ai', lastMessage: 'Can I get a refund for order #4821?', time: '2m ago' },
  { id: 'cv2', customer: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Messenger', status: 'human', lastMessage: 'Thanks for the quick help!', time: '8m ago' },
  { id: 'cv3', customer: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Email', status: 'escalated', lastMessage: 'I need to speak with a manager about...', time: '15m ago' },
  { id: 'cv4', customer: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Website', status: 'ai', lastMessage: 'Is the navy blue in stock?', time: '32m ago' },
  { id: 'cv5', customer: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'WhatsApp', status: 'human', lastMessage: 'Perfect, that works for me', time: '1h ago' },
  { id: 'cv6', customer: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Messenger', status: 'escalated', lastMessage: 'Where is my order? It has been 5 days', time: '1h ago' },
  { id: 'cv7', customer: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Email', status: 'ai', lastMessage: 'Got it, appreciate the update', time: '2h ago' },
  { id: 'cv8', customer: 'Emma Wilson', avatar: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Website', status: 'ai', lastMessage: 'Do you ship internationally?', time: '3h ago' },
  { id: 'cv9', customer: 'Liam Murphy', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'WhatsApp', status: 'human', lastMessage: 'The replacement arrived, thank you!', time: '4h ago' },
  { id: 'cv10', customer: 'Sofia Garcia', avatar: 'https://images.pexels.com/photos/1392714/pexels-photo-1392714.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Instagram', status: 'escalated', lastMessage: 'This is the third time I am complaining', time: '5h ago' },
];

const tabs = [
  { key: 'all', label: 'All', count: 10 },
  { key: 'ai', label: 'AI Handled', count: 4 },
  { key: 'human', label: 'Human', count: 3 },
  { key: 'escalated', label: 'Escalated', count: 3 },
];

const statusConfig = {
  ai: { tone: 'primary' as const, icon: <Bot className="w-3 h-3" />, label: 'AI' },
  human: { tone: 'success' as const, icon: <User className="w-3 h-3" />, label: 'Human' },
  escalated: { tone: 'error' as const, icon: <User className="w-3 h-3" />, label: 'Escalated' },
};

export default function Conversations() {
  const [activeTab, setActiveTab] = useState('all');
  const filtered = activeTab === 'all' ? allConversations : allConversations.filter((c) => c.status === activeTab);

  const columns = [
    {
      key: 'customer',
      label: 'Customer',
      render: (r: any) => (
        <div className="flex items-center gap-3">
          <img src={r.avatar} alt={r.customer} className="w-9 h-9 rounded-full object-cover" />
          <span className="font-medium">{r.customer}</span>
        </div>
      ),
    },
    { key: 'channel', label: 'Channel', render: (r: any) => <Badge tone="neutral">{r.channel}</Badge> },
    {
      key: 'status',
      label: 'Status',
      render: (r: any) => (
        <Badge tone={statusConfig[r.status as keyof typeof statusConfig].tone}>
          {statusConfig[r.status as keyof typeof statusConfig].icon}
          {statusConfig[r.status as keyof typeof statusConfig].label}
        </Badge>
      ),
    },
    { key: 'lastMessage', label: 'Last Message', render: (r: any) => <span className="text-neutral-500 max-w-xs truncate block">{r.lastMessage}</span> },
    { key: 'time', label: 'Time' },
    {
      key: 'action',
      label: '',
      render: () => <button className="text-primary-500 hover:scale-110 transition-transform"><ArrowUpRight className="w-4 h-4" /></button>,
    },
  ];

  return (
    <DashboardPage
      title="Conversations"
      subtitle="Browse and manage all customer conversations"
      icon={<MessageSquare className="w-5 h-5" />}
      action={<Button variant="secondary"><Filter className="w-4 h-4" /> Advanced Filters</Button>}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${activeTab === t.key ? 'bg-primary-600 text-white shadow-glow' : 'glass hover:scale-105'}`}
            >
              {t.label} <span className={`ml-1 text-xs ${activeTab === t.key ? 'text-white/70' : 'text-neutral-400'}`}>({t.count})</span>
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search conversations..."
            className="pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 w-64"
          />
        </div>
      </div>

      <DataTable columns={columns} data={filtered} />
    </DashboardPage>
  );
}
