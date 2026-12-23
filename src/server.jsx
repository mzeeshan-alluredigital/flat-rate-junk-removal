import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
const pages = import.meta.glob("./pages/*.jsx", { eager: true });
export function render(key) {
  return renderToString(<App Page={pages[`./pages/${key}.jsx`].default} />);
}
