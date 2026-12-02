<script setup lang="ts">
import { mdiCheck, mdiContentCopy } from '@mdi/js'

const props = defineProps<{ code: string, label?: string }>()
const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(props.code)
  copied.value = true
  setTimeout(() => copied.value = false, 1600)
}
</script>

<template>
  <div class="relative rounded-xl bg-[#07090f] hairline overflow-hidden">
    <div class="flex items-center gap-2 px-4 h-10 hairline !border-x-0 !border-t-0 text-label-small text-medium-emphasis">
      <span class="size-2.5 rounded-full bg-[#ff5f57]" /><span class="size-2.5 rounded-full bg-[#febc2e]" /><span class="size-2.5 rounded-full bg-[#28c840]" />
      <span class="ml-2">{{ label ?? 'shell' }}</span>
      <v-btn class="ml-auto" size="small" variant="text" density="comfortable" :icon="copied ? mdiCheck : mdiContentCopy" :aria-label="copied ? 'Copied' : 'Copy'" @click="copy" />
    </div>
    <pre class="p-4 overflow-x-auto text-[.8125rem] leading-[1.7] text-[#d6deeb]"><code>{{ code }}</code></pre>
  </div>
</template>
