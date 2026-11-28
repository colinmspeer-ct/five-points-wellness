// /blog/rss.xml: RSS 2.0 feed of published posts (not draft, not noindex).
import { absUrl } from "../../lib/legacy";
import { blogMeta, lastModified, postExcerpt, postPath, publishedPosts } from "../../data/blog";

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (iso: string) => new Date(`${iso}T12:00:00Z`).toUTCString();

export function GET() {
  const posts = publishedPosts();
  const built = posts.length ? lastModified(posts[0]) : "2026-11-28";
  const items = posts
    .map((post) => {
      const link = absUrl(postPath(post));
      return `    <item><title>${esc(post.title)}</title><link>${link}</link><guid isPermaLink="true">${link}</guid><pubDate>${rfc822(post.date)}</pubDate><description>${esc(postExcerpt(post))}</description></item>`;
    })
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(blogMeta.h1)} | Five Points Wellness</title>
    <link>${absUrl("/blog/")}</link>
    <description>${esc(blogMeta.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${rfc822(built)}</lastBuildDate>
    <atom:link href="${absUrl("/blog/rss.xml")}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
