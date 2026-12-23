# Shared blog article template

`BlogArticleTemplate.jsx` owns the hero, section navigation, reading layout, related cards, and shared closing sections. Each article supplies its original content in a separate JSON file.

To add another article:

1. Copy its original title, publication date, category, featured image and article content into this directory. Keep paragraphs, list items and links in their original order.
2. Supply `intro` blocks and `sections` with unique `id`, original `heading` and `blocks`. Blocks support paragraphs (`p`), ordered/unordered lists (`ol`, `ul`), subheadings (`heading` with `level` and unique `id`), images (`img`) and tables (`table` with original row groups and cells). Inline children preserve text, links (`a` with `href`), `strong`, `em`, `br`, images and headings or lists nested inside list items. Preserve any original ordered-list `start` value. Add `navigation` entries for section links; these must target existing heading or section IDs.
3. Set `related` to the original related articles' slugs from `blog-archive.json`.
4. Add a small page wrapper importing the template and JSON, then register the original route and canonical URL in `page-meta.json`. Include `blog.css`, `blog-article.css` and the existing blog closing-section styles; use body classes `service-page blog-page article-template`.
5. Register the published slug in `blog-post-links.js` so archive cards link to the redesigned article.

Do not invent author names, reading times, prices, claims, or article copy. All 45 archive articles use this template. The money-saving article is the approved layout reference. Tables scroll within the reading column on narrow screens.
