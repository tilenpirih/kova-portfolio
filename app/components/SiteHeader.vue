<script setup lang="ts">
import { mdiGithub, mdiMenu } from '@mdi/js'
import { GITHUB } from '~/data/site'

// A plain fixed header and a native popover for the phone menu: v-app-bar and v-menu brought Vuetify's layout system,
// VOverlay and VList (with its group, avatar and badge) into every page's first download for one bar and five links.
// Absolute anchors, so the same bar works from /compare.
const links = [
  { title: 'Features', to: '/#features' },
  { title: 'Compare', to: '/compare' },
  { title: 'Tour', to: '/#tour' },
  { title: 'Run it', to: '/#run' },
  { title: 'FAQ', to: '/#faq' },
]
const menu = ref<HTMLElement>()
</script>

<template>
  <header class="panel fixed top-0 inset-x-0 z-50 h-16 border-b border-solid border-on-surface/8">
    <div class="wrap h-full flex items-center gap-2">
      <nuxt-link to="/" class="flex items-center gap-2.5 mr-3" aria-label="Kova, home">
        <img src="/logo.svg" alt="" width="32" height="32">
        <span class="text-title-large">Kova</span>
      </nuxt-link>

      <nav class="hidden md:flex items-center gap-0.5" aria-label="Main">
        <v-btn
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          :active="false"
          variant="text"
          size="small"
          class="text-label-large !text-on-surface/75 hover:!text-on-surface"
        >
          {{ link.title }}
        </v-btn>
      </nav>

      <div class="flex-1" />

      <v-btn :href="GITHUB" target="_blank" rel="noopener" variant="text" :icon="mdiGithub" aria-label="Kova on GitHub" />
      <v-btn to="/#run" :active="false" color="brand" variant="flat" class="hidden sm:inline-flex">
        Get started
      </v-btn>

      <v-btn class="md:hidden" variant="text" :icon="mdiMenu" aria-label="Menu" popovertarget="site-menu" />
      <nav id="site-menu" ref="menu" popover class="site-menu" aria-label="Menu">
        <nuxt-link v-for="link in links" :key="link.to" :to="link.to" class="site-menu-item" @click="menu?.hidePopover()">
          {{ link.title }}
        </nuxt-link>
        <nuxt-link to="/#run" class="site-menu-item text-primary" @click="menu?.hidePopover()">
          Get started
        </nuxt-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* In the top layer, under the bar's right edge. */
.site-menu {
  position: fixed;
  inset: 60px 12px auto auto;
  margin: 0;
  min-width: 200px;
  padding: 6px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  border-radius: 14px;
  background: rgb(var(--v-theme-surface-container-high));
  color: rgb(var(--v-theme-on-surface));
  box-shadow: 0 20px 50px -10px rgb(0 0 0 / 0.7);
}
.site-menu:popover-open {
  display: flex;
  flex-direction: column;
}
.site-menu-item {
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 500;
}
.site-menu-item:hover,
.site-menu-item:focus-visible {
  background: rgba(var(--v-theme-on-surface), 0.08);
  outline: none;
}
</style>
