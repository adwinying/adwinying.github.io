import typography from "@tailwindcss/typography";
import defaultTheme from "tailwindcss/defaultTheme";

module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        // Same background as mayonacalabs.com
        midnight: "#171a20",
        night: "#0f172a",
        cream: "#efe7d3",
        mist: "#9b9b96",
        lamp: "#ffb870",
      },
      fontFamily: {
        serif: ['"Shippori Mincho"', ...defaultTheme.fontFamily.serif],
      },
      maxWidth: {
        page: "46rem",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [typography],
};
