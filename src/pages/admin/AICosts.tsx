import { Cpu, TrendingUp, TrendingDown, DollarSign, MessageSquare, Bot } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import DataTable from '../../components/ui/DataTable';
import Progress from '../../components/ui/Progress';

const costBreakdown = [
  { provider: 'OpenAI', model: 'GPT-4o', tokens: 124000000, cost: 18420, color: 'bg-primary-500' },
  { provider: 'OpenAI', model: 'GPT-4o mini', tokens: 842000000, cost: 4210, color: 'bg-success-500' },
  { provider: 'Anthropic', model: 'Claude 3.5 Sonnet', tokens: 312000000, cost: 9380, color: 'bg-warning-500' },
  { provider: 'Anthropic', model: 'Claude 3 Opus', tokens: 84000000, cost: 12600, color: 'bg-error-500' },
  { provider: 'Google', model: 'Gemini 1.5 Pro', tokens: 142000000, cost: 2840, color: 'bg-primary-500' },
];

const costByWorkspace = [
  { workspace: 'Umbrella Ltd', conversations: 189200, cost: 4820, perConv: 0.0255, avatar: '1043471' },
  { workspace: 'Acme Corp', conversations: 124800, cost: 3120, perConv: 0.0250, avatar: '614810' },
  { workspace: 'Wayne Enterprises', conversations: 98710, cost: 2480, perConv: 0.0251, avatar: '1681010' },
  { workspace: 'Globex Inc', conversations: 84200, cost: 2100, perConv: 0.0249, avatar: '220453' },
  { workspace: 'Initech', conversations: 52340, cost: 1310, perConv: 0.0250, avatar: '415829' },
  { workspace: 'Stark Industries', conversations: 32040, cost: 820, perConv: 0.0256, avatar: '733872' },
  { workspace: 'Soylent Co', conversations: 14280, cost: 380, perConv: 0.0266, avatar: '762020' },
  { workspace: 'Cyberdyne', conversations: 6420, cost: 180, perConv: 0.0280, avatar: '1239291' },
];

const providerTone: Record<string, 'primary' | 'success' | 'warning' | 'error' | 'neutral'> = {
  OpenAI: 'primary',
  Anthropic: 'warning',
  Google: 'success',
};

export default function AICosts() {
  const totalCost = costBreakdown.reduce((s, c) => s + c.cost, 0);
  const totalConvs = costByWorkspace.reduce((s, c) => s + c.conversations, 0);
  const totalWsCost = costByWorkspace.reduce((s, c) => s + c.cost, 0);

  return (
    <AdminPage
      title="AI Costs"
      subtitle="LLM provider cost tracking & analysis"
      icon={<Cpu className="w-5 h-5" />}
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="OpenAI Costs (30d)" value="$22.6K" icon={<Cpu className="w-5 h-5" />} trend={18} color="text-primary-500" />
        <StatCard title="Total AI Cost" value={`$${(totalCost / 1000).toFixed(1)}K`} icon={<DollarSign className="w-5 h-5" />} trend={22} color="text-error-500" />
        <StatCard title="Cost / Conversation" value="$0.025" icon={<MessageSquare className="w-5 h-5" />} trend={-4} color="text-warning-500" />
        <StatCard title="Total Tokens" value="1.49B" icon={<Bot className="w-5 h-5" />} trend={31} color="text-success-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Cost Breakdown by Model</h3>
          <div className="space-y-4">
            {costBreakdown.map((c) => (
              <div key={c.model}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="flex items-center gap-2">
                    <Badge tone={providerTone[c.provider]}>{c.provider}</Badge>
                    <span className="font-medium">{c.model}</span>
                  </span>
                  <span className="font-bold">${c.cost.toLocaleString()}</span>
                </div>
                <Progress value={c.cost} max={totalCost} color={c.color} size="md" />
                <div className="text-xs text-neutral-500 mt-1">{(c.tokens / 1000000).toFixed(0)}M tokens</div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="font-display text-lg font-bold mb-5">Cost Trend (7 days)</h3>
          <div className="flex items-end justify-between gap-2 h-48 mb-2">
            {[820, 940, 780, 1100, 1240, 980, 1320].map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-gradient-to-t from-primary-500 to-accent-400 rounded-t-lg transition-all hover:opacity-80"
                  style={{ height: `${(v / 1320) * 100}%` }}
                />
                <span className="text-xs text-neutral-500">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
            <span className="text-sm text-neutral-500">Daily average</span>
            <span className="flex items-center gap-1.5 font-bold">
              <TrendingUp className="w-4 h-4 text-success-500" /> $1,028
            </span>
          </div>
        </GlassCard>
      </div>

      <DataTable
        columns={[
          {
            key: 'workspace',
            label: 'Workspace',
            render: (r) => (
              <div className="flex items-center gap-2">
                <img
                  src={`https://images.pexels.com/photos/${r.avatar}/pexels-photo-${r.avatar}.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`}
                  alt={r.workspace}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="font-semibold">{r.workspace}</span>
              </div>
            ),
          },
          { key: 'conversations', label: 'Conversations', render: (r) => r.conversations.toLocaleString() },
          { key: 'cost', label: 'AI Cost', render: (r) => <span className="font-bold">${r.cost.toLocaleString()}</span> },
          { key: 'perConv', label: 'Cost / Conv', render: (r) => <span className="text-neutral-500">${r.perConv.toFixed(4)}</span> },
          {
            key: 'share',
            label: 'Share',
            render: (r) => (
              <div className="w-24">
                <Progress value={r.cost} max={totalWsCost} color="bg-error-500" size="sm" />
              </div>
            ),
          },
        ]}
        data={costByWorkspace}
        empty="No cost data"
      />
    </AdminPage>
  );
}
