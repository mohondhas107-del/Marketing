import { LayoutDashboard, Plus, Search, Edit3, Copy, Trash2 } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Select } from '../../components/ui/Form';

interface Template {
  id: string;
  name: string;
  category: string;
  channel: string;
  preview: string;
  status: 'active' | 'pending' | 'draft';
}

const templates: Template[] = [
  { id: 't1', name: 'Order Confirmation', category: 'Transactional', channel: 'WhatsApp', preview: 'Hi {{name}}, your order #{{order_id}} has been confirmed. Track it here: {{link}}', status: 'active' },
  { id: 't2', name: 'Shipping Update', category: 'Transactional', channel: 'Email', preview: 'Your order #{{order_id}} has shipped! Expected delivery: {{date}}. Tracking: {{tracking}}', status: 'active' },
  { id: 't3', name: 'Welcome Message', category: 'Onboarding', channel: 'Messenger', preview: 'Welcome to OmniReply, {{name}}! How can we help you today?', status: 'active' },
  { id: 't4', name: 'Cart Abandonment', category: 'Marketing', channel: 'Email', preview: 'Hi {{name}}, you left items in your cart. Complete your order now and get 10% off!', status: 'active' },
  { id: 't5', name: 'Feedback Request', category: 'Follow-up', channel: 'WhatsApp', preview: 'Thanks for your purchase! How was your experience? Rate us: {{link}}', status: 'pending' },
  { id: 't6', name: 'Refund Processed', category: 'Transactional', channel: 'Email', preview: 'Your refund of {{amount}} for order #{{order_id}} has been processed. Allow 3-5 business days.', status: 'active' },
  { id: 't7', name: 'Product Restock', category: 'Marketing', channel: 'Website', preview: 'Good news! {{product}} is back in stock. Grab yours before it sells out again!', status: 'pending' },
  { id: 't8', name: 'Holiday Greeting', category: 'Seasonal', channel: 'WhatsApp', preview: 'Happy Holidays from the OmniReply team! Enjoy 20% off with code HOLIDAY20.', status: 'draft' },
  { id: 't9', name: 'Password Reset', category: 'Account', channel: 'Email', preview: 'Reset your password using this link: {{link}}. Expires in 30 minutes.', status: 'active' },
  { id: 't10', name: 'Appointment Reminder', category: 'Transactional', channel: 'Messenger', preview: 'Reminder: You have an appointment with {{agent}} on {{date}} at {{time}}.', status: 'active' },
  { id: 't11', name: 'Loyalty Reward', category: 'Marketing', channel: 'Email', preview: 'You earned {{points}} loyalty points! Redeem them for exclusive discounts.', status: 'draft' },
  { id: 't12', name: 'Out of Office', category: 'Auto-reply', channel: 'Website', preview: 'Thanks for reaching out! Our team is away. We will respond within 24 hours.', status: 'active' },
];

const statusTone = { active: 'success', pending: 'warning', draft: 'neutral' } as const;
const categoryTone: Record<string, 'primary' | 'success' | 'warning' | 'neutral'> = {
  Transactional: 'primary', Marketing: 'warning', Onboarding: 'success', 'Follow-up': 'neutral', Seasonal: 'primary', Account: 'neutral', 'Auto-reply': 'success',
};
const channelTone: Record<string, 'success' | 'primary' | 'warning' | 'neutral'> = {
  WhatsApp: 'success', Email: 'warning', Messenger: 'primary', Website: 'neutral',
};

export default function Templates() {
  return (
    <DashboardPage
      title="Templates"
      subtitle="Reusable message templates across channels"
      icon={<LayoutDashboard className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Create Template</Button>}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            placeholder="Search templates..."
            className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
          />
        </div>
        <div className="flex gap-2">
          <Select
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'transactional', label: 'Transactional' },
              { value: 'marketing', label: 'Marketing' },
              { value: 'onboarding', label: 'Onboarding' },
            ]}
            className="!w-auto"
          />
          <Select
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'active', label: 'Active' },
              { value: 'pending', label: 'Pending' },
              { value: 'draft', label: 'Draft' },
            ]}
            className="!w-auto"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {templates.map((t) => (
          <GlassCard key={t.id} className="p-5">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge tone={categoryTone[t.category] || 'neutral'}>{t.category}</Badge>
                <Badge tone={channelTone[t.channel] || 'neutral'}>{t.channel}</Badge>
              </div>
              <Badge tone={statusTone[t.status]}>{t.status}</Badge>
            </div>
            <h3 className="font-semibold text-sm mb-2">{t.name}</h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed bg-neutral-500/5 rounded-xl p-3 mb-4 border border-neutral-200/30 dark:border-neutral-800/30">
              {t.preview}
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" className="flex-1"><Edit3 className="w-3.5 h-3.5" /> Edit</Button>
              <Button variant="ghost" size="sm"><Copy className="w-3.5 h-3.5" /></Button>
              <Button variant="ghost" size="sm" className="!text-error-500"><Trash2 className="w-3.5 h-3.5" /></Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardPage>
  );
}
