import { FileText, Download, Plus, Calendar, Filter, FileBarChart, FileSpreadsheet, FilePieChart } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Select } from '../../components/ui/Form';

interface Report {
  id: string;
  name: string;
  type: 'Performance' | 'Channel' | 'Revenue' | 'Customer';
  date: string;
  size: string;
  icon: typeof FileBarChart;
}

const reports: Report[] = [
  { id: 'r1', name: 'Weekly Performance Summary', type: 'Performance', date: 'Jul 8, 2024', size: '2.4 MB', icon: FileBarChart },
  { id: 'r2', name: 'Channel Distribution Report', type: 'Channel', date: 'Jul 7, 2024', size: '1.8 MB', icon: FilePieChart },
  { id: 'r3', name: 'Monthly Revenue Breakdown', type: 'Revenue', date: 'Jul 1, 2024', size: '3.2 MB', icon: FileSpreadsheet },
  { id: 'r4', name: 'Customer Satisfaction Q2', type: 'Customer', date: 'Jun 30, 2024', size: '1.1 MB', icon: FileBarChart },
  { id: 'r5', name: 'AI Training Accuracy Report', type: 'Performance', date: 'Jun 28, 2024', size: '4.5 MB', icon: FilePieChart },
  { id: 'r6', name: 'Order Fulfillment Analytics', type: 'Revenue', date: 'Jun 25, 2024', size: '2.7 MB', icon: FileSpreadsheet },
  { id: 'r7', name: 'Weekly Channel Performance', type: 'Channel', date: 'Jun 22, 2024', size: '1.9 MB', icon: FileBarChart },
  { id: 'r8', name: 'Customer Retention Report', type: 'Customer', date: 'Jun 20, 2024', size: '3.4 MB', icon: FilePieChart },
];

const typeTone = { Performance: 'primary', Channel: 'success', Revenue: 'warning', Customer: 'neutral' } as const;

export default function Reports() {
  return (
    <DashboardPage
      title="Reports"
      subtitle="Generate and download detailed reports"
      icon={<FileText className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Generate Report</Button>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard className="p-6">
          <div className="w-11 h-11 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500 mb-4">
            <FileText className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold font-display mb-1">48</div>
          <div className="text-sm text-neutral-500">Total Reports Generated</div>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="w-11 h-11 rounded-2xl bg-success-500/10 flex items-center justify-center text-success-500 mb-4">
            <Calendar className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold font-display mb-1">12</div>
          <div className="text-sm text-neutral-500">Reports This Month</div>
        </GlassCard>
        <GlassCard className="p-6">
          <div className="w-11 h-11 rounded-2xl bg-warning-500/10 flex items-center justify-center text-warning-500 mb-4">
            <Download className="w-5 h-5" />
          </div>
          <div className="text-3xl font-bold font-display mb-1">156</div>
          <div className="text-sm text-neutral-500">Total Downloads</div>
        </GlassCard>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex items-center gap-2 text-sm text-neutral-500"><Filter className="w-4 h-4" /> Filter:</div>
        <Select
          options={[
            { value: 'all', label: 'All Types' },
            { value: 'performance', label: 'Performance' },
            { value: 'channel', label: 'Channel' },
            { value: 'revenue', label: 'Revenue' },
            { value: 'customer', label: 'Customer' },
          ]}
          className="!w-auto"
        />
        <Select
          options={[
            { value: 'week', label: 'This Week' },
            { value: 'month', label: 'This Month' },
            { value: 'quarter', label: 'This Quarter' },
            { value: 'year', label: 'This Year' },
          ]}
          className="!w-auto"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {reports.map((r) => {
          const Icon = r.icon;
          return (
            <GlassCard key={r.id} className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <Icon className="w-6 h-6" />
                </div>
                <Badge tone={typeTone[r.type]}>{r.type}</Badge>
              </div>
              <h3 className="font-semibold text-sm mb-1 leading-snug">{r.name}</h3>
              <div className="flex items-center gap-3 text-xs text-neutral-500 mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {r.date}</span>
                <span>·</span>
                <span>{r.size}</span>
              </div>
              <Button variant="secondary" size="sm" className="w-full">
                <Download className="w-3.5 h-3.5" /> Download
              </Button>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
