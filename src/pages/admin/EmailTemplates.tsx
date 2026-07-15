import { useState } from 'react';
import { Mail, Plus, Pencil, Trash2, X, Check, Eye } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

const templates = [
  { name: 'Welcome Email', subject: 'Welcome to OmniReply AI, {{name}}!', type: 'transactional', lastEdited: 'Dec 1, 2024', sent: 18420 },
  { name: 'Trial Expiring', subject: 'Your trial ends in {{days}} days', type: 'transactional', lastEdited: 'Nov 28, 2024', sent: 3420 },
  { name: 'Payment Receipt', subject: 'Receipt for your {{plan}} subscription', type: 'transactional', lastEdited: 'Nov 25, 2024', sent: 24820 },
  { name: 'Password Reset', subject: 'Reset your OmniReply password', type: 'system', lastEdited: 'Nov 20, 2024', sent: 1280 },
  { name: 'Weekly Digest', subject: 'Your weekly conversation summary', type: 'marketing', lastEdited: 'Nov 18, 2024', sent: 84200 },
  { name: 'Payment Failed', subject: 'Action required: payment failed', type: 'transactional', lastEdited: 'Nov 15, 2024', sent: 420 },
  { name: 'Account Suspended', subject: 'Your account has been suspended', type: 'system', lastEdited: 'Nov 12, 2024', sent: 84 },
  { name: 'New Feature Alert', subject: 'Introducing AI Agent Templates!', type: 'marketing', lastEdited: 'Nov 10, 2024', sent: 14200 },
];

const typeTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  transactional: 'primary',
  system: 'error',
  marketing: 'warning',
};

export default function EmailTemplates() {
  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Email Templates"
      subtitle="Manage transactional & marketing email templates"
      icon={<Mail className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => { setShowForm(true); setEditing(null); }}>
          <Plus className="w-4 h-4" /> New Template
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Templates" value="48" icon={<Mail className="w-5 h-5" />} trend={4} color="text-primary-500" />
        <StatCard title="Emails Sent (30d)" value="142K" icon={<Mail className="w-5 h-5" />} trend={18} color="text-success-500" />
        <StatCard title="Open Rate" value="64%" icon={<Eye className="w-5 h-5" />} trend={3} color="text-success-500" />
        <StatCard title="Click Rate" value="22%" icon={<Eye className="w-5 h-5" />} trend={2} color="text-warning-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-display text-lg font-bold">{editing ? `Edit: ${editing}` : 'Create Email Template'}</h3>
            <button onClick={() => { setShowForm(false); setEditing(null); }} className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Template Name" defaultValue={editing || ''} placeholder="e.g. Welcome Email" />
              <Select
                label="Type"
                options={[
                  { value: 'transactional', label: 'Transactional' },
                  { value: 'system', label: 'System' },
                  { value: 'marketing', label: 'Marketing' },
                ]}
              />
            </div>
            <Input label="Subject Line" defaultValue="Welcome to OmniReply AI, {{name}}!" placeholder="Use {{variables}} for dynamic content" />
            <Textarea label="HTML Body" rows={10} defaultValue={'<div style="font-family: sans-serif;">\n  <h1>Welcome, {{name}}!</h1>\n  <p>Thanks for joining OmniReply AI.</p>\n  <p>Get started by connecting your first channel.</p>\n  <a href="{{cta_url}}" style="background: #6366f1; color: white; padding: 12px 24px; border-radius: 8px;">Get Started</a>\n</div>'} />
            <div className="flex gap-2">
              <Button variant="primary" size="md" onClick={() => { setShowForm(false); setEditing(null); }}>
                <Check className="w-4 h-4" /> Save Template
              </Button>
              <Button variant="secondary" size="md" onClick={() => { setShowForm(false); setEditing(null); }}>Cancel</Button>
              <Button variant="ghost" size="md"><Mail className="w-4 h-4" /> Send Test</Button>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {templates.map((t) => (
          <GlassCard key={t.name} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold">{t.name}</div>
                  <div className="text-xs text-neutral-500">Last edited {t.lastEdited}</div>
                </div>
              </div>
              <Badge tone={typeTone[t.type]}>{t.type}</Badge>
            </div>

            <div className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 p-3 rounded-xl glass">
              <span className="text-xs text-neutral-400">Subject: </span>
              {t.subject}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <span className="text-xs text-neutral-500">{t.sent.toLocaleString()} sent</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => { setEditing(t.name); setShowForm(true); }}
                  className="p-1.5 rounded-lg hover:bg-primary-500/10 text-primary-500"
                  title="Edit"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-neutral-500/10 text-neutral-400" title="Preview">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-error-500/10 text-error-500" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
