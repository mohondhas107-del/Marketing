import { useState } from 'react';
import { FileText, Plus, Pencil, Eye, Save, X, Check, Shield, Scale, Cookie, RotateCcw } from 'lucide-react';
import AdminPage from './AdminPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea } from '../../components/ui/Form';
import Toggle from '../../components/ui/Toggle';

const pages = [
  { name: 'Privacy Policy', slug: '/privacy', icon: Shield, lastEdited: 'Dec 1, 2024', status: 'published', words: 2480 },
  { name: 'Terms of Service', slug: '/terms', icon: Scale, lastEdited: 'Nov 28, 2024', status: 'published', words: 3120 },
  { name: 'Refund Policy', slug: '/refund', icon: RotateCcw, lastEdited: 'Nov 15, 2024', status: 'published', words: 840 },
  { name: 'Cookie Policy', slug: '/cookies', icon: Cookie, lastEdited: 'Nov 10, 2024', status: 'published', words: 1240 },
  { name: 'Acceptable Use', slug: '/acceptable-use', icon: Shield, lastEdited: 'Oct 20, 2024', status: 'published', words: 1820 },
  { name: 'Data Processing', slug: '/dpa', icon: FileText, lastEdited: 'Oct 5, 2024', status: 'draft', words: 620 },
];

export default function LegalPages() {
  const [editing, setEditing] = useState<string | null>(null);
  const [published, setPublished] = useState(true);

  return (
    <AdminPage
      title="Legal Pages"
      subtitle="Manage legal document content"
      icon={<FileText className="w-5 h-5" />}
      action={
        editing ? (
          <div className="flex gap-2">
            <Button variant="secondary" size="md" onClick={() => setEditing(null)}>
              <X className="w-4 h-4" /> Cancel
            </Button>
            <Button variant="primary" size="md" onClick={() => setEditing(null)}>
              <Save className="w-4 h-4" /> Save Page
            </Button>
          </div>
        ) : (
          <Button variant="primary" size="md">
            <Plus className="w-4 h-4" /> New Page
          </Button>
        )
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Pages" value="6" icon={<FileText className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Published" value="5" icon={<Check className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Drafts" value="1" icon={<FileText className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Last Updated" value="7 days" icon={<Pencil className="w-5 h-5" />} color="text-neutral-500" />
      </div>

      {editing ? (
        <GlassCard className="p-6 mb-6">
          <div className="flex items-center gap-2 mb-5">
            <FileText className="w-5 h-5 text-primary-500" />
            <h3 className="font-display text-lg font-bold">Editing: {editing}</h3>
            <Badge tone={published ? 'success' : 'warning'}>{published ? 'Published' : 'Draft'}</Badge>
          </div>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input label="Page Title" defaultValue={editing} />
              <Input label="Slug" defaultValue="/privacy" />
            </div>
            <Textarea
              label="Page Content (Markdown supported)"
              rows={16}
              defaultValue={'# Privacy Policy\n\n**Last updated:** December 1, 2024\n\n## 1. Introduction\n\nOmniReply AI ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information.\n\n## 2. Information We Collect\n\n### 2.1 Personal Information\n- Name and email address\n- Company name and domain\n- Billing information\n\n### 2.2 Usage Data\n- IP address and browser type\n- Pages visited and time spent\n- Conversations processed through our platform\n\n## 3. How We Use Your Information\n\nWe use your information to:\n- Provide and maintain our service\n- Process transactions and send notifications\n- Respond to support requests\n- Improve our platform features\n\n## 4. Data Security\n\nWe implement appropriate technical and organizational measures to protect your data, including encryption, access controls, and regular security audits.\n\n## 5. Your Rights\n\nYou have the right to access, correct, or delete your personal data. Contact us at privacy@omnireply.io to exercise these rights.\n\n## 6. Contact\n\nFor questions about this policy, contact us at privacy@omnireply.io.'}
            />
            <div className="flex items-center justify-between p-4 rounded-xl glass">
              <div>
                <div className="font-semibold text-sm">Publish Page</div>
                <div className="text-xs text-neutral-500">Make this page visible to the public</div>
              </div>
              <Toggle checked={published} onChange={setPublished} />
            </div>
          </div>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {pages.map((p) => {
            const Icon = p.icon;
            return (
              <GlassCard key={p.name} className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-600 dark:text-primary-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display font-bold">{p.name}</div>
                      <div className="text-xs text-neutral-500 font-mono">{p.slug}</div>
                    </div>
                  </div>
                  <Badge tone={p.status === 'published' ? 'success' : 'warning'}>{p.status}</Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-neutral-500 mb-4">
                  <span>{p.words} words</span>
                  <span>·</span>
                  <span>Edited {p.lastEdited}</span>
                </div>
                <div className="flex items-center gap-2 pt-3 border-t border-neutral-200/50 dark:border-neutral-800/50">
                  <Button variant="ghost" size="sm" onClick={() => { setEditing(p.name); setPublished(p.status === 'published'); }}>
                    <Pencil className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-3.5 h-3.5" /> Preview
                  </Button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </AdminPage>
  );
}
