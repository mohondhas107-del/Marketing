import { Bot, Twitter, Linkedin, Github, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

const columns = [
  { title: 'Product', links: ['Features', 'Channels', 'Pricing', 'Integrations', 'API Docs', 'Changelog'] },
  { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press Kit', 'Partners', 'Contact'] },
  { title: 'Resources', links: ['Help Center', 'Community', 'Tutorials', 'Webinars', 'Case Studies', 'Status'] },
  { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security', 'DPA'] },
];

const socials = [
  { icon: Twitter, label: 'Twitter' }, { icon: Linkedin, label: 'LinkedIn' },
  { icon: Github, label: 'GitHub' }, { icon: Youtube, label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-10 border-t border-neutral-200/50 dark:border-neutral-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-6 gap-10 mb-14">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-glow">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg">OmniReply<span className="text-primary-500"> AI</span></span>
            </Link>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 max-w-xs leading-relaxed">Unified AI customer support and sales automation across every channel. Turn conversations into revenue, 24/7.</p>
            <div className="flex gap-2 mt-5">
              {socials.map((s) => { const Icon = s.icon; return (
                <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-xl glass flex items-center justify-center hover:scale-110 hover:text-primary-500 transition-all">
                  <Icon className="w-4 h-4" />
                </a>
              ); })}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (<li key={l}><a href="#" className="text-sm text-neutral-500 hover:text-primary-500 transition-colors">{l}</a></li>))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">© 2026 OmniReply AI. All rights reserved.</p>
          <div className="flex items-center gap-2 text-sm text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
