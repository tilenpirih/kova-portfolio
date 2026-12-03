<script setup lang="ts">
import type { Chart } from '~/data/compare'
import { bars } from '~/data/compare'

const props = defineProps<{ chart: Chart }>()
const rows = computed(() => bars(props.chart))
</script>

<template>
  <div class="card p-5 flex flex-col gap-4">
    <div>
      <h3 class="text-title-medium">
        {{ chart.title }}
      </h3>
      <p class="text-body-small text-medium-emphasis">
        {{ chart.note }}. {{ chart.higher ? 'Longer' : 'Shorter' }} is better.
      </p>
    </div>
    <ul class="list-none p-0 flex flex-col gap-2.5">
      <li v-for="b in rows" :key="b.key" class="bar-row" :title="`${b.name}: ${chart.fmt(b.value)}`">
        <span class="text-body-small truncate" :class="b.key === 'kova' ? 'font-700 text-on-surface' : 'text-medium-emphasis'">{{ b.name }}</span>
        <span class="h-2.5 rounded-full bg-on-surface/6">
          <span class="bar block h-full rounded-full" :class="b.key === 'kova' ? 'is-kova' : 'bg-outline/70'" :style="{ width: `${b.pct}%` }" />
        </span>
        <span class="text-body-small text-right tabular-nums" :class="b.key === 'kova' ? 'font-700 text-primary' : 'text-medium-emphasis'">{{ chart.fmt(b.value) }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.bar-row {
  display: grid;
  grid-template-columns: minmax(5.5rem, 9.5rem) 1fr 4.75rem;
  align-items: center;
  gap: 0.75rem;
}
.bar {
  min-width: 4px;
  transform-origin: left;
}
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .bar {
      animation: bar-grow linear both;
      animation-timeline: view();
      animation-range: entry 30% cover 35%;
    }
  }
}
@keyframes bar-grow {
  from {
    transform: scaleX(0);
  }
}
.is-kova {
  background: linear-gradient(90deg, rgb(var(--v-theme-brand)), rgb(var(--v-theme-primary)));
}
</style>
