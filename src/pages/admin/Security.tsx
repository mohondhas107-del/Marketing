import { Shield, Lock, AlertTriangle, Ban, CheckCircle2, Globe, Zap, Eye, FileWarning } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';
import DataTable from '../../components/ui/DataTable';

const threats = [
  { timestamp: 'Dec 15, 2:42 PM', type: 'Brute Force Attempt', source: '198.51.100.12', severity: 'high', status: 'blocked' },
  { timestamp: 'Dec 15, 1:15 PM', type: 'SQL Injection', source: '203.0.113.88', severity: 'critical', status: 'blocked' },
  { timestamp: 'Dec 15, 11:30 AM', type: 'XSS Attempt', source: '198.51.100.45', severity: 'medium', status: 'blocked' },
  { timestamp: 'Dec 15, 9:08 AM', type: 'Rate Limit Violation', source: '203.0.113.142', severity: 'low', status: 'throttled' },
  { timestamp: 'Dec 14, 8:45 PM', type: 'DDoS Attempt', source: '198.51.100.0/24', severity: 'critical', status: 'mitigated' },
  { timestamp: 'Dec 14, 3:22 PM', type: 'Unauthorized API Access', source: '203.0.113.55', severity: 'high', status: 'blocked' },
  { timestamp: 'Dec 14, 10:15 AM', type: 'Suspicious Login', source: '198.51.100.77', severity: 'medium', status: 'flagged' },
  { timestamp: 'Dec 13, 6:40 PM', type: 'CSRF Attempt', source: '203.0.113.210', severity: 'medium', status: 'blocked' },
];

const blockedIPs = [
  { ip: '198.51.100.12', reason: 'Brute force', blocked: 'Dec 15, 2:42 PM', attempts: 142 },
  { ip: '203.0.113.88', reason: 'SQL injection', blocked: 'Dec 15, 1:15 PM', attempts: 3 },
  { ip: '198.51.100.45', reason: 'XSS attempts', blocked: 'Dec 15, 11:30 AM', attempts: 8 },
  { ip: '203.0.113.142', reason: 'Rate limit abuse', blocked: 'Dec 15, 9:08 AM', attempts: 5420 },
  { ip: '203.0.113.55', reason: 'Unauthorized access', blocked: 'Dec 14, 3:22 PM', attempts: 24 },
  { ip: '203.0.113.210', reason: 'CSRF attempts', blocked: 'Dec 13, 6:40 PM', attempts: 12 },
];

const recommendations = [
  { title: 'Enable WAF rules', description: 'Web Application Firewall rules need updating to latest threat signatures', priority: 'high', status: 'pending' },
  { title: 'Rotate API keys', description: '3 API keys have not been rotated in 90+ days', priority: 'medium', status: 'pending' },
  { title: 'Update SSL certificates', description: '2 certificates expire within 30 days', priority: 'high', status: 'pending' },
  { title: 'Review admin permissions', description: '5 admin accounts have not been reviewed in 60 days', priority: 'low', status: 'completed' },
  { title: 'Enable audit log retention', description: 'Increase audit log retention from 90 to 365 days', priority: 'medium', status: 'pending' },
];

const severityTone: Record<string, 'error' | 'warning' | 'primary' | 'neutral'> = {
  critical: 'error',
  high: 'error',
  medium: 'warning',
  low: 'neutral',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  blocked: 'success',
  mitigated: 'success',
  throttled: 'warning',
  flagged: 'warning',
  pending: 'warning',
  completed: 'success',
};

