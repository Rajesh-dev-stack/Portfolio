import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { profile } from "./src/data/profile";
const host =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
const base = host ? new URL(host).origin : "";
export default defineConfig({
  // Allow JSX in the portfolio’s JavaScript files during development and production builds.
  esbuild: {
    loader: "jsx",
    exclude: [],
    include: /\/src\/.*\.js$/,
    jsx: "automatic",
  },
  optimizeDeps: { esbuildOptions: { loader: { ".js": "jsx" } } },
  plugins: [
    react(),
    tailwind(),
    {
      name: "portfolio-seo",
      transformIndexHtml(html) {
        const person = {
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.role,
          sameAs: [profile.github, profile.linkedin],
          url: base || undefined,
        };
        return html
          .replace('"/social.png"', '"' + base + '/social.png"')
          .replace(
            "</head>",
            (base
              ? '<link rel="canonical" href="' +
                base +
                '/"><meta property="og:url" content="' +
                base +
                '/">'
              : "") +
              '<script type="application/ld+json">' +
              JSON.stringify(person) +
              "</script></head>",
          );
      },
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source:
            "User-agent: *\nAllow: /\n" +
            (base ? "Sitemap: " + base + "/sitemap.xml\n" : ""),
        });
        if (base)
          this.emitFile({
            type: "asset",
            fileName: "sitemap.xml",
            source:
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
              base +
              "/</loc></url></urlset>",
          });
      },
    },
  ],
});
