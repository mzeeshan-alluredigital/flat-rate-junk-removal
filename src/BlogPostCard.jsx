import React from "react";
import { blogPostHref, blogContentHref } from "./blog-post-links.js";
export function Category({ post, className = "" }) {
  return <a className={`blog-category ${className}`} href={blogContentHref(post.categoryHref)}>{post.category}</a>;
}
export function PostDate({ post }) {
  return <a className="blog-date-link" href={`/blog/${post.dateTime.replaceAll("-", "/")}/`}><time className="blog-date" dateTime={post.dateTime}>{post.date}</time></a>;
}
export function PostImage({ post, featured = false }) {
  return <img src={post.image} alt={post.imageAlt} width={post.width} height={post.height} loading={featured ? "eager" : "lazy"} fetchPriority={featured ? "high" : undefined} decoding="async" />;
}
export default function BlogPostCard({ post, compact = false }) {
  return <article className="blog-card" aria-labelledby={`post-${post.slug}`}>
    {!compact && <Category post={post} />}
    <a className="blog-card-link" href={blogPostHref(post)} aria-labelledby={`post-${post.slug}`}>
      <div className="blog-card-image"><PostImage post={post} /></div>
      <div className="blog-card-copy">{!compact && <PostDate post={post} />}<h2 id={`post-${post.slug}`}>{post.title}</h2>{!compact && <p>{post.excerpt}</p>}<span className="blog-card-read">Read More</span></div>
    </a>
  </article>;
}
