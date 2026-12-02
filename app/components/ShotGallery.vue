<script setup lang="ts">
import { GALLERY } from '~/data/site'

// Every screenshot is in the HTML so `nuxt generate` writes its sizes; the hidden ones are display:none, which a
// lazy <img> doesn't fetch until its tab is picked.
const active = ref<typeof GALLERY[number]['key']>('code')
const current = computed(() => GALLERY.find(g => g.key === active.value)!)
</script>

<template>
  <div class="flex flex-col gap-5">
    <div class="flex gap-1 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center scrollbar-none" role="tablist" aria-label="Screenshots">
      <v-btn
        v-for="g in GALLERY"
        :id="`tab-${g.key}`"
        :key="g.key"
        role="tab"
        :aria-selected="active === g.key"
        aria-controls="gallery-panel"
        :variant="active === g.key ? 'flat' : 'text'"
        :color="active === g.key ? 'brand' : undefined"
        class="shrink-0"
        @click="active = g.key"
      >
        {{ g.label }}
      </v-btn>
    </div>

    <div id="gallery-panel" role="tabpanel" :aria-labelledby="`tab-${active}`" class="flex flex-col gap-4">
      <div class="shot aspect-video">
        <template v-for="g in GALLERY" :key="g.key">
          <nuxt-img
            v-show="active === g.key"
            :src="`/shots/${g.file}.webp`"
            :alt="`${g.title}: ${g.text}`"
            width="1920"
            height="1080"
            sizes="xs:100vw lg:1150px"
            loading="lazy"
            class="fade-in"
          />
        </template>
      </div>
      <div class="text-center max-w-[44rem] mx-auto">
        <h3 class="text-title-large">
          {{ current.title }}
        </h3>
        <p class="text-body-medium text-medium-emphasis mt-1">
          {{ current.text }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-none {
  scrollbar-width: none;
}
</style>
