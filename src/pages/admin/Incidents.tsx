import { AlertTriangle, Plus, Server, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const incidents = [
  { id: 'INC-0042', title: 'AI Engine latency spike', severity: 'major', status: 'resolved', services: ['AI Engine', 'API Gateway'], created: 'Dec 15, 2:30 PM', resolved: 'Dec 15, 3:45 PM', duration: '1h 15m' },
  { id: 'INC-0041', title: 'Database connection pool exhaustion', severity: 'critical', status: 'resolved', services: ['Database', 'API Gateway'], created: 'Dec 14, 8:15 AM', resolved: 'Dec 14, 9:02 AM', duration: '47m' },
  { id: 'INC-0040', title: 'WebSocket disconnections in eu-west-1', severity: 'minor', status: 'monitoring', services: ['WebSocket Server'], created: 'Dec 13, 4:20 PM', resolved: '—', duration: 'Ongoing' },
  { id: 'INC-0039', title: 'Email delivery delays', severity: 'minor', status: 'resolved', services: ['Email Service'], created: 'Dec 12, 11:30 AM', resolved: 'Dec 12, 12:10 PM', duration: '40m' },
  { id: 'INC-0038', title: 'Payment processing failures', severity: 'critical', status: 'resolved', services: ['Billing', 'API Gateway'], created: 'Dec 10, 3:15 PM', resolved: 'Dec 10, 4:30 PM', duration: '1h 15m' },
  { id: 'INC-0037', title: 'Redis cache eviction spikes', severity: 'major', status: 'resolved', services: ['Redis Cache', 'Queue Worker'], created: 'Dec 8, 9:45 AM', resolved: 'Dec 8, 10:20 AM', duration: '35m' },
  { id: 'INC-0036', title: 'CDN cache miss increase', severity: 'minor', status: 'resolved', services: ['CDN', 'Web Chat'], created: 'Dec 5, 2:00 PM', resolved: 'Dec 5, 2:25 PM', duration: '25m' },
  { id: 'INC-0035', title: 'Rate limiter misconfiguration', severity: 'major', status: 'resolved', services: ['API Gateway'], created: 'Dec 1, 10:15 AM', resolved: 'Dec 1, 11:00 AM', duration: '45m' },
];

const severityTone: Record<string, 'error' | 'warning' | 'primary' | 'neutral'> = {
  critical: 'error',
  major: 'warning',
  minor: 'primary',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  resolved: 'success',
  monitoring: 'warning',
  ongoing: 'error',
};

const statusIcon: Record<string, typeof Clock> = {
  resolved: CheckCircle2,
  monitoring: AlertCircle,
  ongoing: XCircle,
};

export default function Incidents() {
  return (
    <AdminPage
      title="Incidents"
      subtitle="Track and manage platform incidents"
      icon={<AlertTriangle className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Report Incident
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total (30d)" value="8" icon={<AlertTriangle className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Critical" value="2" icon={<AlertTriangle className="w-5 h-5" />} color="text-error-500" />
        <StatCard title="Avg Resolution" value="47m" icon={<Clock className="w-5 h-5" />} trend={-12} color="text-success-500" />
        <StatCard title="MTTR" value="38m" icon={<Clock className="w-5 h-5" />} trend={-8} color="text-success-500" />
      </div>

      <GlassCard className="p-6 mb-6">
        <h3 className="font-display text-lg font-bold mb-4">Incident Timeline (Last 30 days)</h3>
        <div className="flex items-end gap-1 h-32">
          {Array.from({ length: 30 }, (_, i) => {
            const has = [4, 7, 10, 14, 19, 22, 27, 29].includes(i);
            const sev = [7, 14, 27].includes(i) ? 'bg-error-500' : [4, 10, 22].includes(i) ? 'bg-warning-500' : 'bg-primary-500';
            return (
              <div key={i} className="flex-1 flex items-end">
                <div className={`w-full rounded-t ${has ? sev : 'bg-neutral-200/40 dark:bg-neutral-800/40'}`} style={{ height: has ? '100%' : '20%' }} />
              </div>
            );
          })}
        </div>
        <div className="flex justify-between mt-2 text-xs text-neutral-500">
          <span>30 days ago</span>
          <span>Today</span>
        </div>
      </GlassCard>

      <div className="space-y-3">
        {incidents.map((inc) => {
          const Icon = statusIcon[inc.status];
          return (
            <GlassCard key={inc.id} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    inc.severity === 'critical' ? 'bg-error-500/10 text-error-500' : inc.severity === 'major' ? 'bg-warning-500/10 text-warning-500' : 'bg-primary-500/10 text-primary-500'
                  }`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs font-semibold text-primary-600 dark:text-primary-400">{inc.id}</span>
                      <span className="font-semibold">{inc.title}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                      <span className="flex items-center gap-1.5">
                        <Server className="w-3.5 h-3.5" />
                        {inc.services.map((s) => (
                          <code key={s} className="px-1.5 py-0.5 rounded bg-neutral-500/10">{s}</code>
                        ))}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 mt-2">
                      <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Created {inc.created}</span>
                      {inc.resolved !== '—' && <span>· Resolved {inc.resolved}</span>}
                      <span>· Duration: <strong>{inc.duration}</strong></span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Badge tone={severityTone[inc.severity]}>{inc.severity}</Badge>
                  <Badge tone={statusTone[inc.status]}><Icon className="w-3 h-3" />{inc.status}</Badge>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AdminPage>
  );
}
