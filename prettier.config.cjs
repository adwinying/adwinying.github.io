/** @type {import('prettier').Config} */
module.exports = {
  trailingComma: "all",
  tailwindStylesheet: "./src/styles/main.css",
  // Keep in step with compressHTML in astro.config.ts, or formatting adds spaces
  astroCompressHTML: "html",
  plugins: ["prettier-plugin-tailwindcss", "prettier-plugin-astro"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
      },
    },
  ],
};
