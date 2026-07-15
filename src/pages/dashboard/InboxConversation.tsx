import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Send, Paperclip, Smile, Phone, Video, MoreVertical,
  CheckCheck, Bot, User, Mail, MapPin, Clock, ShoppingBag, Tag,
  MessageCircle, Calendar, Star, Zap, FileText, Image as ImageIcon,
} from 'lucide-react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';

interface Message {
  id: string;
  sender: 'customer' | 'agent' | 'ai';
  text: string;
  time: string;
  attachment?: { type: 'image' | 'file'; name: string; size?: string };
}

const messageThread: Message[] = [
  { id: 'm1', sender: 'customer', text: 'Hi, I ordered a pair of headphones on Tuesday and they arrived damaged. The left ear cup is cracked.', time: '10:42 AM' },
  { id: 'm2', sender: 'ai', text: "I'm so sorry to hear that! I can definitely help you with a replacement or refund. Could you share your order number?", time: '10:42 AM' },
  { id: 'm3', sender: 'customer', text: 'Order #4821', time: '10:43 AM' },
  { id: 'm4', sender: 'ai', text: 'Thank you! I found your order for the Aurora Wireless Headphones in matte black. Would you prefer a full refund or a replacement shipped express?', time: '10:43 AM' },
  { id: 'm5', sender: 'customer', text: 'Can I get a refund for order #4821?', time: '10:44 AM' },
  { id: 'm6', sender: 'customer', text: 'Here is a photo of the damage:', time: '10:44 AM', attachment: { type: 'image', name: 'damaged_headphones.jpg', size: '2.1 MB' } },
  { id: 'm7', sender: 'agent', text: "Hi Sarah, I've taken over from the AI assistant. I can see the damage in your photo. I'll process a full refund of $189.00 to your original payment method right away.", time: '10:50 AM' },
  { id: 'm8', sender: 'agent', text: 'The refund should appear on your card within 3-5 business days. You can keep or dispose of the damaged headphones — no need to return them. I apologize for the inconvenience!', time: '10:51 AM' },
  { id: 'm9', sender: 'customer', text: 'Thank you so much! That is very helpful. I appreciate the quick resolution.', time: '10:53 AM' },
  { id: 'm10', sender: 'agent', text: 'You are very welcome, Sarah! Is there anything else I can help you with today?', time: '10:53 AM' },
];

