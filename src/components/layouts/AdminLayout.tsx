import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Shield, Menu, X, Bell, Search, Moon, Sun, LogOut, ChevronDown,
  LayoutDashboard, Users, Building2, CreditCard, BarChart3, Settings,
  Bot, Server, Key, Database, GitBranch, Webhook, FileText, Receipt,
  AlertTriangle, Activity, Cpu, Cloud, Layers, Headphones, Megaphone,
  UserCog, BookOpen, Star, Gift, Tag, Workflow, Boxes, Globe,
  type LucideIcon,
} from 'lucide-react';

interface NavItem { label: string; to: string; icon: LucideIcon; badge?: string; }
interface NavGroup { label: string; items: NavItem[]; }

const navGroups: NavGroup[] = [
  {
    label: 'Administration',
    items: [
      { label: 'Admin Dashboard', to: '/admin', icon: LayoutDashboard },
      { label: 'System Analytics', to: '/admin/analytics', icon: BarChart3 },
      { label: 'System Health', to: '/admin/health', icon: Activity },
      { label: 'Audit Logs', to: '/admin/audit-logs', icon: FileText },
    ],
  },
  {
    label: 'User & Tenant Management',
    items: [
      { label: 'All Users', to: '/admin/users', icon: Users },
      { label: 'Tenants', to: '/admin/tenants', icon: Building2 },
      { label: 'Roles & Permissions', to: '/admin/roles', icon: UserCog },
      { label: 'API Keys', to: '/admin/api-keys', icon: Key },
    ],
  },
  {
    label: 'Billing & Revenue',
    items: [
      { label: 'Subscriptions', to: '/admin/subscriptions', icon: CreditCard },
      { label: 'Invoices', to: '/admin/invoices', icon: Receipt },
      { label: 'Revenue Reports', to: '/admin/revenue', icon: BarChart3 },
      { label: 'Coupons', to: '/admin/coupons', icon: Gift },
    ],
  },
  {
    label: 'AI & Infrastructure',
    items: [
      { label: 'AI Models', to: '/admin/ai-models', icon: Bot },
      { label: 'Training Data', to: '/admin/training-data', icon: Database },
      { label: 'Servers', to: '/admin/servers', icon: Server },
      { label: 'Integrations', to: '/admin/integrations', icon: GitBranch },
      { label: 'Webhooks', to: '/admin/webhooks', icon: Webhook },
      { label: 'Feature Flags', to: '/admin/feature-flags', icon: Layers },
    ],
  },
  {
    label: 'Operations',
    items: [
      { label: 'Support Tickets', to: '/admin/tickets', icon: Headphones, badge: '8' },
      { label: 'Announcements', to: '/admin/announcements', icon: Megaphone },
      { label: 'Incidents', to: '/admin/incidents', icon: AlertTriangle },
      { label: 'Maintenance', to: '/admin/maintenance', icon: Cpu },
    ],
  },
  {
    label: 'Content & System',
    items: [
      { label: 'Content Pages', to: '/admin/content', icon: BookOpen },
      { label: 'System Settings', to: '/admin/settings', icon: Settings },
      { label: 'Backups', to: '/admin/backups', icon: Cloud },
      { label: 'Security Center', to: '/admin/security', icon: Shield },
    ],
  },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const location = useLocation();

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const isActive = (to: string) => location.pathname === to;

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 z-50 h-screen w-72 glass-strong border-r border-neutral-200/30 dark:border-neutral-800/30 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center justify-between p-5 border-b border-neutral-200/30 dark:border-neutral-800/30">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-error-500 to-primary-600 flex items-center justify-center shadow-glow">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-display font-bold text-base block leading-tight">Admin Panel</span>
              <span className="text-[10px] text-neutral-500">OmniReply AI</span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden w-8 h-8 rounded-lg glass flex items-center justify-center">
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="h-[calc(100vh-140px)] overflow-y-auto px-3 py-4">
          {navGroups.map((group) => (
            <div key={group.label} className="mb-5">
              <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-neutral-400">{group.label}</p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 ${
                      active
                        ? 'bg-error-500/15 text-error-700 dark:text-error-300 shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-error-500/8'
                    }`}
                  >
                    <Icon className={active ? 'text-error-500' : ''} style={{ width: 18, height: 18 }} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-md bg-error-500 text-white text-[10px] font-bold">{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Admin user card */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-200/30 dark:border-neutral-800/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-error-400 to-primary-500 flex items-center justify-center text-white text-sm font-bold">A</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Admin User</p>
              <p className="text-xs text-neutral-500 truncate">admin@omnireply.ai</p>
            </div>
            <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-40 bg-neutral-950/30 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:ml-72">
        <header className="sticky top-0 z-30 glass-strong border-b border-neutral-200/30 dark:border-neutral-800/30">
          <div className="flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 rounded-xl glass flex items-center justify-center">
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input type="text" placeholder="Search admin…" className="w-64 pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-error-500/40" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-error-500/10 text-error-600 dark:text-error-400 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-error-500 animate-pulse" />
                Admin Mode
              </span>
              <button onClick={toggleDark} className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition-transform">
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button className="relative w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition-transform">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-500" />
              </button>
              <Link to="/dashboard" className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass text-sm font-semibold hover:scale-105 transition-transform">
                <LayoutDashboard className="w-4 h-4" />
                User Panel
              </Link>
            </div>
          </div>
        </header>

        <main className="p-5 lg:p-8 max-w-[1400px] mx-auto">{children}</main>
      </div>
    </div>
  );
}
