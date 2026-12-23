import React, { useState, useRef } from "react";
import defaultLoads from "./brooklyn-loads.json";
export default function BrooklynLoadPricing({ loads = defaultLoads, heading = null, description = [], children }) {
 const [selected,setSelected]=useState(0);const tabs=useRef([]);
 function keyboard(e,index){let next;if(e.key==='ArrowRight')next=(index+1)%loads.length;else if(e.key==='ArrowLeft')next=(index+loads.length-1)%loads.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=loads.length-1;else return;e.preventDefault();setSelected(next);tabs.current[next]?.focus()}
 return <section className="brooklyn-pricing" id="brooklyn-load-pricing" aria-labelledby="brooklyn-pricing-title">
  <div className="brooklyn-shell"><h2 id="brooklyn-pricing-title">{heading || <>Our Junk Removal <span>Services</span></>}</h2>{children ?? description.map(p=><p className="area-pricing-description" key={p}>{p}</p>)}
   <div className="brooklyn-load-tabs" role="tablist" aria-label="Choose a load size">{loads.map((load,i)=><button key={load.yards} ref={el=>{tabs.current[i]=el}} type="button" role="tab" id={`load-tab-${load.yards}`} aria-controls={`load-panel-${load.yards}`} aria-selected={selected===i} tabIndex={selected===i?0:-1} onKeyDown={e=>keyboard(e,i)} onClick={()=>setSelected(i)}>{load.yards} Cubic Yards</button>)}</div>
   {loads.map((load,i)=><div key={load.yards} className="brooklyn-load-panel" role="tabpanel" id={`load-panel-${load.yards}`} aria-labelledby={`load-tab-${load.yards}`} hidden={i!==selected} tabIndex={0}>
    <div className="brooklyn-load-copy"><h3>{load.title}</h3><p>{load.description}</p><h4>Item Examples:</h4><ul>{load.examples.map(x=><li key={x}>{x}</li>)}</ul><div className="brooklyn-actions"><a className="button call" href="tel:18002995865">Call Us: (800) 299-5865</a><a className="button quote" href="#get-a-quote">Get a Free Quote</a></div></div>
    <aside className="brooklyn-load-aside"><img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="Flat Rate Junk Removal service truck" loading="lazy"/><div className="brooklyn-capacity" aria-hidden="true">{loads.map((_,j)=><span key={j} className={j<=i?'is-filled':''}/>)}</div><p>{load.note}</p></aside>
   </div>)}
  </div>
 </section>
}