export default function Security() {
  return (
    <AdminPage
      title="Security Center"
      subtitle="Monitor threats, vulnerabilities, and security posture"
      icon={<Shield className="w-5 h-5" />}
      action={
        <Button variant="secondary" size="md">
          <Shield className="w-4 h-4" /> Run Security Scan
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <GlassCard className="p-6 text-center">
          <div className="relative inline-flex items-center justify-center mb-4">
            <svg className="w-32 h-32 -rotate-90" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8" className="text-neutral-200/60 dark:text-neutral-800/60" />
              <circle
                cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="8"
                className="text-success-500"
                strokeDasharray={`${2 * Math.PI * 52}`}
                strokeDashoffset={`${2 * Math.PI * 52 * (1 - 0.87)}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-4xl font-bold">87</span>
              <span className="text-xs text-neutral-500">/ 100</span>
            </div>
          </div>
          <h3 className="font-display text-lg font-bold mb-1">Security Score</h3>
          <p className="text-sm text-neutral-500 mb-3">Good — some improvements needed</p>
          <Badge tone="warning">3 recommendations</Badge>
        </GlassCard>

        <div className="lg:col-span-2 grid grid-cols-2 gap-5">
          <StatCard title="Threats Blocked (7d)" value="1,284" icon={<Ban className="w-5 h-5" />} trend={12} color="text-error-500" />
          <StatCard title="Active Alerts" value="3" icon={<AlertTriangle className="w-5 h-5" />} color="text-warning-500" />
          <StatCard title="Blocked IPs" value="6" icon={<Ban className="w-5 h-5" />} color="text-error-500" />
          <StatCard title="SSL Certs" value="8" icon={<Lock className="w-5 h-5" />} color="text-success-500" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Security Recommendations</h3>
          <div className="space-y-3">
            {recommendations.map((r) => (
              <div key={r.title} className="flex items-start gap-3 p-3 rounded-xl glass">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  r.priority === 'high' ? 'bg-error-500/10 text-error-500' : r.priority === 'medium' ? 'bg-warning-500/10 text-warning-500' : 'bg-primary-500/10 text-primary-500'
                }`}>
                  {r.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : <FileWarning className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm">{r.title}</span>
                    <Badge tone={r.priority === 'high' ? 'error' : r.priority === 'medium' ? 'warning' : 'neutral'}>{r.priority}</Badge>
                  </div>
                  <p className="text-xs text-neutral-500">{r.description}</p>
                </div>
                <Badge tone={statusTone[r.status]}>{r.status}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">SSL Certificate Status</h3>
          <div className="space-y-3">
            {[
              { domain: 'app.omnireply.io', issuer: "Let's Encrypt", expiry: 'Mar 15, 2025', status: 'valid' },
              { domain: 'api.omnireply.io', issuer: "Let's Encrypt", expiry: 'Feb 22, 2025', status: 'valid' },
              { domain: 'docs.omnireply.io', issuer: 'DigiCert', expiry: 'Jan 8, 2025', status: 'expiring' },
              { domain: 'status.omnireply.io', issuer: "Let's Encrypt", expiry: 'Jan 5, 2025', status: 'expiring' },
              { domain: 'cdn.omnireply.io', issuer: 'Cloudflare', expiry: 'Jun 12, 2025', status: 'valid' },
            ].map((c) => (
              <div key={c.domain} className="flex items-center justify-between p-3 rounded-xl glass">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    c.status === 'valid' ? 'bg-success-500/10 text-success-500' : 'bg-warning-500/10 text-warning-500'
                  }`}>
                    <Lock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm truncate">{c.domain}</div>
                    <div className="text-xs text-neutral-500">{c.issuer} · expires {c.expiry}</div>
                  </div>
                </div>
                <Badge tone={c.status === 'valid' ? 'success' : 'warning'}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-bold">Threat Log</h3>
            <p className="text-sm text-neutral-500">Recent security events (last 48 hours)</p>
          </div>
          <Badge tone="error">{threats.length} events</Badge>
        </div>
        <DataTable
          columns={[
            { key: 'timestamp', label: 'Timestamp', render: (r) => <span className="font-mono text-xs">{r.timestamp}</span> },
            { key: 'type', label: 'Threat Type', render: (r) => (
              <span className="flex items-center gap-2 font-medium">
                <AlertTriangle className="w-3.5 h-3.5 text-error-500" /> {r.type}
              </span>
            ) },
            { key: 'source', label: 'Source IP', render: (r) => <span className="font-mono text-xs">{r.source}</span> },
            { key: 'severity', label: 'Severity', render: (r) => <Badge tone={severityTone[r.severity]}>{r.severity}</Badge> },
            { key: 'status', label: 'Status', render: (r) => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
          ]}
          data={threats}
        />
      </GlassCard>

      <GlassCard className="p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-display text-lg font-bold">Blocked IP Addresses</h3>
            <p className="text-sm text-neutral-500">IPs blocked by security rules</p>
          </div>
          <Button variant="danger" size="sm">
            <Ban className="w-3.5 h-3.5" /> Block New IP
          </Button>
        </div>
        <DataTable
          columns={[
            { key: 'ip', label: 'IP Address', render: (r) => (
              <span className="flex items-center gap-2 font-mono text-sm">
                <Globe className="w-3.5 h-3.5 text-neutral-400" /> {r.ip}
              </span>
            ) },
            { key: 'reason', label: 'Reason', render: (r) => <span className="font-medium">{r.reason}</span> },
            { key: 'attempts', label: 'Attempts', render: (r) => <span className="font-bold text-error-500">{r.attempts}</span> },
            { key: 'blocked', label: 'Blocked At', render: (r) => <span className="text-neutral-500 text-xs">{r.blocked}</span> },
            { key: 'actions', label: '', render: () => (
              <Button variant="ghost" size="sm">Unblock</Button>
            ) },
          ]}
          data={blockedIPs}
        />
      </GlassCard>
    </AdminPage>
  );
}
