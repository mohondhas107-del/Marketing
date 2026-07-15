import { useState } from 'react';
import { UserCog, Plus, Shield, Check, X } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const permissions = [
  'tenants.view', 'tenants.edit', 'tenants.delete',
  'users.view', 'users.edit', 'users.delete',
  'billing.view', 'billing.edit',
  'analytics.view', 'ai.manage', 'settings.edit',
  'apikeys.manage', 'webhooks.manage', 'audit.view',
];

const roles = [
  {
    name: 'Super Admin',
    description: 'Full platform access with all permissions',
    users: 3,
    color: 'error',
    permissions: permissions.reduce((acc, p) => ({ ...acc, [p]: true }), {}),
  },
  {
    name: 'Admin',
    description: 'Manage tenants, users, and billing',
    users: 12,
    color: 'primary',
    permissions: {
      'tenants.view': true, 'tenants.edit': true, 'tenants.delete': false,
      'users.view': true, 'users.edit': true, 'users.delete': true,
      'billing.view': true, 'billing.edit': true,
      'analytics.view': true, 'ai.manage': false, 'settings.edit': true,
      'apikeys.manage': true, 'webhooks.manage': true, 'audit.view': true,
    },
  },
  {
    name: 'Manager',
    description: 'Manage users and view analytics',
    users: 48,
    color: 'success',
    permissions: {
      'tenants.view': true, 'tenants.edit': false, 'tenants.delete': false,
      'users.view': true, 'users.edit': true, 'users.delete': false,
      'billing.view': true, 'billing.edit': false,
      'analytics.view': true, 'ai.manage': false, 'settings.edit': false,
      'apikeys.manage': false, 'webhooks.manage': false, 'audit.view': true,
    },
  },
  {
    name: 'Agent',
    description: 'Handle conversations and view basic data',
    users: 284,
    color: 'warning',
    permissions: {
      'tenants.view': false, 'tenants.edit': false, 'tenants.delete': false,
      'users.view': true, 'users.edit': false, 'users.delete': false,
      'billing.view': false, 'billing.edit': false,
      'analytics.view': true, 'ai.manage': false, 'settings.edit': false,
      'apikeys.manage': false, 'webhooks.manage': false, 'audit.view': false,
    },
  },
];

const colorTone: Record<string, 'error' | 'primary' | 'success' | 'warning'> = {
  error: 'error',
  primary: 'primary',
  success: 'success',
  warning: 'warning',
};

export default function Roles() {
  const [selected, setSelected] = useState(0);
  const role = roles[selected];

  return (
    <AdminPage
      title="Roles & Permissions"
      subtitle="Manage access control across the platform"
      icon={<UserCog className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Plus className="w-4 h-4" /> Create Role
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Roles" value="4" icon={<UserCog className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Total Users" value="347" icon={<UserCog className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Permissions" value={String(permissions.length)} icon={<Shield className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Custom Roles" value="1" icon={<UserCog className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <GlassCard className="p-4">
          <h3 className="font-display font-bold mb-4 px-2">Roles</h3>
          <div className="space-y-2">
            {roles.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setSelected(i)}
                className={`w-full text-left p-4 rounded-2xl transition-all ${
                  selected === i ? 'glass border-2 border-primary-500/50' : 'hover:bg-primary-500/5'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center bg-${r.color}-500/10 text-${r.color}-500`}>
                      <Shield className="w-4 h-4" />
                    </div>
                    <span className="font-semibold">{r.name}</span>
                  </div>
                  <Badge tone={colorTone[r.color]}>{r.users}</Badge>
                </div>
                <p className="text-xs text-neutral-500 ml-10">{r.description}</p>
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-display text-lg font-bold">{role.name} — Permissions</h3>
              <p className="text-sm text-neutral-500">{role.description}</p>
            </div>
            <Button variant="secondary" size="sm">Edit Role</Button>
          </div>

          <div className="space-y-1 max-h-[480px] overflow-y-auto pr-2">
            {Object.entries(role.permissions).map(([perm, enabled]) => {
              const category = perm.split('.')[0];
              return (
                <div key={perm} className="flex items-center justify-between p-3 rounded-xl hover:bg-primary-500/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono uppercase text-neutral-400 w-16">{category}</span>
                    <code className="text-sm">{perm}</code>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={enabled} className="sr-only peer" />
                    <div className="w-10 h-5 bg-neutral-200 dark:bg-neutral-700 rounded-full peer-checked:bg-success-500 transition-colors" />
                    <div className="absolute left-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5" />
                  </label>
                </div>
              );
            })}
          </div>

          <div className="mt-5 pt-5 border-t border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 text-success-500">
                <Check className="w-4 h-4" /> {Object.values(role.permissions).filter(Boolean).length} granted
              </span>
              <span className="flex items-center gap-1.5 text-neutral-400">
                <X className="w-4 h-4" /> {Object.values(role.permissions).filter((v) => !v).length} denied
              </span>
            </div>
            <Button variant="primary" size="sm">Save Changes</Button>
          </div>
        </GlassCard>
      </div>
    </AdminPage>
  );
}
