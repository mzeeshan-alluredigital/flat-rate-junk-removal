import React from "react";
import BrooklynAreaPage from "./BrooklynAreaPage.jsx";
import ServiceWordMarquee from "./ServiceWordMarquee.jsx";
import HomeTestimonials from "./HomeTestimonials.jsx";
import ServiceClosingSections from "./ServiceClosingSections.jsx";
import archive from "./blog-archive.json";
import BlogPostCard, { Category, PostDate, PostImage } from "./BlogPostCard.jsx";
import { blogPostHref } from "./blog-post-links.js";

export function BlogPagination({ currentPage }) {
  return <nav className="blog-pagination" aria-label="Blog pagination">
    {currentPage > 1 ? <a className="blog-page-direction" href={archive.pages[currentPage - 2].route} rel="prev">Previous</a> : <span className="blog-page-direction" aria-disabled="true">Previous</span>}
    <div className="blog-page-numbers">{archive.pages.map(page => page.number === currentPage ? <span key={page.number} aria-current="page" aria-label={`Page ${page.number}`}>{page.number}</span> : <a key={page.number} href={page.route} aria-label={`Page ${page.number}`}>{page.number}</a>)}</div>
    {currentPage < archive.pages.length ? <a className="blog-page-direction" href={archive.pages[currentPage].route} rel="next">Next</a> : <span className="blog-page-direction" aria-disabled="true">Next</span>}
  </nav>;
}
export default function BlogPage({ pageNumber = 1 }) {
  const page = archive.pages[pageNumber - 1];
  const [featured, ...posts] = page.articles;
  const main = <>
    <section className="blog-hero" aria-labelledby="blog-title">
      <div className="blog-shell">
        <div className="blog-heading"><h1 id="blog-title">{archive.title}</h1><span aria-hidden="true" /></div>
        <article className="blog-feature" aria-labelledby="blog-feature-title">
          <div className="blog-feature-copy">
            <div className="blog-feature-meta"><Category post={featured} /><PostDate post={featured} /></div>
            <h2 id="blog-feature-title"><a href={blogPostHref(featured)}>{featured.title}</a></h2>
            <p>{featured.excerpt}</p>
            <a className="button call blog-feature-read" href={blogPostHref(featured)}>Read More</a>
          </div>
          <a className="blog-feature-image" href={blogPostHref(featured)} aria-labelledby="blog-feature-title"><PostImage post={featured} featured /></a>
        </article>
      </div>
    </section>
    <section className="blog-archive" id="blog-articles" aria-label="Blog articles">
      <div className="blog-shell">
        <div className="blog-grid">{posts.map(post => <BlogPostCard key={post.slug} post={post} />)}</div>
        <BlogPagination currentPage={page.number} />
      </div>
    </section>
    <ServiceWordMarquee />
    <HomeTestimonials />
    <ServiceClosingSections />
  </>;
  return <BrooklynAreaPage currentPage="blog" mainContent={main} />;
}
