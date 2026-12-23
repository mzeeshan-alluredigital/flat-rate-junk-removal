import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import archive from '../src/blog-archive.json' with {type:'json'};
import metadata from '../src/page-meta.json' with {type:'json'};
import {blogPostRoutes,blogContentHref} from '../src/blog-post-links.js';
const posts=archive.pages.flatMap(page=>page.articles);
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const strip=s=>s.replace(/\s+/g,'');
function flat(value){if(typeof value==='string')return value;if(Array.isArray(value))return value.map(flat).join('');if(!value)return'';if(value.type==='img'||value.type==='br')return'';if(value.type==='table')return flat(value.groups.map(g=>g.rows.map(r=>r.map(c=>c.children))));return flat(value.children||value.items);}
function readable(n){if((attr(n,'class')||'').split(' ').includes('article-mobile-toc'))return'';return n.nodeName==='#text'?n.value:(n.childNodes||[]).map(readable).join('');}
function objects(value,result=[]){if(!value||typeof value!=='object')return result;if(!Array.isArray(value))result.push(value);for(const child of Object.values(value))if(typeof child==='object')objects(child,result);return result;}
assert.equal(posts.length,45);assert.equal(Object.keys(blogPostRoutes).length,45);
let totalSections=0,totalTables=0,totalLinks=0;
for(const post of posts){
 const a=JSON.parse(fs.readFileSync(`src/articles/${post.slug}.json`,'utf8')),page=metadata[`blog-${post.slug}`];assert.equal(page.route,a.route);assert.equal(blogPostRoutes[post.slug],a.route);
 const doc=parse(fs.readFileSync(`dist${a.route}index.html`,'utf8')),main=all(doc,n=>n.tagName==='main')[0],body=all(main,n=>attr(n,'class')==='article-copy')[0];
 assert.equal(text(all(main,n=>n.tagName==='h1')[0]),a.title);
 assert.equal(strip(readable(body)),strip(flat(a.intro)+a.sections.map(s=>s.heading+flat(s.blocks)).join('')),`${post.slug}: body content/order changed`);
 const sourceObjects=objects([a.intro,...a.sections.map(s=>s.blocks)]);
 for(const node of sourceObjects){if(node.type==='a'){assert(all(body,n=>n.tagName==='a'&&attr(n,'href')===blogContentHref(node.href)).length,`${post.slug}: inline link missing`);totalLinks++;}if(node.type==='img'){const image=all(body,n=>n.tagName==='img'&&attr(n,'src')===node.src)[0];assert(image);assert.equal(attr(image,'alt'),node.alt);assert(fs.statSync('dist'+node.src).size>500);}}
 const tableCount=sourceObjects.filter(n=>n.type==='table').length;assert.equal(all(body,n=>n.tagName==='table').length,tableCount);totalTables+=tableCount;
 for(const nav of a.navigation||a.sections){assert(all(body,n=>attr(n,'id')===nav.id).length,`${post.slug}: section target absent`);assert.equal(all(main,n=>n.tagName==='a'&&attr(n,'href')===`#${nav.id}`).length,2);}
 assert.equal(all(main,n=>attr(n,'class')==='blog-card').length,a.related.length);
 for(const slug of a.related)assert(all(main,n=>n.tagName==='a'&&attr(n,'href')===blogPostRoutes[slug]).length);
 const hero=all(main,n=>attr(n,'class')==='article-hero')[0];assert.equal(attr(all(hero,n=>n.tagName==='img')[0],'src'),a.image);assert.equal(attr(all(hero,n=>n.tagName==='time')[0],'datetime'),a.dateTime);assert(fs.statSync('dist'+a.image).size>500);
 const classes=all(main,n=>n.tagName).map(n=>attr(n,'class')||'');const stages=['article-related','office-word-marquee','home-testimonials','closing-cta unified-quote','borough-coverage','haul-banner'].map(c=>classes.findIndex(v=>v===c||v.split(' ').includes(c)));assert(stages.every(n=>n>=0));assert(stages.every((n,i)=>!i||n>stages[i-1]));
 totalSections+=a.sections.length;
 console.log(`✓ ${post.slug}: full content, anchors, images, links, related posts and shared closing sections`);
}
console.log(`✓ All 45 article routes; ${totalSections} main sections, ${totalTables} original tables and ${totalLinks} inline links verified`);
