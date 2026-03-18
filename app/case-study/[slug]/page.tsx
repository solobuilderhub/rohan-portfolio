import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  getCaseStudies,
  getCaseStudyBySlug,
  getMediaById,
  parseFeaturedImageFromContent,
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
  const description = page.yoast_head_json?.description || stripHtml(page.excerpt.rendered).slice(0, 160);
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

  // Get featured image
  let image: string | null = null;
  if (page.featured_media && page.featured_media > 0) {
    const media = await getMediaById(page.featured_media);
    image = media?.source_url ?? null;
  }
  if (!image) {
    image = parseFeaturedImageFromContent(page.content.rendered);
  }

  const title = stripHtml(page.title.rendered);
  const excerpt = stripHtml(page.excerpt.rendered);

  return (
    <article>
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/case-study"
            className="inline-flex items-center gap-1.5 text-blue-400 text-sm hover:text-blue-300 mb-6 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Case Studies
          </Link>
          <time className="text-blue-400 text-sm">{formatDate(page.date)}</time>
          <h1 className="text-3xl sm:text-4xl font-bold mt-2 mb-4 leading-tight">{title}</h1>
          {excerpt && <p className="text-slate-300 text-lg">{excerpt}</p>}
        </div>
      </div>

      {/* Featured image */}
      {image && (
        <div className="bg-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
              />
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="bg-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="wp-content"
            dangerouslySetInnerHTML={{ __html: page.content.rendered }}
          />
        </div>
      </div>

      {/* Back link */}
      <div className="bg-gray-50 py-10 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <Link
            href="/case-study"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            All Case Studies
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors text-sm"
          >
            Work with Rohan
          </Link>
        </div>
      </div>
    </article>
  );
}
