import { useState } from 'react';
import { Users, Plus, Mail, Trash2, MoreVertical, Shield, Crown, User, Eye, X, Send, Clock } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Avatar from '../../components/ui/Avatar';

interface Member {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: 'admin' | 'manager' | 'agent' | 'viewer';
  status: 'active' | 'invited' | 'suspended';
  lastActive: string;
}

const initialMembers: Member[] = [
  { id: 'tm1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'sarah@omnireply.ai', role: 'admin', status: 'active', lastActive: 'Active now' },
  { id: 'tm2', name: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'marcus@omnireply.ai', role: 'manager', status: 'active', lastActive: '5 min ago' },
  { id: 'tm3', name: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'priya@omnireply.ai', role: 'agent', status: 'active', lastActive: '1 hour ago' },
  { id: 'tm4', name: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'tomas@omnireply.ai', role: 'agent', status: 'active', lastActive: '2 hours ago' },
  { id: 'tm5', name: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'yuki@omnireply.ai', role: 'agent', status: 'invited', lastActive: 'Pending' },
  { id: 'tm6', name: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'olivia@omnireply.ai', role: 'viewer', status: 'active', lastActive: '3 hours ago' },
  { id: 'tm7', name: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'david@omnireply.ai', role: 'manager', status: 'active', lastActive: '1 day ago' },
];

const roleConfig = {
  admin: { icon: Crown, color: 'text-warning-500', bg: 'bg-warning-500/10', tone: 'warning' as const, label: 'Admin' },
  manager: { icon: Shield, color: 'text-primary-500', bg: 'bg-primary-500/10', tone: 'primary' as const, label: 'Manager' },
  agent: { icon: User, color: 'text-success-500', bg: 'bg-success-500/10', tone: 'success' as const, label: 'Agent' },
  viewer: { icon: Eye, color: 'text-neutral-500', bg: 'bg-neutral-500/10', tone: 'neutral' as const, label: 'Viewer' },
};

const statusTone = { active: 'success' as const, invited: 'warning' as const, suspended: 'error' as const };

export default function Team() {
  const [members, setMembers] = useState(initialMembers);
  const [showInvite, setShowInvite] = useState(false);

  const admins = members.filter((m) => m.role === 'admin').length;
  const active = members.filter((m) => m.status === 'active').length;

  return (
    <DashboardPage
      title="Team"
      subtitle="Manage team members and their permissions"
      icon={<Users className="w-5 h-5" />}
      action={<Button onClick={() => setShowInvite(!showInvite)}><Plus className="w-4 h-4" /> Invite Member</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Total Members" value={members.length} icon={<Users className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Active Now" value={active} icon={<Clock className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Administrators" value={admins} icon={<Crown className="w-5 h-5" />} color="text-warning-500" />
      </div>

      {showInvite && (
        <GlassCard hover={false} className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-lg">Invite Team Member</h3>
            <button onClick={() => setShowInvite(false)} className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Full Name" placeholder="John Doe" />
            <Input label="Email Address" placeholder="john@omnireply.ai" icon={<Mail className="w-4 h-4" />} />
            <Select label="Role" options={[
              { value: 'admin', label: 'Admin — Full access' },
              { value: 'manager', label: 'Manager — Manage agents & settings' },
              { value: 'agent', label: 'Agent — Handle conversations' },
              { value: 'viewer', label: 'Viewer — Read-only access' },
            ]} />
            <div className="flex items-end">
              <Button className="w-full"><Send className="w-4 h-4" /> Send Invite</Button>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="space-y-3">
        {members.map((member) => {
          const role = roleConfig[member.role];
          const RoleIcon = role.icon;
          return (
            <GlassCard key={member.id} className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <Avatar src={member.avatar} alt={member.name} size="lg" />
                  {member.status === 'active' && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-success-500 ring-2 ring-white dark:ring-neutral-900" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-semibold text-sm">{member.name}</span>
                    <Badge tone={statusTone[member.status]}>{member.status}</Badge>
                  </div>
                  <div className="text-xs text-neutral-500 flex items-center gap-1 mb-1">
                    <Mail className="w-3 h-3" /> {member.email}
                  </div>
                  <div className="text-xs text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {member.lastActive}
                  </div>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl ${role.bg} ${role.color}`}>
                  <RoleIcon className="w-4 h-4" />
                  <span className="text-xs font-semibold">{role.label}</span>
                </div>
                <Select
                  options={[
                    { value: 'admin', label: 'Admin' },
                    { value: 'manager', label: 'Manager' },
                    { value: 'agent', label: 'Agent' },
                    { value: 'viewer', label: 'Viewer' },
                  ]}
                  className="!w-32"
                  value={member.role}
                />
                <div className="flex gap-1 flex-shrink-0">
                  <button className="w-9 h-9 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                  <button
                    className="w-9 h-9 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"
                    onClick={() => setMembers(members.filter((m) => m.id !== member.id))}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
