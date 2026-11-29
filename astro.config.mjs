import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://dabantoibarguen.github.io",

  i18n: {
    locales: ["en", "es"],
    defaultLocale: "en",
    routing: {
      prefixDefaultLocale: true, // Show the /en/ and /es/ prefix
      redirectToDefaultLocale: false, // Sends to /en/ by default using my index.astro
    },
  },
});