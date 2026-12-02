// https://nuxt.com/docs/api/configuration/nuxt-config
import vuetifyConfig from './vuetify.config'

// og:image must be absolute. ponytail: a placeholder domain until Kova has one; SITE_URL at generate time overrides it.
const site = (process.env.SITE_URL || 'https://kova.tilenpirih.com').replace(/\/$/, '')
const description = 'A lightweight self-hosted git forge with a UI people enjoy using: code, pull requests with review, issues on kanban boards and time tracking. One Node process, the git binary and one SQLite file.'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  // Prerendered by `nuxt generate` and served as flat files (Dockerfile: nginx and nothing else).
  ssr: true,
  devtools: { enabled: false },

  modules: ['@unocss/nuxt', 'vuetify-nuxt-module', '@nuxt/fonts', '@nuxt/image'],

  css: ['assets/styles/layers.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // The CSS layers' order, lowest first, before any stylesheet: the first one to name a layer decides its place
      // (same as Kova and TIM; in a CSS file it loses in dev, where Vuetify's and UnoCSS's sheets load first).
      style: [{
        innerHTML: '@layer app, uno-base, uno-theme, vuetify-core, vuetify-components, vuetify-overrides, vuetify-utilities, uno-shortcuts, uno-default, vuetify-final;',
        tagPriority: 'critical',
      }],
      meta: [
        { name: 'description', content: description },
        { name: 'theme-color', content: '#0b0e17' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Kova' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: `${site}/og.jpg` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' },
      ],
    },
  },

  // Self-hosted at build time. Inter is Kova's UI font, JetBrains Mono its code font (assets/styles/layers.css).
  fonts: {
    defaults: { subsets: ['latin'] },
    families: [
      { name: 'Inter', provider: 'google', weights: [400, 500, 600, 700, 800], global: true },
      { name: 'JetBrains Mono', provider: 'google', weights: [400], global: true },
    ],
  },

  // `sizes` prefixes against Vuetify's breakpoints, as UnoCSS's. IPX's 80 re-encodes the already-compressed WebPs
  // into bigger files (portfolio, measured); 75 comes out smaller than every source.
  image: {
    screens: { xs: 320, sm: 600, md: 840, lg: 1145, xl: 1545, xxl: 1920 },
    quality: 75,
    format: ['webp'],
  },

  vuetify: {
    moduleOptions: {
      styles: { configFile: 'app/assets/styles/settings.scss' },
    },
    vuetifyOptions: vuetifyConfig,
  },

  // From the portfolio's Lighthouse runs (2026-12-01): inlined <style> blocks land outside the @layer order and only
  // add HTML weight; one cached stylesheet instead of a render-blocking <link> per chunk.
  features: { inlineStyles: false },
  vite: {
    build: { cssCodeSplit: false },
  },

  nitro: {
    compressPublicAssets: { gzip: true, brotli: true },
    prerender: { routes: ['/', '/compare'], crawlLinks: true },
  },

  runtimeConfig: {
    public: { site },
  },
})
