# Five Points Wellness blog

Draft/preview work from Nov 28, 2026. Nothing is live until this branch is merged to `main` (main deploys to GitHub Pages).

## Where things live
- Posts: `src/data/blog.ts` (`blogPosts` array of plain objects; newest first is automatic).
- Index `/blog/`: `src/pages/blog/index.astro`. Post template `/blog/<slug>/`: `src/pages/blog/[slug].astro`.
- RSS: `src/pages/blog/rss.xml.ts` -> `/blog/rss.xml`.
- Sitemap: `astro.config.mjs` already lists every built page; blog posts get their own `lastmod`, and `noindex` posts are left out.
- HTML sitemap section "Blog": `src/pages/sitemap.astro`. Footer "Blog" link: `src/components/Footer.astro`. `/llms.txt` lists the blog index.
- Schema: Article (+ FAQPage when `faqs` exist) and BreadcrumbList on posts; Blog + BreadcrumbList on the index. The author and publisher reference the existing practice and Cara Speer nodes in `Base.astro`.

## Add a post
Add an object to `blogPosts`: `slug`, `title`, `description` (about 124-155 chars), `keyword`, `date`, `answer`, `sections`, `relatedPages` (existing service/area pages with keyword anchors), optional `metaTitle`, `excerpt`, `updated`, `faqs`, `author: "Cara Speer"`, `draft`, `noindex`.
- `draft: true` = not built. `noindex: true` = built with `noindex`, left out of index, sitemap and RSS.
- Health content: no cure or outcome promises, no invented stats, quotes or reviews. Cara reviews every post before it is merged. Only set `author: "Cara Speer"` if she wrote or approved it; otherwise the practice is the author.

## Placeholder
None needed: Astro builds fine with zero posts, and the index shows an empty state.

## Check
`npm run build`, then open `dist/blog/index.html`, `dist/blog/rss.xml` and `dist/sitemap.xml`.
