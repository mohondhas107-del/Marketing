import { Link } from 'react-router-dom';
import {
  Newspaper, ArrowRight, Calendar, Clock, Search, Tag, TrendingUp,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const featured = {
  slug: 'ai-cart-recovery-whatsapp',
  category: 'E-commerce',
  title: 'How AI cart recovery on WhatsApp can recover 45% of abandoned sales',
  excerpt: 'Abandoned carts cost e-commerce stores billions every year. Here is how always-on AI agents on WhatsApp and Messenger recover revenue that traditional email reminders leave on the table.',
  author: 'Sarah Chen', date: 'Jul 8, 2026', readTime: '7 min read',
  gradient: 'from-primary-500/30 to-accent-500/30',
};

const posts = [
  { slug: 'voice-ai-customer-support', category: 'AI', title: 'Voice AI is quietly transforming customer support quality assurance', excerpt: 'Why scoring 100% of calls with AI instead of sampling 2% changes everything about how support teams improve.', author: 'Marcus Reyes', date: 'Jul 3, 2026', readTime: '6 min read', gradient: 'from-primary-500/20 to-accent-500/20' },
  { slug: 'image-recognition-retail', category: 'Retail', title: 'From photo to purchase: image recognition in modern retail chat', excerpt: 'Customers are shopping with cameras. We break down how visual product search is becoming the new product page.', author: 'Lena Park', date: 'Jun 28, 2026', readTime: '5 min read', gradient: 'from-accent-500/20 to-success-500/20' },
  { slug: 'multilingual-ai-global', category: 'Localization', title: 'Selling globally with one AI: the power of 50-language support', excerpt: 'Hiring multilingual support staff does not scale. Native AI translation lets a single agent serve the whole world.', author: 'David Okafor', date: 'Jun 22, 2026', readTime: '8 min read', gradient: 'from-warning-500/20 to-rose-500/20' },
  { slug: 'restaurant-reservation-ai', category: 'Restaurants', title: 'No more missed calls: how restaurants fill tables with WhatsApp AI', excerpt: 'During the dinner rush, every unanswered call is lost revenue. AI agents book tables and take orders without picking up the phone.', author: 'Aisha Bello', date: 'Jun 15, 2026', readTime: '5 min read', gradient: 'from-success-500/20 to-primary-500/20' },
  { slug: 'real-estate-speed-lead', category: 'Real Estate', title: 'Speed-to-lead: why the first agent to reply wins the listing', excerpt: 'In real estate, response time is everything. We show how AI gets you from inquiry to booked viewing in under 60 seconds.', author: 'Tom Becker', date: 'Jun 9, 2026', readTime: '6 min read', gradient: 'from-primary-500/20 to-warning-500/20' },
  { slug: 'workflow-builder-guide', category: 'Product', title: 'Building your first AI workflow: a no-code guide', excerpt: 'A step-by-step walkthrough of creating a custom conversation routing workflow with OmniReply’s visual builder.', author: 'Priya Nair', date: 'Jun 2, 2026', readTime: '9 min read', gradient: 'from-rose-500/20 to-accent-500/20' },
  { slug: 'ai-training-best-practices', category: 'AI', title: '5 best practices for training your AI on company knowledge', excerpt: 'Your AI is only as good as what it knows. Here is how to feed it the right data for accurate, on-brand replies.', author: 'Sarah Chen', date: 'May 27, 2026', readTime: '7 min read', gradient: 'from-accent-500/20 to-primary-500/20' },
  { slug: 'omnichannel-inbox-roi', category: 'Product', title: 'The hidden ROI of a unified omnichannel inbox', excerpt: 'Juggling five inboxes is costing your team more than you think. We quantify the time and revenue saved by going unified.', author: 'Marcus Reyes', date: 'May 20, 2026', readTime: '6 min read', gradient: 'from-success-500/20 to-accent-500/20' },
];

const categories = ['All', 'AI', 'E-commerce', 'Retail', 'Restaurants', 'Real Estate', 'Product', 'Localization'];

export default function Blog() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-12 lg:pt-44 lg:pb-16 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-primary-300/30" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-accent-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-primary-700 dark:text-primary-300 mb-6 animate-fade-up">
              <Newspaper className="w-4 h-4" /> Blog
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl mx-auto animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Insights on <span className="text-gradient">AI customer experience</span>
            </h1>
            <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Strategies, product updates, and stories from the front line of conversational AI and sales automation.
            </p>
          </div>
        </section>

        {/* Featured post */}
        <section className="pb-12">
          <div className="max-w-7xl mx-auto px-6">
            <Link to={`/blog/${featured.slug}`} className="glass-strong rounded-4xl overflow-hidden block group hover:shadow-glass-lg transition-shadow">
              <div className="grid lg:grid-cols-2">
                <div className={`relative aspect-video lg:aspect-auto bg-gradient-to-br ${featured.gradient} min-h-[260px] flex items-center justify-center`}>
                  <TrendingUp className="w-20 h-20 text-white/40" />
                  <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold">Featured</span>
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-500 mb-3"><Tag className="w-3.5 h-3.5" /> {featured.category}</span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{featured.title}</h2>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-5">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-sm text-neutral-500">
                    <span className="font-medium text-neutral-700 dark:text-neutral-300">{featured.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {featured.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {featured.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Category filter */}
        <section className="pb-6">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-center gap-2">
            {categories.map((c, i) => (
              <button key={c} className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${i === 0 ? 'bg-primary-600 text-white shadow-glow' : 'glass text-neutral-600 dark:text-neutral-300 hover:scale-105'}`}>{c}</button>
            ))}
          </div>
        </section>

        {/* Posts grid */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 transition-transform block">
                  <div className={`relative aspect-video bg-gradient-to-br ${p.gradient} flex items-center justify-center`}>
                    <Newspaper className="w-12 h-12 text-white/30" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold">{p.category}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-lg font-semibold leading-snug mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{p.title}</h3>
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-4 line-clamp-2">{p.excerpt}</p>
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <span className="font-medium text-neutral-700 dark:text-neutral-300">{p.author}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {p.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {p.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20">
          <div className="max-w-5xl mx-auto px-6">
            <div className="glass-strong rounded-5xl p-10 sm:p-14 text-center relative overflow-hidden">
              <div className="absolute inset-0 -z-10"><div className="mesh-blob bg-primary-300/30" style={{ width: 400, height: 400, top: '-20%', left: '30%' }} /></div>
              <h2 className="font-display text-3xl font-bold tracking-tight mb-3">Get the best of OmniReply in your inbox</h2>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mx-auto mb-8">One email per month with AI CX strategies, product updates, and customer stories. No spam.</p>
              <form className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
                <div className="relative w-full sm:flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input type="email" required placeholder="you@company.com" className="w-full pl-12 pr-4 py-3.5 rounded-xl glass text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/50 transition-all" />
                </div>
                <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-semibold shadow-glow transition-all hover:scale-105 active:scale-95 whitespace-nowrap">
                  Subscribe <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
