import { useState } from 'react';
import { MessageSquare, Plus, Search, Tag, Trash2, Pencil, Zap, Copy } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';

interface QuickReply {
  id: string;
  shortcut: string;
  message: string;
  category: string;
  uses: number;
}

const initialReplies: QuickReply[] = [
  { id: 'qr1', shortcut: '/welcome', message: 'Hi there! Welcome to OmniReply. How can I help you today?', category: 'Greeting', uses: 1284 },
  { id: 'qr2', shortcut: '/hours', message: 'Our business hours are Monday–Friday, 9 AM to 6 PM EST. We are closed on weekends and public holidays.', category: 'Info', uses: 892 },
  { id: 'qr3', shortcut: '/shipping', message: 'Standard shipping takes 3-5 business days. Express shipping (1-2 days) is available for an additional fee. Free shipping on orders over $50!', category: 'Shipping', uses: 1567 },
  { id: 'qr4', shortcut: '/refund', message: 'I would be happy to help with your refund request. Could you please provide your order number so I can look into this for you?', category: 'Returns', uses: 423 },
  { id: 'qr5', shortcut: '/escalate', message: 'I understand this is frustrating. Let me connect you with a senior agent who can resolve this for you right away.', category: 'Support', uses: 178 },
  { id: 'qr6', shortcut: '/thanks', message: 'Thank you for your patience! Is there anything else I can help you with today?', category: 'Closing', uses: 2103 },
  { id: 'qr7', shortcut: '/promo', message: 'Great news! Use code SAVE20 at checkout for 20% off your next order. Valid until the end of this month.', category: 'Sales', uses: 567 },
  { id: 'qr8', shortcut: '/contact', message: 'You can reach us at support@omnireply.ai or call +1 (415) 555-0142. We typically respond within 1 hour during business hours.', category: 'Info', uses: 345 },
];

const categories = ['All', 'Greeting', 'Info', 'Shipping', 'Returns', 'Support', 'Closing', 'Sales'];

export default function QuickReplies() {
  const [replies, setReplies] = useState(initialReplies);
  const [filter, setFilter] = useState('All');
  const [newShortcut, setNewShortcut] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newCategory, setNewCategory] = useState('Greeting');

  const filtered = filter === 'All' ? replies : replies.filter((r) => r.category === filter);
  const totalUses = replies.reduce((sum, r) => sum + r.uses, 0);

  const addReply = () => {
    if (!newShortcut.trim() || !newMessage.trim()) return;
    setReplies([{ id: `qr${Date.now()}`, shortcut: newShortcut, message: newMessage, category: newCategory, uses: 0 }, ...replies]);
    setNewShortcut('');
    setNewMessage('');
  };

  return (
    <DashboardPage
      title="Quick Replies"
      subtitle="Save time with pre-written responses for common questions"
      icon={<MessageSquare className="w-5 h-5" />}
      action={<Button><Plus className="w-4 h-4" /> New Quick Reply</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
        <StatCard title="Total Quick Replies" value={replies.length} icon={<MessageSquare className="w-5 h-5" />} color="text-primary-500" />
        <StatCard title="Times Used" value={totalUses.toLocaleString()} icon={<Zap className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Categories" value={categories.length - 1} icon={<Tag className="w-5 h-5" />} color="text-warning-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add form */}
        <GlassCard hover={false} className="lg:col-span-1 p-6 h-fit">
          <h3 className="font-semibold text-lg mb-4">Add Quick Reply</h3>
          <div className="space-y-4">
            <Input
              label="Shortcut"
              placeholder="/shortcut"
              value={newShortcut}
              onChange={(e) => setNewShortcut(e.target.value)}
              icon={<Zap className="w-4 h-4" />}
            />
            <Select
              label="Category"
              options={categories.slice(1).map((c) => ({ value: c, label: c }))}
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <Textarea
              label="Message"
              placeholder="Type the pre-written response..."
              rows={5}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
            />
            <Button className="w-full" onClick={addReply}><Plus className="w-4 h-4" /> Add Quick Reply</Button>
          </div>
        </GlassCard>

        {/* List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Filter + search */}
          <div className="flex flex-col sm:flex-row gap-3">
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
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                placeholder="Search..."
                className="pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 w-full sm:w-48"
              />
            </div>
          </div>

          {/* Replies */}
          <div className="space-y-3">
            {filtered.map((reply) => (
              <GlassCard key={reply.id} className="p-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="px-3 py-1.5 rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400 font-mono text-sm font-bold">
                      {reply.shortcut}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-neutral-700 dark:text-neutral-300 mb-2">{reply.message}</p>
                    <div className="flex items-center gap-3">
                      <Badge tone="primary"><Tag className="w-3 h-3" /> {reply.category}</Badge>
                      <span className="text-xs text-neutral-400 flex items-center gap-1">
                        <Zap className="w-3 h-3" /> {reply.uses.toLocaleString()} uses
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-primary-500 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      className="w-8 h-8 rounded-lg glass flex items-center justify-center text-neutral-400 hover:text-error-500 transition-colors"
                      onClick={() => setReplies(replies.filter((r) => r.id !== reply.id))}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </DashboardPage>
  );
}
