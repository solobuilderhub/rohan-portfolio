import { load } from 'cheerio';
import type { WPPage, WPPost, WPMedia } from '@/types/wordpress';

export interface ElementorHero {
  description: string;
  metaTags: string[];
}

export function parseElementorHero(html: string): ElementorHero {
  const $ = load(html);
  const $hero = $('.elementor > .e-parent, .elementor > .e-con').first();
  const description = $hero.find('.elementor-widget-text-editor p').first().text().trim();
  const metaTags: string[] = [];
  $hero.find('.elementor-widget-icon-list .elementor-icon-list-text').each((_, el) => {
    const text = $(el).text().trim();
    if (text) metaTags.push(text);
  });
  return { description, metaTags };
}

export function extractElementorContent(html: string): string {
  const $ = load(html);

  // Drop the hero section — already rendered separately
  $('.elementor').children('.e-parent, .e-con, .elementor-section').first().remove();

  function extractWidget($widget: ReturnType<typeof $>): string {
    const widgetType = ($widget.attr('data-widget_type') ?? '').split('.')[0];
    const $wc = $widget.find('.elementor-widget-container');

    if (widgetType === 'heading') {
      const $h = $wc.find('.elementor-heading-title');
      const tag = ($h.prop('tagName') as string | undefined)?.toLowerCase() ?? 'h2';
      const text = $h.text().trim();
      return text ? `<${tag}>${text}</${tag}>` : '';
    } else if (widgetType === 'text-editor') {
      return $wc.html()?.trim() ?? '';
    } else if (widgetType === 'image') {
      const $img = $wc.find('img');
      const src = $img.attr('src');
      const alt = $img.attr('alt') ?? '';
      return src ? `<img src="${src}" alt="${alt}" />` : '';
    } else if (widgetType === 'icon-list') {
      const items: string[] = [];
      $wc.find('.elementor-icon-list-item').each((_, item) => {
        const text = $(item).find('.elementor-icon-list-text').text().trim();
        if (text) items.push(`<li>${text}</li>`);
      });
      return items.length ? `<ul>${items.join('')}</ul>` : '';
    }
    return '';
  }

  // Recursive DOM walker — detects .e-grid at any nesting depth
  function walk($el: ReturnType<typeof $>): string {
    const parts: string[] = [];

    $el.children().each((_, child) => {
      const $child = $(child);
      const cls = $child.attr('class') ?? '';

      if (cls.includes('elementor-widget')) {
        const content = extractWidget($child);
        if (content) parts.push(content);
      } else if (cls.includes('e-grid')) {
        // Grid container → render each child .e-con as a card
        const cards: string[] = [];
        $child.children('.e-con-inner').children('.e-con').each((_, col) => {
          const cardContent = walk($(col));
          if (cardContent.trim()) cards.push(`<div class="cs-card">${cardContent}</div>`);
        });
        if (cards.length) {
          // Pick column count so grids never have orphaned empty cells
          const n = cards.length;
          const cols = n === 2 ? 2 : n === 3 ? 3 : n === 4 ? 2 : 3;
          parts.push(`<div class="cs-cards not-prose" style="grid-template-columns:repeat(${cols},1fr)">${cards.join('')}</div>`);
        }
      } else {
        // Any other container — recurse
        const inner = walk($child);
        if (inner) parts.push(inner);
      }
    });

    return parts.join('\n');
  }

  return walk($('.elementor'));
}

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
