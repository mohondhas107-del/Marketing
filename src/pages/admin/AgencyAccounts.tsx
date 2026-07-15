import { useState } from 'react';
import { Building2, Search, Plus, Users as UsersIcon, Percent, DollarSign, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Progress from '../../components/ui/Progress';

const agencies = [
  { name: 'Pinnacle Digital', domain: 'pinnacledigital.agency', owner: 'Marcus Reed', ownerAvatar: '1681010', subAccounts: 24, plan: 'Enterprise', commission: 25, mrr: 18400, status: 'active' },
  { name: 'BrightWave Media', domain: 'brightwave.media', owner: 'Olivia Brooks', ownerAvatar: '762020', subAccounts: 18, plan: 'Pro', commission: 20, mrr: 9600, status: 'active' },
  { name: 'Apex Growth Co', domain: 'apexgrowth.co', owner: 'Daniel Foster', ownerAvatar: '1239291', subAccounts: 41, plan: 'Enterprise', commission: 30, mrr: 31200, status: 'active' },
  { name: 'Nexus Marketing', domain: 'nexusmktg.com', owner: 'Priya Sharma', ownerAvatar: '568521', subAccounts: 12, plan: 'Pro', commission: 20, mrr: 6400, status: 'trial' },
  { name: 'Stellar Ads', domain: 'stellarads.io', owner: 'Jordan Hayes', ownerAvatar: '845012', subAccounts: 9, plan: 'Starter', commission: 15, mrr: 1800, status: 'active' },
  { name: 'CoreHaus Agency', domain: 'corehaus.agency', owner: 'Elena Vasquez', ownerAvatar: '415829', subAccounts: 33, plan: 'Enterprise', commission: 25, mrr: 24800, status: 'active' },
  { name: 'Velocity Partners', domain: 'velocitypartners.io', owner: 'Chris Bailey', ownerAvatar: '1043471', subAccounts: 7, plan: 'Starter', commission: 15, mrr: 1400, status: 'suspended' },
  { name: 'Quantum Reach', domain: 'quantumreach.com', owner: 'Sophia Lin', ownerAvatar: '614810', subAccounts: 27, plan: 'Pro', commission: 20, mrr: 14400, status: 'active' },
];

const planTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  Enterprise: 'error',
  Pro: 'primary',
  Starter: 'neutral',
};

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  active: 'success',
  trial: 'warning',
  suspended: 'error',
};

export default function AgencyAccounts() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');

  const filtered = agencies.filter((a) => {
    const ms = !search || a.name.toLowerCase().includes(search.toLowerCase()) || a.domain.includes(search.toLowerCase());
    const mp = planFilter === 'all' || a.plan === planFilter;
    return ms && mp;
  });

  return (
    <AdminPage
      title="Agency Accounts"
      subtitle="White-label & agency partner accounts"
      icon={<Building2 className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Onboard Agency
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Agencies" value="248" icon={<Building2 className="w-5 h-5" />} trend={9} color="text-primary-500" />
        <StatCard title="Sub-Accounts" value="3,418" icon={<UsersIcon className="w-5 h-5" />} trend={14} color="text-success-500" />
        <StatCard title="Commission Paid" value="$182K" icon={<DollarSign className="w-5 h-5" />} trend={11} color="text-warning-500" />
        <StatCard title="Avg Commission" value="21%" icon={<Percent className="w-5 h-5" />} color="text-error-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search agencies by name or domain..."
              icon={<Search className="w-4 h-4" />}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Plans' },
              { value: 'Enterprise', label: 'Enterprise' },
              { value: 'Pro', label: 'Pro' },
              { value: 'Starter', label: 'Starter' },
            ]}
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((a) => (
          <GlassCard key={a.name} className="p-5">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.pexels.com/photos/${a.ownerAvatar}/pexels-photo-${a.ownerAvatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={a.owner}
                  className="w-12 h-12 rounded-2xl object-cover"
                />
                <div>
                  <div className="font-display font-bold">{a.name}</div>
                  <div className="text-xs text-neutral-500">{a.domain}</div>
                </div>
              </div>
              <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Badge tone={planTone[a.plan]}>{a.plan}</Badge>
              <Badge tone={statusTone[a.status]}>{a.status}</Badge>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="p-3 rounded-xl glass text-center">
                <UsersIcon className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="font-bold text-sm">{a.subAccounts}</div>
                <div className="text-xs text-neutral-500">Sub-accounts</div>
              </div>
              <div className="p-3 rounded-xl glass text-center">
                <Percent className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="font-bold text-sm">{a.commission}%</div>
                <div className="text-xs text-neutral-500">Commission</div>
              </div>
              <div className="p-3 rounded-xl glass text-center">
                <DollarSign className="w-4 h-4 text-neutral-400 mx-auto mb-1" />
                <div className="font-bold text-sm">${(a.mrr / 1000).toFixed(1)}K</div>
                <div className="text-xs text-neutral-500">MRR</div>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <div className="flex items-center justify-between text-xs text-neutral-500 mb-1.5">
                <span>Sub-account capacity</span>
                <span>{a.subAccounts}/50</span>
              </div>
              <Progress value={a.subAccounts} max={50} color="bg-primary-500" size="sm" />
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
