import { useState } from 'react';
import { Cpu, Plus, Calendar, Server, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

const maintenance = [
  { title: 'Database upgrade to PostgreSQL 16', window: 'Dec 20, 2024 · 2:00 AM - 4:00 AM UTC', services: ['Database', 'API Gateway'], status: 'scheduled', duration: '2 hours' },
  { title: 'AI Engine model deployment', window: 'Dec 22, 2024 · 1:00 AM - 1:30 AM UTC', services: ['AI Engine'], status: 'scheduled', duration: '30 min' },
  { title: 'Network infrastructure upgrade', window: 'Dec 28, 2024 · 12:00 AM - 6:00 AM UTC', services: ['API Gateway', 'WebSocket Server', 'CDN'], status: 'scheduled', duration: '6 hours' },
  { title: 'Security patch deployment', window: 'Jan 2, 2025 · 3:00 AM - 3:45 AM UTC', services: ['API Gateway', 'Database'], status: 'scheduled', duration: '45 min' },
  { title: 'Redis cluster scaling', window: 'Jan 5, 2025 · 2:00 AM - 2:15 AM UTC', services: ['Redis Cache'], status: 'pending', duration: '15 min' },
  { title: 'WebSocket server restart', window: 'Dec 10, 2024 · 2:00 AM - 2:10 AM UTC', services: ['WebSocket Server'], status: 'completed', duration: '10 min' },
  { title: 'CDN configuration update', window: 'Dec 8, 2024 · 1:00 AM - 1:20 AM UTC', services: ['CDN'], status: 'completed', duration: '20 min' },
  { title: 'Emergency security patch', window: 'Dec 5, 2024 · 11:00 PM - 11:30 PM UTC', services: ['API Gateway', 'Database', 'AI Engine'], status: 'completed', duration: '30 min' },
];

const statusTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  scheduled: 'warning',
  pending: 'neutral',
  completed: 'success',
  in_progress: 'primary',
};

const statusIcon: Record<string, typeof Clock> = {
  scheduled: Calendar,
  pending: Clock,
  completed: CheckCircle2,
  in_progress: AlertTriangle,
};

export default function Maintenance() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Maintenance"
      subtitle="Schedule and track platform maintenance windows"
      icon={<Cpu className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> Schedule Maintenance
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Upcoming" value="5" icon={<Calendar className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Completed (30d)" value="3" icon={<CheckCircle2 className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Total Downtime" value="1h 0m" icon={<Clock className="w-5 h-5" />} trend={-40} color="text-success-500" />
        <StatCard title="Avg Duration" value="22m" icon={<Clock className="w-5 h-5" />} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <h3 className="font-display text-lg font-bold mb-4">Schedule New Maintenance</h3>
          <div className="space-y-4">
            <Input label="Title" placeholder="Maintenance title..." />
            <Textarea label="Description" placeholder="Describe the maintenance..." rows={3} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Start Time</label>
                <input type="datetime-local" className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">End Time</label>
                <input type="datetime-local" className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50" />
              </div>
            </div>
            <Select
              label="Affected Services"
              options={[
                { value: 'all', label: 'All Services' },
                { value: 'api', label: 'API Gateway' },
                { value: 'db', label: 'Database' },
                { value: 'ai', label: 'AI Engine' },
                { value: 'ws', label: 'WebSocket Server' },
              ]}
            />
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="primary" size="md">
                <Calendar className="w-4 h-4" /> Schedule
              </Button>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="space-y-3">
        {maintenance.map((m) => {
          const Icon = statusIcon[m.status];
          return (
            <GlassCard key={m.title} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    m.status === 'completed' ? 'bg-success-500/10 text-success-500' : m.status === 'scheduled' ? 'bg-warning-500/10 text-warning-500' : 'bg-neutral-500/10 text-neutral-400'
                  }`}>
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold mb-1">{m.title}</div>
                    <div className="flex items-center gap-1.5 text-sm text-neutral-500 mb-2">
                      <Clock className="w-3.5 h-3.5" /> {m.window}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {m.services.map((s) => (
                        <code key={s} className="text-xs font-mono px-2 py-0.5 rounded-md bg-neutral-500/10 flex items-center gap-1">
                          <Server className="w-3 h-3" /> {s}
                        </code>
                      ))}
                      <span className="text-xs text-neutral-500">· Duration: {m.duration}</span>
                    </div>
                  </div>
                </div>
                <Badge tone={statusTone[m.status]}>
                  <Icon className="w-3 h-3" /> {m.status}
                </Badge>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AdminPage>
  );
}
