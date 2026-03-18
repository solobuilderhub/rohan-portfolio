import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  getCaseStudies,
  getMediaById,
  parseFeaturedImageFromContent,
  stripHtml,
  formatDate,
  parseElementorHero,
} from '@/lib/wordpress';
import CaseStudyCard from '@/components/CaseStudyCard';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Case Studies | Rohan Ahmed',
  description:
    "Explore Rohan Ahmed's product management case studies. Real-world examples of strategy, discovery, and execution across fintech, SaaS, and e-commerce.",
};

export default async function CaseStudyPage() {
  const pages = await getCaseStudies();

  const cases = await Promise.all(
    pages.map(async (page) => {
      let image: string | null = null;
      if (page.featured_media && page.featured_media > 0) {
        const media = await getMediaById(page.featured_media);
        image = media?.source_url ?? null;
      }
      if (!image) {
        image = parseFeaturedImageFromContent(page.content.rendered);
      }
      const hero = parseElementorHero(page.content.rendered);
      const excerpt = hero.description || stripHtml(page.excerpt.rendered);
      return {
        slug: page.slug,
        title: stripHtml(page.title.rendered),
        excerpt,
        image,
        date: formatDate(page.date),
        tags: hero.metaTags,
      };
    })
  );

  const [featured, ...rest] = cases;

  return (
    <>
      {/* Page header */}
      <section className="bg-cream border-b border-cream-muted pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p
            className="font-semibold tracking-[0.15em] uppercase text-ink-tertiary mb-4"
            style={{ fontSize: 'var(--text-xs)' }}
          >
            Portfolio
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3">
            <h1
              className="font-display font-semibold text-ink leading-tight"
              style={{ fontSize: 'var(--text-3xl)' }}
            >
              Case Studies
            </h1>
            {cases.length > 0 && (
              <p className="text-ink-tertiary tabular" style={{ fontSize: 'var(--text-sm)' }}>
                {cases.length} {cases.length === 1 ? 'study' : 'studies'}
              </p>
            )}
          </div>
          <p
            className="text-ink-secondary leading-relaxed mt-4"
            style={{ fontSize: 'var(--text-base)', maxWidth: '56ch' }}
          >
            Real-world examples of how I&apos;ve helped companies solve complex product
            challenges and achieve measurable outcomes.
          </p>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {cases.length === 0 ? (
            <div className="py-32 text-center">
              <p className="text-ink-tertiary" style={{ fontSize: 'var(--text-base)' }}>
                Case studies coming soon.
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Featured card — horizontal editorial layout */}
              {featured && (
                <article className="group grid md:grid-cols-[1fr_1fr] border border-cream-muted overflow-hidden hover:border-ink-tertiary transition-colors duration-200">
                  {/* Image */}
                  <div className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-cream-subtle order-1 md:order-none">
                    {featured.image ? (
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        priority
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-display text-7xl text-ink-tertiary opacity-10">RA</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-8 md:p-12 flex flex-col justify-between gap-8 bg-white">
                    <div className="space-y-5">
                      <div className="flex items-center gap-3">
                        <span
                          className="font-semibold tracking-[0.15em] uppercase text-accent"
                          style={{ fontSize: 'var(--text-xs)' }}
                        >
                          Featured
                        </span>
                        <span className="w-1 h-1 rounded-full bg-ink-tertiary" />
                        <time className="text-ink-tertiary" style={{ fontSize: 'var(--text-xs)' }}>
                          {featured.date}
                        </time>
                      </div>

                      <h2
                        className="font-display font-semibold text-ink leading-tight"
                        style={{ fontSize: 'var(--text-2xl)' }}
                      >
                        {featured.title}
                      </h2>

                      {featured.excerpt && (
                        <p
                          className="text-ink-secondary leading-relaxed"
                          style={{ fontSize: 'var(--text-base)', maxWidth: '46ch' }}
                        >
                          {featured.excerpt}
                        </p>
                      )}

                      {featured.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {featured.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="bg-accent-light text-accent px-2.5 py-1 font-medium"
                              style={{ fontSize: 'var(--text-xs)' }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/case-study/${featured.slug}`}
                      className="inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-hover transition-colors self-start"
                      style={{ fontSize: 'var(--text-sm)' }}
                    >
                      Read case study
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
                </article>
              )}

              {/* Remaining cards — 2-column grid */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 gap-8">
                  {rest.map((c) => (
                    <CaseStudyCard
                      key={c.slug}
                      slug={c.slug}
                      title={c.title}
                      excerpt={c.excerpt}
                      image={c.image}
                      date={c.date}
                      tags={c.tags}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-cream-subtle border-t border-cream-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2
              className="font-display font-semibold text-ink leading-tight mb-2"
              style={{ fontSize: 'var(--text-xl)' }}
            >
              Seen enough?
            </h2>
            <p className="text-ink-secondary" style={{ fontSize: 'var(--text-base)' }}>
              Let&apos;s talk about how I can help your team.
            </p>
          </div>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-7 py-3.5 bg-accent hover:bg-accent-hover text-white font-semibold transition-colors shrink-0"
          >
            Work With Me
          </Link>
        </div>
      </section>
    </>
  );
}
