import { Link, useParams } from 'react-router-dom';
import {
  Calendar, Clock, Tag, ArrowLeft, ArrowRight, Share2, Twitter, Linkedin,
  BookOpen, Newspaper,
} from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const article = {
  slug: 'ai-cart-recovery-whatsapp',
  category: 'E-commerce',
  title: 'How AI cart recovery on WhatsApp can recover 45% of abandoned sales',
  excerpt: 'Abandoned carts cost e-commerce stores billions every year. Here is how always-on AI agents on WhatsApp and Messenger recover revenue that traditional email reminders leave on the table.',
  author: { name: 'Sarah Chen', role: 'Head of Content', bio: 'Sarah writes about conversational AI and e-commerce automation. Before OmniReply, she led growth marketing at two DTC brands.' },
  date: 'July 8, 2026', readTime: '7 min read',
};

const content = [
  { type: 'p', text: 'Every e-commerce store knows the statistic by heart: roughly 70% of shopping carts are abandoned before checkout. For a store doing $100,000 a month in revenue, that is $230,000 in nearly-closed sales walking away each month. For decades, the industry’s answer has been the same: a recovery email, sent an hour later, that most customers never open.' },
  { type: 'h2', text: 'Why email recovery is running out of steam' },
  { type: 'p', text: 'Email open rates for cart-recovery messages hover around 20% and click-through rates sit below 5%. That means 95% of the customers you are trying to win back never engage with your message at all. The reason is simple: email is not where the customer is anymore. They are on WhatsApp, Messenger, and Instagram — checking messages from friends, not refreshing an inbox.' },
  { type: 'p', text: 'Conversational channels flip the economics. WhatsApp messages have open rates above 90% and are typically read within three minutes. When a cart-recovery nudge arrives in the same thread a customer uses to talk to their family, it gets attention.' },
  { type: 'h2', text: 'How AI agents change the recovery game' },
  { type: 'p', text: 'A traditional cart-recovery email is a one-way broadcast. An AI agent on WhatsApp is a two-way conversation. When a customer abandons a cart, the AI can message them with a personalized nudge — and then answer their questions in real time.' },
  { type: 'quote', text: 'The difference between a 5% click rate and a 45% recovery rate is not a better subject line. It is the ability to have a conversation the moment the customer has a question.' },
  { type: 'p', text: 'Here is what a typical AI-recovered conversation looks like: the agent sends a friendly message mentioning the exact items left in the cart. The customer replies with a concern — "is shipping really free?" or "does this come in another color?" The AI answers instantly, applies a small discount if the store allows it, and sends a one-tap checkout link. The order closes inside the chat, without the customer ever returning to the website.' },
  { type: 'h2', text: 'The three ingredients that make it work' },
  { type: 'p', text: 'First, timing. The AI agent sends the recovery message within 15 minutes of abandonment — the window where purchase intent is still warm. Second, context. Because the AI is trained on your product catalog, it can answer spec questions and suggest alternatives the moment the customer hesitates. Third, frictionless checkout. An in-chat payment link means the customer completes the purchase without leaving the conversation.' },
  { type: 'p', text: 'Stores that deploy OmniReply AI for cart recovery typically see 40-50% of abandoned carts convert within the first two weeks. That is not a marginal improvement over email — it is an order of magnitude.' },
  { type: 'h2', text: 'Getting started' },
  { type: 'p', text: 'The best part: setting up AI cart recovery takes minutes, not weeks. Connect your Shopify or WooCommerce store, enable the recovery workflow, and customize the message tone. The AI handles the rest — deciding when to nudge, what to say, and when to offer a discount. You can watch recovered revenue climb in real time from your analytics dashboard.' },
];

const related = [
  { slug: 'multilingual-ai-global', category: 'Localization', title: 'Selling globally with one AI: the power of 50-language support', date: 'Jun 22, 2026', readTime: '8 min read', gradient: 'from-warning-500/20 to-rose-500/20' },
  { slug: 'image-recognition-retail', category: 'Retail', title: 'From photo to purchase: image recognition in modern retail chat', date: 'Jun 28, 2026', readTime: '5 min read', gradient: 'from-accent-500/20 to-success-500/20' },
  { slug: 'ai-training-best-practices', category: 'AI', title: '5 best practices for training your AI on company knowledge', date: 'May 27, 2026', readTime: '7 min read', gradient: 'from-accent-500/20 to-primary-500/20' },
];

export default function BlogPost() {
  const { slug } = useParams();
  const post = slug && slug !== article.slug ? article : article;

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
          <div className="max-w-3xl mx-auto px-6">
            <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-500 hover:gap-2.5 transition-all mb-6">
              <ArrowLeft className="w-4 h-4" /> Back to blog
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-500 mb-4"><Tag className="w-3.5 h-3.5" /> {post.category}</span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">{post.title}</h1>
            <p className="mt-5 text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">{post.excerpt}</p>
            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-neutral-500">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">SC</div>
                <span className="font-medium text-neutral-700 dark:text-neutral-300">{post.author.name}</span>
              </div>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
            </div>
          </div>
        </section>

        {/* Cover */}
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-6">
            <div className="aspect-[21/9] rounded-4xl bg-gradient-to-br from-primary-500/25 to-accent-500/25 flex items-center justify-center">
              <BookOpen className="w-20 h-20 text-white/30" />
            </div>
          </div>
        </section>

        {/* Article body */}
        <section className="pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <article className="prose-content space-y-6">
              {content.map((block, i) => {
                if (block.type === 'h2') return <h2 key={i} className="font-display text-2xl sm:text-3xl font-bold tracking-tight pt-6">{block.text}</h2>;
                if (block.type === 'quote') return (
                  <blockquote key={i} className="glass-card rounded-2xl p-6 border-l-4 border-primary-500 my-8">
                    <p className="font-display text-lg italic text-neutral-700 dark:text-neutral-200 leading-relaxed">"{block.text}"</p>
                  </blockquote>
                );
                return <p key={i} className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-base sm:text-lg">{block.text}</p>;
              })}
            </article>

            {/* Share */}
            <div className="mt-10 pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-neutral-500">Share:</span>
                {[Twitter, Linkedin, Share2].map((Icon, i) => (
                  <button key={i} className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 hover:text-primary-500 transition-all"><Icon className="w-4 h-4" /></button>
                ))}
              </div>
              <span className="text-xs text-neutral-400">Slug: {post.slug}</span>
            </div>
          </div>
        </section>

        {/* Author bio */}
        <section className="pb-16">
          <div className="max-w-3xl mx-auto px-6">
            <div className="glass-card rounded-3xl p-7 flex flex-col sm:flex-row items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xl font-bold shrink-0">SC</div>
              <div>
                <h3 className="font-display text-lg font-semibold mb-1">{post.author.name}</h3>
                <p className="text-sm text-primary-500 font-medium mb-2">{post.author.role}</p>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{post.author.bio}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Related posts */}
        <section className="py-16 bg-neutral-50/50 dark:bg-neutral-900/20">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-display text-2xl font-bold mb-8">Related articles</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link key={r.slug} to={`/blog/${r.slug}`} className="glass-card rounded-3xl overflow-hidden group hover:-translate-y-1 transition-transform block">
                  <div className={`relative aspect-video bg-gradient-to-br ${r.gradient} flex items-center justify-center`}>
                    <Newspaper className="w-10 h-10 text-white/30" />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-white/20 backdrop-blur text-white text-xs font-semibold">{r.category}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-sm leading-snug mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{r.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-neutral-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {r.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {r.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/blog" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold transition-all hover:scale-105">
                View all articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
