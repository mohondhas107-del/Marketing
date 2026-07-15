import { useState } from 'react';
import { Building2, Search, Plus, Users, DollarSign, Calendar, MoreVertical } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';

const tenants = [
  { name: 'Acme Corp', domain: 'acme.com', plan: 'Enterprise', users: 142, mrr: 12000, status: 'active', created: 'Jan 12, 2023', logo: '614810' },
  { name: 'Globex Inc', domain: 'globex.com', plan: 'Pro', users: 48, mrr: 4800, status: 'active', created: 'Mar 3, 2023', logo: '220453' },
  { name: 'Initech', domain: 'initech.com', plan: 'Pro', users: 32, mrr: 4800, status: 'active', created: 'Apr 18, 2023', logo: '415829' },
  { name: 'Umbrella Ltd', domain: 'umbrella.com', plan: 'Enterprise', users: 210, mrr: 12000, status: 'active', created: 'Feb 22, 2023', logo: '1043471' },
  { name: 'Stark Industries', domain: 'stark.com', plan: 'Enterprise', users: 178, mrr: 12000, status: 'trial', created: 'Nov 1, 2024', logo: '733872' },
  { name: 'Wayne Enterprises', domain: 'wayne.com', plan: 'Pro', users: 64, mrr: 4800, status: 'active', created: 'Jun 14, 2023', logo: '1681010' },
  { name: 'Soylent Co', domain: 'soylent.com', plan: 'Starter', users: 8, mrr: 1200, status: 'active', created: 'Aug 5, 2024', logo: '762020' },
  { name: 'Cyberdyne', domain: 'cyberdyne.com', plan: 'Pro', users: 28, mrr: 4800, status: 'suspended', created: 'Jul 20, 2023', logo: '1239291' },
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

export default function Tenants() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');

  const filtered = tenants.filter((t) => {
    const ms = !search || t.name.toLowerCase().includes(search.toLowerCase()) || t.domain.includes(search.toLowerCase());
    const mp = planFilter === 'all' || t.plan === planFilter;
    return ms && mp;
  });

  return (
    <AdminPage
      title="Tenants"
      subtitle="Manage all organizations on the platform"
      icon={<Building2 className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Add Tenant
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Tenants" value="1,284" icon={<Building2 className="w-5 h-5" />} trend={12} color="text-primary-500" />
        <StatCard title="Active Tenants" value="1,198" icon={<Building2 className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="Total MRR" value="$4.2M" icon={<DollarSign className="w-5 h-5" />} trend={15} color="text-success-500" />
        <StatCard title="Trials" value="86" icon={<Building2 className="w-5 h-5" />} trend={22} color="text-warning-500" />
      </div>

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Search tenants by name or domain..."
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {filtered.map((t) => (
          <GlassCard key={t.name} className="p-5 group">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <img
                  src={`https://images.pexels.com/photos/${t.logo}/pexels-photo-${t.logo}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={t.name}
                  className="w-12 h-12 rounded-2xl object-cover"
                />
                <div>
                  <div className="font-display font-bold">{t.name}</div>
                  <div className="text-xs text-neutral-500">{t.domain}</div>
                </div>
              </div>
              <button className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <Badge tone={planTone[t.plan]}>{t.plan}</Badge>
              <Badge tone={statusTone[t.status]}>{t.status}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded-xl glass">
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1">
                  <Users className="w-3.5 h-3.5" /> Users
                </div>
                <div className="font-bold">{t.users}</div>
              </div>
              <div className="p-3 rounded-xl glass">
                <div className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1">
                  <DollarSign className="w-3.5 h-3.5" /> MRR
                </div>
                <div className="font-bold">${t.mrr.toLocaleString()}</div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-neutral-500 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <Calendar className="w-3.5 h-3.5" />
              Created {t.created}
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
