import { defineConfig } from 'astro/config'
import tailwindcss from "@tailwindcss/vite"

import sitemap from "@astrojs/sitemap"
import robotsTxt from "astro-robots-txt"

// https://astro.build/config
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  integrations: [
    sitemap({
      filter: (page) => !page.replace(/\/$/, "").endsWith("/portafolio"),
      i18n: {
        defaultLocale: "es",
        locales: {
          es: "es-ES",
          en: "en-US",
        },
      },
    }),
    robotsTxt(),
  ],
  site: 'https://majerhuaayala.github.io',
  base: "/portafolio",
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
    },
  },
})
