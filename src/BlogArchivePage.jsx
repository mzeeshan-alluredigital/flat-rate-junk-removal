import React from "react";
import BrooklynAreaPage from "./BrooklynAreaPage.jsx";
import BlogPostCard, { Category, PostDate, PostImage } from "./BlogPostCard.jsx";
import { blogPostHref } from "./blog-post-links.js";
import ServiceWordMarquee from "./ServiceWordMarquee.jsx";
import HomeTestimonials from "./HomeTestimonials.jsx";
import ServiceClosingSections from "./ServiceClosingSections.jsx";
export default function BlogArchivePage({content}) {
 const [featured,...posts]=content.posts;
 return <BrooklynAreaPage currentPage="blog" mainContent={<>
  <section className="blog-hero" aria-labelledby="blog-title"><div className="blog-shell">
   <div className="blog-heading"><h1 id="blog-title">{content.title}</h1><span aria-hidden="true" /></div>
   <article className="blog-feature" aria-labelledby="blog-feature-title"><div className="blog-feature-copy"><div className="blog-feature-meta"><Category post={featured}/><PostDate post={featured}/></div><h2 id="blog-feature-title"><a href={blogPostHref(featured)}>{featured.title}</a></h2><p>{featured.excerpt}</p><a className="button call blog-feature-read" href={blogPostHref(featured)}>Read More</a></div><a className="blog-feature-image" href={blogPostHref(featured)} aria-labelledby="blog-feature-title"><PostImage post={featured} featured/></a></article>
  </div></section>
  {posts.length>0 && <section className="blog-archive" aria-label={content.title}><div className="blog-shell"><div className="blog-grid">{posts.map(post=><BlogPostCard key={post.slug} post={post}/>)}</div></div></section>}
  <ServiceWordMarquee/><HomeTestimonials/><ServiceClosingSections/>
 </>}/>;
}
