<script setup lang="ts">
import { mdiPlay } from '@mdi/js'

// The poster is a responsive <img> (the page's largest paint, sized per screen); the 9–14 MB film is fetched only once
// someone presses play. The click is the user gesture that lets it start with sound.
const playing = ref(false)
const start = (el: unknown) => (el as HTMLVideoElement | null)?.play().catch(() => {})
</script>

<template>
  <figure id="trailer" class="shot relative aspect-video">
    <video
      v-if="playing"
      :ref="start"
      class="absolute inset-0 !h-full bg-black"
      controls
      playsinline
      poster="/media/trailer-poster.webp"
    >
      <source src="/media/trailer-av1.mp4" type="video/mp4; codecs=av01.0.08M.08">
      <source src="/media/trailer.mp4" type="video/mp4">
    </video>
    <button v-else class="group absolute inset-0 w-full cursor-pointer border-0 p-0 bg-transparent" @click="playing = true">
      <nuxt-img
        src="/media/trailer-poster.webp"
        alt=""
        width="1920"
        height="1080"
        sizes="xs:100vw lg:1100px"
        :preload="{ fetchPriority: 'high' }"
        fetchpriority="high"
        class="absolute inset-0 !h-full object-cover transition-transform duration-500 group-hover:scale-102"
      />
      <span class="absolute left-3 bottom-3 sm:left-6 sm:bottom-6 flex items-center gap-2 sm:gap-3 rounded-full bg-brand text-on-brand pl-1.5 pr-4 py-1.5 sm:pr-6 sm:py-2 shadow-[0_10px_40px_rgba(47,107,219,.6)] transition-transform duration-200 group-hover:scale-105">
        <span class="grid place-items-center size-8 sm:size-11 rounded-full bg-white text-brand">
          <svg viewBox="0 0 24 24" class="size-5 sm:size-7 ml-0.5" fill="currentColor" aria-hidden="true"><path :d="mdiPlay" /></svg>
        </span>
        <span class="text-label-large sm:text-title-medium"><span class="max-sm:sr-only">Watch the trailer · </span>1 min</span>
      </span>
    </button>
  </figure>
</template>
