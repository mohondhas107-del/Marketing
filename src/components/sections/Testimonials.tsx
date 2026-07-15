import { Star, Quote } from 'lucide-react';

const testimonials = [
  { quote: "OmniReply AI handled 80% of our customer queries automatically. Our support team now focuses only on complex cases, and sales went up 35% in three months.", author: 'Sarah Chen', role: 'Head of CX, Lumen Fashion', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { quote: "The image recognition is incredible. A customer sends a photo of a product and the AI knows exactly what it is, checks stock, and closes the sale. Game changer.", author: 'Marcus Okoye', role: 'Founder, TechHub Nigeria', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { quote: "We connected WhatsApp, Messenger, and our website chat in one afternoon. The unified inbox means nothing falls through the cracks anymore.", author: 'Priya Nair', role: 'Operations Director, SpiceRoot', avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { quote: "Response times dropped from hours to seconds. Our customer satisfaction score went from 78% to 94% after switching to OmniReply AI.", author: 'David Park', role: 'CEO, GearUp Sports', avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { quote: "The multi-language support lets us serve customers in 12 countries without hiring a single additional agent. ROI was visible in the first month.", author: 'Elena Rossi', role: 'VP Growth, Bella Casa', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
  { quote: "What used to take a team of 8 agents now takes 2 people plus OmniReply AI. The savings paid for the platform 10x over.", author: 'James Wilson', role: 'COO, HomeEssentials', avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop' },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="reveal inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-5">Testimonials</div>
          <h2 className="reveal reveal-delay-1 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">Loved by teams <span className="text-gradient">worldwide</span></h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={t.author} className={`reveal reveal-delay-${(i % 3) + 1} glass-card rounded-3xl p-7 flex flex-col`}>
              <Quote className="w-8 h-8 text-primary-400 mb-4" />
              <p className="text-neutral-700 dark:text-neutral-200 text-sm leading-relaxed flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-1 mt-4 mb-4">{[...Array(5)].map((_, j) => (<Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />))}</div>
              <div className="flex items-center gap-3">
                <img src={t.avatar} alt={t.author} className="w-11 h-11 rounded-full object-cover ring-2 ring-white/50 dark:ring-white/10" loading="lazy" />
                <div><div className="font-semibold text-sm">{t.author}</div><div className="text-xs text-neutral-500">{t.role}</div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
