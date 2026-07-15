import { useState } from 'react';
import { BookOpen, Plus, Search, Edit, Eye, Globe, FileText } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Select, Textarea } from '../../components/ui/Form';

const pages = [
  { title: 'Homepage', slug: '/', status: 'published', lastEdited: 'Dec 14, 2024', author: 'Sarah Chen', views: '1.2M' },
  { title: 'Pricing', slug: '/pricing', status: 'published', lastEdited: 'Dec 10, 2024', author: 'Mike Johnson', views: '482K' },
  { title: 'About Us', slug: '/about', status: 'published', lastEdited: 'Nov 28, 2024', author: 'Jenny Park', views: '128K' },
  { title: 'Privacy Policy', slug: '/privacy', status: 'published', lastEdited: 'Dec 1, 2024', author: 'Legal Team', views: '84K' },
  { title: 'Terms of Service', slug: '/terms', status: 'published', lastEdited: 'Dec 1, 2024', author: 'Legal Team', views: '72K' },
  { title: 'API Documentation', slug: '/docs/api', status: 'published', lastEdited: 'Dec 12, 2024', author: 'Alex Turner', views: '241K' },
  { title: 'Help Center', slug: '/help', status: 'published', lastEdited: 'Dec 8, 2024', author: 'Kate Martinez', views: '318K' },
  { title: 'Blog: AI Trends 2025', slug: '/blog/ai-trends-2025', status: 'draft', lastEdited: 'Dec 15, 2024', author: 'Ryan Lee', views: '0' },
  { title: 'Changelog', slug: '/changelog', status: 'published', lastEdited: 'Dec 14, 2024', author: 'David Kim', views: '42K' },
  { title: 'Careers', slug: '/careers', status: 'published', lastEdited: 'Nov 20, 2024', author: 'Lisa Wang', views: '18K' },
  { title: 'Security', slug: '/security', status: 'published', lastEdited: 'Dec 5, 2024', author: 'Legal Team', views: '32K' },
  { title: 'Enterprise', slug: '/enterprise', status: 'draft', lastEdited: 'Dec 13, 2024', author: 'Sarah Chen', views: '0' },
];

const statusTone: Record<string, 'success' | 'warning' | 'error' | 'neutral'> = {
  published: 'success',
  draft: 'warning',
  archived: 'neutral',
};

export default function Content() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminPage
      title="Content Pages"
      subtitle="Manage website content and landing pages"
      icon={<BookOpen className="w-5 h-5" />}
      action={
        <Button variant="primary" size="md" onClick={() => setShowForm(!showForm)}>
          <Plus className="w-4 h-4" /> New Page
        </Button>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Pages" value="12" icon={<BookOpen className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Published" value="10" icon={<BookOpen className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Drafts" value="2" icon={<FileText className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Total Views" value="2.6M" icon={<Eye className="w-5 h-5" />} trend={12} color="text-primary-500" />
      </div>

      {showForm && (
        <GlassCard className="p-6 mb-6 border-2 border-primary-500/30">
          <h3 className="font-display text-lg font-bold mb-4">Edit Page</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Page Title" placeholder="Page title..." />
              <Input label="Slug" placeholder="/new-page" icon={<Globe className="w-4 h-4" />} />
            </div>
            <Textarea label="Content (Markdown)" placeholder="Write page content in markdown..." rows={6} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Status"
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'published', label: 'Published' },
                ]}
              />
              <Select
                label="Template"
                options={[
                  { value: 'default', label: 'Default' },
                  { value: 'landing', label: 'Landing Page' },
                  { value: 'blog', label: 'Blog Post' },
                  { value: 'docs', label: 'Documentation' },
                ]}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="secondary" size="md" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button variant="secondary" size="md">Save Draft</Button>
              <Button variant="primary" size="md">Publish</Button>
            </div>
          </div>
        </GlassCard>
      )}

      <GlassCard className="p-5 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input placeholder="Search pages..." icon={<Search className="w-4 h-4" />} />
          </div>
          <Select
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'published', label: 'Published' },
              { value: 'draft', label: 'Draft' },
            ]}
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {pages.map((p) => (
          <GlassCard key={p.slug} className="p-5 group">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500 shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{p.title}</div>
                  <code className="text-xs text-neutral-500 font-mono">{p.slug}</code>
                </div>
              </div>
              <Badge tone={statusTone[p.status]}>{p.status}</Badge>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-500 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <span>By {p.author}</span>
              <span>{p.lastEdited}</span>
            </div>

            <div className="flex items-center justify-between mt-3">
              <span className="flex items-center gap-1.5 text-xs text-neutral-500">
                <Eye className="w-3.5 h-3.5" /> {p.views} views
              </span>
              <Button variant="ghost" size="sm">
                <Edit className="w-3.5 h-3.5" /> Edit
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>
    </AdminPage>
  );
}
