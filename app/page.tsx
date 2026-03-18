import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Rohan Ahmed | Fractional Chief Product Officer & PM Consultant',
  description:
    'Rohan Ahmed is a Fractional Chief Product Officer and Product Management consultant helping startups and scale-ups build world-class products. Based in the UK.',
};

const services = [
  {
    number: '01',
    title: 'Fractional Chief Product Officer',
    description:
      'Get senior product leadership without the full-time cost. I embed in your team to define strategy, align stakeholders, and drive execution.',
    href: '/fractional-chief-product-officer',
  },
  {
    number: '02',
    title: 'Product Management as a Service',
    description:
      'End-to-end product management support — from discovery and roadmapping to execution and launch — tailored to your business needs.',
    href: '/product-management-as-a-service',
  },
];

const stats = [
  { value: '£100M+', label: 'Revenue generated', featured: true },
  { value: '10+',    label: 'Years of experience', featured: false },
  { value: '30+',    label: 'Products shipped',    featured: false },
  { value: '50+',    label: 'Clients served',      featured: false },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — editorial, cream background, large type */}
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 md:pt-40 md:pb-28">
          <p
            className="flex items-center gap-3 text-accent font-semibold tracking-[0.15em] uppercase mb-8"
            style={{ fontSize: 'var(--text-xs)' }}
          >
            <span className="w-10 h-px bg-accent inline-block" />
            Fractional Product Leadership
          </p>
          <h1
            className="font-display font-semibold leading-[1.04] tracking-tight text-ink mb-8"
            style={{ fontSize: 'var(--text-hero)' }}
          >
            Build Products That{' '}
            <span className="text-accent">Drive Growth</span>
          </h1>
          <p
            className="text-ink-secondary leading-relaxed mb-10"
            style={{ fontSize: 'var(--text-lg)', maxWidth: '52ch' }}
          >
            I&apos;m Rohan Ahmed — a Fractional Chief Product Officer helping startups and
            scale-ups build, launch, and grow exceptional products. Senior product leadership,
            without the full-time commitment.
          </p>
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-colors"
            >
              Work With Me
            </Link>
            <Link
              href="/case-study"
              className="inline-flex items-center gap-2 py-3.5 text-ink-secondary hover:text-ink font-medium transition-colors"
            >
              View Case Studies
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip — left-aligned, £100M+ featured */}
      <section className="bg-white border-y border-cream-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-wrap gap-x-12 gap-y-6 items-end">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div
                  className="font-display font-semibold text-accent leading-none tabular"
                  style={{ fontSize: stat.featured ? 'var(--text-3xl)' : 'var(--text-2xl)' }}
                >
                  {stat.value}
                </div>
                <div
                  className="text-ink-tertiary mt-1"
                  style={{ fontSize: 'var(--text-sm)' }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services — editorial numbered list */}
      <section className="py-24 bg-cream-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-sm mb-14">
            <p
              className="font-semibold tracking-[0.15em] uppercase text-ink-tertiary mb-3"
              style={{ fontSize: 'var(--text-xs)' }}
            >
              Services
            </p>
            <h2
              className="font-display font-semibold text-ink leading-tight"
              style={{ fontSize: 'var(--text-2xl)' }}
            >
              How I can help
            </h2>
          </div>

          <div className="divide-y divide-cream-muted">
            {services.map((service) => (
              <div
                key={service.href}
                className="group py-10 grid md:grid-cols-[5rem_1fr_auto] gap-6 items-start"
              >
                <span
                  className="text-ink-tertiary font-medium mt-1 select-none"
                  style={{ fontSize: 'var(--text-sm)' }}
                >
                  {service.number}
                </span>
                <div>
                  <h3
                    className="font-display font-semibold text-ink mb-3 leading-tight"
                    style={{ fontSize: 'var(--text-xl)' }}
                  >
                    {service.title}
                  </h3>
                  <p className="text-ink-secondary max-w-xl leading-relaxed" style={{ fontSize: 'var(--text-base)' }}>
                    {service.description}
                  </p>
                </div>
                <Link
                  href={service.href}
                  className="shrink-0 inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover mt-1 transition-colors"
                  style={{ fontSize: 'var(--text-sm)' }}
                >
                  Learn more
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About — asymmetric split */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:grid md:grid-cols-[1fr_2fr] gap-16 items-start">
            <div className="mb-8 md:mb-0">
              <h2
                className="font-display font-semibold text-ink leading-tight"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                About Rohan
              </h2>
            </div>
            <div>
              <p
                className="text-ink-secondary leading-relaxed mb-6"
                style={{ fontSize: 'var(--text-base)', maxWidth: '62ch' }}
              >
                With over a decade of product management experience across fintech, SaaS, and
                e-commerce, I&apos;ve helped companies of all sizes turn ideas into products
                that users love and businesses depend on. I&apos;m passionate about user-centric
                design, data-driven decision-making, and building high-performing product teams.
              </p>
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 text-accent hover:text-accent-hover font-semibold transition-colors"
                style={{ fontSize: 'var(--text-sm)' }}
              >
                Learn more about me
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Work CTA — horizontal, light */}
      <section className="py-20 bg-cream-subtle border-t border-cream-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex md:items-end md:justify-between gap-12">
            <div className="max-w-lg mb-8 md:mb-0">
              <p
                className="font-semibold tracking-[0.15em] uppercase text-ink-tertiary mb-3"
                style={{ fontSize: 'var(--text-xs)' }}
              >
                Work
              </p>
              <h2
                className="font-display font-semibold text-ink leading-tight mb-4"
                style={{ fontSize: 'var(--text-2xl)' }}
              >
                See my work in action
              </h2>
              <p className="text-ink-secondary leading-relaxed" style={{ maxWidth: '54ch', fontSize: 'var(--text-base)' }}>
                Detailed case studies showing how I&apos;ve helped companies solve complex
                product challenges and achieve measurable results.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/case-study"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold rounded-xl transition-colors"
              >
                Browse Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
