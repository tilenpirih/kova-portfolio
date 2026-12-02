<script setup lang="ts">
import { mdiGithub, mdiMenu } from '@mdi/js'
import { PopoverActivator, PopoverContent, PopoverRoot } from '@vuetify/v0'
import { GITHUB } from '~/data/site'

// A plain fixed header (v-app-bar would bring Vuetify's layout system). The phone menu is vuetify0's Popover: the
// native popover (top layer, Esc and outside click close it) anchored by CSS, no JS positioning; v-menu and v-list
// cost ~26 KB gz for six links. Absolute anchors, so the same bar works from /compare.
const links = [
  { title: 'Features', to: '/#features' },
  { title: 'Compare', to: '/compare' },
  { title: 'Tour', to: '/#tour' },
  { title: 'Run it', to: '/#run' },
  { title: 'FAQ', to: '/#faq' },
]
const open = ref(false)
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

      <popover-root v-model="open">
        <popover-activator v-slot="{ attrs }" renderless>
          <v-btn v-bind="attrs" class="md:hidden" variant="text" :icon="mdiMenu" aria-label="Menu" />
        </popover-activator>
        <popover-content as="nav" position-area="bottom span-left" class="site-menu" aria-label="Menu" style="margin-top: 8px">
          <nuxt-link v-for="link in links" :key="link.to" :to="link.to" class="site-menu-item" @click="open = false">
            {{ link.title }}
          </nuxt-link>
          <nuxt-link to="/#run" class="site-menu-item text-primary" @click="open = false">
            Get started
          </nuxt-link>
        </popover-content>
      </popover-root>
    </div>
  </header>
</template>

<style scoped>
.site-menu {
  min-width: 200px;
  padding: 6px;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  border-radius: 14px;
  background: rgba(var(--v-theme-surface-container-high), 0.7);
  backdrop-filter: blur(20px) saturate(160%);
  color: rgb(var(--v-theme-on-surface));
  box-shadow: 0 20px 50px -10px rgb(0 0 0 / 0.6);
  flex-direction: column;
  transform-origin: top right;
}
.site-menu:popover-open {
  display: flex;
}
/* Fades and drops in from the button, out the same way; display and overlay stay until it's done. */
@media (prefers-reduced-motion: no-preference) {
  .site-menu {
    opacity: 0;
    transform: translateY(-6px) scale(0.96);
    transition:
      opacity 0.16s ease,
      transform 0.2s cubic-bezier(0.2, 0, 0, 1),
      display 0.2s allow-discrete,
      overlay 0.2s allow-discrete;
  }
  .site-menu:popover-open {
    opacity: 1;
    transform: none;
  }
  @starting-style {
    .site-menu:popover-open {
      opacity: 0;
      transform: translateY(-6px) scale(0.96);
    }
  }
}
/* Without CSS anchor positioning: under the bar's right edge. */
@supports not (position-area: bottom) {
  .site-menu {
    inset: 56px 12px auto auto;
  }
}
.site-menu-item {
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 0.9375rem;
  font-weight: 500;
  transition: background-color 0.15s;
}
.site-menu-item:hover,
.site-menu-item:focus-visible {
  background: rgba(var(--v-theme-on-surface), 0.08);
  outline: none;
}
</style>
