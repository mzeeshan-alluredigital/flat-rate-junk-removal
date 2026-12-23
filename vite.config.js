import { defineConfig } from "vite";
import metadata from "./src/page-meta.json" with { type: "json" };
export default defineConfig({
  plugins: [
    {
      name: "page-metadata",
      transformIndexHtml: {
        order: "pre",
        handler(html, context) {
          const route =
            (context.originalUrl || context.path || "/")
              .split("?")[0]
              .replace(/^\/+|\/+$/g, "") || "home";
          const normalized = route.replace(/\/index\.html$/, "").toLowerCase();
          const meta = metadata[normalized] || Object.values(metadata).find(page => page.route.replace(/^\/+|\/+$/g, "").toLowerCase() === normalized);
          if (!meta) return html;
          return html
            .replace(/<head>[\s\S]*?<\/head>/, `<head>${meta.head}</head>`)
            .replace(/<body[^>]*>/, `<body class="${meta.bodyClass}">`);
        },
      },
    },
  ],
});
