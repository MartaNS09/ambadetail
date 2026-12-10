import { SERVICE_CANONICAL_BY_BLOG_SLUG } from "./geo-mirrors";

/**
 * Thin/info blogs that steal impressions with ~0 CTR (GSC).
 * noindex+follow + drop from sitemap. Geo-mirrors stay canonical-only.
 */
export const BLOG_NOINDEX_SLUGS = new Set<string>([
  "chto-takoe-deteyling-avto",
  "chto-takoe-keramika-dlya-avto",
  "gologrammy-na-kuzove",
  "kak-ubrat-tsarapiny-na-avto",
  "kak-pravilno-myt-avto",
  "kakaya-tonirovka-luchshe",
  "podgotovka-avto-k-zime",
]);

export function resolveBlogCanonicalPath(slug: string): string | null {
  return SERVICE_CANONICAL_BY_BLOG_SLUG[slug] || null;
}

export function shouldHideBlogFromListing(slug: string): boolean {
  return slug in SERVICE_CANONICAL_BY_BLOG_SLUG;
}

export function shouldNoindexBlog(slug: string): boolean {
  return BLOG_NOINDEX_SLUGS.has(slug);
}

export function shouldExcludeFromSitemap(slug: string): boolean {
  return (
    slug in SERVICE_CANONICAL_BY_BLOG_SLUG || BLOG_NOINDEX_SLUGS.has(slug)
  );
}
