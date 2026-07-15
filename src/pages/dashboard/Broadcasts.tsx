import { useState } from 'react';
import { Megaphone, Plus, Send, Users, Eye, CheckCheck, Clock, Calendar, Trash2, Copy, MoreVertical, Mail, MessageCircle } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';
import Avatar from '../../components/ui/Avatar';

interface Campaign {
  id: string;
  name: string;
  channel: 'WhatsApp' | 'Email' | 'SMS';
  status: 'draft' | 'scheduled' | 'sent';
  audience: number;
  sent: number;
  delivered: number;
  read: number;
  date: string;
  creator: string;
  avatar: string;
}

const campaigns: Campaign[] = [
  { id: 'bc1', name: 'Summer Sale Announcement', channel: 'WhatsApp', status: 'sent', audience: 4280, sent: 4280, delivered: 4156, read: 3210, date: 'Jul 12, 2024', creator: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'bc2', name: 'New Product Launch', channel: 'Email', status: 'sent', audience: 12400, sent: 12400, delivered: 11892, read: 5634, date: 'Jul 10, 2024', creator: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'bc3', name: 'Weekend Flash Deal', channel: 'SMS', status: 'scheduled', audience: 3200, sent: 0, delivered: 0, read: 0, date: 'Jul 20, 2024', creator: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'bc4', name: 'Customer Appreciation', channel: 'Email', status: 'scheduled', audience: 8900, sent: 0, delivered: 0, read: 0, date: 'Jul 25, 2024', creator: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'bc5', name: 'Re-engagement Campaign', channel: 'WhatsApp', status: 'draft', audience: 2100, sent: 0, delivered: 0, read: 0, date: '—', creator: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
  { id: 'bc6', name: 'Loyalty Rewards Update', channel: 'Email', status: 'sent', audience: 6700, sent: 6700, delivered: 6432, read: 3890, date: 'Jul 5, 2024', creator: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop' },
];

const channelConfig = {
  WhatsApp: { icon: MessageCircle, color: 'text-success-500', bg: 'bg-success-500/10', tone: 'success' as const },
  Email: { icon: Mail, color: 'text-warning-500', bg: 'bg-warning-500/10', tone: 'warning' as const },
  SMS: { icon: MessageCircle, color: 'text-primary-500', bg: 'bg-primary-500/10', tone: 'primary' as const },
};

const statusConfig = {
  draft: { tone: 'neutral' as const, icon: null, label: 'Draft' },
  scheduled: { tone: 'warning' as const, icon: <Clock className="w-3 h-3" />, label: 'Scheduled' },
  sent: { tone: 'success' as const, icon: <CheckCheck className="w-3 h-3" />, label: 'Sent' },
};

export default function Broadcasts() {
  const [showForm, setShowForm] = useState(false);

  const sentCampaigns = campaigns.filter((c) => c.status === 'sent');
  const totalSent = sentCampaigns.reduce((sum, c) => sum + c.sent, 0);
  const totalRead = sentCampaigns.reduce((sum, c) => sum + c.read, 0);
  const avgReadRate = totalSent > 0 ? Math.round((totalRead / totalSent) * 100) : 0;

  return (
    <DashboardPage
      title="Broadcasts"
      subtitle="Create and track mass messaging campaigns"
      icon={<Megaphone className="w-5 h-5" />}
      action={<Button onClick={() => setShowForm(!showForm)}><Plus className="w-4 h-4" /> New Broadcast</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Campaigns" value={campaigns.length} icon={<Megaphone className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Messages Sent" value={totalSent.toLocaleString()} icon={<Send className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Audience" value="41.9K" icon={<Users className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Avg Read Rate" value={`${avgReadRate}%`} icon={<Eye className="w-5 h-5" />} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard hover={false} className="p-6 mb-6">
          <h3 className="font-semibold text-lg mb-4">Create Broadcast</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Campaign Name" placeholder="e.g. Summer Sale Announcement" />
            <Select label="Channel" options={[
              { value: 'whatsapp', label: 'WhatsApp' },
              { value: 'email', label: 'Email' },
              { value: 'sms', label: 'SMS' },
            ]} />
            <Select label="Audience Segment" options={[
              { value: 'all', label: 'All Contacts (41,900)' },
              { value: 'vip', label: 'VIP Customers (3,200)' },
              { value: 'new', label: 'New Customers (1,840)' },
              { value: 'inactive', label: 'Inactive 30d+ (8,760)' },
            ]} />
            <Input label="Schedule" type="datetime-local" />
            <Textarea label="Message" placeholder="Type your broadcast message..." className="sm:col-span-2" rows={4} />
          </div>
          <div className="flex justify-end gap-2 mt-5">
            <Button variant="secondary" onClick={() => setShowForm(false)}>Save Draft</Button>
            <Button><Send className="w-4 h-4" /> Schedule Broadcast</Button>
          </div>
        </GlassCard>
      )}

      <div className="space-y-4">
        {campaigns.map((camp) => {
          const ch = channelConfig[camp.channel];
          const st = statusConfig[camp.status];
          const ChannelIcon = ch.icon;
          const deliveryRate = camp.sent > 0 ? Math.round((camp.delivered / camp.sent) * 100) : 0;
          const readRate = camp.delivered > 0 ? Math.round((camp.read / camp.delivered) * 100) : 0;

          return (
            <GlassCard key={camp.id} className="p-6">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left: campaign info */}
                <div className="flex items-start gap-4 lg:w-1/3">
                  <div className={`w-12 h-12 rounded-2xl ${ch.bg} flex items-center justify-center ${ch.color} flex-shrink-0`}>
                    <ChannelIcon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-base mb-1">{camp.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge tone={ch.tone}>{camp.channel}</Badge>
                      <Badge tone={st.tone}>{st.icon}{st.label}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <Avatar src={camp.avatar} alt={camp.creator} size="xs" />
                      <span>{camp.creator}</span>
                      <span>·</span>
                      <Calendar className="w-3 h-3" />
                      <span>{camp.date}</span>
                    </div>
                  </div>
                </div>

                {/* Right: stats */}
                {camp.status === 'sent' ? (
                  <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="text-center p-3 rounded-xl bg-neutral-500/5">
                      <Users className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                      <div className="font-bold text-lg">{camp.audience.toLocaleString()}</div>
                      <div className="text-xs text-neutral-400">Audience</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-primary-500/5">
                      <Send className="w-4 h-4 text-primary-500 mx-auto mb-1" />
                      <div className="font-bold text-lg">{camp.sent.toLocaleString()}</div>
                      <div className="text-xs text-neutral-400">Sent</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-success-500/5">
                      <CheckCheck className="w-4 h-4 text-success-500 mx-auto mb-1" />
                      <div className="font-bold text-lg">{camp.delivered.toLocaleString()}</div>
                      <div className="text-xs text-neutral-400">Delivered · {deliveryRate}%</div>
                    </div>
                    <div className="text-center p-3 rounded-xl bg-warning-500/5">
                      <Eye className="w-4 h-4 text-warning-500 mx-auto mb-1" />
                      <div className="font-bold text-lg">{camp.read.toLocaleString()}</div>
                      <div className="text-xs text-neutral-400">Read · {readRate}%</div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center">
                    <div className="w-full p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-500">Target Audience</span>
                        <span className="font-bold">{camp.audience.toLocaleString()} recipients</span>
                      </div>
                      {camp.status === 'scheduled' && (
                        <div className="flex items-center gap-2 mt-2 text-sm text-warning-500">
                          <Clock className="w-4 h-4" /> Scheduled for {camp.date}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex lg:flex-col gap-2 flex-shrink-0">
                  <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors"><Copy className="w-4 h-4" /></button>
                  <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"><MoreVertical className="w-4 h-4" /></button>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
