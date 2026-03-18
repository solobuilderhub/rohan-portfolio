import Link from 'next/link';
import Image from 'next/image';

interface CaseStudyCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image?: string | null;
  date: string;
  tags?: string[];
}

export default function CaseStudyCard({ slug, title, excerpt, image, date, tags }: CaseStudyCardProps) {
  return (
    <article className="group flex flex-col bg-white border border-cream-muted overflow-hidden hover:border-ink-tertiary transition-colors duration-200">
      <Link href={`/case-study/${slug}`} className="block">
        {image ? (
          <div className="relative h-52 overflow-hidden bg-cream-subtle shrink-0">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : (
          <div className="h-52 bg-cream-subtle shrink-0 flex items-center justify-center">
            <span className="font-display text-4xl text-ink-tertiary opacity-20">RA</span>
          </div>
        )}
      </Link>
      <div className="p-6 flex flex-col flex-1 gap-3">
        <time className="text-ink-tertiary" style={{ fontSize: 'var(--text-xs)' }}>{date}</time>
        <h3
          className="font-display font-semibold text-ink leading-snug group-hover:text-accent transition-colors line-clamp-2"
          style={{ fontSize: 'var(--text-lg)' }}
        >
          <Link href={`/case-study/${slug}`}>{title}</Link>
        </h3>
        {excerpt && (
          <p
            className="text-ink-secondary leading-relaxed line-clamp-3 flex-1"
            style={{ fontSize: 'var(--text-sm)' }}
          >
            {excerpt}
          </p>
        )}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-1">
            {tags.slice(0, 3).map((tag, i) => (
              <span
                key={i}
                className="bg-accent-light text-accent px-2 py-0.5 font-medium"
                style={{ fontSize: 'var(--text-xs)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <Link
          href={`/case-study/${slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-accent hover:text-accent-hover mt-2 transition-colors"
          style={{ fontSize: 'var(--text-sm)' }}
        >
          Read case study
          <svg
            className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
