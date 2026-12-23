import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import article from '../src/articles/tips-to-save-money-on-junk-removal.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const normal=s=>s.replace(/\s+/g,' ').trim();
const inline=nodes=>nodes.map(n=>typeof n==='string'?n:n.type==='br'?' ':inline(n.children)).join('');
const doc=parse(fs.readFileSync(`dist${article.route}index.html`,'utf8')),main=all(doc,n=>n.tagName==='main')[0];
assert.equal(text(all(main,n=>n.tagName==='h1')[0]),article.title);
assert.equal(attr(all(main,n=>n.tagName==='time')[0],'datetime'),article.dateTime);
const hero=all(main,n=>attr(n,'class')==='article-hero')[0];assert.equal(attr(all(hero,n=>n.tagName==='img')[0],'src'),article.image);
let paragraphs=0,lists=0,items=0;
function checkBlocks(container,blocks){const actual=all(container,n=>['p','ul','ol'].includes(n.tagName));assert.equal(actual.length,blocks.length);for(const[index,block]of blocks.entries()){const node=actual[index];assert.equal(node.tagName,block.type);if(block.type==='p'){assert.equal(normal(text(node)),normal(inline(block.children)));paragraphs++;}else{const li=all(node,n=>n.tagName==='li');assert.equal(li.length,block.items.length);li.forEach((item,i)=>assert.equal(normal(text(item)),normal(inline(block.items[i]))));lists++;items+=li.length;}}}
checkBlocks(all(main,n=>attr(n,'class')==='article-intro')[0],article.intro);
for(const section of article.sections){const node=all(main,n=>attr(n,'id')===section.id)[0];assert(node,`Anchor missing: ${section.id}`);assert.equal(text(all(node,n=>n.tagName==='h2')[0]),section.heading);checkBlocks(node,section.blocks);const links=all(main,n=>n.tagName==='a'&&attr(n,'href')===`#${section.id}`);assert.equal(links.length,2);for(const a of links)assert.equal(text(a),section.heading);}
assert.equal(article.sections.length,7);assert.equal(lists,4);assert.equal(items,13);
const mobile=all(main,n=>attr(n,'class')==='article-mobile-toc')[0];assert.equal(mobile.tagName,'details');assert(!mobile.attrs.some(a=>a.name==='open'));
assert.equal(all(main,n=>attr(n,'class')==='blog-card').length,3);
const classes=all(main,n=>n.tagName).map(n=>attr(n,'class')||'');const positions=['article-related','office-word-marquee','home-testimonials','closing-cta unified-quote','borough-coverage','haul-banner'].map(c=>classes.findIndex(v=>v===c||v.split(' ').includes(c)));assert(positions.every(n=>n>=0));assert(positions.every((n,i)=>!i||n>positions[i-1]));
for(const nav of all(main,n=>attr(n,'class')==='article-section-links'))assert.equal(all(nav,n=>n.tagName==='a').length,7);
const archive=parse(fs.readFileSync('dist/blog/page2/index.html','utf8'));assert(all(archive,n=>n.tagName==='a'&&attr(n,'href')===article.route).length,'Archive must link to the published article');
console.log(`✓ Original title, date, image, ${paragraphs} paragraphs, 7 headings, 4 lists and 13 list items preserved`);
console.log('✓ Desktop/mobile section links, related posts, local archive link and closing sections verified');
