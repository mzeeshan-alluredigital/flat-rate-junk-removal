# Remaining-page migration status

The v154 migration adds seven category archives and 45 date archives derived from the 45 original posts already preserved in `blog-archive.json`, plus the Phoenix regional pricing page. Archive titles, dates, categories, excerpts, images and articles retain the existing source dataset. Category listings include all preserved posts in that category. Each generated page uses the approved closing sections.

Phoenix pricing content comes from the original `/pricing-phoenix-az/` page returned by web search. The original differences from NYC pricing are preserved: all-size bed labels, separate small/large freezer and regular/large TV rates, plus eight cubic-yard rates. Coverage and hours use the original Phoenix content, without a New York City coverage map.

## Blocked source retrieval

The original sitemap index was accessible, but all 24 child sitemap requests failed with upstream 403/503 responses during this task. Direct requests for these page sources also failed:

- `/junk-removal-service-florida/`
- `/contact-and-support-pheonix-az/`
- `/junk-removal-service-queens-ny/appliance-removal-queens/`
- `/wp-json/wp/v2/pages?per_page=100&_fields=id,link,title,content&orderby=id&order=desc`

Therefore the remaining regional landing/contact pages and thousands of local service URLs identified in the earlier coverage audit have not been marked complete. No replacement copy was generated for missing originals, and no unknown URL has been filled with a generic homepage or another location's content. A complete current live URL inventory and exact page content are still needed to migrate those pages accurately.
