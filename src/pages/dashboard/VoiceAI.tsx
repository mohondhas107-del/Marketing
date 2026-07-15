import { Phone, Play, Pause, Mic, Settings, Volume2, Globe, Trash2, Download } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { Select } from '../../components/ui/Form';
import { useState } from 'react';

interface VoiceMessage {
  id: string;
  customer: string;
  avatar: string;
  duration: string;
  transcription: string;
  time: string;
  status: 'transcribed' | 'processing';
}

const voiceMessages: VoiceMessage[] = [
  { id: 'v1', customer: 'Sarah Chen', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', duration: '0:24', transcription: 'Hi, I wanted to ask about the warranty on the headphones I purchased last week. Is it covered for accidental damage?', time: '5m ago', status: 'transcribed' },
  { id: 'v2', customer: 'Marcus Webb', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', duration: '0:42', transcription: 'Hello, I am calling about my order number 4820. It says delivered but I have not received it yet. Can you check?', time: '18m ago', status: 'transcribed' },
  { id: 'v3', customer: 'Priya Patel', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', duration: '1:15', transcription: 'I would like to schedule a call with your support team regarding a bulk order for our office. We need about 50 units.', time: '1h ago', status: 'transcribed' },
  { id: 'v4', customer: 'Tomás Rivera', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', duration: '0:18', transcription: 'Processing...', time: '2h ago', status: 'processing' },
  { id: 'v5', customer: 'Yuki Tanaka', avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop', duration: '0:33', transcription: 'Thank you for the quick resolution on my previous ticket. The replacement works perfectly now.', time: '3h ago', status: 'transcribed' },
];

export default function VoiceAI() {
  const [speed, setSpeed] = useState(50);

  return (
    <DashboardPage
      title="Voice AI"
      subtitle="Voice message transcription and AI voice responses"
      icon={<Phone className="w-5 h-5" />}
      action={<Button><Mic className="w-4 h-4" /> Record</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Voice Messages" value="3,847" icon={<Mic className="w-5 h-5" />} trend={8.2} color="text-primary-500" />
        <StatCard title="Transcribed" value="3,712" icon={<Phone className="w-5 h-5" />} color="text-success-500" />
        <StatCard title="Avg Duration" value="0:34" icon={<Play className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Accuracy" value="96.8%" icon={<Volume2 className="w-5 h-5" />} trend={1.4} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Voice messages */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-lg">Recent Voice Messages</h3>
          {voiceMessages.map((v) => (
            <GlassCard key={v.id} className="p-5">
              <div className="flex items-start gap-4">
                <img src={v.avatar} alt={v.customer} className="w-12 h-12 rounded-full object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <span className="font-semibold text-sm">{v.customer}</span>
                      <span className="text-xs text-neutral-400 ml-2">{v.time}</span>
                    </div>
                    <Badge tone={v.status === 'transcribed' ? 'success' : 'warning'}>
                      {v.status === 'transcribed' ? <Mic className="w-3 h-3" /> : <Settings className="w-3 h-3 animate-spin" />}
                      {v.status}
                    </Badge>
                  </div>
                  {/* Audio player mock */}
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-500/5 mb-3">
                    <button className="w-9 h-9 rounded-full bg-primary-600 text-white flex items-center justify-center flex-shrink-0 hover:scale-105 transition-transform">
                      {v.status === 'processing' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                    </button>
                    <div className="flex-1 flex items-center gap-0.5">
                      {Array.from({ length: 32 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-1 rounded-full bg-primary-500/60"
                          style={{ height: `${Math.random() * 16 + 4}px` }}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-neutral-500 font-mono">{v.duration}</span>
                  </div>
                  {/* Transcription */}
                  <div className="flex items-start gap-2">
                    <Mic className="w-4 h-4 text-neutral-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 italic">"{v.transcription}"</p>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Voice settings */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Voice Settings</h3>
          <GlassCard hover={false} className="p-6 space-y-5">
            <Select
              label="Language"
              options={[
                { value: 'en', label: 'English (US)' },
                { value: 'en-uk', label: 'English (UK)' },
                { value: 'es', label: 'Spanish' },
                { value: 'fr', label: 'French' },
                { value: 'de', label: 'German' },
                { value: 'ja', label: 'Japanese' },
              ]}
            />
            <Select
              label="AI Voice"
              options={[
                { value: 'nova', label: 'Nova (Female)' },
                { value: 'atlas', label: 'Atlas (Male)' },
                { value: 'luna', label: 'Luna (Female)' },
                { value: 'orion', label: 'Orion (Male)' },
              ]}
            />
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Voice Speed
              </label>
              <div className="flex items-center gap-3">
                <Volume2 className="w-4 h-4 text-neutral-400" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="flex-1 accent-primary-500"
                />
                <span className="text-sm font-semibold w-10 text-right">{speed}%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Auto-transcribe</span>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Voice responses</span>
              <button className="relative w-11 h-6 rounded-full bg-primary-500 transition-colors">
                <span className="absolute top-0.5 right-0.5 w-5 h-5 rounded-full bg-white transition-transform" />
              </button>
            </div>
            <Button className="w-full"><Globe className="w-4 h-4" /> Save Settings</Button>
          </GlassCard>
        </div>
      </div>
    </DashboardPage>
  );
}
