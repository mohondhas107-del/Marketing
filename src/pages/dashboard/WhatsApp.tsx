import { MessageCircle, QrCode, CheckCircle2, RefreshCw, Power, Bell, Reply } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Form';

const templates = [
  { id: 'wt1', name: 'Order Confirmation', status: 'approved', language: 'English' },
  { id: 'wt2', name: 'Shipping Update', status: 'approved', language: 'English' },
  { id: 'wt3', name: 'Appointment Reminder', status: 'approved', language: 'English' },
  { id: 'wt4', name: 'Feedback Request', status: 'pending', language: 'English' },
  { id: 'wt5', name: 'Welcome Message', status: 'approved', language: 'Spanish' },
];

export default function WhatsApp() {
  return (
    <DashboardPage
      title="WhatsApp"
      subtitle="Configure your WhatsApp Business channel"
      icon={<MessageCircle className="w-5 h-5" />}
      action={<Button variant="secondary"><RefreshCw className="w-4 h-4" /> Refresh</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Connection" value="Connected" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Messages Today" value="1,284" icon={<MessageCircle className="w-5 h-5" />} trend={12.4} color="text-primary-500" />
        <StatCard title="Active Chats" value="42" icon={<MessageCircle className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Response Rate" value="94%" icon={<Reply className="w-5 h-5" />} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* QR Code */}
        <GlassCard hover={false} className="p-6 text-center">
          <h3 className="font-semibold mb-4">Connect Device</h3>
          <div className="inline-flex items-center justify-center w-48 h-48 rounded-2xl bg-white p-4 mb-4">
            <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-0.5">
              {Array.from({ length: 64 }).map((_, i) => (
                <div
                  key={i}
                  className={`rounded-sm ${(i * 7 + 3) % 3 === 0 ? 'bg-neutral-900' : 'bg-transparent'}`}
                />
              ))}
            </div>
          </div>
          <p className="text-sm text-neutral-500 mb-4">Scan this QR code with your WhatsApp Business app to link your account</p>
          <div className="flex items-center justify-center gap-2 mb-4">
            <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Connected</Badge>
            <span className="text-xs text-neutral-400">+1 (415) 555-0142</span>
          </div>
          <Button variant="secondary" className="w-full"><RefreshCw className="w-4 h-4" /> Reconnect</Button>
        </GlassCard>

        {/* Connection details */}
        <GlassCard hover={false} className="p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">Connection Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-neutral-500/5">
              <div className="text-xs text-neutral-500 mb-1">Phone Number</div>
              <div className="font-semibold">+1 (415) 555-0142</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-500/5">
              <div className="text-xs text-neutral-500 mb-1">Business Name</div>
              <div className="font-semibold">OmniReply Store</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-500/5">
              <div className="text-xs text-neutral-500 mb-1">API Version</div>
              <div className="font-semibold">v18.0</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-500/5">
              <div className="text-xs text-neutral-500 mb-1">Webhook Status</div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-success-500" />
                <span className="font-semibold text-success-500">Active</span>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-6">
            <Button variant="secondary" className="flex-1"><Power className="w-4 h-4" /> Disconnect</Button>
            <Button className="flex-1">Edit Settings</Button>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Message templates */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Approved Templates</h3>
          <div className="space-y-3">
            {templates.map((t) => (
              <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-neutral-500/5">
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.language}</div>
                </div>
                <Badge tone={t.status === 'approved' ? 'success' : 'warning'}>
                  {t.status === 'approved' ? <CheckCircle2 className="w-3 h-3" /> : <RefreshCw className="w-3 h-3" />}
                  {t.status}
                </Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Auto-reply settings */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Auto-Reply Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Enable Auto-Reply</div>
                <div className="text-xs text-neutral-500">Automatically respond to messages</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Business Hours Only</div>
                <div className="text-xs text-neutral-500">Reply only during 9am-6pm</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Away Message</div>
                <div className="text-xs text-neutral-500">Send when offline</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-neutral-300 dark:bg-neutral-700 transition-colors">
                <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <Textarea label="Greeting Message" placeholder="Hi! Thanks for reaching out. How can we help you today?" rows={3} />
            <Button className="w-full"><Bell className="w-4 h-4" /> Save Settings</Button>
          </div>
        </GlassCard>
      </div>
    </DashboardPage>
  );
}
