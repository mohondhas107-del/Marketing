import { useState } from 'react';
import { Globe, Save, Eye, ExternalLink, Wrench, Search, Code } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

export default function WebsiteSettings() {
  const [maintenance, setMaintenance] = useState(false);
  const [registration, setRegistration] = useState(true);
  const [showLanding, setShowLanding] = useState(true);

  return (
    <AdminPage
      title="Website Settings"
      subtitle="Site configuration & general preferences"
      icon={<Globe className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Globe className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">General</h3>
          </div>
          <div className="space-y-4">
            <Input label="Site Name" defaultValue="OmniReply AI" />
            <Input label="Tagline" defaultValue="AI-powered customer engagement platform" />
            <Textarea label="Site Description" rows={3} defaultValue="OmniReply AI is a unified customer engagement platform that connects WhatsApp, Messenger, Instagram, and Email with intelligent AI agents to automate and scale your customer conversations." />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Site URL" defaultValue="https://omnireply.io" icon={<ExternalLink className="w-4 h-4" />} />
              <Input label="App URL" defaultValue="https://app.omnireply.io" icon={<ExternalLink className="w-4 h-4" />} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Admin URL" defaultValue="https://admin.omnireply.io" icon={<ExternalLink className="w-4 h-4" />} />
              <Input label="API URL" defaultValue="https://api.omnireply.io" icon={<ExternalLink className="w-4 h-4" />} />
            </div>
            <Select
              label="Default Language"
              options={[
                { value: 'en', label: 'English' },
                { value: 'es', label: 'Spanish' },
                { value: 'fr', label: 'French' },
                { value: 'de', label: 'German' },
                { value: 'pt', label: 'Portuguese' },
              ]}
            />
            <Select
              label="Timezone"
              options={[
                { value: 'utc', label: 'UTC' },
                { value: 'est', label: 'America/New_York (EST)' },
                { value: 'pst', label: 'America/Los_Angeles (PST)' },
                { value: 'gmt', label: 'Europe/London (GMT)' },
              ]}
            />
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Site Features</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Public Landing Page</div>
                  <div className="text-xs text-neutral-500">Show marketing site at root URL</div>
                </div>
                <Toggle checked={showLanding} onChange={setShowLanding} />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">User Registration</div>
                  <div className="text-xs text-neutral-500">Allow new sign-ups</div>
                </div>
                <Toggle checked={registration} onChange={setRegistration} />
              </label>
              <label className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Maintenance Mode</div>
                  <div className="text-xs text-neutral-500">Take site offline for updates</div>
                </div>
                <Toggle checked={maintenance} onChange={setMaintenance} />
              </label>
              <Select
                label="Default Theme"
                options={[
                  { value: 'system', label: 'System (auto)' },
                  { value: 'light', label: 'Light' },
                  { value: 'dark', label: 'Dark' },
                ]}
              />
            </div>
          </GlassCard>

          <GlassCard className={`p-6 ${maintenance ? 'border-2 border-error-500/30' : ''}`}>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <Wrench className="w-5 h-5 text-error-500" />
                <h3 className="font-display text-lg font-bold">Maintenance Mode</h3>
              </div>
              <Badge tone={maintenance ? 'error' : 'success'}>{maintenance ? 'Active' : 'Inactive'}</Badge>
            </div>
            <div className="space-y-4">
              <Input label="Maintenance Title" defaultValue="We'll be right back!" />
              <Textarea
                label="Maintenance Message"
                rows={3}
                defaultValue="OmniReply AI is currently undergoing scheduled maintenance. We'll be back online shortly. Thank you for your patience!"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Scheduled Start" type="datetime-local" defaultValue="2024-12-10T02:00" />
                <Input label="Estimated End" type="datetime-local" defaultValue="2024-12-10T04:00" />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl glass border-2 border-error-500/20">
                <Input label="Allowed IPs (bypass maintenance)" defaultValue="192.168.1.0/24, 10.0.0.5" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <Code className="w-5 h-5 text-warning-500" />
              <h3 className="font-display text-lg font-bold">Custom Code</h3>
            </div>
            <div className="space-y-4">
              <Textarea label="Custom Head Scripts" rows={3} defaultValue={'<meta name="theme-color" content="#6366f1" />\n<!-- Google Analytics -->\n<!-- Hotjar -->'} />
              <Textarea label="Custom Body Scripts" rows={2} defaultValue={'<!-- Intercom widget -->\n<!-- Custom tracking -->'} />
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminPage>
  );
}
