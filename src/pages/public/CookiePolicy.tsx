import { Link } from 'react-router-dom';
import { Cookie, FileText, ArrowRight, Mail, Settings } from 'lucide-react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const cookieTypes = [
  { name: 'Strictly necessary', desc: 'Required for the website to function. These enable core features like authentication, security, and session management. They cannot be disabled.', example: 'session_id, auth_token' },
  { name: 'Functional', desc: 'Enable enhanced functionality and personalization, such as remembering your theme preference and language. These can be disabled without breaking core features.', example: 'theme, locale' },
  { name: 'Analytics', desc: 'Help us understand how visitors use our website so we can improve performance and design. We use privacy-respecting analytics that do not track individuals across other sites.', example: '_ga, _pk_id' },
  { name: 'Marketing', desc: 'Used to measure the effectiveness of advertising campaigns and show relevant content. Only set with your consent and can be declined at any time.', example: 'ad_id, referrer' },
];

const sections = [
  {
    id: 'introduction', title: '1. Introduction',
    body: ['This Cookie Policy explains how OmniReply AI ("we", "us") uses cookies and similar technologies on our website and platform (the "Services"). Cookies are small text files stored on your device when you visit a website. They are widely used to make websites work efficiently and to provide reporting information.', 'By using our Services, you consent to the use of cookies as described in this policy, subject to your browser settings and any consent choices you make in our cookie banner.'],
  },
  {
    id: 'what-are-cookies', title: '2. What Are Cookies and Similar Technologies',
    body: ['Cookies are small text files placed on your device by a website. They are widely used to make websites work, or to work more efficiently, and to provide information to the site owners.', 'We also use local storage and similar technologies that serve a similar purpose to cookies but store data directly on your device. For simplicity, this policy refers to all these technologies as "cookies".', 'Web beacons (or pixel tags) are tiny transparent images embedded in pages and emails that help us understand email open rates and page interactions. They do not store data on your device.'],
  },
  {
    id: 'types-of-cookies', title: '3. Types of Cookies We Use',
    body: ['We use the following categories of cookies, summarized in the table above:', 'Strictly necessary cookies enable core functionality such as security, authentication, and load balancing. The Services cannot function without them.', 'Functional cookies remember your preferences, such as theme (light/dark) and language, to provide a personalized experience.', 'Analytics cookies collect aggregated, anonymized information about how visitors use our site so we can measure and improve performance.', 'Marketing cookies are used to measure campaign effectiveness. They are only set with your explicit consent.'],
  },
  {
    id: 'third-party', title: '4. Third-Party Cookies',
    body: ['Some cookies are placed by third-party services that appear on our pages. These include:', 'Analytics providers that help us understand traffic patterns.', 'Payment processors (Stripe) that use cookies to secure transactions.', 'Communication tools that enable live chat and support functionality.', 'We do not allow third parties to use cookies for targeted advertising on our site without your consent.'],
  },
  {
    id: 'consent', title: '5. Your Consent',
    body: ['When you first visit our website, we show a cookie banner that lets you accept or reject non-essential cookies. You can change your preferences at any time through the cookie settings link in our footer.', 'Strictly necessary cookies do not require consent, as the Services cannot function without them.'],
  },
  {
    id: 'managing-cookies', title: '6. Managing and Deleting Cookies',
    body: ['You can control and delete cookies through your browser settings. Most browsers allow you to refuse cookies or alert you when cookies are being sent. Note that disabling strictly necessary cookies will prevent you from using core features of the Services.', 'Here are links to manage cookies in popular browsers: Chrome, Firefox, Safari, Edge. On mobile devices, manage cookies through your device\’s privacy settings.'],
  },
  {
    id: 'do-not-track', title: '7. Do Not Track Signals',
    body: ['Some browsers offer a "Do Not Track" signal. Because there is no consistent industry standard for interpreting these signals, we do not currently respond to them. However, you can exercise control over non-essential cookies through our consent banner and your browser settings.'],
  },
  {
    id: 'updates', title: '8. Updates to This Policy',
    body: ['We may update this Cookie Policy as we introduce new features or change how we use cookies. We will notify you of material changes through the Services or by email. The "last updated" date below reflects the most recent revision.'],
  },
  {
    id: 'contact', title: '9. Contact Us',
    body: ['If you have questions about our use of cookies, contact us at:', 'Email: privacy@omnireply.ai', 'Postal: OmniReply AI, 548 Market St, San Francisco, CA 94104, USA'],
  },
];

const related = [
  { name: 'Privacy Policy', slug: '/privacy-policy' },
  { name: 'Terms of Service', slug: '/terms' },
  { name: 'Data Processing Agreement', slug: '/dpa' },
];

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-base)] noise-overlay relative">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="mesh-blob bg-warning-500/20" style={{ width: 500, height: 500, top: '0%', left: '-5%' }} />
            <div className="mesh-blob bg-primary-300/25" style={{ width: 400, height: 400, top: '15%', right: '-5%', animationDelay: '2s' }} />
          </div>
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full text-sm font-medium text-warning-600 dark:text-warning-400 mb-6 animate-fade-up">
              <Cookie className="w-4 h-4" /> Legal
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight animate-fade-up" style={{ animationDelay: '0.1s' }}>
              Cookie Policy
            </h1>
            <p className="mt-5 text-neutral-500 animate-fade-up" style={{ animationDelay: '0.2s' }}>Last updated: July 1, 2026</p>
          </div>
        </section>

        {/* Content */}
        <section className="pb-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="glass rounded-2xl p-5 mb-10 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {sections.map((s) => (
                <a key={s.id} href={`#${s.id}`} className="text-neutral-500 hover:text-warning-500 transition-colors">{s.title.replace(/^\d+\.\s/, '')}</a>
              ))}
            </div>

            {/* Cookie types table */}
            <div className="glass-card rounded-3xl p-7 mb-10">
              <h2 className="font-display text-lg font-semibold mb-5 flex items-center gap-2"><Settings className="w-5 h-5 text-warning-500" /> Cookie categories we use</h2>
              <div className="space-y-4">
                {cookieTypes.map((c) => (
                  <div key={c.name} className="flex flex-col sm:flex-row gap-3 sm:gap-5 pb-4 border-b border-neutral-200/50 dark:border-neutral-800/50 last:border-0 last:pb-0">
                    <div className="sm:w-44 shrink-0">
                      <div className="font-display font-semibold text-sm">{c.name}</div>
                      <div className="text-xs text-neutral-400 mt-0.5 font-mono">{c.example}</div>
                    </div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed flex-1">{c.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-10">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-warning-500" /> {s.title}</h2>
                  <div className="space-y-4">
                    {s.body.map((p, i) => (
                      <p key={i} className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            <div className="mt-14 pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50">
              <h3 className="font-display text-sm font-semibold mb-4">Related documents</h3>
              <div className="flex flex-wrap gap-3">
                {related.map((r) => (
                  <Link key={r.slug} to={r.slug} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass text-sm font-medium hover:text-warning-500 transition-all hover:scale-105">
                    {r.name} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-10 glass-card rounded-3xl p-7 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-warning-500/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-warning-500" /></div>
              <div>
                <h3 className="font-display font-semibold mb-1">Cookie questions?</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Contact us at <a href="mailto:privacy@omnireply.ai" className="text-warning-500 font-medium hover:underline">privacy@omnireply.ai</a> for any questions about our use of cookies.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
