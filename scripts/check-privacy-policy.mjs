import assert from 'node:assert/strict';
import fs from 'node:fs';
import {parse} from 'parse5';
import policy from '../src/privacy-policy.json' with {type:'json'};
import metadata from '../src/page-meta.json' with {type:'json'};
const all=(n,p)=>[...(p(n)?[n]:[]),...(n.childNodes||[]).flatMap(c=>all(c,p))];
const attr=(n,k)=>n.attrs?.find(a=>a.name===k)?.value;
const text=n=>n.nodeName==='#text'?n.value:(n.childNodes||[]).map(text).join('');
const strip=s=>s.replace(/\s+/g,'');
const doc=parse(fs.readFileSync('dist/privacy-policy/index.html','utf8')),main=all(doc,n=>n.tagName==='main')[0],copy=all(main,n=>attr(n,'class')==='privacy-copy')[0];
assert.equal(text(all(main,n=>n.tagName==='h1')[0]),policy.title);
assert.equal(strip(text(copy)),strip(policy.introTitle+policy.intro.join('')+policy.sections.map(s=>s.title+s.blocks.map(b=>b.text||b.items.join('')).join('')).join('')));
assert.equal(policy.sections.length,11);
assert.equal(all(copy,n=>n.tagName==='h2').length,12);
assert.equal(all(copy,n=>n.tagName==='p').length,31);
assert.equal(all(copy,n=>n.tagName==='li').length,7);
for(const section of policy.sections){const target=all(copy,n=>attr(n,'id')===section.id)[0];assert(target);assert.equal(text(all(target,n=>n.tagName==='h2')[0]),section.title);assert.equal(all(main,n=>n.tagName==='a'&&attr(n,'href')===`#${section.id}`).length,2);}
const mobile=all(main,n=>attr(n,'class')==='privacy-mobile-nav')[0];assert.equal(mobile.tagName,'details');assert(!mobile.attrs.some(a=>a.name==='open'));
const classes=all(main,n=>n.tagName).map(n=>attr(n,'class')||'');const positions=['office-word-marquee','home-testimonials','closing-cta unified-quote','borough-coverage','haul-banner'].map(c=>classes.findIndex(v=>v===c||v.split(' ').includes(c)));assert(positions.every(n=>n>=0));assert(positions.every((n,i)=>!i||n>positions[i-1]));
const footer=all(doc,n=>n.tagName==='footer')[0],active=all(footer,n=>n.tagName==='a'&&attr(n,'aria-current')==='page');assert.equal(active.length,1);assert.equal(attr(active[0],'href'),policy.route);
for(const[key,page]of Object.entries(metadata)){const pageDoc=parse(fs.readFileSync(`dist${page.route}index.html`,'utf8')),pageFooter=all(pageDoc,n=>n.tagName==='footer')[0],links=all(pageFooter,n=>n.tagName==='a'&&text(n).trim()==='Privacy Policy');assert(links.length,`${key}: footer policy link missing`);for(const a of links)assert.equal(attr(a,'href'),policy.route,`${key}: old privacy URL`);}
console.log('✓ Complete original policy, 11 sections, 31 paragraphs and seven bullet points verified');
console.log('✓ Desktop/mobile section navigation and requested closing-section order verified');
console.log(`✓ Footer Privacy Policy links verified across ${Object.keys(metadata).length} pages`);
