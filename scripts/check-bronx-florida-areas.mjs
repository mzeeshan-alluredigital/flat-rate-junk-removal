import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import pages from '../src/bronx-florida-areas.json' with {type:'json'};
import regions from '../src/areas-data.json' with {type:'json'};
import metadata from '../src/page-meta.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const normal=s=>s.replace(/\s+/g,' ').trim();
const directory=regions.flatMap(r=>r.groups.flatMap(g=>(r.name==='Florida'||g.title==='Bronx')?g.items:[]));
assert.equal(Object.keys(pages).length,102);
assert.equal(directory.length,102);
for(const[key,page]of Object.entries(pages)){
 const html=fs.readFileSync(`dist${page.route}index.html`,'utf8'),doc=parse(html),main=all(doc,n=>n.tagName==='main')[0],copy=normal(text(main));
 for(const heading of [page.sourceHeading,page.heroHeading,...page.heroDetails]) assert(copy.includes(normal(heading)),`${page.name}: original heading missing: ${heading}`);
 assert(copy.includes(normal(page.hero)),`${page.name}: original hero copy missing`);
 for(const block of page.blocks){
  assert(copy.includes(normal(block.title)),`${page.name}: missing ${block.title}`);
  for(const segment of block.segments) for(const value of segment.items||[segment.text]) assert(copy.includes(normal(value)),`${page.name}: missing original text: ${value}`);
 }
 for(const load of page.loads) for(const value of[load.title,load.description,load.note,...load.examples]) assert(copy.includes(normal(value)),`${page.name}: missing original pricing`);
 const tabs=all(main,n=>attr(n,'role')==='tab');assert.equal(tabs.length,8);assert.equal(tabs.filter(n=>attr(n,'aria-selected')==='true').length,1);
 assert.equal(all(main,n=>attr(n,'role')==='tabpanel').filter(n=>!n.attrs?.some(a=>a.name==='hidden')).length,1);
 assert.equal(all(main,n=>attr(n,'class')?.includes('office-cinema-stats')).length,1);
 assert(copy.includes('98%Happy Clients'));
 assert.equal(directory.find(item=>item.name===page.directoryName).href,page.route);
 assert.equal(metadata[key].route,page.route);
 assert(html.includes(`href="${page.source}"`));
 if(page.region==='Florida') assert(!html.includes('id="borough-map"'));
 else assert.equal(attr(all(main,n=>attr(n,'data-borough')==='bronx')[0],'aria-pressed'),'true');
 const footer=text(all(doc,n=>n.tagName==='footer')[0]);
 assert(footer.includes(page.region==='Florida'?'Florida':'New York City'));
 const quote=text(all(main,n=>attr(n,'id')==='get-a-quote')[0]);
 if(page.region==='Florida'){assert(quote.includes(page.name));assert(quote.includes(page.hours));}
 for(const claim of (page.region==='Florida'?['We Proudly Serve All of the Bay Area','We Proudly Serve All of New York City','Brooklyn Based.']:['We Proudly Serve All of the Bay Area','New Jersey'])) assert(!quote.includes(claim)&&!footer.includes(claim),`${page.name}: unrelated coverage claim`);
 for(const alias of metadata[key].aliases||[])assert(fs.existsSync(`dist${alias}index.html`));
 console.log(`✓ ${page.name}: original content, eight prices, local labels, quote form and directory route`);
}
console.log('✓ All 102 Bronx and Florida area pages verified');
