import { useState } from 'react';
import { Key, Plus, Copy, Trash2, Eye, EyeOff, Check, Webhook, Zap, Clock, RefreshCw, AlertCircle, Code } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Tabs from '../../components/ui/Tabs';

interface ApiKey {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string;
  requests: number;
}

interface Webhook {
  id: string;
  url: string;
  events: string[];
  status: 'active' | 'disabled';
  created: string;
  lastDelivery: string;
  deliveries: number;
  successRate: number;
}

const apiKeys: ApiKey[] = [
  { id: 'k1', name: 'Production API', key: 'sk_live_••••••••••••••••••', created: 'Jul 1, 2024', lastUsed: '2 min ago', requests: 128420 },
  { id: 'k2', name: 'Staging API', key: 'sk_test_••••••••••••••••••', created: 'Jun 15, 2024', lastUsed: '1 hour ago', requests: 8420 },
  { id: 'k3', name: 'Mobile App', key: 'sk_live_••••••••••••••••••', created: 'May 20, 2024', lastUsed: '5 min ago', requests: 56730 },
];

const webhooks: Webhook[] = [
  { id: 'w1', url: 'https://api.myapp.com/webhooks/omnireply', events: ['message.received', 'conversation.resolved'], status: 'active', created: 'Jul 1, 2024', lastDelivery: '2 min ago', deliveries: 12840, successRate: 99.8 },
  { id: 'w2', url: 'https://staging.myapp.com/hooks/chat', events: ['message.sent', 'agent.assigned'], status: 'active', created: 'Jun 20, 2024', lastDelivery: '1 hour ago', deliveries: 3420, successRate: 98.5 },
  { id: 'w3', url: 'https://legacy.myapp.com/wh', events: ['conversation.created'], status: 'disabled', created: 'May 10, 2024', lastDelivery: '3 days ago', deliveries: 890, successRate: 87.2 },
];

export default function ApiWebhooks() {
  const [activeTab, setActiveTab] = useState('keys');
  const [showKeys, setShowKeys] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyKey = (id: string, key: string) => {
    navigator.clipboard?.writeText(key);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <DashboardPage
      title="API & Webhooks"
      subtitle="Manage API keys and webhook endpoints"
      icon={<Key className="w-5 h-5" />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="API Keys" value={apiKeys.length} icon={<Key className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="API Requests" value="193.5K" icon={<Zap className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Webhook Deliveries" value="17.1K" icon={<Webhook className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="mb-6">
        <Tabs
          tabs={[
            { label: 'API Keys', value: 'keys', icon: <Key className="w-4 h-4" /> },
            { label: 'Webhooks', value: 'webhooks', icon: <Webhook className="w-4 h-4" /> },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {activeTab === 'keys' && (
        <div className="space-y-6">
          {/* Create key */}
          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-4">Create New API Key</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-end">
              <Input label="Key Name" placeholder="e.g. Production API" className="sm:col-span-2" />
              <Select label="Permissions" options={[
                { value: 'full', label: 'Full Access' },
                { value: 'read', label: 'Read Only' },
                { value: 'write', label: 'Write Only' },
              ]} />
            </div>
            <div className="flex justify-end mt-4">
              <Button><Plus className="w-4 h-4" /> Generate Key</Button>
            </div>
          </GlassCard>

          {/* Key list */}
          <div className="space-y-3">
            {apiKeys.map((apiKey) => (
              <GlassCard key={apiKey.id} className="p-5">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                    <Key className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{apiKey.name}</span>
                      <Badge tone={apiKey.key.startsWith('sk_live') ? 'success' : 'warning'}>
                        {apiKey.key.startsWith('sk_live') ? 'Live' : 'Test'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="px-2.5 py-1 rounded-lg bg-neutral-500/10 text-xs font-mono">
                        {showKeys[apiKey.id] ? apiKey.key : `${apiKey.key.slice(0, 8)}${'•'.repeat(12)}${apiKey.key.slice(-4)}`}
                      </code>
                      <button
                        onClick={() => setShowKeys({ ...showKeys, [apiKey.id]: !showKeys[apiKey.id] })}
                        className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 transition-colors"
                      >
                        {showKeys[apiKey.id] ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => copyKey(apiKey.id, apiKey.key)}
                        className="text-neutral-400 hover:text-primary-500 transition-colors"
                      >
                        {copiedId === apiKey.id ? <Check className="w-4 h-4 text-success-500" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-neutral-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Created {apiKey.created}</span>
                      <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> {apiKey.requests.toLocaleString()} requests</span>
                      <span>Last used {apiKey.lastUsed}</span>
                    </div>
                  </div>
                  <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors flex-shrink-0">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'webhooks' && (
        <div className="space-y-6">
          {/* Create webhook */}
          <GlassCard hover={false} className="p-6">
            <h3 className="font-semibold text-lg mb-4">Add Webhook Endpoint</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Input label="Endpoint URL" placeholder="https://yourapp.com/webhooks/omnireply" className="sm:col-span-2" />
              <Select label="Event: Message Received" options={[
                { value: 'yes', label: 'Subscribe' },
                { value: 'no', label: 'Skip' },
              ]} />
              <Select label="Event: Conversation Resolved" options={[
                { value: 'yes', label: 'Subscribe' },
                { value: 'no', label: 'Skip' },
              ]} />
              <Select label="Event: Agent Assigned" options={[
                { value: 'yes', label: 'Subscribe' },
                { value: 'no', label: 'Skip' },
              ]} />
              <Select label="Event: Customer Created" options={[
                { value: 'yes', label: 'Subscribe' },
                { value: 'no', label: 'Skip' },
              ]} />
            </div>
            <div className="flex justify-end mt-4">
              <Button><Plus className="w-4 h-4" /> Add Webhook</Button>
            </div>
          </GlassCard>

          {/* Webhook list */}
          <div className="space-y-3">
            {webhooks.map((wh) => (
              <GlassCard key={wh.id} className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${wh.status === 'active' ? 'bg-success-500/10 text-success-500' : 'bg-neutral-500/10 text-neutral-400'}`}>
                    <Webhook className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <code className="text-sm font-mono truncate">{wh.url}</code>
                      <Badge tone={wh.status === 'active' ? 'success' : 'neutral'}>{wh.status}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {wh.events.map((ev) => (
                        <span key={ev} className="px-2 py-0.5 rounded-md bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-mono">
                          {ev}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-neutral-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {wh.lastDelivery}</span>
                      <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> {wh.deliveries.toLocaleString()} deliveries</span>
                      <span className={`flex items-center gap-1 ${wh.successRate >= 95 ? 'text-success-500' : 'text-warning-500'}`}>
                        {wh.successRate >= 95 ? <Check className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {wh.successRate}% success
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                      <Code className="w-4 h-4" />
                    </button>
                    <button className="w-9 h-9 rounded-xl glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </DashboardPage>
  );
}
