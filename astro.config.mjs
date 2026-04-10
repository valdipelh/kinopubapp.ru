import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://kinopubapp.ru",
  integrations: [sitemap()],
  compressHTML: true,
});
