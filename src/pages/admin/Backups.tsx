import { Cloud, Plus, Download, Upload, HardDrive, Clock, CheckCircle2, RefreshCw, Calendar } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';
import { Select } from '../../components/ui/Form';

const backups = [
  { date: 'Dec 15, 2024 · 3:00 AM', type: 'auto', size: '24.2 GB', status: 'completed', duration: '12 min', id: 'bak_20241215' },
  { date: 'Dec 14, 2024 · 3:00 AM', type: 'auto', size: '24.1 GB', status: 'completed', duration: '11 min', id: 'bak_20241214' },
  { date: 'Dec 13, 2024 · 2:15 PM', type: 'manual', size: '24.0 GB', status: 'completed', duration: '10 min', id: 'bak_20241213_m' },
  { date: 'Dec 13, 2024 · 3:00 AM', type: 'auto', size: '23.9 GB', status: 'completed', duration: '11 min', id: 'bak_20241213' },
  { date: 'Dec 12, 2024 · 3:00 AM', type: 'auto', size: '23.8 GB', status: 'completed', duration: '13 min', id: 'bak_20241212' },
  { date: 'Dec 11, 2024 · 3:00 AM', type: 'auto', size: '23.7 GB', status: 'completed', duration: '12 min', id: 'bak_20241211' },
  { date: 'Dec 10, 2024 · 4:30 PM', type: 'manual', size: '23.5 GB', status: 'completed', duration: '9 min', id: 'bak_20241210_m' },
  { date: 'Dec 10, 2024 · 3:00 AM', type: 'auto', size: '23.4 GB', status: 'failed', duration: '—', id: 'bak_20241210' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  completed: 'success',
  in_progress: 'warning',
  failed: 'error',
};

export default function Backups() {
  return (
    <AdminPage
      title="Backups"
      subtitle="Manage database backups and recovery points"
      icon={<Cloud className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Create Backup
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Backups" value="142" icon={<Cloud className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Storage Used" value="847 GB" icon={<HardDrive className="w-5 h-5" />} trend={8} color="text-warning-500" />
        <StatCard title="Success Rate" value="99.2%" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Last Backup" value="3h ago" icon={<Clock className="w-5 h-5" />} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
              <HardDrive className="w-5 h-5" />
            </div>
            <h3 className="font-display font-bold">Storage Usage</h3>
          </div>
          <div className="mb-2">
            <Progress value={847} max={2000} color="bg-primary-500" size="lg" />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-neutral-500">847 GB used</span>
            <span className="font-semibold">2 TB total</span>
          </div>
          <div className="mt-4 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Auto backups</span>
              <span className="font-medium">128</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Manual backups</span>
              <span className="font-medium">14</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2 p-6">
          <h3 className="font-display font-bold mb-4">Backup Schedule</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Select
              label="Frequency"
              options={[
                { value: 'daily', label: 'Daily' },
                { value: 'hourly', label: 'Hourly' },
                { value: 'weekly', label: 'Weekly' },
              ]}
            />
            <div>
              <label className="block text-sm font-medium mb-1.5">Backup Time</label>
              <input type="time" defaultValue="03:00" className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <Select
              label="Retention Period"
              options={[
                { value: '7', label: '7 days' },
                { value: '30', label: '30 days' },
                { value: '90', label: '90 days' },
                { value: '365', label: '1 year' },
              ]}
            />
            <Select
              label="Storage Location"
              options={[
                { value: 's3', label: 'AWS S3' },
                { value: 'gcs', label: 'Google Cloud Storage' },
                { value: 'azure', label: 'Azure Blob Storage' },
              ]}
            />
          </div>
          <div className="space-y-2 mb-4">
            <label className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm font-medium">Encrypt backups</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm font-medium">Compress backups</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
            </label>
            <label className="flex items-center justify-between p-3 rounded-xl glass">
              <span className="text-sm font-medium">Include file uploads</span>
              <input type="checkbox" className="w-5 h-5 rounded" />
            </label>
          </div>
          <Button variant="primary" size="md">
            <Calendar className="w-4 h-4" /> Save Schedule
          </Button>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-display text-lg font-bold">Backup History</h3>
          <Button variant="secondary" size="sm">
            <RefreshCw className="w-3.5 h-3.5" /> Refresh
          </Button>
        </div>
        <div className="space-y-2">
          {backups.map((b) => (
            <div key={b.id} className="flex items-center justify-between p-4 rounded-2xl glass">
              <div className="flex items-center gap-4 min-w-0">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  b.status === 'completed' ? 'bg-success-500/10 text-success-500' : 'bg-error-500/10 text-error-500'
                }`}>
                  <Cloud className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{b.date}</span>
                    <Badge tone={b.type === 'auto' ? 'primary' : 'warning'}>{b.type}</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-neutral-500 mt-0.5">
                    <code className="font-mono">{b.id}</code>
                    <span>·</span>
                    <span>{b.size}</span>
                    <span>·</span>
                    <span>{b.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge tone={statusTone[b.status]}>{b.status}</Badge>
                {b.status === 'completed' && (
                  <div className="flex gap-1">
                    <button className="text-neutral-400 hover:text-primary-500 p-1.5 rounded-lg hover:bg-primary-500/10">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="text-neutral-400 hover:text-success-500 p-1.5 rounded-lg hover:bg-success-500/10">
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </AdminPage>
  );
}
