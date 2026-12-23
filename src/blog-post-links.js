import { blogArchiveRoutes } from "./blog-archive-routes.js";
// Routes published with the shared article template.
export const blogPostRoutes = {
  "how-nyc-trash-container-rules-affect-junk-removal": "/blog/how-nyc-trash-container-rules-affect-junk-removal/",
  "nyc-bin-rules-for-small-property-owners": "/blog/nyc-bin-rules-for-small-property-owners/",
  "how-many-bulk-items-can-you-put-out-in-nyc": "/blog/how-many-bulk-items-can-you-put-out-in-nyc/",
  "nyc-bulk-trash-rules-what-residents-should-know": "/blog/nyc-bulk-trash-rules-what-residents-should-know/",
  "how-to-dispose-of-large-furniture-in-nyc": "/blog/how-to-dispose-of-large-furniture-in-nyc/",
  "junk-removal-vs-diy-hauling-which-is-better": "/blog/junk-removal-vs-diy-hauling-which-is-better/",
  "how-to-choose-the-right-dumpster-rental": "/blog/how-to-choose-the-right-dumpster-rental/",
  "complete-guide-to-residential-junk-removal": "/blog/complete-guide-to-residential-junk-removal/",
  "residential-junk-removal-tips-every-homeowner-should-know": "/blog/residential-junk-removal-tips-every-homeowner-should-know/",
  "step-by-step-checklist-before-junk-removal-arrives": "/blog/step-by-step-checklist-before-junk-removal-arrives/",
  "tips-to-save-money-on-junk-removal": "/blog/tips-to-save-money-on-junk-removal/",
  "types-of-junk-removal-services": "/blog/types-of-junk-removal-services/",
  "checklist-before-hiring-a-junk-removal-service": "/blog/checklist-before-hiring-a-junk-removal-service/",
  "what-do-junk-removal-services-do-with-your-junk": "/blog/what-do-junk-removal-services-do-with-your-junk/",
  "how-to-choose-the-right-junk-removal-company-for-your-needs": "/blog/how-to-choose-the-right-junk-removal-company-for-your-needs/",
  "junk-removal-trends-in-nyc-2025-whats-changing": "/blog/junk-removal-trends-in-nyc-2025-whats-changing/",
  "how-junk-removal-services-can-help-you-during-a-move": "/blog/how-junk-removal-services-can-help-you-during-a-move/",
  "how-much-does-junk-removal-cost-in-2025": "/blog/how-much-does-junk-removal-cost-in-2025/",
  "what-items-can-typically-be-removed-during-junk-removal": "/blog/what-items-can-typically-be-removed-during-junk-removal/",
  "benefits-of-hiring-a-junk-removal-company": "/blog/benefits-of-hiring-a-junk-removal-company/",
  "how-to-handle-hoarding-situations-with-junk-removal-services": "/blog/how-to-handle-hoarding-situations-with-junk-removal-services/",
  "5-common-mistakes-people-make-when-hiring-a-junk-removal-service": "/blog/5-common-mistakes-people-make-when-hiring-a-junk-removal-service/",
  "5-signs-your-office-needs-a-professional-junk-removal-service": "/blog/5-signs-your-office-needs-a-professional-junk-removal-service/",
  "8-signs-you-need-junk-removal-services": "/blog/8-signs-you-need-junk-removal-services/",
  "types-of-scrap-metals-that-can-be-recycled": "/blog/types-of-scrap-metals-that-can-be-recycled/",
  "the-role-of-junk-removal-in-recycling-and-waste-reduction": "/blog/the-role-of-junk-removal-in-recycling-and-waste-reduction/",
  "top-5-mistakes-to-avoid-when-renting-a-dumpster": "/blog/top-5-mistakes-to-avoid-when-renting-a-dumpster/",
  "elderly-downsizing-how-junk-removal-services-can-assist-seniors": "/blog/elderly-downsizing-how-junk-removal-services-can-assist-seniors/",
  "the-role-of-junk-removal-in-real-estate": "/blog/the-role-of-junk-removal-in-real-estate/",
  "junk-removal-for-businesses-streamlining-your-workspace": "/blog/junk-removal-for-businesses-streamlining-your-workspace/",
  "how-long-can-i-keep-the-dumpster-for-rent": "/blog/how-long-can-i-keep-the-dumpster-for-rent/",
  "5-reasons-to-consider-furniture-removal-services": "/blog/5-reasons-to-consider-furniture-removal-services/",
  "how-to-prepare-for-junk-removal": "/blog/how-to-prepare-for-junk-removal/",
  "how-eco-friendly-is-tire-recycling": "/blog/how-eco-friendly-is-tire-recycling/",
  "junk-removal-vs-dumpster-rental-whats-best": "/blog/junk-removal-vs-dumpster-rental-whats-best/",
  "how-to-find-the-best-junk-removal-service": "/blog/how-to-find-the-best-junk-removal-service/",
  "top-benefits-of-junk-removal-services": "/blog/top-benefits-of-junk-removal-services/",
  "should-you-tip-junk-removal-guys": "/blog/should-you-tip-junk-removal-guys/",
  "benefits-of-mattress-recycling": "/blog/benefits-of-mattress-recycling/",
  "how-to-get-rid-of-an-old-couch": "/blog/how-to-get-rid-of-an-old-couch/",
  "recycling-more-than-plastic-holistic-approach": "/blog/recycling-more-than-plastic-holistic-approach/",
  "recycling-yard-waste-new-jersey": "/blog/recycling-yard-waste-new-jersey/",
  "cost-effective-junk-removal-solution": "/blog/cost-effective-junk-removal-solution/",
  "yard-waste-removal-tips-dont-miss-out": "/blog/yard-waste-removal-tips-dont-miss-out/",
  "dangers-not-hiring-construction-debris-cleanup": "/blog/dangers-not-hiring-construction-debris-cleanup/"
};
export const blogPostHref = post => blogPostRoutes[post.slug] || post.href;
export function blogContentHref(href) {
  if (href === "https://flatrate-junkremoval.com/") return "/";
  if (href === "https://flatrate-junkremoval.com/contact-and-support/") return "/contact-and-support/";
  try {
    const url = new URL(href, "https://flatrate-junkremoval.com");
    if (url.hostname === "flatrate-junkremoval.com" || url.hostname === "www.flatrate-junkremoval.com") {
      if (url.pathname === "/" || url.pathname === "/contact-and-support/") return url.pathname + url.search + url.hash;
      const path = url.pathname.replace(/\/?$/, "/");
      if (Object.values(blogPostRoutes).includes(path) || blogArchiveRoutes.includes(path)) return path + url.search + url.hash;
    }
  } catch {}
  return href;
}
