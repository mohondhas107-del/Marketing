import { useState } from 'react';
import { Search, Save, Image as ImageIcon, Globe, FileText, CheckCircle2, ExternalLink } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';
import Badge from '../../components/ui/Badge';

export default function SeoSettings() {
  const [indexSite, setIndexSite] = useState(true);
  const [enableSitemap, setEnableSitemap] = useState(true);

  return (
    <AdminPage
      title="SEO Settings"
      subtitle="Search engine optimization & metadata"
      icon={<Search className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md">
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Indexed Pages" value="248" icon={<FileText className="w-5 h-5" />} trend={8} color="text-success-500" />
        <StatCard title="Organic Traffic" value="84K" icon={<Search className="w-5 h-5" />} trend={22} color="text-primary-500" />
        <StatCard title="Avg Position" value="12.4" icon={<Search className="w-5 h-5" />} trend={-3} color="text-warning-500" />
        <StatCard title="Click-Through Rate" value="4.8%" icon={<Search className="w-5 h-5" />} trend={1} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <GlassCard className="p-6">
          <div className="flex items-center gap-2 mb-5">
            <Search className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">Meta Tags</h3>
          </div>
          <div className="space-y-4">
            <div>
              <Input label="Meta Title" defaultValue="OmniReply AI — AI-Powered Customer Engagement Platform" maxLength={60} />
              <div className="flex justify-between mt-1"><span className="text-xs text-neutral-500">Recommended: 50-60 characters</span><span className="text-xs text-neutral-500">58/60</span></div>
            </div>
            <div>
              <Textarea label="Meta Description" rows={3} defaultValue="OmniReply AI unifies WhatsApp, Messenger, Instagram & Email with intelligent AI agents to automate customer conversations at scale. Start your free trial today." maxLength={160} />
              <div className="flex justify-between mt-1"><span className="text-xs text-neutral-500">Recommended: 150-160 characters</span><span className="text-xs text-neutral-500">158/160</span></div>
            </div>
            <Input label="Meta Keywords" defaultValue="AI chatbot, customer engagement, WhatsApp business, omnichannel, automation" />
            <Input label="Canonical URL" defaultValue="https://omnireply.io" icon={<ExternalLink className="w-4 h-4" />} />
            <Select
              label="Robots Meta"
              options={[
                { value: 'index,follow', label: 'index, follow' },
                { value: 'noindex,follow', label: 'noindex, follow' },
                { value: 'index,nofollow', label: 'index, nofollow' },
                { value: 'noindex,nofollow', label: 'noindex, nofollow' },
              ]}
            />
          </div>
        </GlassCard>

        <div className="space-y-5">
          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Open Graph & Social</h3>
            <div className="space-y-4">
              <Input label="OG Title" defaultValue="OmniReply AI — AI-Powered Customer Engagement" />
              <Textarea label="OG Description" rows={2} defaultValue="Unify all your customer conversations with AI agents across WhatsApp, Messenger, Instagram & Email." />
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">OG Image</label>
                <div className="flex items-center gap-3 p-3 rounded-xl glass">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center text-white">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold">og-image.png</div>
                    <div className="text-xs text-neutral-500">1200×630px · 184 KB</div>
                  </div>
                  <Button variant="secondary" size="sm">Replace</Button>
                </div>
                <p className="text-xs text-neutral-500 mt-2">Recommended: 1200×630px for optimal social sharing</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Twitter Card Type" defaultValue="summary_large_image" />
                <Input label="Twitter Handle" defaultValue="@omnireplyai" />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-5">Sitemap & Robots</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Generate Sitemap</div>
                  <div className="text-xs text-neutral-500">Auto-generate XML sitemap</div>
                </div>
                <Toggle checked={enableSitemap} onChange={setEnableSitemap} />
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl glass">
                <Globe className="w-4 h-4 text-neutral-400" />
                <code className="text-xs flex-1">https://omnireply.io/sitemap.xml</code>
                <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Active</Badge>
              </div>
              <Textarea label="robots.txt" rows={5} defaultValue={'User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nSitemap: https://omnireply.io/sitemap.xml'} />
              <div className="flex items-center justify-between p-4 rounded-xl glass">
                <div>
                  <div className="font-semibold text-sm">Allow Search Indexing</div>
                  <div className="text-xs text-neutral-500">Let search engines index the site</div>
                </div>
                <Toggle checked={indexSite} onChange={setIndexSite} />
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="font-display text-lg font-bold mb-4">Google Search Console</h3>
            <Input label="Verification Code" defaultValue="google-site-verification=••••••••••••" />
            <div className="flex items-center gap-2 mt-3">
              <Badge tone="success"><CheckCircle2 className="w-3 h-3" /> Verified</Badge>
              <span className="text-xs text-neutral-500">Connected to Google Search Console</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </AdminPage>
  );
}
