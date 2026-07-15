import { useState } from 'react';
import { CreditCard, Plus, Check, Users as UsersIcon, Pencil, X, Sparkles } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';

const plans = [
  {
    name: 'Starter',
    price: 29,
    period: 'month',
    subscribers: 1842,
    color: 'text-neutral-500',
    popular: false,
    features: ['1,000 conversations/mo', '2 channels', '1 AI agent', 'Basic analytics', 'Email support'],
  },
  {
    name: 'Pro',
    price: 99,
    period: 'month',
    subscribers: 4820,
    color: 'text-primary-500',
    popular: true,
    features: ['10,000 conversations/mo', '5 channels', '5 AI agents', 'Advanced analytics', 'Priority support', 'Custom branding'],
  },
  {
    name: 'Business',
    price: 299,
    period: 'month',
    subscribers: 1284,
    color: 'text-warning-500',
    popular: false,
    features: ['50,000 conversations/mo', 'Unlimited channels', '20 AI agents', 'White-label', 'Dedicated manager', 'SLA 99.9%'],
  },
  {
    name: 'Enterprise',
    price: 999,
    period: 'month',
    subscribers: 248,
    color: 'text-error-500',
    popular: false,
    features: ['Unlimited conversations', 'Unlimited everything', 'Custom AI models', 'On-premise option', '24/7 phone support', 'Custom SLA'],
  },
];

export default function PricingPlans() {
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Pricing Plans"
      subtitle="Manage subscription tiers & pricing"
      icon={<CreditCard className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => { setShowForm(true); setEditing(null); }}>
          <Plus className="w-4 h-4" /> New Plan
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Subscribers" value="8,194" icon={<UsersIcon className="w-5 h-5" />} trend={14} color="text-primary-500" />
        <StatCard title="Monthly Revenue" value="$482K" icon={<CreditCard className="w-5 h-5" />} trend={18} color="text-success-500" />
        <StatCard title="Avg Revenue / User" value="$58" icon={<CreditCard className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Churn Rate" value="2.4%" icon={<UsersIcon className="w-5 h-5" />} trend={-0.6} color="text-error-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg font-bold">{editing ? `Edit ${editing}` : 'Create New Plan'}</h3>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Input label="Plan Name" defaultValue={editing || ''} placeholder="e.g. Pro" />
            <Input label="Price (USD)" type="number" defaultValue="99" />
            <Select label="Billing Period" options={[{ value: 'month', label: 'Monthly' }, { value: 'year', label: 'Yearly' }]} />
            <Input label="Conversation Limit" type="number" defaultValue="10000" />
            <Input label="Channel Limit" type="number" defaultValue="5" />
            <Input label="AI Agent Limit" type="number" defaultValue="5" />
          </div>
          <Textarea label="Features (one per line)" rows={5} defaultValue={'10,000 conversations/mo\n5 channels\n5 AI agents\nAdvanced analytics\nPriority support'} />
          <div className="flex items-center gap-3 mt-4">
            <Toggle checked={true} onChange={() => {}} label="Mark as popular" />
            <Toggle checked={true} onChange={() => {}} label="Active & visible" />
          </div>
          <div className="flex gap-2 mt-5">
            <Button variant="primary" size="md" onClick={() => { setShowForm(false); setEditing(null); }}>
              <Check className="w-4 h-4" /> Save Plan
            </Button>
            <Button variant="secondary" size="md" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</Button>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {plans.map((p) => (
          <GlassCard key={p.name} className="p-6 relative">
            {p.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge tone="primary"><Sparkles className="w-3 h-3" /> Most Popular</Badge>
              </div>
            )}
            <div className="flex items-center justify-between mb-4">
              <div className={`font-display text-xl font-bold ${p.color}`}>{p.name}</div>
              <button
                onClick={() => { setEditing(p.name); setShowForm(true); }}
                className="text-neutral-400 hover:text-primary-500 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
            </div>
            <div className="mb-4">
              <span className="font-display text-3xl font-bold">${p.price}</span>
              <span className="text-sm text-neutral-500">/{p.period}</span>
            </div>
            <ul className="space-y-2 mb-5">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <Check className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>
            <div className="pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex items-center justify-between">
                <span className="text-xs text-neutral-500">Subscribers</span>
                <span className="font-bold">{p.subscribers.toLocaleString()}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
