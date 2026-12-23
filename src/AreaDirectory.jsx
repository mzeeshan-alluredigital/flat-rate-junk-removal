import React, { useState } from "react";
import regions from "./areas-data.json";

const slug = (name) => name.toLowerCase().replace(/\s+/g, "-");
export default function AreaDirectory() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const filtered = regions.map((region) => ({
    ...region,
    groups: region.groups.map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        `${region.name} ${group.title} ${item.name}`.toLowerCase().includes(term),
      ),
    })).filter((group) => group.items.length),
  }));
  const matches = filtered.reduce((sum, region) => sum + region.groups.reduce((n, group) => n + group.items.length, 0), 0);
  return <section className="areas-directory" aria-label="Service area directory">
    <div className="areas-shell">
      <div className="areas-directory-top">
        <h2>Areas <span>We Serve</span></h2>
        <div className="areas-search">
          <label htmlFor="area-search">Find your area</label>
          <div className="areas-search-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>
            <input id="area-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search city, neighborhood or state" autoComplete="off" />
          </div>
        </div>
      </div>
      <p className="areas-search-status" role="status">{term ? `${matches} matching ${matches === 1 ? "location" : "locations"}` : ""}</p>
      {filtered.map((region) => <section className="area-region" id={`region-${slug(region.name)}`} key={region.name} hidden={!region.groups.length} aria-labelledby={`heading-${slug(region.name)}`}>
        <div className="area-region-heading">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          <h3 id={`heading-${slug(region.name)}`}>{region.name}</h3>
        </div>
        <div className="area-region-groups">
          {region.groups.map((group) => <div className="area-location-group" key={group.title}>
            {group.title !== region.name && <h4>{group.title}</h4>}
            <ul>{group.items.map((item, i) => <li key={`${item.name}-${i}`}>
              {item.href ? <a href={item.href}><span>{item.name}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></a> : <span>{item.name}</span>}
            </li>)}</ul>
          </div>)}
        </div>
      </section>)}
      {!matches && <p className="areas-empty">No matching areas. <button type="button" onClick={() => setQuery("")}>Clear search</button> or <a href="tel:18002995865">call (800) 299-5865</a>.</p>}
    </div>
  </section>;
}
