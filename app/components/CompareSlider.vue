<script setup lang="ts">
import { mdiArrowSplitVertical } from '@mdi/js'

// Kova and another forge on the same page of git/git, one over the other; a native range input moves the seam.
// Every image is in the HTML (hidden ones with display:none, which a lazy <img> doesn't fetch) so `nuxt generate`
// writes every size IPX is asked for.
const PAGES = [
  { key: 'commit', label: 'A commit' },
  { key: 'file', label: 'A 7,000-line file' },
  { key: 'home', label: 'Repository home' },
  { key: 'blame', label: 'Blame' },
] as const
const RIVALS = [
  { key: 'gitea', label: 'Gitea' },
  { key: 'forgejo', label: 'Forgejo' },
  { key: 'gitlab', label: 'GitLab' },
] as const

const page = ref<typeof PAGES[number]['key']>('commit')
const rival = ref<typeof RIVALS[number]['key']>('gitea')
const split = ref(50)
</script>

<template>
  <div class="flex flex-col gap-4">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div class="flex flex-wrap gap-1" role="group" aria-label="Page">
        <v-btn v-for="p in PAGES" :key="p.key" size="small" :variant="page === p.key ? 'tonal' : 'text'" :color="page === p.key ? 'primary' : undefined" :aria-pressed="page === p.key" @click="page = p.key">
          {{ p.label }}
        </v-btn>
      </div>
      <div class="flex flex-wrap items-center gap-1" role="group" aria-label="Compared with">
        <span class="text-body-small text-medium-emphasis mr-1">Kova vs</span>
        <v-btn v-for="r in RIVALS" :key="r.key" size="small" :variant="rival === r.key ? 'tonal' : 'text'" :color="rival === r.key ? 'ember' : undefined" :aria-pressed="rival === r.key" @click="rival = r.key">
          {{ r.label }}
        </v-btn>
      </div>
    </div>

    <div class="shot relative select-none" :style="{ '--split': `${split}%` }">
      <!-- The rival underneath, Kova on top clipped to the left of the seam. -->
      <template v-for="p in PAGES" :key="p.key">
        <template v-for="r in RIVALS" :key="r.key">
          <nuxt-img v-show="page === p.key && rival === r.key" :src="`/forges/${r.key}-${p.key}.webp`" :alt="`${r.label}: ${p.label.toLowerCase()} of git/git`" width="1440" height="900" sizes="xs:100vw lg:1100px" loading="lazy" />
        </template>
        <nuxt-img v-show="page === p.key" :src="`/forges/kova-${p.key}.webp`" :alt="`Kova: ${p.label.toLowerCase()} of git/git`" width="1440" height="900" sizes="xs:100vw lg:1100px" loading="lazy" class="kova-layer" />
      </template>

      <span class="absolute bottom-3 left-3 rounded-md bg-brand text-on-brand px-2 py-0.5 text-label-small pointer-events-none">Kova</span>
      <span class="absolute bottom-3 right-3 rounded-md bg-ember text-on-ember px-2 py-0.5 text-label-small pointer-events-none">{{ RIVALS.find(r => r.key === rival)!.label }}</span>

      <span class="seam pointer-events-none" aria-hidden="true">
        <span class="knob"><svg viewBox="0 0 24 24" class="size-5" fill="currentColor"><path :d="mdiArrowSplitVertical" /></svg></span>
      </span>
      <input v-model.number="split" type="range" min="0" max="100" step="0.5" class="range" aria-label="Move the seam between Kova and the other forge">
    </div>
  </div>
</template>

<style scoped>
.kova-layer {
  position: absolute;
  inset: 0;
  clip-path: inset(0 calc(100% - var(--split)) 0 0);
}
.seam {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--split);
  width: 2px;
  translate: -1px 0;
  background: #fff;
  box-shadow: 0 0 12px rgb(0 0 0 / 0.5);
}
.knob {
  position: absolute;
  top: 50%;
  left: 50%;
  translate: -50% -50%;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: #fff;
  color: #10131c;
  box-shadow: 0 4px 18px rgb(0 0 0 / 0.45);
}
/* The whole picture is the slider's track; the input is invisible over it. */
.range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  touch-action: pan-y;
}
.range:focus-visible + .seam,
.range:focus-visible {
  outline: none;
}
.shot:has(.range:focus-visible) .knob {
  outline: 3px solid rgb(var(--v-theme-primary));
  outline-offset: 2px;
}
</style>
