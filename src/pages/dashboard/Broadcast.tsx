import { Megaphone, Plus, Send, Calendar, Users, CheckCircle2, Clock, Edit3, Trash2 } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

interface Campaign {
  id: string;
  name: string;
  channel: string;
  audience: string;
  status: 'sent' | 'scheduled' | 'draft';
  sent: number;
  opened: number;
  date: string;
}

const campaigns: Campaign[] = [
  { id: 'cm1', name: 'Summer Sale Announcement', channel: 'WhatsApp', audience: 'All Customers', status: 'sent', sent: 2847, opened: 2104, date: 'Jul 10, 2024' },
  { id: 'cm2', name: 'New Product Launch', channel: 'Email', audience: 'VIP Customers', status: 'sent', sent: 542, opened: 489, date: 'Jul 8, 2024' },
  { id: 'cm3', name: 'Weekend Flash Sale', channel: 'Messenger', audience: 'Active Users', status: 'scheduled', sent: 0, opened: 0, date: 'Jul 16, 2024' },
  { id: 'cm4', name: 'Customer Feedback Survey', channel: 'Email', audience: 'Recent Buyers', status: 'sent', sent: 1203, opened: 876, date: 'Jul 5, 2024' },
  { id: 'cm5', name: 'Holiday Greeting Campaign', channel: 'WhatsApp', audience: 'All Customers', status: 'draft', sent: 0, opened: 0, date: '—' },
  { id: 'cm6', name: 'Restock Notification', channel: 'Website', audience: 'Wishlist Users', status: 'scheduled', sent: 0, opened: 0, date: 'Jul 20, 2024' },
];

const statusConfig = {
  sent: { tone: 'success' as const, icon: <CheckCircle2 className="w-3 h-3" />, label: 'Sent' },
  scheduled: { tone: 'warning' as const, icon: <Clock className="w-3 h-3" />, label: 'Scheduled' },
  draft: { tone: 'neutral' as const, icon: <Edit3 className="w-3 h-3" />, label: 'Draft' },
};

const channelTone: Record<string, 'success' | 'primary' | 'warning' | 'neutral'> = {
  WhatsApp: 'success', Email: 'warning', Messenger: 'primary', Website: 'neutral',
};

export default function Broadcast() {
  return (
    <DashboardPage
      title="Broadcast"
      subtitle="Create and manage broadcast campaigns"
      icon={<Megaphone className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> New Campaign</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Campaigns" value="24" icon={<Megaphone className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Messages Sent" value="48,392" icon={<Send className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Open Rate" value="73.4%" icon={<CheckCircle2 className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Scheduled" value="3" icon={<Clock className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign list */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-lg">Recent Campaigns</h3>
          {campaigns.map((c) => (
            <GlassCard key={c.id} className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-sm mb-1">{c.name}</h4>
                  <div className="flex items-center gap-3 text-xs text-neutral-500">
                    <Badge tone={channelTone[c.channel] || 'neutral'}>{c.channel}</Badge>
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {c.audience}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {c.date}</span>
                  </div>
                </div>
                <Badge tone={statusConfig[c.status].tone}>
                  {statusConfig[c.status].icon}
                  {statusConfig[c.status].label}
                </Badge>
              </div>
              {c.status === 'sent' && (
                <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
                  <div>
                    <div className="text-xs text-neutral-500">Sent</div>
                    <div className="font-bold text-lg">{c.sent.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Opened</div>
                    <div className="font-bold text-lg">{c.opened.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Open Rate</div>
                    <div className="font-bold text-lg text-success-500">{((c.opened / c.sent) * 100).toFixed(1)}%</div>
                  </div>
                </div>
              )}
              <div className="flex gap-2 mt-4">
                <Button variant="secondary" size="sm"><Edit3 className="w-3.5 h-3.5" /> Edit</Button>
                <Button variant="ghost" size="sm" className="!text-error-500"><Trash2 className="w-3.5 h-3.5" /> Delete</Button>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Create form */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Create Campaign</h3>
          <GlassCard hover={false} className="p-6 space-y-4">
            <Input label="Campaign Name" placeholder="e.g. Summer Sale" />
            <Select
              label="Channel"
              options={[
                { value: 'whatsapp', label: 'WhatsApp' },
                { value: 'email', label: 'Email' },
                { value: 'messenger', label: 'Messenger' },
                { value: 'website', label: 'Website' },
              ]}
            />
            <Select
              label="Audience"
              options={[
                { value: 'all', label: 'All Customers (2,847)' },
                { value: 'vip', label: 'VIP Customers (542)' },
                { value: 'active', label: 'Active Users (1,294)' },
                { value: 'recent', label: 'Recent Buyers (893)' },
              ]}
            />
            <Textarea label="Message" placeholder="Type your broadcast message..." rows={4} />
            <div className="flex items-center gap-2">
              <input type="checkbox" id="schedule" className="rounded" />
              <label htmlFor="schedule" className="text-sm text-neutral-500">Schedule for later</label>
            </div>
            <Input type="datetime-local" label="Schedule Date" />
            <Button className="w-full"><Send className="w-4 h-4" /> Launch Campaign</Button>
          </GlassCard>
        </div>
      </div>
    </DashboardPage>
  );
}
