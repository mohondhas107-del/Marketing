const logos = [
  'Lumen Fashion', 'TechHub', 'SpiceRoot', 'GearUp Sports', 'Bella Casa',
  'HomeEssentials', 'Urban Threads', 'GreenLeaf', 'Nimbus Tech', 'Vertex Labs',
];

export default function LogoMarquee() {
  return (
    <section className="py-12 border-y border-neutral-200/40 dark:border-neutral-800/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6">
        <p className="text-center text-sm font-medium text-neutral-500 dark:text-neutral-400">Trusted by 5,000+ growing businesses worldwide</p>
      </div>
      <div className="relative">
        <div className="flex marquee-track gap-12 w-max">
          {[...logos, ...logos].map((logo, i) => (
            <span key={i} className="font-display text-xl font-bold text-neutral-400 dark:text-neutral-600 whitespace-nowrap hover:text-primary-500 transition-colors cursor-default">{logo}</span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--bg-base)] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--bg-base)] to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
