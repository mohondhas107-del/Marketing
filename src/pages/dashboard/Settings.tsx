import { Settings as SettingsIcon, User, Bell, Users, Shield, Building2, Save, Plus, Trash2, Mail, ShieldCheck, Smartphone } from 'lucide-react';
import { useState } from 'react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  email: string;
  role: string;
  status: 'active' | 'invited';
}

const teamMembers: TeamMember[] = [
  { id: 'tm1', name: 'Alex Morgan', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'alex@omnireply.ai', role: 'Admin', status: 'active' },
  { id: 'tm2', name: 'Jordan Lee', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'jordan@omnireply.ai', role: 'Manager', status: 'active' },
  { id: 'tm3', name: 'Sam Taylor', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'sam@omnireply.ai', role: 'Agent', status: 'active' },
  { id: 'tm4', name: 'Casey Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'casey@omnireply.ai', role: 'Agent', status: 'invited' },
  { id: 'tm5', name: 'Riley Quinn', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', email: 'riley@omnireply.ai', role: 'Viewer', status: 'active' },
];

const tabs = [
  { key: 'general', label: 'General', icon: Building2 },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'team', label: 'Team', icon: Users },
  { key: 'security', label: 'Security', icon: Shield },
];

export default function Settings() {
  const [activeTab, setActiveTab] = useState('general');

  return (
    <DashboardPage
      title="Settings"
      subtitle="Manage your account and preferences"
      icon={<SettingsIcon className="w-5 h-5" />}
    >
      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.key}
              onClick={() => setActiveTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${activeTab === t.key ? 'bg-primary-600 text-white shadow-glow' : 'glass hover:scale-105'}`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* General */}
      {activeTab === 'general' && (
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-lg">Company Information</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Input label="Company Name" defaultValue="OmniReply Store" />
            <Input label="Website" defaultValue="https://omnireply.ai" />
            <Input label="Contact Email" defaultValue="support@omnireply.ai" />
            <Input label="Phone Number" defaultValue="+1 (415) 555-0142" />
            <Select
              label="Industry"
              options={[
                { value: 'ecommerce', label: 'E-Commerce' },
                { value: 'saas', label: 'SaaS' },
                { value: 'retail', label: 'Retail' },
                { value: 'services', label: 'Services' },
              ]}
            />
            <Select
              label="Timezone"
              options={[
                { value: 'pst', label: 'Pacific (PST)' },
                { value: 'est', label: 'Eastern (EST)' },
                { value: 'gmt', label: 'Greenwich (GMT)' },
                { value: 'cet', label: 'Central European (CET)' },
              ]}
            />
            <Input label="Address" defaultValue="123 Market St, San Francisco, CA" className="sm:col-span-2" />
          </div>
          <div className="flex justify-end mt-6">
            <Button><Save className="w-4 h-4" /> Save Changes</Button>
          </div>
        </GlassCard>
      )}

      {/* Notifications */}
      {activeTab === 'notifications' && (
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-lg">Notification Preferences</h3>
          </div>
          <div className="space-y-4">
            {[
              { label: 'New conversation assigned', desc: 'Get notified when a conversation is assigned to you', on: true },
              { label: 'AI escalation alerts', desc: 'Receive alerts when AI escalates to human', on: true },
              { label: 'Daily summary email', desc: 'A daily digest of your activity', on: true },
              { label: 'Broadcast completion', desc: 'Notify when a broadcast finishes sending', on: false },
              { label: 'Low stock warnings', desc: 'Alert when products are running low', on: true },
              { label: 'Weekly performance report', desc: 'Weekly analytics summary', on: false },
            ].map((n) => (
              <div key={n.label} className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div>
                  <div className="font-semibold text-sm">{n.label}</div>
                  <div className="text-xs text-neutral-500">{n.desc}</div>
                </div>
                <button className={`relative w-11 h-6 rounded-full transition-colors ${n.on ? 'bg-primary-500' : 'bg-neutral-300 dark:bg-neutral-700'}`}>
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${n.on ? 'right-0.5' : 'left-0.5'}`} />
                </button>
              </div>
            ))}
          </div>
          <div className="flex justify-end mt-6">
            <Button><Save className="w-4 h-4" /> Save Preferences</Button>
          </div>
        </GlassCard>
      )}

      {/* Team */}
      {activeTab === 'team' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Team Members</h3>
              <Badge tone="primary">{teamMembers.length} members</Badge>
            </div>
            <Button><Plus className="w-4 h-4" /> Invite Member</Button>
          </div>
          <div className="space-y-3">
            {teamMembers.map((m) => (
              <GlassCard key={m.id} className="p-4">
                <div className="flex items-center gap-4">
                  <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{m.name}</span>
                      <Badge tone={m.status === 'active' ? 'success' : 'warning'}>{m.status}</Badge>
                    </div>
                    <div className="text-xs text-neutral-500 flex items-center gap-1">
                      <Mail className="w-3 h-3" /> {m.email}
                    </div>
                  </div>
                  <Select
                    options={[
                      { value: 'admin', label: 'Admin' },
                      { value: 'manager', label: 'Manager' },
                      { value: 'agent', label: 'Agent' },
                      { value: 'viewer', label: 'Viewer' },
                    ]}
                    className="!w-32"
                  />
                  <button className="text-neutral-400 hover:text-error-500 transition-colors p-2"><Trash2 className="w-4 h-4" /></button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {/* Security */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Password</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Current Password" type="password" placeholder="••••••••" />
              <div />
              <Input label="New Password" type="password" placeholder="••••••••" />
              <Input label="Confirm Password" type="password" placeholder="••••••••" />
            </div>
            <div className="flex justify-end mt-6">
              <Button><Save className="w-4 h-4" /> Update Password</Button>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <ShieldCheck className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Two-Factor Authentication</h3>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">Authenticator App</div>
                  <div className="text-xs text-neutral-500">Use Google Authenticator or similar</div>
                </div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30 mt-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm">SMS Authentication</div>
                  <div className="text-xs text-neutral-500">Receive codes via text message</div>
                </div>
              </div>
              <button className="relative w-11 h-6 rounded-full bg-neutral-300 dark:bg-neutral-700 transition-colors">
                <span className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-4">Active Sessions</h3>
            <div className="space-y-3">
              {[
                { device: 'MacBook Pro · Chrome', location: 'San Francisco, CA', current: true, time: 'Active now' },
                { device: 'iPhone 15 · Safari', location: 'San Francisco, CA', current: false, time: '2 hours ago' },
                { device: 'iPad Air · Safari', location: 'New York, NY', current: false, time: '3 days ago' },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-neutral-400" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{s.device}</span>
                        {s.current && <Badge tone="success">Current</Badge>}
                      </div>
                      <div className="text-xs text-neutral-500">{s.location} · {s.time}</div>
                    </div>
                  </div>
                  {!s.current && <Button variant="ghost" size="sm" className="!text-error-500">Revoke</Button>}
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </DashboardPage>
  );
}
