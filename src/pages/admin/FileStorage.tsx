import { useState } from 'react';
import { HardDrive, Search, FileText, Image, File, Film, Trash2, Download, MoreVertical, Upload } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const files = [
  { name: 'product-doc-v3.pdf', type: 'pdf', size: '24.8 MB', workspace: 'Acme Corp', uploaded: 'Dec 1, 2024', avatar: '614810' },
  { name: 'training-video.mp4', type: 'video', size: '182.4 MB', workspace: 'Umbrella Ltd', uploaded: 'Nov 28, 2024', avatar: '1043471' },
  { name: 'logo-pack.zip', type: 'archive', size: '8.2 MB', workspace: 'Stark Industries', uploaded: 'Nov 25, 2024', avatar: '733872' },
  { name: 'faq-database.json', type: 'document', size: '4.1 MB', workspace: 'Globex Inc', uploaded: 'Nov 22, 2024', avatar: '220453' },
  { name: 'team-photo.jpg', type: 'image', size: '3.2 MB', workspace: 'Initech', uploaded: 'Nov 20, 2024', avatar: '415829' },
  { name: 'api-specs.pdf', type: 'pdf', size: '12.4 MB', workspace: 'Wayne Enterprises', uploaded: 'Nov 18, 2024', avatar: '1681010' },
  { name: 'onboarding-guide.pdf', type: 'pdf', size: '6.8 MB', workspace: 'Soylent Co', uploaded: 'Nov 15, 2024', avatar: '762020' },
  { name: 'demo-recording.mp4', type: 'video', size: '94.2 MB', workspace: 'Cyberdyne', uploaded: 'Nov 12, 2024', avatar: '1239291' },
  { name: 'brand-assets.zip', type: 'archive', size: '42.1 MB', workspace: 'Hooli', uploaded: 'Nov 10, 2024', avatar: '568521' },
  { name: 'meeting-notes.docx', type: 'document', size: '1.2 MB', workspace: 'Pied Piper', uploaded: 'Nov 8, 2024', avatar: '845012' },
];

const typeMeta: Record<string, { icon: typeof FileText; tone: 'primary' | 'success' | 'warning' | 'error' | 'neutral' }> = {
  pdf: { icon: FileText, tone: 'error' },
  video: { icon: Film, tone: 'warning' },
  image: { icon: Image, tone: 'primary' },
  document: { icon: File, tone: 'neutral' },
  archive: { icon: File, tone: 'success' },
};

export default function FileStorage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const filtered = files.filter((f) => {
    const ms = !search || f.name.toLowerCase().includes(search.toLowerCase()) || f.workspace.toLowerCase().includes(search.toLowerCase());
    const mt = typeFilter === 'all' || f.type === typeFilter;
    return ms && mt;
  });

  return (
    <AdminPage
      title="File Storage"
      subtitle="Platform file storage management"
      icon={<HardDrive className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Upload className="w-4 h-4" /> Upload File
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Storage" value="842 GB" icon={<HardDrive className="w-5 h-5" />} trend={14} color="text-primary-500" />
        <StatCard title="Total Files" value="248,420" icon={<File className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="Avg File Size" value="3.4 MB" icon={<FileText className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Storage Limit" value="2 TB" icon={<HardDrive className="w-5 h-5" />} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-sm font-bold mb-4">Storage Usage</h3>
          <div className="flex items-center justify-center mb-4">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-neutral-200 dark:text-neutral-800" />
                <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" className="text-primary-500" strokeDasharray={`${(842 / 2000) * 264} 264`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-2xl font-bold">42%</span>
                <span className="text-xs text-neutral-500">used</span>
              </div>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-neutral-500">Used</span><span className="font-semibold">842 GB</span></div>
            <div className="flex justify-between"><span className="text-neutral-500">Available</span><span className="font-semibold">1,158 GB</span></div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="font-display text-sm font-bold mb-4">Storage by File Type</h3>
          <div className="space-y-3">
            {[
              { type: 'Video', size: 384, pct: 46, color: 'bg-warning-500' },
              { type: 'Documents', size: 218, pct: 26, color: 'bg-neutral-500' },
              { type: 'Images', size: 142, pct: 17, color: 'bg-primary-500' },
              { type: 'Archives', size: 68, pct: 8, color: 'bg-success-500' },
              { type: 'Other', size: 30, pct: 3, color: 'bg-error-500' },
            ].map((t) => (
              <div key={t.type}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium">{t.type}</span>
                  <span className="text-neutral-500">{t.size} GB · {t.pct}%</span>
                </div>
                <Progress value={t.size} max={842} color={t.color} size="sm" />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search files by name or workspace..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Types' },
              { value: 'pdf', label: 'PDF' },
              { value: 'video', label: 'Video' },
              { value: 'image', label: 'Image' },
              { value: 'document', label: 'Document' },
              { value: 'archive', label: 'Archive' },
            ]}
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <DataTable
        columns={[
          {
            key: 'name',
            label: 'File',
            render: (r) => {
              const meta = typeMeta[r.type];
              const Icon = meta.icon;
              return (
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl bg-${meta.tone === 'neutral' ? 'neutral' : meta.tone}-500/10 flex items-center justify-center`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-medium">{r.name}</span>
                </div>
              );
            },
          },
          { key: 'type', label: 'Type', render: (r) => <Badge tone={typeMeta[r.type].tone}>{r.type}</Badge> },
          { key: 'size', label: 'Size', render: (r) => <span className="font-semibold">{r.size}</span> },
          {
            key: 'workspace',
            label: 'Workspace',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.workspace}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span>{r.workspace}</span>
              </div>
            ),
          },
          { key: 'uploaded', label: 'Uploaded', render: (r) => <span className="text-neutral-500">{r.uploaded}</span> },
          {
            key: 'actions',
            label: 'Actions',
            render: () => (
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-lg hover:bg-primary-500/10 text-primary-500" title="Download">
                  <Download className="w-4 h-4" />
                </button>
                <button className="p-1.5 rounded-lg hover:bg-error-500/10 text-error-500" title="Delete">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ),
          },
        ]}
        data={filtered}
        empty="No files found"
      />
    </AdminPage>
  );
}
