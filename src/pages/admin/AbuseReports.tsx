import { useState } from 'react';
import { Flag, Search, Ban, CheckCircle2, Eye, AlertTriangle, User } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';

const reports = [
  { reporter: 'James Wilson', reporterAvatar: '614810', reported: 'SpamBot Corp', reason: 'Spam messaging', details: 'Sending unsolicited promotional messages to customers', status: 'pending', date: 'Dec 8, 2024' },
  { reporter: 'Maria Garcia', reporterAvatar: '220453', reported: 'FakeStore Inc', reason: 'Fraudulent activity', details: 'Impersonating legitimate business for phishing', status: 'investigating', date: 'Dec 7, 2024' },
  { reporter: 'Robert Chen', reporterAvatar: '415829', reported: 'Scam Page Ltd', reason: 'Scam / Phishing', details: 'Collecting payment info under false pretenses', status: 'actioned', date: 'Dec 6, 2024' },
  { reporter: 'Lisa Anderson', reporterAvatar: '1043471', reported: 'AbusiveUser Co', reason: 'Abusive content', details: 'Harassing customers via messaging channels', status: 'pending', date: 'Dec 6, 2024' },
  { reporter: 'David Kim', reporterAvatar: '733872', reported: 'CopyCat LLC', reason: 'Copyright violation', details: 'Using copyrighted brand assets without permission', status: 'investigating', date: 'Dec 5, 2024' },
  { reporter: 'Sarah Brown', reporterAvatar: '1681010', reported: 'BotFarm Inc', reason: 'Spam messaging', details: 'Automated mass messaging to harvested contacts', status: 'actioned', date: 'Dec 4, 2024' },
  { reporter: 'Michael Lee', reporterAvatar: '762020', reported: 'PhishNet Co', reason: 'Scam / Phishing', details: 'Fake payment confirmation links', status: 'dismissed', date: 'Dec 3, 2024' },
  { reporter: 'Emma Davis', reporterAvatar: '1239291', reported: 'HarassApp Ltd', reason: 'Abusive content', details: 'Threatening messages to platform users', status: 'pending', date: 'Dec 2, 2024' },
];

const reasonTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  'Spam messaging': 'warning',
  'Fraudulent activity': 'error',
  'Scam / Phishing': 'error',
  'Abusive content': 'error',
  'Copyright violation': 'primary',
};

const statusTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  pending: 'warning',
  investigating: 'primary',
  actioned: 'error',
  dismissed: 'neutral',
};

export default function AbuseReports() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = reports.filter((r) => {
    const ms = !search || r.reported.toLowerCase().includes(search.toLowerCase()) || r.reporter.toLowerCase().includes(search.toLowerCase()) || r.reason.toLowerCase().includes(search.toLowerCase());
    const mt = statusFilter === 'all' || r.status === statusFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="Abuse Reports"
      subtitle="Spam, fraud & abuse report management"
      icon={<Flag className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Reports" value="842" icon={<Flag className="w-5 h-5" />} trend={8} color="text-error-500" />
        <StatCard title="Pending Review" value="128" icon={<AlertTriangle className="w-5 h-5" />} trend={-4} color="text-warning-500" />
        <StatCard title="Actioned (30d)" value="482" icon={<Ban className="w-5 h-5" />} trend={22} color="text-error-500" />
        <StatCard title="Dismissed (30d)" value="232" icon={<CheckCircle2 className="w-5 h-5" />} color="text-neutral-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by reporter, reported workspace, or reason..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'pending', label: 'Pending' },
              { value: 'investigating', label: 'Investigating' },
              { value: 'actioned', label: 'Actioned' },
              { value: 'dismissed', label: 'Dismissed' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'reporter',
            label: 'Reporter',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.reporterAvatar}/pexels-photo-${r.reporterAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.reporter}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-medium">{r.reporter}</span>
              </div>
            ),
          },
          {
            key: 'reported',
            label: 'Reported Workspace',
            render: (r) => (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-error-500/10 flex items-center justify-center text-error-500">
                  <User className="w-4 h-4" />
                </div>
                <span className="font-semibold">{r.reported}</span>
              </div>
            ),
          },
          { key: 'reason', label: 'Reason', render: (r) => <Badge tone={reasonTone[r.reason]}>{r.reason}</Badge> },
          { key: 'date', label: 'Date', render: (r) => <span className="text-neutral-500">{r.date}</span> },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          {
            key: 'actions',
            label: 'Actions',
            render: () => (
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-primary-500/10 text-primary-500" title="View details">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-error-500/10 text-error-500" title="Ban workspace">
                  <Ban className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-success-500/10 text-success-500" title="Dismiss">
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              </div>
            ),
          },
        ]}
        data={filtered}
        empty="No abuse reports found"
      />
    </AdminPage>
  );
}
