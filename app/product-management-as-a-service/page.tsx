import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Product Management as a Service | Rohan Ahmed',
  description:
    'End-to-end product management support from Rohan Ahmed. From discovery and roadmapping to execution and launch — flexible PM retainers for growing businesses.',
};

const deliverables = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    title: 'Product Discovery',
    description: 'User interviews, market analysis, and opportunity assessment to ensure you build the right thing.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'Roadmap Planning',
    description: 'Prioritised, outcome-focused roadmaps that align your product work with business objectives.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Sprint Execution',
    description: 'Agile ceremony facilitation, backlog grooming, sprint planning, and delivery management.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Analytics & Metrics',
    description: 'KPI framework setup, analytics configuration, and regular data-driven review sessions.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: 'Stakeholder Management',
    description: 'Regular reporting, presentations, and alignment sessions with executives and key stakeholders.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: 'Go-to-Market',
    description: 'Launch planning, feature release coordination, and post-launch analysis to maximise impact.',
  },
];

const tiers = [
  {
    name: 'Starter',
    hours: '20 hrs/month',
    best: 'Early-stage startups',
    features: [
      'Product discovery support',
      'Weekly sprint ceremonies',
      'Roadmap maintenance',
      'Monthly strategy call',
    ],
  },
  {
    name: 'Growth',
    hours: '40 hrs/month',
    best: 'Scale-ups & Series A/B',
    features: [
      'Everything in Starter',
      'Full sprint management',
      'Stakeholder reporting',
      'Analytics & KPIs setup',
      'Weekly strategy calls',
    ],
    featured: true,
  },
  {
    name: 'Scale',
    hours: 'Custom',
    best: 'Larger teams & portfolios',
    features: [
      'Everything in Growth',
      'Multiple squad support',
      'Team coaching',
      'Executive-level reporting',
      'Unlimited calls',
    ],
  },
];

export default function PMServicePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">Service</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Product Management<br />as a Service
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              End-to-end product management support on a monthly retainer. I work alongside your team
              to drive discovery, prioritisation, and delivery — keeping your product moving forward.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">What&apos;s Included</h2>
            <p className="text-gray-600">Comprehensive PM support across the full product lifecycle.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverables.map((d) => (
              <div key={d.title} className="flex gap-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  {d.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">{d.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{d.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing tiers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Engagement Tiers</h2>
            <p className="text-gray-600">Flexible monthly retainers tailored to your needs.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-2xl p-6 ${
                  tier.featured
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 ring-2 ring-blue-600'
                    : 'bg-white border border-gray-100 shadow-sm'
                }`}
              >
                <h3 className={`font-bold text-xl mb-1 ${tier.featured ? 'text-white' : 'text-gray-900'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-1 ${tier.featured ? 'text-blue-100' : 'text-gray-500'}`}>
                  {tier.hours}
                </p>
                <p className={`text-xs mb-5 ${tier.featured ? 'text-blue-200' : 'text-gray-400'}`}>
                  Best for: {tier.best}
                </p>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <svg className={`w-4 h-4 flex-shrink-0 ${tier.featured ? 'text-blue-200' : 'text-blue-600'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={tier.featured ? 'text-blue-50' : 'text-gray-700'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact-us"
                  className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    tier.featured
                      ? 'bg-white text-blue-600 hover:bg-blue-50'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Not sure which tier is right for you?</h2>
          <p className="text-slate-300 mb-6">Let&apos;s chat. I&apos;ll recommend the best approach based on your team and goals.</p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-500 font-semibold rounded-xl transition-colors"
          >
            Book a Free Call
          </Link>
        </div>
      </section>
    </>
  );
}
