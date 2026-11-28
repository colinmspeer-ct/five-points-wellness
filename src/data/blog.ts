// Blog posts for Five Points Wellness. See BLOG.md for the fields and the publish checklist.
// Posts are plain objects (same pattern as src/data/*.ts) so astro.config.mjs can read dates for the sitemap.

export type BlogSection = { heading: string; paragraphs: string[] };
export type BlogFaq = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  /** H1 and schema headline. */
  title: string;
  /** <title> tag. Falls back to "<title> | Five Points Wellness". */
  metaTitle?: string;
  /** Meta description, about 124 to 155 characters. Also the excerpt unless `excerpt` is set. */
  description: string;
  excerpt?: string;
  /** Target keyword for the keyword log. Not rendered. */
  keyword: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  updated?: string;
  /** "Cara Speer" only if Cara wrote or reviewed it. Default is the practice. */
  author?: "Cara Speer";
  /** Short, quotable answer block shown first. Plain fact sentences only. */
  answer: string;
  sections: BlogSection[];
  faqs?: BlogFaq[];
  /** Existing site paths this post supports, with keyword anchor text. At least one. */
  relatedPages: { href: string; label: string }[];
  /** Hidden everywhere and not built. */
  draft?: boolean;
  /** Built with <meta name="robots" content="noindex">, and left out of the index, sitemap and RSS. */
  noindex?: boolean;
};

export const blogMeta = {
  title: "Acupuncture Blog | Five Points Wellness, Philadelphia",
  description:
    "Plain-language articles on acupuncture, dry needling and traditional Chinese medicine from Five Points Wellness in Fishtown, Philadelphia.",
  h1: "Acupuncture and Chinese Medicine Articles",
  intro:
    "Short, plain articles from Five Points Wellness in Fishtown, Philadelphia. Each one links to the service it explains.",
  path: "/blog/",
};

/** Published posts. Add new ones here; newest first is handled by publishedPosts(). */
export const blogPosts: BlogPost[] = [];

/** In the build (not necessarily indexed). */
export function builtPosts(): BlogPost[] {
  return blogPosts.filter((post) => !post.draft);
}

/** Listed on the index, in the sitemap and in RSS: not draft, not noindex. Newest first. */
export function publishedPosts(): BlogPost[] {
  return builtPosts()
    .filter((post) => !post.noindex)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function lastModified(post: BlogPost) {
  return post.updated ?? post.date;
}

export function postExcerpt(post: BlogPost) {
  return post.excerpt ?? post.description;
}

export function postPath(post: BlogPost) {
  return `/blog/${post.slug}/`;
}
