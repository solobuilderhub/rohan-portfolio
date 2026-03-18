import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Rohan Ahmed | Fractional CPO & PM Consultant',
  description:
    'Learn about Rohan Ahmed — a seasoned Fractional Chief Product Officer with 10+ years of experience helping companies build and scale world-class products.',
};

const skills = [
  'Product Strategy & Roadmapping',
  'Agile / Scrum / Kanban',
  'User Research & Discovery',
  'Data-Driven Decision Making',
  'Stakeholder Management',
  'Go-to-Market Planning',
  'Team Building & Leadership',
  'OKRs & KPI Frameworks',
  'Product Analytics',
  'Growth & Retention',
];

const experience = [
  {
    role: 'Fractional Chief Product Officer',
    company: 'Multiple Clients',
    period: '2019 – Present',
    description:
      'Providing senior product leadership to startups and scale-ups across fintech, SaaS, and e-commerce. Defining product strategy, managing roadmaps, and building product teams.',
  },
  {
    role: 'Head of Product',
    company: 'SaaS Company',
    period: '2016 – 2019',
    description:
      'Led product for a B2B SaaS platform serving 500+ enterprise clients. Grew ARR by 120% over 3 years through systematic product-led growth initiatives.',
  },
  {
    role: 'Senior Product Manager',
    company: 'Fintech Startup',
    period: '2013 – 2016',
    description:
      'Core team member from Series A to Series C. Shipped 20+ features, reducing churn by 35% and increasing NPS from 22 to 61.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">About Me</p>
            <h1 className="text-4xl font-bold mb-4">Hi, I&apos;m Rohan Ahmed</h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              Fractional CPO, Product Strategist, and hands-on PM with 10+ years of experience
              helping companies turn ideas into products that drive real business outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">My Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I&apos;ve spent over a decade at the intersection of technology, business, and user
                experience. My journey started as a software engineer, which gave me a deep technical
                foundation that informs every product decision I make today.
              </p>
              <p>
                Over the years, I transitioned into product management, working across fintech, SaaS,
                and e-commerce sectors. I&apos;ve been part of high-growth teams, led products from
                zero to one, and helped mature companies reinvent their product organisations.
              </p>
              <p>
                Today, I work as a Fractional CPO — embedding in companies for 3–12 month engagements
                to provide the strategic product leadership they need, without the cost or commitment
                of a full-time hire. I believe great products come from deep user understanding,
                rigorous data analysis, and a team that&apos;s empowered to move fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Experience</h2>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.role} className="relative pl-6 border-l-2 border-blue-100">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full border-2 border-white" />
                  <div className="mb-1 flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-gray-900">{exp.role}</h3>
                    <span className="text-blue-600 text-sm font-medium">{exp.company}</span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{exp.period}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Core Skills</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to work together?</h2>
          <p className="text-blue-100 mb-6">Let&apos;s discuss how I can help your product team.</p>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
