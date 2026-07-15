import { useState } from 'react';
import { TrendingUp, Plus, DollarSign, Users, Target, Trophy, MoreVertical, Calendar, Phone, Mail, GripVertical } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';

interface Lead {
  id: string;
  name: string;
  avatar: string;
  company: string;
  value: number;
  email: string;
  phone: string;
  source: string;
}

const stages = [
  { key: 'new', label: 'New', color: 'text-neutral-500', dot: 'bg-neutral-400', leads: [
    { id: 'l1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'TechFlow Inc.', value: 12000, email: 'sarah@techflow.com', phone: '+1 415 555 0142', source: 'Website' },
    { id: 'l2', name: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Webb Studios', value: 8500, email: 'marcus@webb.co', phone: '+1 212 555 0198', source: 'Referral' },
  ] },
  { key: 'contacted', label: 'Contacted', color: 'text-primary-500', dot: 'bg-primary-400', leads: [
    { id: 'l3', name: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Patel Group', value: 24000, email: 'priya@patelgroup.com', phone: '+44 20 7946 0958', source: 'LinkedIn' },
    { id: 'l4', name: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Rivera & Co', value: 15000, email: 'tomas@rivera.co', phone: '+34 600 123 456', source: 'Cold Call' },
  ] },
  { key: 'qualified', label: 'Qualified', color: 'text-warning-500', dot: 'bg-warning-400', leads: [
    { id: 'l5', name: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Tanaka Tech', value: 48000, email: 'yuki@tanakatech.jp', phone: '+81 90 1234 5678', source: 'Webinar' },
  ] },
  { key: 'proposal', label: 'Proposal', color: 'text-accent-500', dot: 'bg-accent-400', leads: [
    { id: 'l6', name: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Brooks Agency', value: 32000, email: 'olivia@brooks.agency', phone: '+1 310 555 0177', source: 'Inbound' },
    { id: 'l7', name: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Kim Ventures', value: 27500, email: 'david@kimvent.com', phone: '+82 10 1234 5678', source: 'Event' },
  ] },
  { key: 'won', label: 'Won', color: 'text-success-500', dot: 'bg-success-400', leads: [
    { id: 'l8', name: 'Emma Wilson', avatar: 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Wilson Ltd', value: 56000, email: 'emma@wilsonltd.com', phone: '+61 412 345 678', source: 'Referral' },
    { id: 'l9', name: 'Liam Murphy', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', company: 'Murphy Labs', value: 38000, email: 'liam@murphylabs.ie', phone: '+353 87 123 4567', source: 'Website' },
  ] },
];

type LeadData = Omit<Lead, 'id'> & { id: string };

export default function CRM() {
  const allLeads = stages.flatMap((s) => s.leads) as LeadData[];
  const totalValue = allLeads.reduce((sum, l) => sum + l.value, 0);
  const wonValue = stages.find((s) => s.key === 'won')!.leads.reduce((sum, l) => sum + l.value, 0);
  const wonCount = stages.find((s) => s.key === 'won')!.leads.length;

  return (
    <DashboardPage
      title="CRM Pipeline"
      subtitle="Track and manage your sales opportunities"
      icon={<TrendingUp className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Add Lead</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Pipeline" value={`$${(totalValue / 1000).toFixed(0)}K`} icon={<DollarSign className="w-5 h-5" />} color="text-primary-500" trend={8.2} trendLabel="vs last month" />
        <StatCard title="Active Leads" value={allLeads.length} icon={<Users className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Won This Month" value={wonCount} icon={<Trophy className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Win Rate" value="34%" icon={<Target className="w-5 h-5" />} color="text-primary-500" trend={5.1} />
      </div>

      {/* Kanban board */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stages.map((stage) => {
          const stageValue = stage.leads.reduce((sum, l) => sum + l.value, 0);
          return (
            <div key={stage.key} className="flex flex-col gap-3">
              <div className="glass rounded-2xl p-3">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${stage.dot}`} />
                    <span className="font-semibold text-sm">{stage.label}</span>
                  </div>
                  <span className="text-xs text-neutral-400 font-bold">{stage.leads.length}</span>
                </div>
                <div className={`text-xs ${stage.color} font-semibold`}>${(stageValue / 1000).toFixed(1)}K</div>
              </div>

              {stage.leads.map((lead) => (
                <GlassCard key={lead.id} className="p-4 cursor-grab active:cursor-grabbing">
                  <div className="flex items-start gap-2 mb-3">
                    <GripVertical className="w-4 h-4 text-neutral-300 mt-0.5 flex-shrink-0" />
                    <Avatar src={lead.avatar} alt={lead.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{lead.name}</div>
                      <div className="text-xs text-neutral-500 truncate">{lead.company}</div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-base text-primary-600 dark:text-primary-400">${(lead.value / 1000).toFixed(1)}K</span>
                    <Badge tone="neutral">{lead.source}</Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <button className="flex items-center gap-1 hover:text-primary-500 transition-colors"><Mail className="w-3.5 h-3.5" /></button>
                    <button className="flex items-center gap-1 hover:text-primary-500 transition-colors"><Phone className="w-3.5 h-3.5" /></button>
                    <button className="flex items-center gap-1 hover:text-primary-500 transition-colors"><Calendar className="w-3.5 h-3.5" /></button>
                    <button className="ml-auto hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"><MoreVertical className="w-3.5 h-3.5" /></button>
                  </div>
                </GlassCard>
              ))}

              <button className="glass rounded-2xl py-3 flex items-center justify-center gap-1.5 text-sm text-neutral-400 hover:text-primary-500 hover:border-primary-500/30 transition-all border border-dashed border-neutral-200/40 dark:border-neutral-800/40">
                <Plus className="w-4 h-4" /> Add Lead
              </button>
            </div>
          );
        })}
      </div>

      <GlassCard hover={false} className="p-6 mt-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-lg">Closed Won This Month</h3>
            <p className="text-sm text-neutral-500">${wonValue.toLocaleString()} in revenue from {wonCount} deals</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stages.find((s) => s.key === 'won')!.leads.map((lead) => (
            <div key={lead.id} className="flex items-center gap-3 p-3 rounded-xl bg-success-500/5 border border-success-500/20">
              <Avatar src={lead.avatar} alt={lead.name} size="sm" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{lead.name}</div>
                <div className="text-xs text-neutral-500 truncate">{lead.company}</div>
              </div>
              <span className="font-bold text-success-600 dark:text-success-400">${(lead.value / 1000).toFixed(0)}K</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </DashboardPage>
  );
}
