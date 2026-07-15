import { useState } from 'react';
import { BookOpen, FileText, Upload, Plus, Trash2, File, FileImage, FileSpreadsheet, HelpCircle, Search, Download, Pencil } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';
import Tabs from '../../components/ui/Tabs';

interface Source {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'image' | 'sheet';
  size: string;
  date: string;
  status: 'processed' | 'processing' | 'failed';
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const sources: Source[] = [
  { id: 's1', name: 'Product Catalog 2024.pdf', type: 'pdf', size: '2.4 MB', date: 'Jul 14, 2024', status: 'processed' },
  { id: 's2', name: 'Return Policy.doc', type: 'doc', size: '142 KB', date: 'Jul 12, 2024', status: 'processed' },
  { id: 's3', name: 'Shipping Rates.xlsx', type: 'sheet', size: '89 KB', date: 'Jul 10, 2024', status: 'processed' },
  { id: 's4', name: 'Brand Guidelines.pdf', type: 'pdf', size: '5.1 MB', date: 'Jul 9, 2024', status: 'processed' },
  { id: 's5', name: 'Size Chart.png', type: 'image', size: '320 KB', date: 'Jul 8, 2024', status: 'processing' },
  { id: 's6', name: 'FAQ Master.doc', type: 'doc', size: '76 KB', date: 'Jul 6, 2024', status: 'processed' },
];

const initialFaqs: FAQ[] = [
  { id: 'f1', question: 'What is your return policy?', answer: 'We offer a 30-day return policy on all unused items in original packaging. Refunds are processed within 5-7 business days.', category: 'Returns' },
  { id: 'f2', question: 'How long does shipping take?', answer: 'Standard shipping takes 3-5 business days within the US. Express shipping (1-2 days) and international options are available at checkout.', category: 'Shipping' },
  { id: 'f3', question: 'Do you offer international shipping?', answer: 'Yes! We ship to over 40 countries worldwide. Shipping costs and delivery times vary by destination.', category: 'Shipping' },
  { id: 'f4', question: 'How can I track my order?', answer: 'Once your order ships, you will receive a tracking link via email and SMS. You can also track it from your account dashboard.', category: 'Orders' },
  { id: 'f5', question: 'What payment methods do you accept?', answer: 'We accept all major credit cards (Visa, Mastercard, Amex), PayPal, Apple Pay, and Google Pay.', category: 'Payments' },
];

const fileIcons = {
  pdf: { icon: FileText, color: 'text-error-500', bg: 'bg-error-500/10' },
  doc: { icon: File, color: 'text-primary-500', bg: 'bg-primary-500/10' },
  image: { icon: FileImage, color: 'text-success-500', bg: 'bg-success-500/10' },
  sheet: { icon: FileSpreadsheet, color: 'text-success-500', bg: 'bg-success-500/10' },
};

const statusTone = { processed: 'success' as const, processing: 'warning' as const, failed: 'error' as const };

export default function KnowledgeBase() {
  const [activeTab, setActiveTab] = useState('sources');
  const [faqs, setFaqs] = useState(initialFaqs);
  const [newQ, setNewQ] = useState('');
  const [newA, setNewA] = useState('');
  const [newCat, setNewCat] = useState('Returns');

  const addFaq = () => {
    if (!newQ.trim() || !newA.trim()) return;
    setFaqs([{ id: `f${Date.now()}`, question: newQ, answer: newA, category: newCat }, ...faqs]);
    setNewQ('');
    setNewA('');
  };

  return (
    <DashboardPage
      title="Knowledge Base"
      subtitle="Train your AI with documents and FAQs"
      icon={<BookOpen className="w-5 h-5" />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Knowledge Sources" value={sources.length} icon={<FileText className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Manual FAQs" value={faqs.length} icon={<HelpCircle className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Training Status" value="98%" icon={<BookOpen className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="mb-6">
        <Tabs
          tabs={[
            { label: 'Knowledge Sources', value: 'sources', icon: <FileText className="w-4 h-4" /> },
            { label: 'Manual FAQs', value: 'faqs', icon: <HelpCircle className="w-4 h-4" /> },
          ]}
          active={activeTab}
          onChange={setActiveTab}
        />
      </div>

      {activeTab === 'sources' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upload area */}
          <GlassCard hover={false} className="lg:col-span-1 p-6 h-fit">
            <h3 className="font-semibold text-lg mb-4">Upload Document</h3>
            <div className="border-2 border-dashed border-neutral-200/60 dark:border-neutral-800/60 rounded-2xl p-8 text-center hover:border-primary-500/50 hover:bg-primary-500/5 transition-all cursor-pointer">
              <div className="w-14 h-14 rounded-2xl bg-primary-500/10 flex items-center justify-center mx-auto mb-3">
                <Upload className="w-7 h-7 text-primary-500" />
              </div>
              <p className="font-semibold text-sm mb-1">Drop files here</p>
              <p className="text-xs text-neutral-400 mb-3">or click to browse</p>
              <p className="text-xs text-neutral-400">PDF, DOC, DOCX, XLS, PNG up to 20MB</p>
            </div>
            <div className="mt-4 space-y-2">
              <Select
                label="Processing Mode"
                options={[
                  { value: 'auto', label: 'Automatic (AI Extract)' },
                  { value: 'manual', label: 'Manual Review' },
                ]}
              />
            </div>
            <Button className="w-full mt-4"><Upload className="w-4 h-4" /> Upload File</Button>
          </GlassCard>

          {/* File list */}
          <div className="lg:col-span-2 space-y-3">
            {sources.map((src) => {
              const { icon: Icon, color, bg } = fileIcons[src.type];
              return (
                <GlassCard key={src.id} className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl ${bg} flex items-center justify-center ${color} flex-shrink-0`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{src.name}</div>
                      <div className="text-xs text-neutral-500 flex items-center gap-2 mt-0.5">
                        <span>{src.size}</span>
                        <span>·</span>
                        <span>{src.date}</span>
                      </div>
                    </div>
                    <Badge tone={statusTone[src.status]}>{src.status}</Badge>
                    <div className="flex gap-1">
                      <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'faqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add FAQ form */}
          <GlassCard hover={false} className="lg:col-span-1 p-6 h-fit">
            <h3 className="font-semibold text-lg mb-4">Add FAQ</h3>
            <div className="space-y-4">
              <Select
                label="Category"
                options={[
                  { value: 'Returns', label: 'Returns' },
                  { value: 'Shipping', label: 'Shipping' },
                  { value: 'Orders', label: 'Orders' },
                  { value: 'Payments', label: 'Payments' },
                  { value: 'Products', label: 'Products' },
                  { value: 'Account', label: 'Account' },
                ]}
                value={newCat}
                onChange={(e) => setNewCat(e.target.value)}
              />
              <Input
                label="Question"
                placeholder="What does the customer ask?"
                value={newQ}
                onChange={(e) => setNewQ(e.target.value)}
              />
              <Textarea
                label="Answer"
                placeholder="The response your AI should give..."
                rows={4}
                value={newA}
                onChange={(e) => setNewA(e.target.value)}
              />
              <Button className="w-full" onClick={addFaq}><Plus className="w-4 h-4" /> Add FAQ</Button>
            </div>
          </GlassCard>

          {/* FAQ list */}
          <div className="lg:col-span-2 space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                placeholder="Search FAQs..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
            </div>
            {faqs.map((faq) => (
              <GlassCard key={faq.id} className="p-5">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <Badge tone="primary">{faq.category}</Badge>
                    <span className="font-semibold text-sm">{faq.question}</span>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"
                      onClick={() => setFaqs(faqs.filter((f) => f.id !== faq.id))}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 pl-1">{faq.answer}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </DashboardPage>
  );
}
