import type { Metadata } from 'next';
import { getCaseStudies, getMediaById, parseFeaturedImageFromContent, stripHtml, formatDate } from '@/lib/wordpress';
import CaseStudyCard from '@/components/CaseStudyCard';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Case Studies | Rohan Ahmed',
  description:
    'Explore Rohan Ahmed\'s product management case studies. Real-world examples of strategy, discovery, and execution across fintech, SaaS, and e-commerce.',
};

export default async function CaseStudyPage() {
  const pages = await getCaseStudies();

  // Fetch images for all case studies concurrently
  const casesWithImages = await Promise.all(
    pages.map(async (page) => {
      let image: string | null = null;
      if (page.featured_media && page.featured_media > 0) {
        const media = await getMediaById(page.featured_media);
        image = media?.source_url ?? null;
      }
      if (!image) {
        image = parseFeaturedImageFromContent(page.content.rendered);
      }
      return {
        slug: page.slug,
        title: stripHtml(page.title.rendered),
        excerpt: stripHtml(page.excerpt.rendered),
        image,
        date: formatDate(page.date),
      };
    })
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">Portfolio</p>
          <h1 className="text-4xl font-bold mb-3">Case Studies</h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Real-world examples of how I&apos;ve helped companies solve complex product challenges
            and achieve measurable outcomes.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {casesWithImages.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">Case studies coming soon.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {casesWithImages.map((c) => (
                <CaseStudyCard
                  key={c.slug}
                  slug={c.slug}
                  title={c.title}
                  excerpt={c.excerpt}
                  image={c.image}
                  date={c.date}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
