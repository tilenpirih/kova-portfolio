<script setup lang="ts">
import type { NuxtError } from '#app'
import { mdiArrowLeft } from '@mdi/js'

// Also the prerendered 404.html nginx serves for any path that isn't a page.
const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => notFound.value ? 'Not found · Kova' : 'Something went wrong · Kova', robots: 'noindex' })
</script>

<template>
  <v-app>
    <div class="site-ground" />
    <site-header />
    <main class="pt-16">
      <section class="wrap min-h-[70svh] flex flex-col items-center justify-center text-center gap-5 py-20">
        <span class="eyebrow">{{ error.statusCode }}</span>
        <h1 class="text-section">
          {{ notFound ? 'Nothing at this path.' : 'Something went wrong.' }}
        </h1>
        <p class="lead">
          {{ notFound ? 'Unlike a git ref, this one never existed.' : error.message }}
        </p>
        <v-btn color="brand" variant="flat" size="large" :prepend-icon="mdiArrowLeft" @click="clearError({ redirect: '/' })">
          Back to Kova
        </v-btn>
      </section>
    </main>
    <site-footer />
  </v-app>
</template>
