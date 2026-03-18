import type { Metadata } from 'next';
import Link from 'next/link';
import ServiceCard from '@/components/ServiceCard';

export const metadata: Metadata = {
  title: 'Rohan Ahmed | Fractional Chief Product Officer & PM Consultant',
  description:
    'Rohan Ahmed is a Fractional Chief Product Officer and Product Management consultant helping startups and scale-ups build world-class products. Based in the UK.',
};

const services = [
  {
    title: 'Fractional Chief Product Officer',
    description:
      'Get senior product leadership without the full-time cost. I embed in your team to define strategy, align stakeholders, and drive execution.',
    href: '/fractional-chief-product-officer',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: 'Product Management as a Service',
    description:
      'End-to-end product management support — from discovery and roadmapping to execution and launch — tailored to your business needs.',
    href: '/product-management-as-a-service',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
];

const stats = [
  { value: '10+', label: 'Years of experience' },
  { value: '30+', label: 'Products shipped' },
  { value: '50+', label: 'Clients served' },
  { value: '£100M+', label: 'Revenue generated' },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(59,130,246,0.15),transparent_60%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4">
              <span className="w-8 h-px bg-blue-400" />
              Fractional Product Leadership
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              Build Products That{' '}
              <span className="text-blue-400">Drive Growth</span>
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl">
              I&apos;m Rohan Ahmed — a Fractional Chief Product Officer helping startups and scale-ups
              build, launch, and grow exceptional products. Senior product leadership, without the
              full-time commitment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
              >
                Work With Me
              </Link>
              <Link
                href="/case-study"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-white/20 hover:border-white/40 text-white font-semibold rounded-xl transition-colors backdrop-blur-sm"
              >
                View Case Studies
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How I Can Help</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Whether you need strategic product leadership or hands-on product management,
              I offer flexible engagement models to fit your needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {services.map((service) => (
              <ServiceCard
                key={service.href}
                title={service.title}
                description={service.description}
                href={service.href}
                icon={service.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About Rohan</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              With over a decade of product management experience across fintech, SaaS, and e-commerce,
              I&apos;ve helped companies of all sizes turn ideas into products that users love and
              businesses depend on. I&apos;m passionate about user-centric design, data-driven
              decision-making, and building high-performing product teams.
            </p>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
            >
              Learn more about me
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Case Studies CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">See My Work in Action</h2>
          <p className="text-slate-300 mb-8 max-w-xl mx-auto">
            Explore detailed case studies showing how I&apos;ve helped companies solve complex
            product challenges and achieve measurable results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/case-study"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-xl transition-colors"
            >
              Browse Case Studies
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-white/20 hover:border-white/40 font-semibold rounded-xl transition-colors"
            >
              Read the Blog
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
