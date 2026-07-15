import { useState } from 'react';
import { Mail, Search, CheckCircle2, XCircle, Clock, AlertCircle, Download } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const logs = [
  { recipient: 'sarah@acme.com', subject: 'Welcome to OmniReply AI', status: 'delivered', date: 'Dec 8, 2024 14:22', provider: 'sendgrid' },
  { recipient: 'mike@globex.com', subject: 'Your trial ends in 3 days', status: 'delivered', date: 'Dec 8, 2024 13:48', provider: 'sendgrid' },
  { recipient: 'jenny@initech.com', subject: 'Receipt for your Pro subscription', status: 'sent', date: 'Dec 8, 2024 12:15', provider: 'sendgrid' },
  { recipient: 'tom@umbrella.com', subject: 'Weekly digest report', status: 'delivered', date: 'Dec 8, 2024 10:30', provider: 'sendgrid' },
  { recipient: 'kate@stark.com', subject: 'Reset your password', status: 'bounced', date: 'Dec 8, 2024 09:05', provider: 'sendgrid' },
  { recipient: 'alex@wayne.com', subject: 'Payment failed - action required', status: 'delivered', date: 'Dec 7, 2024 18:42', provider: 'sendgrid' },
  { recipient: 'emma@soylent.com', subject: 'New feature: AI Agent Templates', status: 'failed', date: 'Dec 7, 2024 16:20', provider: 'sendgrid' },
  { recipient: 'ryan@cyberdyne.com', subject: 'Account suspended', status: 'delivered', date: 'Dec 7, 2024 14:08', provider: 'sendgrid' },
  { recipient: 'lisa@hooli.com', subject: 'Welcome to OmniReply AI', status: 'delivered', date: 'Dec 7, 2024 12:30', provider: 'sendgrid' },
  { recipient: 'david@piedpiper.com', subject: 'Your trial ends in 5 days', status: 'sent', date: 'Dec 7, 2024 10:15', provider: 'sendgrid' },
];

const statusMeta: Record<string, { tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral'; icon: typeof CheckCircle2 }> = {
  delivered: { tone: 'success', icon: CheckCircle2 },
  sent: { tone: 'primary', icon: Clock },
  bounced: { tone: 'warning', icon: AlertCircle },
  failed: { tone: 'error', icon: XCircle },
};

export default function EmailLogs() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = logs.filter((l) => {
    const ms = !search || l.recipient.toLowerCase().includes(search.toLowerCase()) || l.subject.toLowerCase().includes(search.toLowerCase());
    const mt = statusFilter === 'all' || l.status === statusFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="Email Logs"
      subtitle="Email delivery tracking & diagnostics"
      icon={<Mail className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Download className="w-4 h-4" /> Export
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Sent (24h)" value="14,820" icon={<Mail className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Delivered" value="13,980" icon={<CheckCircle2 className="w-5 h-5" />} trend={11} color="text-success-500" />
        <StatCard title="Bounced" value="482" icon={<AlertCircle className="w-5 h-5" />} trend={-3} color="text-warning-500" />
        <StatCard title="Failed" value="358" icon={<XCircle className="w-5 h-5" />} trend={-8} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by recipient or subject..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'delivered', label: 'Delivered' },
              { value: 'sent', label: 'Sent' },
              { value: 'bounced', label: 'Bounced' },
              { value: 'failed', label: 'Failed' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'recipient',
            label: 'Recipient',
            render: (r) => (
              <div>
                <div className="font-medium">{r.recipient}</div>
                <div className="text-xs text-neutral-500">{r.subject}</div>
              </div>
            ),
          },
          { key: 'provider', label: 'Provider', render: (r) => <Badge tone="neutral">{r.provider}</Badge> },
          {
            key: 'status',
            label: 'Status',
            render: (r) => {
              const meta = statusMeta[r.status];
              const Icon = meta.icon;
              return <Badge tone={meta.tone}><Icon className="w-3 h-3" /> {r.status}</Badge>;
            },
          },
          { key: 'date', label: 'Date', render: (r) => <span className="text-neutral-500 text-xs">{r.date}</span> },
        ]}
        data={filtered}
        empty="No email logs found"
      />
    </AdminPage>
  );
}
