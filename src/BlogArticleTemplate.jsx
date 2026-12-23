import React from "react";
import BrooklynAreaPage from "./BrooklynAreaPage.jsx";
import BlogPostCard, { Category, PostDate } from "./BlogPostCard.jsx";
import ServiceWordMarquee from "./ServiceWordMarquee.jsx";
import HomeTestimonials from "./HomeTestimonials.jsx";
import ServiceClosingSections from "./ServiceClosingSections.jsx";
import archive from "./blog-archive.json";
import { blogContentHref } from "./blog-post-links.js";

function Inline({ nodes }) {
  return nodes.map((node, i) => {
    if (typeof node === "string") return <React.Fragment key={i}>{node}</React.Fragment>;
    if (node.type === "br") return <br key={i} />;
    if (node.type === "a") return <a key={i} href={blogContentHref(node.href)}><Inline nodes={node.children} /></a>;
    if (node.type === "heading") { const Heading = `h${node.level}`; return <Heading key={i} id={node.id} className="article-subheading"><Inline nodes={node.children} /></Heading>; }
    if (node.type === "img") return <img key={i} className="article-inline-image" src={node.src} alt={node.alt} width={node.width} height={node.height} loading="lazy" />;
    if (node.type === "ul" || node.type === "ol") {
      const List = node.type;
      return <List key={i} start={node.start}>{node.items.map((item, j) => <li key={j}><Inline nodes={item} /></li>)}</List>;
    }
    const Tag = node.type === "strong" ? "strong" : node.type === "p" ? "p" : "em";
    return <Tag key={i}><Inline nodes={node.children} /></Tag>;
  });
}
function Block({ block }) {
  if (block.type === "heading") {
    const Heading = `h${block.level}`;
    return <Heading id={block.id} className="article-subheading"><Inline nodes={block.children} /></Heading>;
  }
  if (block.type === "table") return <div className="article-table" role="region" aria-label="Article table" tabIndex={0}><table>{block.groups.map((group, i) => {
    const Group = group.type;
    return <Group key={i}>{group.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => {
      const Cell = cell.type;
      return <Cell key={k} colSpan={cell.colSpan} rowSpan={cell.rowSpan}><Inline nodes={cell.children} /></Cell>;
    })}</tr>)}</Group>;
  })}</table></div>;
  if (block.type === "img") return <figure className="article-content-image"><img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" /></figure>;
  if (block.type === "ul" || block.type === "ol") {
    const List = block.type;
    return <List start={block.start}>{block.items.map((item, i) => <li key={i}><Inline nodes={item} /></li>)}</List>;
  }
  const related = typeof block.children[0] === "object" && block.children[0]?.type === "strong" && block.children[0]?.children?.join("").startsWith("Also Read:");
  return <p className={related ? "article-also-read" : undefined}><Inline nodes={block.children} /></p>;
}
function SectionLinks({ sections }) {
  return <nav className="article-section-links" aria-label="Article sections"><ul>{sections.map(section => <li key={section.id}><a className={section.level > 2 ? "article-nav-subheading" : undefined} href={`#${section.id}`}>{section.heading}</a></li>)}</ul></nav>;
}
function Actions() {
  return <><a className="button call" href="tel:18002995865">Call Us: (800) 299-5865</a><a className="button quote" href="#get-a-quote">Get a Free Quote</a></>;
}
function Title({ title }) {
  const words = title.split(" ");
  return <>{words.slice(0, -2).join(" ")} <span>{words.slice(-2).join(" ")}</span></>;
}
export default function BlogArticleTemplate({ article }) {
  const navigation = article.navigation || article.sections;
  const relatedPosts = article.related.map(slug => archive.pages.flatMap(page => page.articles).find(post => post.slug === slug)).filter(Boolean);
  const main = <>
    <header className="article-hero" aria-labelledby="article-title">
      <img className="article-hero-image" src={article.image} alt={article.imageAlt} width={article.width} height={article.height} fetchPriority="high" />
      <div className="blog-shell article-hero-inner">
        <div className="article-meta"><Category post={article} /><PostDate post={article} /></div>
        <h1 id="article-title"><Title title={article.title} /></h1>
        <div className="article-hero-actions"><Actions /></div>
      </div>
    </header>
    <div className="article-reading">
      <div className="blog-shell article-layout">
        <aside className="article-sidebar" aria-label="Article navigation">
          <div className="article-sidebar-card"><span className="article-sidebar-label">{article.category}</span><SectionLinks sections={navigation} /><a className="button quote" href="#get-a-quote">Get a Free Quote</a></div>
        </aside>
        <article className="article-copy" aria-labelledby="article-title">
          <details className="article-mobile-toc"><summary aria-label="Article sections">{article.category}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><SectionLinks sections={navigation} /></details>
          <div className="article-intro">{article.intro.map((block, i) => <Block key={i} block={block} />)}</div>
          {article.sections.map((section, index) => <section className={`article-section${index === article.sections.length - 1 ? " article-conclusion" : ""}`} id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
            <h2 id={`${section.id}-title`}>{section.heading}</h2>
            {section.blocks.map((block, i) => <Block key={i} block={block} />)}
          </section>)}
        </article>
      </div>
    </div>
    {relatedPosts.length > 0 && <section className="article-related" aria-label="Related blog articles"><div className="blog-shell blog-grid">{relatedPosts.map(post => <BlogPostCard key={post.slug} post={post} compact />)}</div></section>}
    <ServiceWordMarquee />
    <HomeTestimonials />
    <ServiceClosingSections />
  </>;
  return <BrooklynAreaPage mainContent={main} currentPage="blog" />;
}
