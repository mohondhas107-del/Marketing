import { useState } from 'react';
import { Headphones, Search, Filter, MessageSquare, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const tickets = [
  { id: 'TKT-0012', subject: 'AI responses are too slow', tenant: 'Acme Corp', priority: 'high', status: 'open', assigned: 'Sarah Chen', created: 'Dec 15, 2:30 PM' },
  { id: 'TKT-0011', subject: 'Cannot integrate WhatsApp', tenant: 'Globex Inc', priority: 'medium', status: 'in_progress', assigned: 'Mike Johnson', created: 'Dec 15, 1:15 PM' },
  { id: 'TKT-0010', subject: 'Billing discrepancy on invoice', tenant: 'Initech', priority: 'urgent', status: 'open', assigned: 'Unassigned', created: 'Dec 15, 11:42 AM' },
  { id: 'TKT-0009', subject: 'Feature request: custom reports', tenant: 'Umbrella Ltd', priority: 'low', status: 'resolved', assigned: 'Jenny Park', created: 'Dec 14, 4:20 PM' },
  { id: 'TKT-0008', subject: 'Webhook delivery failures', tenant: 'Stark Industries', priority: 'high', status: 'in_progress', assigned: 'Tom Wilson', created: 'Dec 14, 2:08 PM' },
  { id: 'TKT-0007', subject: 'Login issues for some users', tenant: 'Wayne Enterprises', priority: 'high', status: 'resolved', assigned: 'Kate Martinez', created: 'Dec 14, 10:33 AM' },
  { id: 'TKT-0006', subject: 'Export data not working', tenant: 'Soylent Co', priority: 'medium', status: 'open', assigned: 'Alex Turner', created: 'Dec 13, 3:45 PM' },
  { id: 'TKT-0005', subject: 'API rate limit too low', tenant: 'Cyberdyne', priority: 'medium', status: 'resolved', assigned: 'Ryan Lee', created: 'Dec 13, 9:15 AM' },
  { id: 'TKT-0004', subject: 'Dashboard not loading', tenant: 'Hooli', priority: 'urgent', status: 'resolved', assigned: 'Lisa Wang', created: 'Dec 12, 5:50 PM' },
  { id: 'TKT-0003', subject: 'Custom role permissions issue', tenant: 'Pied Piper', priority: 'low', status: 'closed', assigned: 'David Kim', created: 'Dec 12, 1:20 PM' },
];

const priorityTone: Record<string, 'error' | 'warning' | 'primary' | 'neutral'> = {
  urgent: 'error',
  high: 'warning',
  medium: 'primary',
  low: 'neutral',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral' | 'primary'> = {
  open: 'warning',
  in_progress: 'primary',
  resolved: 'success',
  closed: 'neutral',
};

const statusIcon: Record<string, typeof Clock> = {
  open: AlertCircle,
  in_progress: Clock,
  resolved: CheckCircle2,
  closed: CheckCircle2,
};

export default function Tickets() {
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = tickets.filter((t) => statusFilter === 'all' || t.status === statusFilter);

  return (
    <AdminPage
      title="Support Tickets"
      subtitle="Manage and track customer support requests"
      icon={<Headphones className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Filter className="w-4 h-4" /> Export
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Open Tickets" value="24" icon={<Headphones className="w-5 h-5" />} trend={8} color="text-warning-500" />
        <StatCard title="In Progress" value="18" icon={<Clock className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Resolved (7d)" value="142" icon={<CheckCircle2 className="w-5 h-5" />} trend={12} color="text-success-500" />
        <StatCard title="Urgent" value="3" icon={<AlertCircle className="w-5 h-5" />} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input placeholder="Search tickets by ID, subject, or tenant..." icon={<Search className="w-4 h-4" />} />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'open', label: 'Open' },
              { value: 'in_progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'closed', label: 'Closed' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          { key: 'id', label: 'ID', render: (r) => <span className="font-mono font-semibold text-primary-600 dark:text-primary-400">{r.id}</span> },
          { key: 'subject', label: 'Subject', render: (r) => (
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-neutral-400 shrink-0" />
              <span className="font-medium">{r.subject}</span>
            </div>
          ) },
          { key: 'tenant', label: 'Tenant' },
          { key: 'priority', label: 'Priority', render: (r) => <Badge tone={priorityTone[r.priority]}>{r.priority}</Badge> },
          { key: 'status', label: 'Status', render: (r) => {
            const Icon = statusIcon[r.status];
            return <Badge tone={statusTone[r.status]}><Icon className="w-3 h-3" />{r.status.replace('_', ' ')}</Badge>;
          } },
          { key: 'assigned', label: 'Assigned To', render: (r) => <span className={r.assigned === 'Unassigned' ? 'text-neutral-400 italic' : 'font-medium'}>{r.assigned}</span> },
          { key: 'created', label: 'Created', render: (r) => <span className="text-neutral-500 text-xs">{r.created}</span> },
        ]}
        data={filtered}
        empty="No tickets found"
      />
    </AdminPage>
  );
}
