import { useState } from 'react';
import { Megaphone, Plus, Users, Globe, Building2, Send, Eye } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

const announcements = [
  { title: 'New AI Engine v2 is now live!', audience: 'All Users', status: 'published', date: 'Dec 15, 2024', views: 48210 },
  { title: 'Scheduled maintenance on Dec 20', audience: 'All Tenants', status: 'published', date: 'Dec 14, 2024', views: 12840 },
  { title: 'New integration: Microsoft Teams', audience: 'Enterprise', status: 'published', date: 'Dec 10, 2024', views: 8420 },
  { title: 'Holiday support hours', audience: 'All Users', status: 'scheduled', date: 'Dec 20, 2024', views: 0 },
  { title: 'API v2 deprecation notice', audience: 'Developers', status: 'published', date: 'Dec 5, 2024', views: 24180 },
  { title: 'New pricing plans for 2025', audience: 'All Tenants', status: 'draft', date: '—', views: 0 },
  { title: 'Security update: 2FA now required', audience: 'Admins', status: 'published', date: 'Dec 1, 2024', views: 31200 },
  { title: 'Year in review: 2024 highlights', audience: 'All Users', status: 'draft', date: '—', views: 0 },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  published: 'success',
  scheduled: 'warning',
  draft: 'neutral',
};

const audienceIcon: Record<string, typeof Users> = {
  'All Users': Users,
  'All Tenants': Building2,
  'Enterprise': Building2,
  'Developers': Globe,
  'Admins': Users,
};

export default function Announcements() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Announcements"
      subtitle="Broadcast updates to platform users"
      icon={<Megaphone className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> New Announcement
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total" value="8" icon={<Megaphone className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Published" value="5" icon={<Megaphone className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Scheduled" value="1" icon={<Megaphone className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Total Views" value="124K" icon={<Eye className="w-5 h-5" />} trend={18} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <h3 className="font-display text-lg font-bold mb-4">Create Announcement</h3>
          <div className="space-y-4">
            <Input label="Title" placeholder="Announcement title..." />
            <Textarea label="Message" placeholder="Write your announcement..." rows={4} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Audience"
                options={[
                  { value: 'all', label: 'All Users' },
                  { value: 'tenants', label: 'All Tenants' },
                  { value: 'enterprise', label: 'Enterprise Only' },
                  { value: 'developers', label: 'Developers' },
                  { value: 'admins', label: 'Admins' },
                ]}
              />
              <div>
                <label className="block text-sm font-medium mb-1.5">Schedule (optional)</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="secondary" size="md">Save Draft</Button>
              <Button variant="primary" size="md">
                <Send className="w-4 h-4" /> Publish
              </Button>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="space-y-3">
        {announcements.map((a) => {
          const Icon = audienceIcon[a.audience] || Users;
          return (
            <GlassCard key={a.title} className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    a.status === 'published' ? 'bg-success-500/10 text-success-500' : a.status === 'scheduled' ? 'bg-warning-500/10 text-warning-500' : 'bg-neutral-500/10 text-neutral-400'
                  }`}>
                    <Megaphone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold mb-1">{a.title}</div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                      <span className="flex items-center gap-1.5">
                        <Icon className="w-3.5 h-3.5" /> {a.audience}
                      </span>
                      <span>·</span>
                      <span>{a.date}</span>
                      {a.views > 0 && (
                        <>
                          <span>·</span>
                          <span className="flex items-center gap-1.5">
                            <Eye className="w-3.5 h-3.5" /> {a.views.toLocaleString()} views
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <Badge tone={statusTone[a.status]}>{a.status}</Badge>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </AdminPage>
  );
}
