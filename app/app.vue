<script setup lang="ts">
const route = useRoute()
const site = useRuntimeConfig().public.site
useHead(() => ({ link: [{ rel: 'canonical', href: `${site}${route.path}` }] }))
useSeoMeta({
  title: 'Kova · a lightweight self-hosted git forge',
  ogTitle: 'Kova · a lightweight self-hosted git forge',
  ogUrl: () => `${site}${route.path}`,
})
</script>

<template>
  <v-app>
    <div class="site-ground" />
    <site-header />
    <main class="pt-16">
      <nuxt-page />
    </main>
    <site-footer />
  </v-app>
</template>
