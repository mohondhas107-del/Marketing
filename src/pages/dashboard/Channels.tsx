import { useState } from 'react';
import { Globe, MessageCircle, Mail, Phone, Send, CheckCircle2, XCircle, Plus, Settings, Zap } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

interface Channel {
  id: string;
  name: string;
  icon: typeof Globe;
  color: string;
  bgColor: string;
  connected: boolean;
  conversations: number;
  description: string;
}

const initialChannels: Channel[] = [
  { id: 'ch1', name: 'WhatsApp Business', icon: MessageCircle, color: 'text-success-500', bgColor: 'bg-success-500/10', connected: true, conversations: 1284, description: 'Connect via WhatsApp Business API' },
  { id: 'ch2', name: 'Facebook Messenger', icon: MessageCircle, color: 'text-primary-500', bgColor: 'bg-primary-500/10', connected: true, conversations: 876, description: 'Facebook page messaging integration' },
  { id: 'ch3', name: 'Website Chat', icon: Globe, color: 'text-accent-500', bgColor: 'bg-accent-500/10', connected: true, conversations: 1102, description: 'Embed live chat on your website' },
  { id: 'ch4', name: 'Email', icon: Mail, color: 'text-warning-500', bgColor: 'bg-warning-500/10', connected: true, conversations: 542, description: 'Sync support@ or info@ inboxes' },
  { id: 'ch5', name: 'Voice AI', icon: Phone, color: 'text-violet-500', bgColor: 'bg-violet-500/10', connected: false, conversations: 0, description: 'AI-powered voice calls & IVR' },
  { id: 'ch6', name: 'Telegram', icon: Send, color: 'text-cyan-500', bgColor: 'bg-cyan-500/10', connected: false, conversations: 0, description: 'Telegram bot integration' },
];

export default function Channels() {
  const [channels, setChannels] = useState(initialChannels);

  const toggleChannel = (id: string) => {
    setChannels((prev) => prev.map((c) => (c.id === id ? { ...c, connected: !c.connected } : c)));
  };

  const connected = channels.filter((c) => c.connected).length;
  const totalConvos = channels.reduce((sum, c) => sum + c.conversations, 0);

  return (
    <DashboardPage
      title="Channels"
      subtitle="Connect and manage your communication channels"
      icon={<Globe className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Add Channel</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Connected Channels" value={`${connected}/${channels.length}`} icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Conversations" value={totalConvos.toLocaleString()} icon={<MessageCircle className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Avg Response Time" value="1.4m" icon={<Zap className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <GlassCard key={channel.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl ${channel.bgColor} flex items-center justify-center ${channel.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <Badge tone={channel.connected ? 'success' : 'neutral'}>
                  {channel.connected ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {channel.connected ? 'Connected' : 'Disconnected'}
                </Badge>
              </div>

              <h3 className="font-semibold text-lg mb-1">{channel.name}</h3>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-4">{channel.description}</p>

              {channel.connected ? (
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Conversations</span>
                    <span className="font-bold">{channel.conversations.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-500">Status</span>
                    <span className="font-semibold text-success-500 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-success-500" /> Active
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mb-4 p-3 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                  <p className="text-xs text-neutral-500">Not configured. Connect to start receiving messages.</p>
                </div>
              )}

              <div className="flex gap-2">
                {channel.connected ? (
                  <>
                    <Button variant="secondary" size="sm" className="flex-1"><Settings className="w-3.5 h-3.5" /> Configure</Button>
                    <Button variant="danger" size="sm" onClick={() => toggleChannel(channel.id)}>Disconnect</Button>
                  </>
                ) : (
                  <Button size="sm" className="w-full" onClick={() => toggleChannel(channel.id)}>Connect</Button>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
