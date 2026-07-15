import { useState } from 'react';
import {
  UserCog, User, Shield, Sliders, Mail, Phone, Globe, Moon, Sun, Bell,
  Lock, Smartphone, Save, Upload, Check, Monitor, LogOut,
} from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Tabs from '../../components/ui/Tabs';
import Avatar from '../../components/ui/Avatar';

export default function AccountSettings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [twoFA, setTwoFA] = useState(true);
  const [smsAuth, setSmsAuth] = useState(false);
  const [notifPrefs, setNotifPrefs] = useState({
    email: true, push: true, desktop: false, mentions: true, weekly: false,
  });
  const [theme, setTheme] = useState('light');
  const [compact, setCompact] = useState(false);

  return (
    <DashboardPage
      title="Account Settings"
      subtitle="Manage your personal account and preferences"
      icon={<UserCog className="w-5 h-5" />}
    >
      <div className="mb-6">
        <Tabs
          tabs={[
            { label: 'Profile', value: 'profile', icon: <User className="w-4 h-4" /> },
            { label: 'Security', value: 'security', icon: <Shield className="w-4 h-4" /> },
            { label: 'Preferences', value: 'preferences', icon: <Sliders className="w-4 h-4" /> },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {/* Profile */}
      {activeTab === 'profile' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-5">Profile Photo</h3>
            <div className="flex flex-col items-center">
              <Avatar
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop"
                alt="Sarah Chen"
                size="xl"
                className="mb-4"
              />
              <Button variant="secondary" size="sm" className="w-full"><Upload className="w-3.5 h-3.5" /> Upload Photo</Button>
              <p className="text-xs text-neutral-400 mt-3">JPG, PNG or GIF. Max 5MB.</p>
            </div>
            <div className="mt-6 pt-6 border-t border-neutral-200/40 dark:border-neutral-800/40 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Member since</span>
                <span className="font-semibold">Jan 2024</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Plan</span>
                <Badge tone="primary">Growth</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500">Role</span>
                <Badge tone="warning">Admin</Badge>
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="lg:col-span-2 p-6">
            <h3 className="font-semibold text-lg mb-5">Personal Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="First Name" defaultValue="Sarah" icon={<User className="w-4 h-4" />} />
              <Input label="Last Name" defaultValue="Chen" icon={<User className="w-4 h-4" />} />
              <Input label="Email" defaultValue="sarah@omnireply.ai" icon={<Mail className="w-4 h-4" />} />
              <Input label="Phone" defaultValue="+1 (415) 555-0142" icon={<Phone className="w-4 h-4" />} />
              <Input label="Job Title" defaultValue="Head of Customer Success" />
              <Input label="Department" defaultValue="Customer Experience" />
              <Textarea
                label="Bio"
                rows={3}
                defaultValue="Passionate about delivering exceptional customer experiences through AI-powered conversations."
                className="sm:col-span-2"
              />
            </div>
            <div className="flex justify-end mt-5">
              <Button><Save className="w-4 h-4" /> Save Profile</Button>
            </div>
          </GlassCard>
        </div>
      )}

      {/* Security */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Lock className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Change Password</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Current Password" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
              <div />
              <Input label="New Password" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
              <Input label="Confirm Password" type="password" placeholder="••••••••" icon={<Lock className="w-4 h-4" />} />
            </div>
            <div className="mt-4 p-3 rounded-xl bg-primary-500/5 border border-primary-500/20 text-xs text-neutral-500">
              <Check className="w-3.5 h-3.5 inline text-success-500 mr-1" />
              Password must be at least 8 characters with 1 uppercase, 1 number, and 1 special character.
            </div>
            <div className="flex justify-end mt-5">
              <Button><Lock className="w-4 h-4" /> Update Password</Button>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Shield className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Two-Factor Authentication</h3>
              {twoFA && <Badge tone="success"><Check className="w-3 h-3" /> Enabled</Badge>}
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">Authenticator App</div>
                    <div className="text-xs text-neutral-500">Google Authenticator, Authy, or similar</div>
                  </div>
                </div>
                <Toggle checked={twoFA} onChange={setTwoFA} size="sm" />
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">SMS Authentication</div>
                    <div className="text-xs text-neutral-500">Receive codes via text message</div>
                  </div>
                </div>
                <Toggle checked={smsAuth} onChange={setSmsAuth} size="sm" />
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-4">Active Sessions</h3>
            <div className="space-y-3">
              {[
                { device: 'MacBook Pro · Chrome', location: 'San Francisco, CA', current: true, time: 'Active now', icon: Monitor },
                { device: 'iPhone 15 · Safari', location: 'San Francisco, CA', current: false, time: '2 hours ago', icon: Smartphone },
                { device: 'iPad Air · Safari', location: 'New York, NY', current: false, time: '3 days ago', icon: Monitor },
              ].map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-neutral-400" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-sm">{s.device}</span>
                          {s.current && <Badge tone="success">Current</Badge>}
                        </div>
                        <div className="text-xs text-neutral-500">{s.location} · {s.time}</div>
                      </div>
                    </div>
                    {!s.current && <Button variant="ghost" size="sm" className="!text-error-500"><LogOut className="w-3.5 h-3.5" /> Revoke</Button>}
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      )}

      {/* Preferences */}
      {activeTab === 'preferences' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Globe className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Language & Region</h3>
            </div>
            <div className="space-y-5">
              <Select label="Language" options={[
                { value: 'en', label: 'English (US)' },
                { value: 'es', label: 'Spanish (Español)' },
                { value: 'fr', label: 'French (Français)' },
                { value: 'de', label: 'German (Deutsch)' },
                { value: 'ja', label: 'Japanese (日本語)' },
                { value: 'pt', label: 'Portuguese (Português)' },
              ]} />
              <Select label="Timezone" options={[
                { value: 'pst', label: '(PST) Pacific Time — Los Angeles' },
                { value: 'est', label: '(EST) Eastern Time — New York' },
                { value: 'gmt', label: '(GMT) Greenwich — London' },
                { value: 'cet', label: '(CET) Central European — Paris' },
                { value: 'jst', label: '(JST) Japan Standard — Tokyo' },
              ]} />
              <Select label="Date Format" options={[
                { value: 'mdy', label: '07/15/2024 (MM/DD/YYYY)' },
                { value: 'dmy', label: '15/07/2024 (DD/MM/YYYY)' },
                { value: 'ymd', label: '2024-07-15 (YYYY-MM-DD)' },
              ]} />
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6">
            <div className="flex items-center gap-2 mb-5">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-primary-500" /> : <Sun className="w-5 h-5 text-primary-500" />}
              <h3 className="font-semibold text-lg">Appearance</h3>
            </div>
            <div className="space-y-4">
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300">Theme</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: 'light', icon: Sun, label: 'Light' },
                  { value: 'dark', icon: Moon, label: 'Dark' },
                  { value: 'system', icon: Monitor, label: 'System' },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.value}
                      onClick={() => setTheme(t.value)}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                        theme === t.value ? 'border-primary-500 bg-primary-500/10' : 'border-neutral-200/40 dark:border-neutral-800/40 glass'
                      }`}
                    >
                      <Icon className={`w-6 h-6 ${theme === t.value ? 'text-primary-500' : 'text-neutral-400'}`} />
                      <span className="text-xs font-semibold">{t.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30 mt-4">
                <div>
                  <div className="font-semibold text-sm">Compact Mode</div>
                  <div className="text-xs text-neutral-500">Reduce spacing for denser view</div>
                </div>
                <Toggle checked={compact} onChange={setCompact} size="sm" />
              </div>
            </div>
          </GlassCard>

          <GlassCard hover={false} className="p-6 lg:col-span-2">
            <div className="flex items-center gap-2 mb-5">
              <Bell className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-lg">Notification Preferences</h3>
            </div>
            <div className="space-y-3">
              {[
                { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                { key: 'push', label: 'Push Notifications', desc: 'Get push notifications on your devices' },
                { key: 'desktop', label: 'Desktop Notifications', desc: 'Browser notifications when active' },
                { key: 'mentions', label: 'Mention Alerts', desc: 'When someone mentions you in a conversation' },
                { key: 'weekly', label: 'Weekly Summary', desc: 'A weekly digest of your activity' },
              ].map((pref) => (
                <div key={pref.key} className="flex items-center justify-between p-4 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                  <div>
                    <div className="font-semibold text-sm">{pref.label}</div>
                    <div className="text-xs text-neutral-500">{pref.desc}</div>
                  </div>
                  <Toggle
                    checked={notifPrefs[pref.key as keyof typeof notifPrefs]}
                    onChange={(v) => setNotifPrefs({ ...notifPrefs, [pref.key]: v })}
                    size="sm"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-5">
              <Button><Save className="w-4 h-4" /> Save Preferences</Button>
            </div>
          </GlassCard>
        </div>
      )}
    </DashboardPage>
  );
}
