import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://nibuno.dev",
  output: "static",
  integrations: [
    sitemap(),
  ],
});
