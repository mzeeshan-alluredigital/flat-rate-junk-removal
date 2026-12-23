import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import archive from '../src/blog-archive.json' with {type:'json'};
import metadata from '../src/page-meta.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const normal=s=>s.replace(/\s+/g,' ').trim();
assert.equal(archive.pages.length,5);
assert.equal(archive.pages.flatMap(p=>p.articles).length,45);
const known=new Set();
for(const page of archive.pages){
 const html=fs.readFileSync(`dist${page.route}index.html`,'utf8'),doc=parse(html),main=all(doc,n=>n.tagName==='main')[0],articles=all(main,n=>n.tagName==='article'&&['blog-feature','blog-card'].includes(attr(n,'class')));
 assert.equal(articles.length,9);assert.equal(normal(text(all(main,n=>n.tagName==='h1')[0])),'Blog');
 for(const [index,post]of page.articles.entries()){
  assert(!known.has(post.href));known.add(post.href);
  const article=articles[index],copy=normal(text(article));
  for(const value of[post.title,post.excerpt,post.category,post.date]) assert(copy.includes(normal(value)),`${page.route}: original content missing: ${value}`);
  const path=new URL(post.href).pathname;const href=Object.values(metadata).some(p=>p.route===path)?path:post.href;assert(all(article,n=>n.tagName==='a'&&attr(n,'href')===href).length);
  assert.equal(attr(all(article,n=>n.tagName==='time')[0],'datetime'),post.dateTime);
  const img=all(article,n=>n.tagName==='img')[0];assert.equal(attr(img,'src'),post.image);assert.equal(attr(img,'alt'),post.imageAlt);assert(fs.statSync('dist'+post.image).size>500);
  assert(post.width>0&&post.height>0);
 }
 const pagination=all(main,n=>attr(n,'aria-label')==='Blog pagination')[0];
 assert.equal(text(all(pagination,n=>attr(n,'aria-current')==='page')[0]),String(page.number));
 const numbered=all(pagination,n=>n.tagName==='a'&&/^Page \d/.test(attr(n,'aria-label')||''));assert.equal(numbered.length,4);
 for(const anchor of numbered){const number=Number(attr(anchor,'aria-label').split(' ')[1]);assert.equal(attr(anchor,'href'),archive.pages[number-1].route);assert(fs.existsSync('dist'+attr(anchor,'href')+'index.html'));}
 const previous=all(pagination,n=>attr(n,'rel')==='prev')[0],next=all(pagination,n=>attr(n,'rel')==='next')[0];
 if(page.number>1)assert.equal(attr(previous,'href'),archive.pages[page.number-2].route);else assert(!previous);
 if(page.number<archive.pages.length)assert.equal(attr(next,'href'),archive.pages[page.number].route);else assert(!next);
 const classes=all(main,n=>n.tagName).map(n=>attr(n,'class')||'');
 const positions=['office-word-marquee','home-testimonials','closing-cta unified-quote','borough-coverage','haul-banner'].map(c=>classes.findIndex(value=>value.split(' ').includes(c)||value===c));
 assert(positions.every(n=>n>=0));assert(positions.every((n,i)=>!i||n>positions[i-1]),'Requested closing section order');
 const header=all(doc,n=>n.tagName==='header')[0],blogLinks=all(header,n=>n.tagName==='a'&&text(n).trim()==='Blog');assert.equal(blogLinks.length,1);assert.equal(attr(blogLinks[0],'href'),'/blog/');assert.equal(attr(blogLinks[0],'aria-current'),'page');
 console.log(`✓ ${page.route}: nine original posts, article links, dates, images, pagination and closing sections`);
}
for(const [key,page]of Object.entries(metadata)){
 const doc=parse(fs.readFileSync(`dist${page.route}index.html`,'utf8'));
 for(const anchor of all(doc,n=>n.tagName==='a'&&text(n).trim()==='Blog'))assert.equal(attr(anchor,'href'),'/blog/',`${key}: old Blog navigation destination`);
}
console.log('✓ All 45 posts and site-wide Blog navigation verified');
