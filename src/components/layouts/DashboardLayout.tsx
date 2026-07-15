import { useState, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, MessageSquare, Users, ShoppingCart, BarChart3, Settings,
  Bot, Menu, X, Bell, Search, Moon, Sun, ChevronDown, LogOut, Zap, HelpCircle,
  Mail, Phone, Globe, Image, Package, Boxes, CreditCard, FileText, Tag, Headphones,
  Workflow, Shield, BookOpen, Star, Megaphone, Webhook, Key, Database, GitBranch,
  UserCog, Building2, Receipt, Gift, AlertTriangle, Activity, Layers, Cpu, Cloud,
  type LucideIcon,
} from 'lucide-react';

interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
  badge?: string;
}
interface NavGroup {
  label: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
      { label: 'Unified Inbox', to: '/dashboard/inbox', icon: MessageSquare, badge: '12' },
      { label: 'Analytics', to: '/dashboard/analytics', icon: BarChart3 },
      { label: 'Reports', to: '/dashboard/reports', icon: FileText },
    ],
  },
  {
    label: 'Customer Engagement',
    items: [
      { label: 'Conversations', to: '/dashboard/conversations', icon: MessageSquare },
      { label: 'Contacts', to: '/dashboard/contacts', icon: Users },
      { label: 'Broadcast', to: '/dashboard/broadcast', icon: Megaphone },
      { label: 'Templates', to: '/dashboard/templates', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Sales & Products',
    items: [
      { label: 'Orders', to: '/dashboard/orders', icon: ShoppingCart },
      { label: 'Products', to: '/dashboard/products', icon: Package },
      { label: 'Inventory', to: '/dashboard/inventory', icon: Boxes },
      { label: 'Discounts', to: '/dashboard/discounts', icon: Tag },
      { label: 'Billing', to: '/dashboard/billing', icon: CreditCard },
    ],
  },
  {
    label: 'AI & Automation',
    items: [
      { label: 'AI Training', to: '/dashboard/ai-training', icon: Bot },
      { label: 'Workflows', to: '/dashboard/workflows', icon: Workflow },
      { label: 'Image Recognition', to: '/dashboard/image-ai', icon: Image },
      { label: 'Voice AI', to: '/dashboard/voice-ai', icon: Phone },
    ],
  },
  {
    label: 'Channels',
    items: [
      { label: 'WhatsApp', to: '/dashboard/whatsapp', icon: MessageSquare },
      { label: 'Messenger', to: '/dashboard/messenger', icon: MessageSquare },
      { label: 'Website Chat', to: '/dashboard/website-chat', icon: Globe },
      { label: 'Email', to: '/dashboard/email', icon: Mail },
    ],
  },
  {
    label: 'Support & Settings',
    items: [
      { label: 'Help Center', to: '/dashboard/help', icon: HelpCircle },
      { label: 'Settings', to: '/dashboard/settings', icon: Settings },
    ],
  },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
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
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-lg">OmniReply<span className="text-primary-500"> AI</span></span>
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
                        ? 'bg-primary-500/15 text-primary-700 dark:text-primary-300 shadow-sm'
                        : 'text-neutral-600 dark:text-neutral-400 hover:bg-primary-500/8'
                    }`}
                  >
                    <Icon className={`w-4.5 h-4.5 ${active ? 'text-primary-500' : ''}`} style={{ width: 18, height: 18 }} />
                    <span className="flex-1">{item.label}</span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-md bg-primary-500 text-white text-[10px] font-bold">{item.badge}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User card */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-neutral-200/30 dark:border-neutral-800/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white text-sm font-bold">S</div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">Sarah Chen</p>
              <p className="text-xs text-neutral-500 truncate">sarah@lumen.co</p>
            </div>
            <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-40 bg-neutral-950/30 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="lg:ml-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 glass-strong border-b border-neutral-200/30 dark:border-neutral-800/30">
          <div className="flex items-center justify-between px-5 py-3.5">
            <div className="flex items-center gap-3">
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden w-9 h-9 rounded-xl glass flex items-center justify-center">
                <Menu className="w-5 h-5" />
              </button>
              <div className="relative hidden sm:block">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search…"
                  className="w-64 pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/40"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={toggleDark} className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition-transform">
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <button className="relative w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 transition-transform">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-error-500" />
              </button>
              <Link to="/admin" className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 text-white text-sm font-semibold shadow-glow hover:scale-105 transition-transform">
                <Shield className="w-4 h-4" />
                Admin Panel
              </Link>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-5 lg:p-8 max-w-[1400px] mx-auto">{children}</main>
      </div>
    </div>
  );
}
