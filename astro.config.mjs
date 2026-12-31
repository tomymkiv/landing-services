// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Keep the self-hosted fonts available from public even when the repo only
// carries the previous build output.
const root = dirname(fileURLToPath(import.meta.url));
const fontSource = join(root, "dist", "fonts");
const fontTarget = join(root, "public", "fonts");
if (existsSync(fontSource)) {
  mkdirSync(fontTarget, { recursive: true });
  for (const file of readdirSync(fontSource)) {
    if (!file.endsWith(".woff2")) continue;
    const target = join(fontTarget, file);
    if (!existsSync(target)) {
      copyFileSync(join(fontSource, file), target);
    }
  }
}

// https://astro.build/config
export default defineConfig({
  site: "https://tomymkiv.github.io",
  base: "/landing-services",
  vite: {
    plugins: [tailwindcss()],
  },
});
