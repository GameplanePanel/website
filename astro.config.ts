// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { BASE, SITE } from "./src/config";
import { withBase } from "./src/lib/url";

// Pages whose canonical URL is another page (canonicalPath in their frontmatter).
const notListed = new Set([new URL(withBase("/docs/comparison/"), SITE).href]);

// https://astro.build/config
export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: "always",
  // Pages that were merged into another one keep their old address.
  redirects: {
    "/docs/files-players-mods/": withBase("/docs/file-manager/"),
    "/docs/contribution-design-workflow/": withBase("/docs/contributing/"),
    "/docs/executable-upgrades-rollback/": withBase("/docs/upgrades-migrations/"),
  },
  integrations: [mdx(), sitemap({ filter: (page) => !notListed.has(page) })],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    // Mermaid fences are left as plain <pre><code class="language-mermaid"> blocks
    // and drawn in the browser by src/scripts/mermaid-diagrams.ts.
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid"] },
    shikiConfig: {
      // Dark theme with warm orange accents, close to the site's palette;
      // the block background is overridden to --terminal in global.css.
      theme: "vesper",
    },
  },
});
