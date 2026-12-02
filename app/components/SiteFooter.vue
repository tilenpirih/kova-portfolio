<script setup lang="ts">
import { GITHUB, YOUTUBE_ID } from '~/data/site'
</script>

<template>
  <footer class="relative mt-24 hairline !border-x-0 !border-b-0 bg-surface/60">
    <div class="wrap py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
      <div class="flex flex-col gap-3">
        <div class="flex items-center gap-2.5">
          <img src="/logo.svg" alt="" width="32" height="32" loading="lazy">
          <span class="text-title-large">Kova</span>
        </div>
        <p class="text-body-medium text-medium-emphasis max-w-[22rem]">
          A lightweight self-hosted git forge. The name is Slovene: <span class="text-ember">kovati</span>, to forge.
        </p>
      </div>
      <nav class="flex flex-col gap-2 text-body-medium" aria-label="Product">
        <span class="text-title-small">Product</span>
        <nuxt-link to="/#features" class="text-medium-emphasis hover:text-on-surface">Features</nuxt-link>
        <nuxt-link to="/compare" class="text-medium-emphasis hover:text-on-surface">Compare</nuxt-link>
        <nuxt-link to="/#run" class="text-medium-emphasis hover:text-on-surface">Run it</nuxt-link>
        <nuxt-link to="/#faq" class="text-medium-emphasis hover:text-on-surface">FAQ</nuxt-link>
      </nav>
      <nav class="flex flex-col gap-2 text-body-medium" aria-label="Source">
        <span class="text-title-small">Source</span>
        <a :href="GITHUB" target="_blank" rel="noopener" class="text-medium-emphasis hover:text-on-surface">GitHub</a>
        <a :href="`${GITHUB}/blob/main/docs/deploy.md`" target="_blank" rel="noopener" class="text-medium-emphasis hover:text-on-surface">Deploying</a>
        <a :href="`${GITHUB}/blob/main/docs/api.md`" target="_blank" rel="noopener" class="text-medium-emphasis hover:text-on-surface">API</a>
        <a :href="`${GITHUB}/issues`" target="_blank" rel="noopener" class="text-medium-emphasis hover:text-on-surface">Issues</a>
      </nav>
      <nav class="flex flex-col gap-2 text-body-medium" aria-label="Watch">
        <span class="text-title-small">Watch</span>
        <nuxt-link to="/#trailer" class="text-medium-emphasis hover:text-on-surface">Trailer</nuxt-link>
        <a :href="`https://www.youtube.com/watch?v=${YOUTUBE_ID}`" target="_blank" rel="noopener" class="text-medium-emphasis hover:text-on-surface">The full tour on YouTube</a>
      </nav>
    </div>
    <div class="wrap pb-10 flex flex-col gap-2 text-body-small text-medium-emphasis">
      <p>
        Kova is free software under the AGPL-3.0-or-later. Plain git underneath.
      </p>
      <p>
        Trailer music: "Furious Freak" by Kevin MacLeod (incompetech.com), licensed under
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener" class="underline">CC BY 4.0</a>.
        Screenshots from Kova's demo data: made-up people and organizations, and Kova's own repository.
      </p>
    </div>
  </footer>
</template>
