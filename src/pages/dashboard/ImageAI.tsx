import { Image, Upload, Scan, CheckCircle2, TrendingUp, Sparkles } from 'lucide-react';
import DashboardPage from './DashboardPage';
import GlassCard from '../../components/ui/GlassCard';
import StatCard from '../../components/ui/StatCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Progress from '../../components/ui/Progress';

interface Recognition {
  id: string;
  image: string;
  detected: string;
  confidence: number;
  category: string;
  time: string;
}

const recognitions: Recognition[] = [
  { id: 'r1', image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Aurora Wireless Headphones', confidence: 97, category: 'Electronics', time: '2m ago' },
  { id: 'r2', image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Pulse Smart Watch', confidence: 94, category: 'Wearables', time: '15m ago' },
  { id: 'r3', image: 'https://images.pexels.com/photos/1279107/pexels-photo-1279107.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Nimbus Bluetooth Speaker', confidence: 91, category: 'Audio', time: '32m ago' },
  { id: 'r4', image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Vertex Mechanical Keyboard', confidence: 89, category: 'Accessories', time: '1h ago' },
  { id: 'r5', image: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Lumen Desk Lamp', confidence: 85, category: 'Home', time: '2h ago' },
  { id: 'r6', image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Echo Noise-Canceling Earbuds', confidence: 96, category: 'Audio', time: '3h ago' },
  { id: 'r7', image: 'https://images.pexels.com/photos/4526473/pexels-photo-4526473.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Flux Wireless Charger', confidence: 93, category: 'Accessories', time: '4h ago' },
  { id: 'r8', image: 'https://images.pexels.com/photos/3662850/pexels-photo-3662850.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop', detected: 'Orbit Webcam 4K', confidence: 88, category: 'Electronics', time: '5h ago' },
];

export default function ImageAI() {
  return (
    <DashboardPage
      title="Image Recognition"
      subtitle="AI-powered product detection from images"
      icon={<Image className="w-5 h-5" />}
      action={<Button><Scan className="w-4 h-4" /> Scan Image</Button>}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        <StatCard title="Total Scans" value="12,847" icon={<Scan className="w-5 h-5" />} trend={15.2} color="text-primary-500" />
        <StatCard title="Avg Confidence" value="92.4%" icon={<TrendingUp className="w-5 h-5" />} trend={2.8} color="text-success-500" />
        <StatCard title="Products Detected" value="847" icon={<Image className="w-5 h-5" />} color="text-warning-500" />
        <StatCard title="Processing Time" value="0.8s" icon={<Sparkles className="w-5 h-5" />} trend={-12.4} color="text-primary-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Upload area */}
        <GlassCard hover={false} className="p-6 lg:col-span-1">
          <h3 className="font-semibold mb-4">Upload Image</h3>
          <div className="border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl p-8 text-center hover:border-primary-500 transition-colors cursor-pointer">
            <div className="w-16 h-16 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-500 mx-auto mb-4">
              <Upload className="w-8 h-8" />
            </div>
            <p className="text-sm font-medium mb-1">Drop image here</p>
            <p className="text-xs text-neutral-500 mb-4">PNG, JPG up to 10MB</p>
            <Button size="sm"><Upload className="w-3.5 h-3.5" /> Choose File</Button>
          </div>
          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" /> Supports batch upload
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" /> Real-time detection
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-success-500" /> Auto-tag products
            </div>
          </div>
        </GlassCard>

        {/* Recent recognitions */}
        <div className="lg:col-span-2">
          <h3 className="font-semibold text-lg mb-4">Recent Recognitions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {recognitions.slice(0, 4).map((r) => (
              <GlassCard key={r.id} className="p-4">
                <div className="flex gap-3">
                  <img src={r.image} alt={r.detected} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <Badge tone="primary">{r.category}</Badge>
                      <span className="text-xs text-neutral-400">{r.time}</span>
                    </div>
                    <h4 className="font-semibold text-sm mb-2 truncate">{r.detected}</h4>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-neutral-500">Confidence</span>
                        <span className={`font-bold ${r.confidence >= 90 ? 'text-success-500' : 'text-warning-500'}`}>{r.confidence}%</span>
                      </div>
                      <Progress value={r.confidence} max={100} color={r.confidence >= 90 ? 'bg-success-500' : 'bg-warning-500'} size="sm" />
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>

      {/* Full grid */}
      <h3 className="font-semibold text-lg mb-4">All Recognitions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {recognitions.map((r) => (
          <GlassCard key={r.id} className="p-4">
            <div className="rounded-xl overflow-hidden mb-3 h-32">
              <img src={r.image} alt={r.detected} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between mb-2">
              <Badge tone="neutral">{r.category}</Badge>
              <span className="text-xs text-neutral-400">{r.time}</span>
            </div>
            <h4 className="font-semibold text-sm mb-2 truncate">{r.detected}</h4>
            <div className="flex items-center gap-2">
              <Progress value={r.confidence} max={100} color={r.confidence >= 90 ? 'bg-success-500' : 'bg-warning-500'} size="sm" />
              <span className={`text-xs font-bold ${r.confidence >= 90 ? 'text-success-500' : 'text-warning-500'}`}>{r.confidence}%</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardPage>
  );
}
