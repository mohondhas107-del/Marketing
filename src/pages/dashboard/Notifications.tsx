import { useState } from 'react';
import { Bell, CheckCheck, MessageSquare, UserPlus, AlertTriangle, ShoppingCart, Bot, CreditCard, Zap, Settings, Trash2, Filter } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';

interface Notification {
  id: string;
  type: 'message' | 'team' | 'alert' | 'order' | 'ai' | 'billing' | 'automation' | 'system';
  title: string;
  description: string;
  time: string;
  read: boolean;
  avatar?: string;
}

const initialNotifications: Notification[] = [
  { id: 'n1', type: 'message', title: 'New message from Sarah Chen', description: 'Can I get a refund for order #4821?', time: '2 min ago', read: false, avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'n2', type: 'alert', title: 'Conversation escalated', description: 'Olivia Brooks escalated to human agent — high priority', time: '8 min ago', read: false },
  { id: 'n3', type: 'ai', title: 'AI confidence dropped', description: 'AI agent "Billing Bot" confidence fell below 85% on 3 conversations', time: '15 min ago', read: false },
  { id: 'n4', type: 'order', title: 'New order #9384', description: 'Aurora Wireless Headphones — $189.00 — Express shipping', time: '32 min ago', read: false },
  { id: 'n5', type: 'team', title: 'Yuki Tanaka accepted invite', description: 'Yuki has joined the team as an Agent', time: '1 hour ago', read: true, avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'n6', type: 'automation', title: 'Automation triggered', description: '"Welcome new customers" automation ran 42 times today', time: '2 hours ago', read: true },
  { id: 'n7', type: 'billing', title: 'Invoice available', description: 'Your July invoice for $99.00 is ready for download', time: '3 hours ago', read: true },
  { id: 'n8', type: 'message', title: 'New message from Marcus Webb', description: 'Thanks for the quick help! Really appreciate it.', time: '4 hours ago', read: true, avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'n9', type: 'system', title: 'Scheduled maintenance', description: 'System maintenance on Jul 20, 2:00 AM – 4:00 AM EST', time: '6 hours ago', read: true },
  { id: 'n10', type: 'alert', title: 'Storage 84% full', description: 'You are using 8.4 GB of your 20 GB storage limit', time: '1 day ago', read: true },
];

const typeConfig = {
  message: { icon: MessageSquare, color: 'text-primary-500', bg: 'bg-primary-500/10' },
  team: { icon: UserPlus, color: 'text-success-500', bg: 'bg-success-500/10' },
  alert: { icon: AlertTriangle, color: 'text-error-500', bg: 'bg-error-500/10' },
  order: { icon: ShoppingCart, color: 'text-warning-500', bg: 'bg-warning-500/10' },
  ai: { icon: Bot, color: 'text-violet-500', bg: 'bg-violet-500/10' },
  billing: { icon: CreditCard, color: 'text-primary-500', bg: 'bg-primary-500/10' },
  automation: { icon: Zap, color: 'text-accent-500', bg: 'bg-accent-500/10' },
  system: { icon: Settings, color: 'text-neutral-500', bg: 'bg-neutral-500/10' },
};

const filters = ['All', 'Unread', 'message', 'alert', 'team', 'order', 'ai', 'billing'];

export default function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState('All');

  const filtered = notifications.filter((n) => {
    if (filter === 'All') return true;
    if (filter === 'Unread') return !n.read;
    return n.type === filter;
  });

  const unread = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const remove = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <DashboardPage
      title="Notifications"
      subtitle="Stay updated on everything happening in your workspace"
      icon={<Bell className="w-5 h-5" />}
      action={
        <Button variant="secondary" onClick={markAllRead} disabled={unread === 0}>
          <CheckCheck className="w-4 h-4" /> Mark all read
        </Button>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Unread" value={unread} icon={<Bell className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Total Today" value="18" icon={<MessageSquare className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Alerts" value={notifications.filter((n) => n.type === 'alert').length} icon={<AlertTriangle className="w-5 h-5" />} color="text-error-500" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <Filter className="w-4 h-4 text-neutral-400" />
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${filter === f ? 'bg-primary-600 text-white shadow-glow' : 'glass hover:scale-105'}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Notification list */}
      <div className="space-y-2">
        {filtered.length === 0 ? (
          <GlassCard hover={false} className="p-12 text-center">
            <Bell className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
            <p className="text-neutral-400">You are all caught up! No notifications to show.</p>
          </GlassCard>
        ) : (
          filtered.map((notif) => {
            const config = typeConfig[notif.type];
            const Icon = config.icon;
            return (
              <GlassCard
                key={notif.id}
                hover={false}
                className={`p-4 ${!notif.read ? 'ring-1 ring-primary-500/30' : ''}`}
              >
                <div className="flex items-start gap-4">
                  {/* Icon or avatar */}
                  {notif.avatar ? (
                    <Avatar src={notif.avatar} alt={notif.title} size="md" />
                  ) : (
                    <div className={`w-11 h-11 rounded-xl ${config.bg} flex items-center justify-center ${config.color} flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      {!notif.read && <span className="w-2 h-2 rounded-full bg-primary-500 flex-shrink-0" />}
                      <span className="font-semibold text-sm">{notif.title}</span>
                    </div>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400">{notif.description}</p>
                    <span className="text-xs text-neutral-400 mt-1 block">{notif.time}</span>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    {!notif.read && (
                      <button
                        onClick={() => markRead(notif.id)}
                        className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-success-500 transition-colors"
                        title="Mark as read"
                      >
                        <CheckCheck className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => remove(notif.id)}
                      className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            );
          })
        )}
      </div>
    </DashboardPage>
  );
}
