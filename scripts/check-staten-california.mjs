import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import ca from '../src/california-areas.json' with {type:'json'};
import staten from '../src/staten-island-content.json' with {type:'json'};
import meta from '../src/page-meta.json' with {type:'json'};
import regions from '../src/areas-data.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const normalize=s=>s.replace(/\s+/g,' ').trim();
assert.equal(Object.keys(ca).length,15);assert.equal(Object.keys(staten).length,1);
for(const[key,p]of Object.entries({...ca,...staten})){
 const html=fs.readFileSync(`dist${p.route}index.html`,'utf8'),doc=parse(html),main=all(doc,n=>n.tagName==='main')[0],copy=normalize(text(main));
 assert.equal(normalize(text(all(main,n=>n.tagName==='h1')[0])),p.title);
 assert.equal(all(main,n=>attr(n,'role')==='tab').length,8);
 for(const l of p.loads)for(const value of[l.title,l.description,l.note,...l.examples])assert(copy.includes(value),`${p.name}: price content missing`);
 if(ca[key]){
  for(const b of p.blocks){for(const para of b.paragraphs)assert(copy.includes(normalize(para)),`${p.name}: original paragraph missing`);assert(copy.toLowerCase().includes(b.title.toLowerCase()),`${p.name}: heading missing`);}
  for(const c of p.cards){assert(copy.includes(c.title));assert(copy.includes(c.description));}
  for(const p0 of p.pricingDescription)assert(copy.includes(normalize(p0)));
  assert(!html.includes('id="borough-map"'),`${p.name}: NYC map must be omitted`);
  assert(!text(doc).includes('Brooklyn Based.'));
  assert(!text(doc).includes('We Proudly Serve All of New York City'));
 }else{
  for(const para of [...p.intro,...p.oneStop,...p.cleanouts,...p.flatFee])assert(copy.includes(normalize(para)));
  assert.equal(attr(all(main,n=>attr(n,'data-borough')==='staten-island')[0],'aria-pressed'),'true');
 }
 const item=regions.flatMap(r=>r.groups.flatMap(g=>g.items)).find(x=>x.name===p.name);assert.equal(item.href,p.route);
 for(const alias of meta[key].aliases)assert.equal(fs.readFileSync(`dist${alias}index.html`,'utf8'),html);
 console.log(`✓ ${p.name}: original content, pricing, regional labels, directory link and original URL`);
}
console.log('✓ All 16 Staten Island and California pages verified');
