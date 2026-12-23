import React from "react";
import { hydrateRoot, createRoot } from "react-dom/client";
import App from "./App.jsx";
import metadata from "./page-meta.json";
const pages = import.meta.glob("./pages/*.jsx");
const route = window.location.pathname.replace(/^\/+|\/+$/g, "") || "home";
const pageRoute = route.replace(/\/index\.html$/, "");
const key = pageRoute === "index.html" ? "home" : Object.keys(metadata).find(key => metadata[key].route.replace(/^\/+|\/+$/g, "").toLowerCase() === pageRoute.toLowerCase()) || pageRoute;
if (pages[`./pages/${key}.jsx`]) {
  const { default: Page } = await pages[`./pages/${key}.jsx`]();
  document.body.className = metadata[key].bodyClass;
  const root = document.getElementById("root");
  if (root.hasChildNodes()) hydrateRoot(root, <App Page={Page} />);
  else createRoot(root).render(<App Page={Page} />);
}
