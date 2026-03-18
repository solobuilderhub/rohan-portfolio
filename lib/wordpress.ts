import { load } from 'cheerio';
import type { WPPage, WPPost, WPMedia } from '@/types/wordpress';

const WP_API_BASE = 'https://kmrohanahmed.com/wp-json/wp/v2';

const REVALIDATE = 3600;

async function wpFetch<T>(path: string): Promise<T> {
  const url = `${WP_API_BASE}${path}`;
  const res = await fetch(url, { next: { revalidate: REVALIDATE } });
  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${res.statusText} for ${url}`);
  }
  return res.json() as Promise<T>;
}

export async function getCaseStudies(): Promise<WPPage[]> {
  try {
    return await wpFetch<WPPage[]>('/pages?parent=12413&per_page=100&status=publish');
  } catch {
    return [];
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<WPPage | null> {
  try {
    const pages = await wpFetch<WPPage[]>(`/pages?slug=${slug}&parent=12413&status=publish`);
    return pages[0] ?? null;
  } catch {
    return null;
  }
}

export async function getBlogPosts(page = 1): Promise<WPPost[]> {
  try {
    return await wpFetch<WPPost[]>(`/posts?categories=64&per_page=12&page=${page}&status=publish`);
  } catch {
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<WPPost | null> {
  try {
    const posts = await wpFetch<WPPost[]>(`/posts?slug=${slug}&status=publish`);
    return posts[0] ?? null;
  } catch {
    return null;
  }
}

export async function getMediaById(id: number): Promise<WPMedia | null> {
  try {
    return await wpFetch<WPMedia>(`/media/${id}`);
  } catch {
    return null;
  }
}

export function parseFeaturedImageFromContent(html: string): string | null {
  try {
    const $ = load(html);
    const firstImg = $('img').first();
    return firstImg.attr('src') ?? null;
  } catch {
    return null;
  }
}

export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
