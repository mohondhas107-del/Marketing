import { useState } from 'react';
import { GitBranch, Check, Zap, ShoppingCart, BarChart3, Mail, MessageSquare, Calendar, CreditCard, Database, Cloud, Slack, Github, Figma, Trello, Plus, Settings, Star } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input } from '../../components/ui/Form';

interface Integration {
  id: string;
  name: string;
  category: string;
  icon: typeof GitBranch;
  color: string;
  bg: string;
  connected: boolean;
  description: string;
  popular?: boolean;
}

const allIntegrations: Integration[] = [
  { id: 'i1', name: 'Shopify', category: 'E-Commerce', icon: ShoppingCart, color: 'text-success-500', bg: 'bg-success-500/10', connected: true, description: 'Sync orders, products & customers', popular: true },
  { id: 'i2', name: 'Slack', category: 'Communication', icon: Slack, color: 'text-violet-500', bg: 'bg-violet-500/10', connected: true, description: 'Get notifications in Slack channels', popular: true },
  { id: 'i3', name: 'Google Analytics', category: 'Analytics', icon: BarChart3, color: 'text-warning-500', bg: 'bg-warning-500/10', connected: true, description: 'Track visitor behavior & conversions' },
  { id: 'i4', name: 'Mailchimp', category: 'Marketing', icon: Mail, color: 'text-primary-500', bg: 'bg-primary-500/10', connected: false, description: 'Sync contacts & send campaigns' },
  { id: 'i5', name: 'Zapier', category: 'Automation', icon: Zap, color: 'text-accent-500', bg: 'bg-accent-500/10', connected: true, description: 'Connect 5,000+ apps with triggers', popular: true },
  { id: 'i6', name: 'Stripe', category: 'Payments', icon: CreditCard, color: 'text-primary-500', bg: 'bg-primary-500/10', connected: true, description: 'Process payments & subscriptions' },
  { id: 'i7', name: 'Google Calendar', category: 'Productivity', icon: Calendar, color: 'text-error-500', bg: 'bg-error-500/10', connected: false, description: 'Sync appointments & meetings' },
  { id: 'i8', name: 'Notion', category: 'Productivity', icon: Database, color: 'text-neutral-500', bg: 'bg-neutral-500/10', connected: false, description: 'Save conversations to Notion pages' },
  { id: 'i9', name: 'GitHub', category: 'Developer', icon: Github, color: 'text-neutral-700 dark:text-neutral-300', bg: 'bg-neutral-500/10', connected: false, description: 'Link issues to conversations' },
  { id: 'i10', name: 'Figma', category: 'Design', icon: Figma, color: 'text-pink-500', bg: 'bg-pink-500/10', connected: false, description: 'Share design files with customers' },
  { id: 'i11', name: 'Trello', category: 'Productivity', icon: Trello, color: 'text-primary-500', bg: 'bg-primary-500/10', connected: false, description: 'Create cards from conversations' },
  { id: 'i12', name: 'AWS S3', category: 'Storage', icon: Cloud, color: 'text-warning-500', bg: 'bg-warning-500/10', connected: true, description: 'Store files & attachments in S3' },
];

const categories = ['All', 'E-Commerce', 'Communication', 'Analytics', 'Marketing', 'Automation', 'Payments', 'Productivity', 'Developer', 'Design', 'Storage'];

export default function Integrations() {
  const [integrations, setIntegrations] = useState(allIntegrations);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const filtered = integrations.filter((i) => {
    const matchesCat = filter === 'All' || i.category === filter;
    const matchesSearch = i.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const connected = integrations.filter((i) => i.connected).length;

  const toggleIntegration = (id: string) => {
    setIntegrations((prev) => prev.map((i) => (i.id === id ? { ...i, connected: !i.connected } : i)));
  };

  return (
    <DashboardPage
      title="Integrations"
      subtitle="Connect OmniReply with your favorite tools"
      icon={<GitBranch className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> Request Integration</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Available" value={integrations.length} icon={<GitBranch className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Connected" value={connected} icon={<Check className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Categories" value={categories.length - 1} icon={<Zap className="w-5 h-5" />} color="text-warning-500" />
      </div>

      {/* Search + filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Input
          placeholder="Search integrations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />
        <div className="flex gap-2 flex-wrap flex-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${filter === cat ? 'bg-primary-600 text-white shadow-glow' : 'glass hover:scale-105'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((integration) => {
          const Icon = integration.icon;
          return (
            <GlassCard key={integration.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl ${integration.bg} flex items-center justify-center ${integration.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center gap-2">
                  {integration.popular && (
                    <Badge tone="warning"><Star className="w-3 h-3" /> Popular</Badge>
                  )}
                  {integration.connected && (
                    <Badge tone="success"><Check className="w-3 h-3" /> Connected</Badge>
                  )}
                </div>
              </div>

              <h3 className="font-semibold text-lg mb-1">{integration.name}</h3>
              <Badge tone="neutral" >{integration.category}</Badge>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-3 mb-4">{integration.description}</p>

              <div className="flex gap-2">
                {integration.connected ? (
                  <>
                    <Button variant="secondary" size="sm" className="flex-1"><Settings className="w-3.5 h-3.5" /> Configure</Button>
                    <Button variant="danger" size="sm" onClick={() => toggleIntegration(integration.id)}>Disconnect</Button>
                  </>
                ) : (
                  <Button size="sm" className="w-full" onClick={() => toggleIntegration(integration.id)}>
                    <Plus className="w-3.5 h-3.5" /> Connect
                  </Button>
                )}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <GlassCard hover={false} className="p-12 text-center">
          <p className="text-neutral-400">No integrations found matching your filters.</p>
        </GlassCard>
      )}
    </DashboardPage>
  );
}
