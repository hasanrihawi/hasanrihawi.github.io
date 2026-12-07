// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  // The main address, used for canonical and share links, also by the GitHub Pages copy.
  // To make another host the main one, set these. For a GitHub Pages project site use
  // SITE_URL=https://<user>.github.io and BASE_PATH=/<repository>
  site: process.env.SITE_URL || "https://hasanrihavi.dev",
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
