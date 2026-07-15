import { Database, UploadCloud, FileText, HardDrive, CheckCircle2, Clock, Trash2 } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const datasets = [
  { name: 'Customer Support Conversations', size: '4.2 GB', type: 'JSON', records: '2.4M', status: 'ready', uploaded: 'Dec 1, 2024' },
  { name: 'Product Q&A Pairs', size: '1.8 GB', type: 'CSV', records: '890K', status: 'ready', uploaded: 'Nov 20, 2024' },
  { name: 'Email Templates', size: '320 MB', type: 'JSON', records: '145K', status: 'processing', uploaded: 'Dec 10, 2024' },
  { name: 'Multilingual Chat Logs', size: '8.6 GB', type: 'Parquet', records: '5.1M', status: 'ready', uploaded: 'Oct 15, 2024' },
  { name: 'Sentiment Analysis Set', size: '2.1 GB', type: 'JSON', records: '1.2M', status: 'ready', uploaded: 'Nov 5, 2024' },
  { name: 'Voice Transcripts', size: '12.4 GB', type: 'Parquet', records: '3.8M', status: 'processing', uploaded: 'Dec 8, 2024' },
  { name: 'FAQ Knowledge Base', size: '180 MB', type: 'CSV', records: '42K', status: 'ready', uploaded: 'Sep 28, 2024' },
  { name: 'Old Training Set v1', size: '6.2 GB', type: 'JSON', records: '2.1M', status: 'archived', uploaded: 'Jun 12, 2024' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  ready: 'success',
  processing: 'warning',
  archived: 'neutral',
  failed: 'error',
};

const typeIcon: Record<string, typeof FileText> = {
  JSON: FileText,
  CSV: FileText,
  Parquet: HardDrive,
};

export default function TrainingData() {
  return (
    <AdminPage
      title="Training Data"
      subtitle="Manage datasets for AI model training"
      icon={<Database className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <UploadCloud className="w-4 h-4" /> Upload Dataset
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Datasets" value="8" icon={<Database className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Total Size" value="36 GB" icon={<HardDrive className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Total Records" value="15.7M" icon={<FileText className="w-5 h-5" />} trend={22} color="text-success-500" />
        <StatCard title="Processing" value="2" icon={<Clock className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <GlassCard className="p-8 mb-6 border-2 border-dashed border-neutral-300/50 dark:border-neutral-700/50">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500 mb-4">
            <UploadCloud className="w-8 h-8" />
          </div>
          <h3 className="font-display text-lg font-bold mb-1">Upload New Dataset</h3>
          <p className="text-sm text-neutral-500 mb-4 max-w-md">
            Drag and drop files here, or click to browse. Supported formats: JSON, CSV, Parquet. Max file size: 15 GB.
          </p>
          <div className="flex gap-2">
            <Button variant="primary" size="md">
              <UploadCloud className="w-4 h-4" /> Browse Files
            </Button>
            <Button variant="secondary" size="md">
              Import from URL
            </Button>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-3">
        {datasets.map((d) => {
          const Icon = typeIcon[d.type] || FileText;
          return (
            <GlassCard key={d.name} className="p-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{d.name}</div>
                    <div className="flex items-center gap-3 text-xs text-neutral-500 mt-0.5">
                      <span>{d.size}</span>
                      <span>·</span>
                      <span>{d.records} records</span>
                      <span>·</span>
                      <span className="font-mono">{d.type}</span>
                      <span>·</span>
                      <span>Uploaded {d.uploaded}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {d.status === 'ready' && <CheckCircle2 className="w-4 h-4 text-success-500" />}
                  {d.status === 'processing' && (
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-neutral-200/60 dark:bg-neutral-800/60 rounded-full overflow-hidden">
                        <div className="h-full w-2/3 bg-warning-500 rounded-full animate-pulse" />
                      </div>
                      <span className="text-xs text-warning-500 font-medium">67%</span>
                    </div>
                  )}
                  <Badge tone={statusTone[d.status]}>{d.status}</Badge>
                  <button className="text-error-500 hover:text-error-600 p-1.5 rounded-lg hover:bg-error-500/10">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AdminPage>
  );
}
