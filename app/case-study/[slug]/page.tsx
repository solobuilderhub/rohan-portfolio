import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  getCaseStudies,
  getCaseStudyBySlug,
  getMediaById,
  parseFeaturedImageFromContent,
  parseElementorHero,
  extractElementorContent,
  stripHtml,
  formatDate,
} from '@/lib/wordpress';

export const revalidate = 3600;
export const dynamicParams = true;

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const pages = await getCaseStudies();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getCaseStudyBySlug(params.slug);
  if (!page) return { title: 'Case Study Not Found' };

  const title = page.yoast_head_json?.title || `${stripHtml(page.title.rendered)} | Rohan Ahmed`;
  const hero = parseElementorHero(page.content.rendered);
  const description = page.yoast_head_json?.description || hero.description.slice(0, 160);
  const ogImage = page.yoast_head_json?.og_image?.[0]?.url;

  return {
    title,
    description,
    openGraph: ogImage ? { images: [ogImage] } : undefined,
  };
}

export default async function CaseStudyDetailPage({ params }: Props) {
  const page = await getCaseStudyBySlug(params.slug);
  if (!page) notFound();

  let image: string | null = null;
  if (page.featured_media && page.featured_media > 0) {
    const media = await getMediaById(page.featured_media);
    image = media?.source_url ?? null;
  }
  if (!image) {
    image = parseFeaturedImageFromContent(page.content.rendered);
  }

  const title = stripHtml(page.title.rendered);
  const hero = parseElementorHero(page.content.rendered);
  const contentHtml = extractElementorContent(page.content.rendered);
  const date = formatDate(page.date);

  return (
    <article>
      {/* Hero */}
      <div className="bg-cream border-b border-cream-muted">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          {/* Back nav */}
          <Link
            href="/case-study"
            className="inline-flex items-center gap-1.5 text-ink-tertiary hover:text-ink-secondary mb-12 transition-colors"
            style={{ fontSize: 'var(--text-sm)' }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Case Studies
          </Link>

          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-6">
            <span
              className="font-semibold tracking-[0.15em] uppercase text-accent"
              style={{ fontSize: 'var(--text-xs)' }}
            >
              Case Study
            </span>
            <span className="w-1 h-1 rounded-full bg-ink-tertiary" />
            <time className="text-ink-tertiary" style={{ fontSize: 'var(--text-xs)' }}>
              {date}
            </time>
          </div>

          {/* Title */}
          <h1
            className="font-display font-semibold text-ink leading-[1.06] tracking-tight mb-6"
            style={{ fontSize: 'var(--text-3xl)', maxWidth: '22ch' }}
          >
            {title}
          </h1>

          {/* Description */}
          {hero.description && (
            <p
              className="text-ink-secondary leading-relaxed mb-8"
              style={{ fontSize: 'var(--text-lg)', maxWidth: '54ch' }}
            >
              {hero.description}
            </p>
          )}

          {/* Tags */}
          {hero.metaTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {hero.metaTags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-accent-light text-accent px-3 py-1 font-medium"
                  style={{ fontSize: 'var(--text-xs)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Featured image — full-width within reading container */}
      {image && (
        <div className="bg-white border-b border-cream-muted">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="relative w-full aspect-video overflow-hidden border border-cream-muted">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
              />
            </div>
          </div>
        </div>
      )}

      {/* Prose content */}
      <div className="bg-white pb-20 pt-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="prose prose-headings:font-display prose-headings:font-semibold prose-headings:tracking-tight prose-h2:text-2xl prose-h3:text-xl prose-h4:text-base prose-h5:text-base prose-img:rounded-sm prose-img:border prose-img:border-cream-muted max-w-none [&>*:not(.cs-cards)]:max-w-3xl"
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />
        </div>
      </div>

      {/* Footer CTA */}
      <div className="bg-accent-light border-t border-accent-muted py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3
                className="font-display font-semibold text-ink leading-tight mb-2"
                style={{ fontSize: 'var(--text-xl)' }}
              >
                Ready to build something great?
              </h3>
              <p className="text-ink-secondary" style={{ fontSize: 'var(--text-base)' }}>
                Let&apos;s talk about how I can help your team ship better products.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent hover:bg-accent-hover text-white font-semibold transition-colors"
              >
                Work with Rohan
              </Link>
              <Link
                href="/case-study"
                className="inline-flex items-center justify-center px-6 py-3 border border-accent-muted hover:border-accent text-ink-secondary hover:text-ink font-semibold transition-colors"
              >
                All Case Studies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