export default function InboxConversation() {
  const { conversationId } = useParams();
  const [input, setInput] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);

  return (
    <DashboardLayout>
      <div className="flex flex-col h-[calc(100vh-120px)]">
        {/* Back link + header */}
        <div className="flex items-center gap-3 mb-4">
          <Link to="/dashboard/inbox" className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-xl font-bold truncate">Conversation {conversationId || '#c1'}</h1>
            <p className="text-sm text-neutral-500">Sarah Chen · WhatsApp · Started 10:42 AM</p>
          </div>
          <Badge tone="error"><User className="w-3 h-3" /> Escalated</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
          {/* Chat area */}
          <GlassCard hover={false} className="lg:col-span-2 flex flex-col overflow-hidden">
            {/* Chat header */}
            <div className="flex items-center justify-between p-4 border-b border-neutral-200/40 dark:border-neutral-800/40">
              <div className="flex items-center gap-3">
                <Avatar
                  src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop"
                  alt="Sarah Chen"
                  size="md"
                />
                <div>
                  <div className="font-semibold text-sm">Sarah Chen</div>
                  <div className="text-xs text-success-500 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-success-500" /> Online
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform">
                  <Phone className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform">
                  <Video className="w-4 h-4" />
                </button>
                <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="text-center">
                <span className="text-xs text-neutral-400 px-3 py-1 rounded-full glass">Today · Jul 15, 2024</span>
              </div>
              {messageThread.map((m) => (
                <div key={m.id} className={`flex ${m.sender === 'customer' ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[75%] ${m.sender === 'customer' ? '' : 'flex flex-col items-end'}`}>
                    {m.sender === 'ai' && (
                      <div className="flex items-center gap-1.5 mb-1 text-xs text-primary-500 font-semibold">
                        <Bot className="w-3.5 h-3.5" /> AI Assistant
                      </div>
                    )}
                    {m.sender === 'agent' && (
                      <div className="flex items-center gap-1.5 mb-1 text-xs text-success-500 font-semibold">
                        <User className="w-3.5 h-3.5" /> Agent · You
                      </div>
                    )}
                    <div className={`px-4 py-3 rounded-2xl text-sm ${m.sender === 'customer' ? 'glass rounded-tl-sm' : m.sender === 'ai' ? 'bg-primary-600 text-white rounded-tr-sm' : 'bg-success-600 text-white rounded-tr-sm'}`}>
                      {m.text}
                      {m.attachment && (
                        <div className={`mt-2 p-2 rounded-xl flex items-center gap-2 ${m.sender === 'customer' ? 'bg-neutral-500/10' : 'bg-white/20'}`}>
                          {m.attachment.type === 'image' ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold truncate">{m.attachment.name}</div>
                            {m.attachment.size && <div className="text-xs opacity-70">{m.attachment.size}</div>}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className={`text-xs text-neutral-400 mt-1 flex items-center gap-1 ${m.sender !== 'customer' ? 'justify-end' : ''}`}>
                      {m.time}
                      {m.sender !== 'customer' && <CheckCheck className="w-3.5 h-3.5 text-primary-500" />}
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              <div className="flex justify-start">
                <div className="glass rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
              {showEmoji && (
                <div className="mb-2 p-3 rounded-xl glass flex gap-2 flex-wrap">
                  {['😀', '😍', '👍', '🎉', '🙏', '💡', '✅', '❤️', '😅', '🤝'].map((emoji) => (
                    <button
                      key={emoji}
                      onClick={() => { setInput(input + emoji); setShowEmoji(false); }}
                      className="text-xl hover:scale-125 transition-transform"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0">
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && input.trim()) { setInput(''); } }}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                />
                <button
                  onClick={() => setShowEmoji(!showEmoji)}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0"
                >
                  <Smile className="w-4 h-4" />
                </button>
                <Button size="md" className="flex-shrink-0" onClick={() => setInput('')} disabled={!input.trim()}>
                  <Send className="w-4 h-4" /> Send
                </Button>
              </div>
            </div>
          </GlassCard>

          {/* Contact info sidebar */}
          <div className="space-y-4 overflow-y-auto">
            {/* Contact card */}
            <GlassCard hover={false} className="p-6 text-center">
              <Avatar
                src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop"
                alt="Sarah Chen"
                size="xl"
                className="mx-auto mb-3"
              />
              <h3 className="font-semibold text-lg">Sarah Chen</h3>
              <p className="text-sm text-neutral-500 mb-3">Customer since Jan 2024</p>
              <div className="flex justify-center gap-2">
                <Badge tone="success"><MessageCircle className="w-3 h-3" /> VIP</Badge>
                <Badge tone="primary"><Star className="w-3 h-3" /> 4.9 CSAT</Badge>
              </div>
            </GlassCard>

            {/* Contact details */}
            <GlassCard hover={false} className="p-5">
              <h4 className="font-semibold text-sm mb-3">Contact Details</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center text-primary-500 flex-shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-neutral-600 dark:text-neutral-400 truncate">sarah.chen@email.com</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-success-500/10 flex items-center justify-center text-success-500 flex-shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-neutral-600 dark:text-neutral-400">+1 (415) 555-0142</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-warning-500/10 flex items-center justify-center text-warning-500 flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-neutral-600 dark:text-neutral-400">San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-accent-500/10 flex items-center justify-center text-accent-500 flex-shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-neutral-600 dark:text-neutral-400">UTC-8 · 10:53 AM</span>
                </div>
              </div>
            </GlassCard>

            {/* Recent orders */}
            <GlassCard hover={false} className="p-5">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-primary-500" /> Recent Orders
              </h4>
              <div className="space-y-2">
                {[
                  { id: '#4821', item: 'Aurora Wireless Headphones', value: '$189.00', status: 'Refunded', tone: 'warning' as const },
                  { id: '#4670', item: 'Pulse Bluetooth Speaker', value: '$79.00', status: 'Delivered', tone: 'success' as const },
                  { id: '#4512', item: 'Nova Earbuds Pro', value: '$149.00', status: 'Delivered', tone: 'success' as const },
                ].map((order) => (
                  <div key={order.id} className="p-3 rounded-xl bg-neutral-500/5 border border-neutral-200/30 dark:border-neutral-800/30">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-xs">{order.id}</span>
                      <Badge tone={order.tone}>{order.status}</Badge>
                    </div>
                    <div className="text-xs text-neutral-500 truncate">{order.item}</div>
                    <div className="text-xs font-bold text-primary-600 dark:text-primary-400 mt-1">{order.value}</div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Tags */}
            <GlassCard hover={false} className="p-5">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary-500" /> Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {['VIP', 'Repeat Buyer', 'Electronics', 'Refund', 'WhatsApp'].map((tag) => (
                  <span key={tag} className="px-2.5 py-1 rounded-lg bg-primary-500/10 text-primary-600 dark:text-primary-400 text-xs font-semibold">
                    {tag}
                  </span>
                ))}
                <button className="px-2.5 py-1 rounded-lg border border-dashed border-neutral-300 dark:border-neutral-700 text-xs text-neutral-400 hover:text-primary-500 hover:border-primary-500 transition-colors">
                  + Add Tag
                </button>
              </div>
            </GlassCard>

            {/* Quick actions */}
            <GlassCard hover={false} className="p-5">
              <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary-500" /> Quick Actions
              </h4>
              <div className="space-y-2">
                <Button variant="secondary" size="sm" className="w-full justify-start"><Calendar className="w-4 h-4" /> Schedule Appointment</Button>
                <Button variant="secondary" size="sm" className="w-full justify-start"><ShoppingBag className="w-4 h-4" /> Create Order</Button>
                <Button variant="secondary" size="sm" className="w-full justify-start"><FileText className="w-4 h-4" /> Create Ticket</Button>
                <Button variant="danger" size="sm" className="w-full justify-start"><User className="w-4 h-4" /> Block Customer</Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
