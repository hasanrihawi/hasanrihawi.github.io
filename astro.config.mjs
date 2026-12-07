// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // Set these to where the site is hosted. For a GitHub Pages project site use
  // SITE_URL=https://<user>.github.io and BASE_PATH=/<repository>
  site: process.env.SITE_URL || "https://hasanrihawi.github.io",
  base: process.env.BASE_PATH || "/",
  integrations: [tailwind(), react()],
  vite: {
    resolve: {
      alias: {
        "@": "/src",
        "@components": "/src/components",
      },
    },
  },
  output: "static",
  build: {
    inlineStylesheets: "auto",
  },
  server: {
    host: true,
    port: 4321,
  },
});
