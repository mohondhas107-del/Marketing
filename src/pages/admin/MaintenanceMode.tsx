import { useState } from 'react';
import { Wrench, Save, Clock, Server, MessageCircle, Send, Mail, Bot, Globe, AlertTriangle, CheckCircle2 } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

const services = [
  { name: 'Web Application', icon: Globe, status: 'operational', affected: false },
  { name: 'AI Agents', icon: Bot, status: 'operational', affected: false },
  { name: 'WhatsApp Gateway', icon: MessageCircle, status: 'operational', affected: false },
  { name: 'Messenger Gateway', icon: Send, status: 'operational', affected: false },
  { name: 'Email Service', icon: Mail, status: 'operational', affected: false },
  { name: 'API Server', icon: Server, status: 'operational', affected: false },
];

const scheduledMaintenance = [
  { title: 'Database Migration', date: 'Dec 10, 2024', time: '02:00 — 04:00 UTC', window: '2 hours', status: 'scheduled' },
  { title: 'AI Model Upgrade', date: 'Dec 15, 2024', time: '03:00 — 05:00 UTC', window: '2 hours', status: 'scheduled' },
];

export default function MaintenanceMode() {
  const [maintenance, setMaintenance] = useState(false);
  const [scheduledEnabled, setScheduledEnabled] = useState(true);

  return (
    <AdminPage
      title="Maintenance Mode"
      subtitle="Control platform availability & scheduled downtime"
      icon={<Wrench className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Settings
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Current Status" value={maintenance ? 'Maintenance' : 'Operational'} icon={maintenance ? <Wrench className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />} color={maintenance ? 'text-error-500' : 'text-success-500'} />
        <StatCard title="Uptime (30d)" value="99.94%" icon={<Server className="w-5 h-5" />} trend={0.02} color="text-success-500" />
        <StatCard title="Scheduled" value="2" icon={<Clock className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Downtime (30d)" value="26 min" icon={<Wrench className="w-5 h-5" />} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        <GlassCard className={`p-6 ${maintenance ? 'border-2 border-error-500/40' : ''}`}>
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-error-500" />
              <h3 className="font-display text-lg font-bold">Maintenance Mode</h3>
            </div>
            <Toggle checked={maintenance} onChange={setMaintenance} />
          </div>
          <div className={`p-4 rounded-xl mb-5 ${maintenance ? 'bg-error-500/10 border border-error-500/20' : 'glass'}`}>
            <div className="flex items-center gap-3">
              {maintenance ? (
                <AlertTriangle className="w-5 h-5 text-error-500" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-success-500" />
              )}
              <div>
                <div className="font-semibold text-sm">{maintenance ? 'Platform is in maintenance mode' : 'Platform is fully operational'}</div>
                <div className="text-xs text-neutral-500">{maintenance ? 'Users will see the maintenance page' : 'All users can access the platform normally'}</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <Input label="Maintenance Title" defaultValue="We'll be right back!" />
            <Textarea
              label="Maintenance Message"
              rows={4}
              defaultValue="OmniReply AI is currently undergoing scheduled maintenance to improve your experience. We expect to be back online shortly. Thank you for your patience!"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Estimated Duration" defaultValue="2 hours" />
              <Input label="Support Contact" defaultValue="status@omnireply.io" icon={<Mail className="w-4 h-4" />} />
            </div>
            <Input label="Allowed IPs (bypass maintenance)" defaultValue="192.168.1.0/24, 10.0.0.5" />
          </div>
          {maintenance && (
            <div className="mt-5 p-4 rounded-xl bg-error-500/10 border border-error-500/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-error-500" />
                <span className="font-semibold text-sm text-error-600 dark:text-error-400">Warning: Maintenance is ACTIVE</span>
              </div>
              <p className="text-xs text-neutral-500">All non-admin users are currently blocked from accessing the platform.</p>
              <Button variant="danger" size="sm" className="mt-3" onClick={() => setMaintenance(false)}>
                Disable Maintenance Mode
              </Button>
            </div>
          )}
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-warning-500" />
                <h3 className="font-display text-lg font-bold">Scheduled Maintenance</h3>
              </div>
              <Toggle checked={scheduledEnabled} onChange={setScheduledEnabled} />
            </div>
            <div className="space-y-3">
              {scheduledMaintenance.map((s) => (
                <div key={s.title} className="p-4 rounded-xl glass">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">{s.title}</span>
                    <Badge tone="warning">{s.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-neutral-500">
                    <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {s.date}</span>
                    <span>{s.time}</span>
                    <span>· {s.window}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-3 pt-4 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <Input label="New Maintenance Title" placeholder="Database upgrade" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Start Time" type="datetime-local" defaultValue="2024-12-20T03:00" />
                <Input label="End Time" type="datetime-local" defaultValue="2024-12-20T05:00" />
              </div>
              <Select
                label="Affected Services"
                options={[
                  { value: 'all', label: 'All services' },
                  { value: 'api', label: 'API only' },
                  { value: 'ai', label: 'AI agents only' },
                  { value: 'messaging', label: 'Messaging gateways' },
                ]}
              />
              <Button variant="secondary" size="md">
                <Clock className="w-4 h-4" /> Schedule Maintenance
              </Button>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Affected Services</h3>
            <div className="space-y-2">
              {services.map((s) => {
                const Icon = s.icon;
                return (
                  <label key={s.name} className="flex items-center justify-between p-3 rounded-xl glass">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{s.name}</div>
                        <div className="text-xs text-neutral-500">{s.status}</div>
                      </div>
                    </div>
                    <Toggle checked={s.affected} onChange={() => {}} size="sm" />
                  </label>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminPage>
  );
}
