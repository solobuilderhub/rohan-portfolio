import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Fractional Chief Product Officer | Rohan Ahmed',
  description:
    'Hire Rohan Ahmed as your Fractional Chief Product Officer. Get senior product leadership and strategy without the full-time cost. Flexible engagements for startups and scale-ups.',
};

const benefits = [
  {
    title: 'Senior Leadership, Flexible Cost',
    description:
      'Get C-suite level product expertise at a fraction of the cost of a full-time hire. Perfect for companies not yet ready for a permanent CPO.',
  },
  {
    title: 'Fast Onboarding',
    description:
      'I hit the ground running. With a proven framework for product assessment and strategy, I can make an impact from day one.',
  },
  {
    title: 'Objective Perspective',
    description:
      'As an external leader, I bring fresh eyes and challenge assumptions that internal teams might take for granted.',
  },
  {
    title: 'Team Empowerment',
    description:
      'I don\'t just lead — I build capability. I coach and mentor your existing team, leaving you stronger than when I arrived.',
  },
  {
    title: 'Stakeholder Alignment',
    description:
      'I bridge the gap between product, engineering, design, and commercial teams, aligning everyone around a shared vision.',
  },
  {
    title: 'Investor-Ready',
    description:
      'Need to present your product strategy to investors? I help craft compelling narratives backed by data and clear roadmaps.',
  },
];

const process = [
  { step: '01', title: 'Discovery', description: 'Deep-dive into your product, users, data, and team. I map the current state and identify quick wins alongside strategic opportunities.' },
  { step: '02', title: 'Strategy', description: 'Define a clear product vision and strategy aligned to business goals. Set the foundation with OKRs, KPIs, and a prioritised roadmap.' },
  { step: '03', title: 'Execution', description: 'Work alongside your team to drive delivery. Establish processes, cadences, and ways of working that accelerate output.' },
  { step: '04', title: 'Scale', description: 'Build the team, culture, and capabilities needed to sustain growth. Optionally, help hire and onboard a permanent CPO when ready.' },
];

export default function FractionalCPOPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">Service</p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Fractional Chief<br />Product Officer
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed mb-8">
              Senior product leadership, on your terms. I embed in your company as a Fractional CPO
              to define strategy, build your team, and drive execution — for as long as you need.
            </p>
            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors"
            >
              Start the Conversation
            </Link>
          </div>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">What is a Fractional CPO?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Fractional CPO is a senior product executive who works with your company part-time
              or on a contract basis, typically for a fixed engagement period. You get all the
              strategic value of a full-time CPO — product vision, team leadership, stakeholder
              management, and roadmap ownership — without the full-time salary, benefits, and
              long-term commitment.
            </p>
            <p className="text-gray-700 leading-relaxed">
              It&apos;s ideal for early-stage startups that need product leadership before their first
              CPO hire, scale-ups going through a transition, or established companies with a specific
              product challenge to solve.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">Why Hire a Fractional CPO?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-2">{b.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">My Approach</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {process.map((p) => (
              <div key={p.step} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center text-lg font-bold mx-auto mb-3">
                  {p.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to talk?</h2>
          <p className="text-blue-100 mb-6 max-w-xl mx-auto">
            Book a free 30-minute call to discuss your product needs and whether a Fractional CPO
            engagement is the right fit.
          </p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Book a Discovery Call
          </Link>
        </div>
      </section>
    </>
  );
}
