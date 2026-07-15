import { HelpCircle, ChevronDown, Mail, MessageSquare, Book, Video, LifeBuoy, Send } from 'lucide-react';
import { useState } from 'react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Input, Textarea, Select } from '../../components/ui/Form';

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  { id: 'f1', question: 'How do I connect a new channel?', answer: 'Navigate to the channel settings page (WhatsApp, Messenger, Email, or Website Chat) and follow the connection wizard. Each channel has specific setup instructions provided on its configuration page.' },
  { id: 'f2', question: 'How does AI training work?', answer: 'OmniReply uses your past conversations, product catalog, and knowledge base to train its AI model. You can add new training data sources from the AI Training page and retrain the model at any time.' },
  { id: 'f3', question: 'Can I customize the chat widget?', answer: 'Yes! Go to the Website Chat page to customize the widget color, position, greeting message, and more. You can also preview changes in real-time before publishing.' },
  { id: 'f4', question: 'How do I escalate a conversation to a human agent?', answer: 'Conversations are automatically escalated when the AI confidence is low or the customer requests it. You can also manually escalate from the Unified Inbox by changing the conversation status.' },
  { id: 'f5', question: 'What are broadcast campaigns?', answer: 'Broadcast campaigns let you send messages to a group of contacts at once. You can target specific audiences, schedule sends, and track open rates from the Broadcast page.' },
  { id: 'f6', question: 'How is pricing calculated?', answer: 'Pricing is based on your plan tier and usage. The Pro plan includes 10,000 conversations and 50,000 AI messages per month. Additional usage is billed at the end of each cycle.' },
];

const docs = [
  { id: 'd1', title: 'Getting Started Guide', description: 'Set up your OmniReply account in 5 minutes', icon: Book, category: 'Basics' },
  { id: 'd2', title: 'AI Training Best Practices', description: 'Learn how to optimize your AI model', icon: Book, category: 'AI' },
  { id: 'd3', title: 'Workflow Automation', description: 'Create powerful automated workflows', icon: Book, category: 'Automation' },
  { id: 'd4', title: 'API Integration Guide', description: 'Connect OmniReply with your stack', icon: Book, category: 'Developer' },
  { id: 'd5', title: 'Video Tutorials', description: 'Watch step-by-step walkthroughs', icon: Video, category: 'Videos' },
  { id: 'd6', title: 'Troubleshooting Guide', description: 'Solve common issues quickly', icon: LifeBuoy, category: 'Support' },
];

export default function Help() {
  const [openFaq, setOpenFaq] = useState<string | null>('f1');

  return (
    <DashboardPage
      title="Help Center"
      subtitle="Find answers and get support"
      icon={<HelpCircle className="w-5 h-5" />}
      action={<Button><MessageSquare className="w-4 h-4" /> Live Chat</Button>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* FAQ */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold text-lg mb-4">Frequently Asked Questions</h3>
          <div className="space-y-3">
            {faqs.map((f) => (
              <GlassCard key={f.id} hover={false} className="overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === f.id ? null : f.id)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-sm">{f.question}</span>
                  <ChevronDown className={`w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform ${openFaq === f.id ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === f.id && (
                  <div className="px-5 pb-5 text-sm text-neutral-600 dark:text-neutral-300">
                    {f.answer}
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Contact support */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Contact Support</h3>
          <GlassCard hover={false} className="p-6">
            <div className="space-y-4">
              <Input label="Your Name" placeholder="John Doe" />
              <Input label="Email" type="email" placeholder="john@example.com" />
              <Select
                label="Category"
                options={[
                  { value: 'general', label: 'General Inquiry' },
                  { value: 'technical', label: 'Technical Issue' },
                  { value: 'billing', label: 'Billing Question' },
                  { value: 'feature', label: 'Feature Request' },
                ]}
              />
              <Textarea label="Message" placeholder="Describe your issue..." rows={4} />
              <Button className="w-full"><Send className="w-4 h-4" /> Send Message</Button>
            </div>
            <div className="mt-6 pt-6 border-t border-neutral-200/40 dark:border-neutral-800/40 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-9 h-9 rounded-xl bg-primary-500/10 flex items-center justify-center text-primary-500"><Mail className="w-4 h-4" /></div>
                <div>
                  <div className="font-medium">Email Support</div>
                  <div className="text-xs text-neutral-500">support@omnireply.ai</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-9 h-9 rounded-xl bg-success-500/10 flex items-center justify-center text-success-500"><MessageSquare className="w-4 h-4" /></div>
                <div>
                  <div className="font-medium">Live Chat</div>
                  <div className="text-xs text-neutral-500">Available 24/7</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Documentation links */}
      <h3 className="font-semibold text-lg mb-4">Documentation</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {docs.map((d) => {
          const Icon = d.icon;
          return (
            <GlassCard key={d.id} className="p-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <Badge tone="neutral">{d.category}</Badge>
                  <h4 className="font-semibold text-sm mt-2 mb-1">{d.title}</h4>
                  <p className="text-xs text-neutral-500">{d.description}</p>
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </DashboardPage>
  );
}
