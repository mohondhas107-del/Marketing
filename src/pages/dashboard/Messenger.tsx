import { Send, CheckCircle2, Power, MessageSquare, Bell } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Form';

export default function Messenger() {
  return (
    <DashboardPage
      title="Messenger"
      subtitle="Configure your Facebook Messenger channel"
      icon={<Send className="w-5 h-5" />}
      action={<Button variant="secondary"><Power className="w-4 h-4" /> Disconnect</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Connection" value="Connected" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Messages Today" value="876" icon={<Send className="w-5 h-5" />} trend={6.8} color="text-primary-500" />
        <StatCard title="Active Chats" value="28" icon={<MessageSquare className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Response Rate" value="91%" icon={<Send className="w-5 h-5" />} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Page connection */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Page Connection</h3>
          <div className="flex items-center gap-4 p-4 rounded-xl bg-neutral-500/5 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xl font-bold">
              OS
            </div>
            <div className="flex-1">
              <div className="font-semibold">OmniReply Store</div>
              <div className="text-xs text-neutral-500">@omnireplystore · 12.4K followers</div>
            </div>
            <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Connected</Badge>
          </div>
          <div className="space-y-3">
            <Input label="Page Name" defaultValue="OmniReply Store" />
            <Input label="Page ID" defaultValue="1029384756" />
            <Input label="Access Token" type="password" defaultValue="EAAJZBf3ZAEoswBAC" />
          </div>
          <Button className="w-full mt-4">Update Connection</Button>
        </GlassCard>

        {/* Auto-reply settings */}
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Auto-Reply Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Enable Auto-Reply</div>
                <div className="text-xs text-neutral-500">AI responds to incoming messages</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Handover to Human</div>
                <div className="text-xs text-neutral-500">Escalate complex queries</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Persistent Menu</div>
                <div className="text-xs text-neutral-500">Show quick action menu</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-neutral-300 dark:bg-neutral-700 transition-colors">
                <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-sm">Read Receipts</div>
                <div className="text-xs text-neutral-500">Send read confirmations</div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <Button className="w-full"><Bell className="w-4 h-4" /> Save Settings</Button>
          </div>
        </GlassCard>
      </div>

      {/* Greeting & templates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Greeting Message</h3>
          <Textarea
            label="First Message"
            defaultValue="Hi {{user_first_name}}! Welcome to OmniReply Store. How can I help you today? Ask me about products, orders, or anything else!"
            rows={5}
          />
          <div className="flex items-center justify-between mt-4">
            <span className="text-sm text-neutral-500">Character limit: 640</span>
            <Button size="sm">Save Greeting</Button>
          </div>
        </GlassCard>

        <GlassCard hover={false} className="p-6">
          <h3 className="font-semibold mb-4">Quick Replies</h3>
          <div className="space-y-3">
            {['Track my order', 'Return policy', 'Talk to a human', 'Product catalog'].map((q) => (
              <div key={q} className="flex items-center justify-between p-3 rounded-xl bg-neutral-500/5">
                <span className="text-sm font-medium">{q}</span>
                <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Active</Badge>
              </div>
            ))}
            <Button variant="secondary" size="sm" className="w-full">+ Add Quick Reply</Button>
          </div>
        </GlassCard>
      </div>
    </DashboardPage>
  );
}
