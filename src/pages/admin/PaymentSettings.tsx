import { useState } from 'react';
import { CreditCard, Save, Eye, EyeOff, CheckCircle2, AlertTriangle, DollarSign, Globe } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

export default function PaymentSettings() {
  const [showSecret, setShowSecret] = useState(false);
  const [testMode, setTestMode] = useState(false);
  const [enableStripe, setEnableStripe] = useState(true);
  const [enablePaypal, setEnablePaypal] = useState(false);
  const [autoCharge, setAutoCharge] = useState(true);

  return (
    <AdminPage
      title="Payment Settings"
      subtitle="Payment gateway configuration & billing"
      icon={<CreditCard className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Revenue (30d)" value="$482K" icon={<DollarSign className="w-5 h-5" />} trend={18} color="text-success-500" />
        <StatCard title="Transactions" value="8,420" icon={<CreditCard className="w-5 h-5" />} trend={11} color="text-primary-500" />
        <StatCard title="Success Rate" value="97.8%" icon={<CheckCircle2 className="w-5 h-5" />} trend={1} color="text-success-500" />
        <StatCard title="Failed Charges" value="184" icon={<AlertTriangle className="w-5 h-5" />} trend={-3} color="text-error-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-sm">S</div>
              <div>
                <h3 className="font-display text-lg font-bold">Stripe</h3>
                <div className="text-xs text-neutral-500">Primary payment gateway</div>
              </div>
            </div>
            <Toggle checked={enableStripe} onChange={setEnableStripe} />
          </div>
          <div className="space-y-4">
            <Input label="Publishable Key" defaultValue="pk_live_8j2nx9q4kp7m2v3r6t8w0y1z" />
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1.5">Secret Key</label>
              <div className="relative">
                <input
                  type={showSecret ? 'text' : 'password'}
                  defaultValue="sk_live_••••••••••••••••••••"
                  className="w-full pl-4 pr-11 py-3 rounded-xl glass text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
                <button
                  onClick={() => setShowSecret(!showSecret)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
                >
                  {showSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Input label="Webhook Signing Secret" type="password" defaultValue="whsec_••••••••••••" />
            <div className="flex items-center gap-2 p-3 rounded-xl glass">
              <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Connected</Badge>
              <span className="text-xs text-neutral-500">Account: acct_1Q8j2nx9</span>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-warning-500/10 flex items-center justify-center text-warning-600 dark:text-warning-400 font-bold text-sm">P</div>
                <div>
                  <h3 className="font-display text-lg font-bold">PayPal</h3>
                  <div className="text-xs text-neutral-500">Alternative gateway</div>
                </div>
              </div>
              <Toggle checked={enablePaypal} onChange={setEnablePaypal} />
            </div>
            <div className="space-y-4">
              <Input label="Client ID" defaultValue="AY••••••••••••••••" />
              <Input label="Client Secret" type="password" defaultValue="••••••••••••••••" />
              <div className="flex items-center gap-2 p-3 rounded-xl glass">
                <Badge tone="neutral">Not connected</Badge>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Billing Configuration</h3>
            <div className="space-y-4">
              <Select
                label="Default Currency"
                options={[
                  { value: 'usd', label: 'USD — US Dollar ($)' },
                  { value: 'eur', label: 'EUR — Euro (€)' },
                  { value: 'gbp', label: 'GBP — British Pound (£)' },
                  { value: 'cad', label: 'CAD — Canadian Dollar (C$)' },
                  { value: 'aud', label: 'AUD — Australian Dollar (A$)' },
                ]}
              />
              <Select
                label="Billing Cycle"
                options={[
                  { value: 'monthly', label: 'Monthly' },
                  { value: 'yearly', label: 'Yearly (save 20%)' },
                  { value: 'both', label: 'Both options' },
                ]}
              />
              <Input label="Grace Period (days)" type="number" defaultValue="7" />
              <Input label="Retry Attempts" type="number" defaultValue="3" />
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Auto-Charge Failed Payments</div>
                  <div className="text-xs text-neutral-500">Automatically retry failed charges</div>
                </div>
                <Toggle checked={autoCharge} onChange={setAutoCharge} />
              </label>
            </div>
          </GlassCard>
        </div>
      </div>

      <GlassCard className="p-6 mt-5 border-2 border-warning-500/20">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-warning-500" />
            <h3 className="font-display text-lg font-bold">Test Mode</h3>
          </div>
          <Toggle checked={testMode} onChange={setTestMode} />
        </div>
        <div className="flex items-center gap-3">
          <Badge tone={testMode ? 'warning' : 'success'}>{testMode ? 'Test Mode Active' : 'Live Mode'}</Badge>
          <p className="text-sm text-neutral-500">
            {testMode
              ? 'All transactions will use Stripe test keys. No real charges will be made.'
              : 'Live mode: real payments are being processed.'}
          </p>
        </div>
        {testMode && (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Test Publishable Key" defaultValue="pk_test_8j2nx9q4kp7m2v3r" />
            <Input label="Test Secret Key" type="password" defaultValue="sk_test_••••••••••••" />
          </div>
        )}
      </GlassCard>
    </AdminPage>
  );
}
