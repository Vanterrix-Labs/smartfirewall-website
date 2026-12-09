import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The privacy policy stays a hand-written file at privacy/index.html in this repository:
// the app's InfoContentTest reads it there, and Google Play links to /privacy/.
// The build copies it into the site byte for byte. See docs/adr/0001-policy-and-faq-come-from-the-app.md.
const copyPrivacyPolicy = {
  name: "copy-privacy-policy",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const target = new URL("privacy/", dir);
      await mkdir(target, { recursive: true });
      await copyFile(fileURLToPath(new URL("./privacy/index.html", import.meta.url)), fileURLToPath(new URL("index.html", target)));
    },
  },
};

export default defineConfig({
  site: "https://smartfirewall.app",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "always" },
  integrations: [
    sitemap({ filter: (page) => !page.endsWith("/404/"), customPages: ["https://smartfirewall.app/privacy/"] }),
    copyPrivacyPolicy,
  ],
});
