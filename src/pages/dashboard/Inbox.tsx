import { useState } from 'react';
import { MessageSquare, Search, Send, Paperclip, Smile, Phone, MoreVertical, CheckCheck, Bot, User } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  channel: 'WhatsApp' | 'Messenger' | 'Email' | 'Website';
  lastMessage: string;
  time: string;
  unread: number;
  status: 'ai' | 'human' | 'escalated';
  typing?: boolean;
}

interface Message {
  id: string;
  sender: 'customer' | 'agent' | 'ai';
  text: string;
  time: string;
}

const conversations: Conversation[] = [
  { id: 'c1', name: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'WhatsApp', lastMessage: 'Can I get a refund for order #4821?', time: '2m', unread: 3, status: 'ai', typing: true },
  { id: 'c2', name: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Messenger', lastMessage: 'Thanks for the quick help!', time: '8m', unread: 0, status: 'human' },
  { id: 'c3', name: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Email', lastMessage: 'I need to speak with a manager about...', time: '15m', unread: 1, status: 'escalated' },
  { id: 'c4', name: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Website', lastMessage: 'Is the navy blue in stock?', time: '32m', unread: 0, status: 'ai' },
  { id: 'c5', name: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'WhatsApp', lastMessage: 'Perfect, that works for me', time: '1h', unread: 0, status: 'human' },
  { id: 'c6', name: 'Olivia Brooks', avatar: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Messenger', lastMessage: 'Where is my order? It has been 5 days', time: '1h', unread: 2, status: 'escalated' },
  { id: 'c7', name: 'David Kim', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', channel: 'Email', lastMessage: 'Got it, appreciate the update', time: '2h', unread: 0, status: 'ai' },
];

const messages: Message[] = [
  { id: 'm1', sender: 'customer', text: 'Hi, I ordered a pair of headphones on Tuesday and they arrived damaged. The left ear cup is cracked.', time: '10:42 AM' },
  { id: 'm2', sender: 'ai', text: "I'm so sorry to hear that, Sarah! I can definitely help you with a replacement or refund. Could you share your order number?", time: '10:42 AM' },
  { id: 'm3', sender: 'customer', text: 'Order #4821', time: '10:43 AM' },
  { id: 'm4', sender: 'ai', text: 'Thank you! I found your order for the Aurora Wireless Headphones in matte black. Would you prefer a full refund or a replacement shipped express?', time: '10:43 AM' },
  { id: 'm5', sender: 'customer', text: 'Can I get a refund for order #4821?', time: '10:44 AM' },
];

const channelTone = { WhatsApp: 'success', Messenger: 'primary', Email: 'warning', Website: 'neutral' } as const;
const statusBadge = {
  ai: { tone: 'primary' as const, label: 'AI', icon: <Bot className="w-3 h-3" /> },
  human: { tone: 'success' as const, label: 'Human', icon: <User className="w-3 h-3" /> },
  escalated: { tone: 'error' as const, label: 'Escalated', icon: <User className="w-3 h-3" /> },
};

export default function Inbox() {
  const [activeId, setActiveId] = useState('c1');
  const [input, setInput] = useState('');
  const active = conversations.find((c) => c.id === activeId)!;

  return (
    <DashboardPage
      title="Unified Inbox"
      subtitle="All your customer conversations in one place"
      icon={<MessageSquare className="w-5 h-5" />}
      action={<Button size="md"><MessageSquare className="w-4 h-4" /> New Conversation</Button>}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-220px)]">
        {/* Conversation list */}
        <GlassCard hover={false} className="lg:col-span-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-neutral-200/40 dark:border-neutral-800/40">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                placeholder="Search conversations..."
                className="w-full pl-11 pr-4 py-2.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
            </div>
            <div className="flex gap-2 mt-3">
              <Badge tone="primary">All · 24</Badge>
              <Badge tone="neutral">Unread · 6</Badge>
              <Badge tone="error">Escalated · 2</Badge>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`w-full flex items-start gap-3 p-4 border-b border-neutral-200/30 dark:border-neutral-800/30 text-left transition-colors ${activeId === c.id ? 'bg-primary-500/10' : 'hover:bg-primary-500/5'}`}
              >
                <img src={c.avatar} alt={c.name} className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="font-semibold text-sm truncate">{c.name}</span>
                    <span className="text-xs text-neutral-400 flex-shrink-0 ml-2">{c.time}</span>
                  </div>
                  {c.typing ? (
                    <div className="flex items-center gap-1 text-xs text-primary-500">
                      <span className="flex gap-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </span>
                      typing...
                    </div>
                  ) : (
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">{c.lastMessage}</p>
                  )}
                  <div className="flex items-center gap-2 mt-1.5">
                    <Badge tone={channelTone[c.channel]}>{c.channel}</Badge>
                    <Badge tone={statusBadge[c.status].tone}>
                      {statusBadge[c.status].icon}
                      {statusBadge[c.status].label}
                    </Badge>
                    {c.unread > 0 && (
                      <span className="ml-auto w-5 h-5 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center font-bold">{c.unread}</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Chat thread */}
        <GlassCard hover={false} className="lg:col-span-2 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-200/40 dark:border-neutral-800/40">
            <div className="flex items-center gap-3">
              <img src={active.avatar} alt={active.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <div className="font-semibold text-sm">{active.name}</div>
                <div className="text-xs text-success-500 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-success-500" /> Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform"><Phone className="w-4 h-4" /></button>
              <button className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <div className="text-center">
              <span className="text-xs text-neutral-400 px-3 py-1 rounded-full glass">Today</span>
            </div>
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'customer' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[70%] ${m.sender === 'customer' ? '' : 'flex flex-col items-end'}`}>
                  {m.sender === 'ai' && (
                    <div className="flex items-center gap-1.5 mb-1 text-xs text-primary-500 font-semibold">
                      <Bot className="w-3.5 h-3.5" /> AI Assistant
                    </div>
                  )}
                  <div className={`px-4 py-3 rounded-2xl text-sm ${m.sender === 'customer' ? 'glass rounded-tl-sm' : 'bg-primary-600 text-white rounded-tr-sm'}`}>
                    {m.text}
                  </div>
                  <div className={`text-xs text-neutral-400 mt-1 ${m.sender === 'customer' ? '' : 'text-right'} flex items-center gap-1 ${m.sender !== 'customer' ? 'justify-end' : ''}`}>
                    {m.time}
                    {m.sender !== 'customer' && <CheckCheck className="w-3.5 h-3.5 text-primary-500" />}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-200/40 dark:border-neutral-800/40">
            <div className="flex items-center gap-2">
              <button className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0"><Paperclip className="w-4 h-4" /></button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50"
              />
              <button className="w-10 h-10 rounded-xl glass flex items-center justify-center hover:scale-105 transition-transform flex-shrink-0"><Smile className="w-4 h-4" /></button>
              <Button size="md" className="flex-shrink-0"><Send className="w-4 h-4" /></Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </DashboardPage>
  );
}
