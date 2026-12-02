<script setup lang="ts">
import { mdiPlay } from '@mdi/js'
import { CHAPTERS, YOUTUBE_ID } from '~/data/site'

// A picture of the player until someone wants it: YouTube's embed is ~1 MB of script and a dozen cookies-free but
// third-party requests. Chapters start the embed at their second (a new src reloads it there).
const start = ref<number>()
const src = computed(() => `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&start=${start.value}`)
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[1fr_20rem]">
    <div class="shot relative aspect-video">
      <iframe
        v-if="start !== undefined"
        :key="start"
        :src="src"
        title="Kova - tour"
        class="absolute inset-0 size-full border-0"
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      />
      <button v-else class="group absolute inset-0 w-full cursor-pointer border-0 p-0 bg-transparent" @click="start = 0">
        <nuxt-img
          src="/media/tour-poster.webp"
          alt=""
          width="1280"
          height="720"
          sizes="xs:100vw lg:860px"
          loading="lazy"
          class="absolute inset-0 !h-full object-cover"
        />
        <span class="absolute left-3 bottom-3 sm:left-6 sm:bottom-6 flex items-center gap-2 sm:gap-3 rounded-full bg-[#ff0033] text-white pl-1.5 pr-4 py-1.5 sm:pr-6 sm:py-2 shadow-lg transition-transform duration-200 group-hover:scale-105">
          <span class="grid place-items-center size-8 sm:size-10 rounded-full bg-white text-[#ff0033]">
            <svg viewBox="0 0 24 24" class="size-5 sm:size-6 ml-0.5" fill="currentColor" aria-hidden="true"><path :d="mdiPlay" /></svg>
          </span>
          <span class="text-label-large sm:text-title-medium"><span class="max-sm:sr-only">Play the tour on YouTube · </span>14 min</span>
        </span>
      </button>
    </div>

    <ol class="card list-none p-2 flex flex-col max-h-[22rem] lg:max-h-none lg:h-0 lg:min-h-full overflow-y-auto" aria-label="Chapters">
      <li v-for="(c, i) in CHAPTERS" :key="c.at">
        <button
          class="w-full flex items-baseline gap-3 rounded-lg px-3 py-2 text-left border-0 bg-transparent cursor-pointer text-on-surface hover:bg-on-surface/6 transition-colors"
          :class="{ '!bg-brand/20': start === c.s }"
          @click="start = c.s"
        >
          <span class="text-label-small tabular-nums text-primary min-w-10">{{ c.at }}</span>
          <span class="text-body-small">{{ i ? `${i} · ` : '' }}{{ c.title }}</span>
        </button>
      </li>
    </ol>
  </div>
</template>
