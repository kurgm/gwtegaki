import react from "@astrojs/react";
import { defineConfig, envField } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://kurgm.github.io",
  base: "/gwtegaki/",
  integrations: [react()],
  env: {
    schema: {
      SEARCH_API_URL: envField.string({
        context: "client",
        access: "public",
        url: true,
      }),
    },
  },
});
