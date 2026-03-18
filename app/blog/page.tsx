import type { Metadata } from 'next';
import { getBlogPosts, getMediaById, parseFeaturedImageFromContent, stripHtml, formatDate } from '@/lib/wordpress';
import BlogCard from '@/components/BlogCard';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Blog | Rohan Ahmed',
  description:
    'Product management insights, strategy frameworks, and industry perspectives from Rohan Ahmed — Fractional CPO and PM consultant.',
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  const postsWithImages = await Promise.all(
    posts.map(async (post) => {
      let image: string | null = null;
      if (post.featured_media && post.featured_media > 0) {
        const media = await getMediaById(post.featured_media);
        image = media?.source_url ?? null;
      }
      if (!image) {
        image = parseFeaturedImageFromContent(post.content.rendered);
      }
      return {
        slug: post.slug,
        title: stripHtml(post.title.rendered),
        excerpt: stripHtml(post.excerpt.rendered),
        image,
        date: formatDate(post.date),
      };
    })
  );

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-3">Insights</p>
          <h1 className="text-4xl font-bold mb-3">Product Management Blog</h1>
          <p className="text-slate-300 text-lg max-w-2xl">
            Thoughts on product strategy, team building, and the craft of building great products.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {postsWithImages.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">Blog posts coming soon.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {postsWithImages.map((post) => (
                <BlogCard
                  key={post.slug}
                  slug={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  image={post.image}
                  date={post.date}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
