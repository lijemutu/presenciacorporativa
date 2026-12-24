import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const isClientBuild = (process.env.BUILD_TARGET || "").trim().toLowerCase() === "client";

export default defineConfig({
  site: process.env.SITE_URL || "https://presenciacorporativa.com.mx",
  base: process.env.SITE_BASE || "/",
  outDir: process.env.OUT_DIR || "./dist",
  trailingSlash: "always",
  integrations: isClientBuild ? [sitemap()] : [],
  vite: {
    plugins: [tailwindcss()],
  },
});
