import assert from 'node:assert/strict';import fs from 'node:fs';import{parse}from'parse5';
import data from '../src/arizona-areas.json' with {type:'json'};import regions from '../src/areas-data.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;const normalize=s=>s.replace(/\s+/g,' ').trim();
assert.equal(Object.keys(data).length,14);
for(const[key,p]of Object.entries(data)){
 const html=fs.readFileSync(`dist${p.route}index.html`,'utf8'),doc=parse(html),main=all(doc,n=>n.tagName==='main')[0],copy=normalize(text(main));
 assert.equal(normalize(text(all(main,n=>n.tagName==='h1')[0])),p.title);
 for(const b of p.blocks){assert(copy.toLowerCase().includes(b.title.toLowerCase()),`${p.name}: heading missing`);for(const value of [...b.paragraphs,...(b.list||[]),...(b.steps||[])])assert(copy.includes(normalize(value)),`${p.name}: original content missing`);}
 for(const l of p.loads)for(const value of[l.title,l.description,l.note,...l.examples])assert(copy.includes(value),`${p.name}: pricing content missing`);
 assert.equal(all(main,n=>attr(n,'role')==='tab').length,8);
 assert.equal(all(main,n=>attr(n,'role')==='tabpanel').filter(n=>!n.attrs?.some(a=>a.name==='hidden')).length,1);
 assert(copy.includes(p.hours));
 const footer=all(doc,n=>n.tagName==='footer')[0];assert(normalize(text(footer)).includes(p.hours));
 assert(!html.includes('id="borough-map"'));
 for(const unrelated of ['We Proudly Serve All of the Bay Area','We Proudly Serve All of New York City','Brooklyn Based.'])assert(!text(doc).includes(unrelated),`${p.name}: unrelated regional claim`);
 const directory=regions.find(r=>r.name==='Arizona').groups[0].items.find(item=>item.name===p.name);assert.equal(directory.href,p.route);
 console.log(`✓ ${p.name}: original headings, paragraphs, process steps, prices, hours and directory link`);
}
console.log('✓ All 14 Arizona pages verified');
