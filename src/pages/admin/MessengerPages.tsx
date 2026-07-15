import { useState } from 'react';
import { Send, Search, Plus, CheckCircle2, XCircle, Users as UsersIcon } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';

const pages = [
  { workspace: 'Acme Corp', pageName: 'Acme Official', pageId: '108429170123456', connected: true, followers: 124000, conversations: 8420 },
  { workspace: 'Globex Inc', pageName: 'Globex Global', pageId: '108429170234567', connected: true, followers: 84200, conversations: 5230 },
  { workspace: 'Initech', pageName: 'Initech Support', pageId: '108429170345678', connected: false, followers: 12800, conversations: 0 },
  { workspace: 'Umbrella Ltd', pageName: 'Umbrella Care', pageId: '108429170456789', connected: true, followers: 210000, conversations: 14210 },
  { workspace: 'Stark Industries', pageName: 'Stark Industries', pageId: '108429170567890', connected: true, followers: 480000, conversations: 22140 },
  { workspace: 'Wayne Enterprises', pageName: 'Wayne Enterprises', pageId: '108429170678901', connected: true, followers: 96000, conversations: 6420 },
  { workspace: 'Soylent Co', pageName: 'Soylent Life', pageId: '108429170789012', connected: true, followers: 18200, conversations: 3120 },
  { workspace: 'Cyberdyne', pageName: 'Cyberdyne Systems', pageId: '108429170890123', connected: false, followers: 34000, conversations: 0 },
  { workspace: 'Hooli', pageName: 'Hooli Support', pageId: '108429170901234', connected: true, followers: 56000, conversations: 4810 },
  { workspace: 'Pied Piper', pageName: 'Pied Piper Inc', pageId: '108429171012345', connected: true, followers: 8400, conversations: 920 },
];

export default function MessengerPages() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = pages.filter((p) => {
    const ms = !search || p.pageName.toLowerCase().includes(search.toLowerCase()) || p.workspace.toLowerCase().includes(search.toLowerCase()) || p.pageId.includes(search);
    const mc = statusFilter === 'all' || (statusFilter === 'connected' && p.connected) || (statusFilter === 'disconnected' && !p.connected);
    return ms && mc;
  });

  return (
    <AdminPage
      title="Messenger Pages"
      subtitle="Facebook & Messenger connected pages"
      icon={<Send className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Connect Page
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Pages" value="4,128" icon={<Send className="w-5 h-5" />} trend={6} color="text-primary-500" />
        <StatCard title="Connected" value="3,890" icon={<CheckCircle2 className="w-5 h-5" />} trend={5} color="text-success-500" />
        <StatCard title="Disconnected" value="238" icon={<XCircle className="w-5 h-5" />} color="text-neutral-500" />
        <StatCard title="Total Followers" value="2.4M" icon={<UsersIcon className="w-5 h-5" />} trend={11} color="text-primary-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by page name, workspace, or page ID..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'connected', label: 'Connected' },
              { value: 'disconnected', label: 'Disconnected' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <GlassCard key={p.pageId} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
                  <Send className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold">{p.pageName}</div>
                  <div className="text-xs text-neutral-500">ID: {p.pageId}</div>
                </div>
              </div>
              {p.connected ? (
                <CheckCircle2 className="w-5 h-5 text-success-500" />
              ) : (
                <XCircle className="w-5 h-5 text-neutral-400" />
              )}
            </div>

            <div className="text-xs text-neutral-500 mb-3">{p.workspace}</div>

            <div className="flex items-center gap-2 mb-4">
              <Badge tone={p.connected ? 'success' : 'neutral'}>{p.connected ? 'Connected' : 'Disconnected'}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div>
                <div className="text-xs text-neutral-500 mb-0.5">Followers</div>
                <div className="font-bold">{p.followers.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-xs text-neutral-500 mb-0.5">Conversations</div>
                <div className="font-bold">{p.conversations.toLocaleString()}</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
