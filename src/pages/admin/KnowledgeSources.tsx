import { useState } from 'react';
import { Database, Search, FileText, Globe, File, Link, Upload, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const sources = [
  { workspace: 'Acme Corp', name: 'Product Documentation', type: 'pdf', size: '24.8 MB', status: 'indexed', chunks: 12840, avatar: '614810' },
  { workspace: 'Acme Corp', name: 'Company FAQ', type: 'url', size: '4.2 MB', status: 'indexed', chunks: 2140, avatar: '614810' },
  { workspace: 'Globex Inc', name: 'Support Knowledge Base', type: 'text', size: '12.1 MB', status: 'indexing', chunks: 6420, avatar: '220453' },
  { workspace: 'Initech', name: 'API Reference', type: 'url', size: '8.4 MB', status: 'indexed', chunks: 3820, avatar: '415829' },
  { workspace: 'Umbrella Ltd', name: 'Training Manual.pdf', type: 'pdf', size: '48.2 MB', status: 'indexed', chunks: 24210, avatar: '1043471' },
  { workspace: 'Stark Industries', name: 'Product Specs', type: 'pdf', size: '18.6 MB', status: 'error', chunks: 0, avatar: '733872' },
  { workspace: 'Wayne Enterprises', name: 'Policies & Procedures', type: 'text', size: '6.8 MB', status: 'indexed', chunks: 3210, avatar: '1681010' },
  { workspace: 'Soylent Co', name: 'Website Content', type: 'url', size: '2.1 MB', status: 'indexed', chunks: 840, avatar: '762020' },
  { workspace: 'Cyberdyne', name: 'Technical Docs', type: 'pdf', size: '32.4 MB', status: 'indexed', chunks: 16200, avatar: '1239291' },
  { workspace: 'Hooli', name: 'Help Articles', type: 'url', size: '14.2 MB', status: 'indexing', chunks: 4100, avatar: '568521' },
];

const typeMeta: Record<string, { icon: typeof FileText; tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral' }> = {
  pdf: { icon: FileText, tone: 'error' },
  url: { icon: Link, tone: 'primary' },
  text: { icon: File, tone: 'neutral' },
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  indexed: 'success',
  indexing: 'warning',
  error: 'error',
};

export default function KnowledgeSources() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = sources.filter((s) => {
    const ms = !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.workspace.toLowerCase().includes(search.toLowerCase());
    const mt = typeFilter === 'all' || s.type === typeFilter;
    const mst = statusFilter === 'all' || s.status === statusFilter;
    return ms && mt && mst;
  });

  return (
    <AdminPage
      title="Knowledge Sources"
      subtitle="All knowledge bases across the platform"
      icon={<Database className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Sources" value="18,420" icon={<Database className="w-5 h-5" />} trend={14} color="text-primary-500" />
        <StatCard title="Indexed" value="17,280" icon={<FileText className="w-5 h-5" />} trend={11} color="text-success-500" />
        <StatCard title="Indexing" value="842" icon={<Globe className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Errors" value="298" icon={<FileText className="w-5 h-5" />} trend={-4} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search sources by name or workspace..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'pdf', label: 'PDF' },
              { value: 'url', label: 'URL' },
              { value: 'text', label: 'Text' },
            ]}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          />
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'indexed', label: 'Indexed' },
              { value: 'indexing', label: 'Indexing' },
              { value: 'error', label: 'Error' },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'name',
            label: 'Source',
            render: (r) => (
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.workspace}
                  className="w-8 h-8 rounded-lg object-cover"
                />
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-xs text-neutral-500">{r.workspace}</div>
                </div>
              </div>
            ),
          },
          {
            key: 'type',
            label: 'Type',
            render: (r) => {
              const meta = typeMeta[r.type];
              const Icon = meta.icon;
              return <Badge tone={meta.tone}><Icon className="w-3 h-3" /> {r.type.toUpperCase()}</Badge>;
            },
          },
          { key: 'size', label: 'Size' },
          {
            key: 'chunks',
            label: 'Chunks',
            render: (r) => (
              <div className="w-24">
                <div className="text-xs font-semibold mb-1">{r.chunks.toLocaleString()}</div>
                <Progress value={r.chunks} max={25000} color="bg-primary-500" size="sm" />
              </div>
            ),
          },
          { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          { key: 'actions', label: '', render: () => <MoreVertical className="w-4 h-4 text-neutral-400" /> },
        ]}
        data={filtered}
        empty="No knowledge sources found"
      />
    </AdminPage>
  );
}
