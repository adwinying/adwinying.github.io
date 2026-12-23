import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import remarkCaptions from "remark-captions";
import { visit } from "unist-util-visit";

// https://astro.build/config
export default defineConfig({
  site: "https://iAdw.in",
  server: {
    host: true,
  },
  integrations: [sitemap()],
  // The "jsx" default drops spaces between inline elements
  compressHTML: true,
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkCaptions,
        // temp fix for code blocks not rendering
        // https://github.com/zestedesavoir/zmarkdown/issues/490
        () => (tree) => {
          visit(tree, "figure", (figure) => {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            // eslint-disable-next-line no-param-reassign
            delete figure.value;
          });
        },
      ],
    }),
    syntaxHighlight: "shiki",
    shikiConfig: {
      theme: "nord",
      langAlias: { Dockerfile: "docker" },
      wrap: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      watch: {
        ignored: ["**/.direnv/**"],
      },
    },
  },
});
