import { useState } from 'react';
import { MessageCircle, Search, Plus, CheckCircle2, XCircle, AlertCircle, Phone } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Progress from '../../components/ui/Progress';

const accounts = [
  { workspace: 'Acme Corp', phone: '+1 415 555 0192', displayName: 'Acme Support', verified: true, quality: 'high', tier: 'business', messages30d: 24810 },
  { workspace: 'Globex Inc', phone: '+44 20 7946 0823', displayName: 'Globex UK', verified: true, quality: 'high', tier: 'business', messages30d: 14230 },
  { workspace: 'Initech', phone: '+1 415 555 0144', displayName: 'Initech Help', verified: false, quality: 'medium', tier: 'standard', messages30d: 5420 },
  { workspace: 'Umbrella Ltd', phone: '+1 212 555 0148', displayName: 'Umbrella Care', verified: true, quality: 'high', tier: 'business', messages30d: 38120 },
  { workspace: 'Stark Industries', phone: '+1 310 555 0177', displayName: 'Stark Industries', verified: true, quality: 'green', tier: 'business', messages30d: 8904 },
  { workspace: 'Wayne Enterprises', phone: '+1 212 555 0199', displayName: 'Wayne Support', verified: true, quality: 'medium', tier: 'standard', messages30d: 6712 },
  { workspace: 'Soylent Co', phone: '+1 415 555 0123', displayName: 'Soylent', verified: false, quality: 'low', tier: 'standard', messages30d: 980 },
  { workspace: 'Cyberdyne', phone: '+1 408 555 0163', displayName: 'Cyberdyne Systems', verified: true, quality: 'green', tier: 'business', messages30d: 4203 },
];

const qualityTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  green: 'success',
  high: 'success',
  medium: 'warning',
  low: 'error',
};

const tierTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  business: 'error',
  standard: 'neutral',
};

export default function WhatsappAccounts() {
  const [search, setSearch] = useState('');
  const [verifiedFilter, setVerifiedFilter] = useState('all');

  const filtered = accounts.filter((a) => {
    const ms = !search || a.workspace.toLowerCase().includes(search.toLowerCase()) || a.phone.includes(search) || a.displayName.toLowerCase().includes(search.toLowerCase());
    const mv = verifiedFilter === 'all' || (verifiedFilter === 'verified' && a.verified) || (verifiedFilter === 'unverified' && !a.verified);
    return ms && mv;
  });

  return (
    <AdminPage
      title="WhatsApp Accounts"
      subtitle="WhatsApp Business accounts & verification status"
      icon={<MessageCircle className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Add Account
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Accounts" value="6,210" icon={<MessageCircle className="w-5 h-5" />} trend={9} color="text-success-500" />
        <StatCard title="Verified" value="5,842" icon={<CheckCircle2 className="w-5 h-5" />} trend={7} color="text-primary-500" />
        <StatCard title="Unverified" value="368" icon={<AlertCircle className="w-5 h-5" />} trend={-2} color="text-warning-500" />
        <StatCard title="Low Quality" value="94" icon={<XCircle className="w-5 h-5" />} trend={-8} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search by workspace, phone, or display name..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Verification' },
              { value: 'verified', label: 'Verified' },
              { value: 'unverified', label: 'Unverified' },
            ]}
            value={verifiedFilter}
            onChange={(e) => setVerifiedFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((a) => (
          <GlassCard key={a.phone} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-success-500/10 flex items-center justify-center text-success-600 dark:text-success-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold">{a.displayName}</div>
                  <div className="text-xs text-neutral-500 flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {a.phone}
                  </div>
                </div>
              </div>
              {a.verified ? (
                <CheckCircle2 className="w-5 h-5 text-success-500" />
              ) : (
                <AlertCircle className="w-5 h-5 text-warning-500" />
              )}
            </div>

            <div className="text-xs text-neutral-500 mb-3">{a.workspace}</div>

            <div className="flex items-center gap-2 mb-4">
              <Badge tone={a.verified ? 'success' : 'warning'}>{a.verified ? 'Verified' : 'Unverified'}</Badge>
              <Badge tone={qualityTone[a.quality]}>{a.quality} quality</Badge>
              <Badge tone={tierTone[a.tier]}>{a.tier}</Badge>
            </div>

            <div className="pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-1.5">
                <span>Messages (30d)</span>
                <span className="font-semibold text-neutral-700 dark:text-neutral-300">{a.messages30d.toLocaleString()}</span>
              </div>
              <Progress value={a.messages30d} max={40000} color="bg-success-500" size="sm" />
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
