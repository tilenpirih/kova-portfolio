<script setup lang="ts">
import type { Mark } from '~/data/compare'
import { mdiCheckCircle, mdiCircleHalfFull, mdiClockOutline, mdiMinus } from '@mdi/js'
import { allRows, browsing, CHARTS, FORGES, kb, mark, MEASURED, ms, note, pageKeys, PAGES, R, score, SECTIONS, SHOT_FORGES, TABLE, traffic } from '~/data/compare'

useSeoMeta({
  title: 'Kova compared with Gitea, Forgejo and GitLab',
  description: `Kova, Gitea, Forgejo and GitLab measured on one machine with git/git: memory, push and clone times, pages and load. Then ${allRows.length} features in each, GitHub too.`,
})

const LOOK: Record<Mark, { icon: string, color: string, label: string }> = {
  yes: { icon: mdiCheckCircle, color: 'text-success', label: 'Yes' },
  partial: { icon: mdiCircleHalfFull, color: 'text-warning', label: 'Partly' },
  planned: { icon: mdiClockOutline, color: 'text-info', label: 'Planned' },
  no: { icon: mdiMinus, color: 'text-medium-emphasis', label: 'No' },
}

const shotPage = ref<keyof typeof PAGES>('commit')
</script>

<template>
  <div class="wrap pt-12 sm:pt-16 flex flex-col gap-14">
    <header class="flex flex-col gap-4 max-w-[52rem]">
      <span class="eyebrow">Compared</span>
      <h1 class="text-section sm:text-[3.2rem]">
        Kova next to Gitea, Forgejo and GitLab
      </h1>
      <p class="lead">
        Measured on one machine: the same repository, {{ R.repo.name }} ({{ R.repo.commits.toLocaleString('en') }} commits,
        {{ R.repo.files.toLocaleString('en') }} files, {{ R.repo.refs.toLocaleString('en') }} branches and tags), pushed into
        each, then the same pages, clones and load, one forge at a time from an empty volume. Then what each one offers,
        checked against its docs and UI at the version measured.
      </p>
    </header>

    <section class="flex flex-col gap-4" aria-labelledby="measured">
      <h2 id="measured" class="text-headline-small">
        Measured
      </h2>
      <div class="grid gap-3 md:grid-cols-2">
        <bench-bars v-for="c in CHARTS" :key="c.title" :chart="c" />
      </div>

      <div class="card overflow-x-auto">
        <table class="forge-table">
          <thead>
            <tr>
              <th class="sticky-col text-left">
                Measured
              </th>
              <th v-for="f in MEASURED" :key="f.key" :class="{ 'text-primary': f.key === 'kova' }">
                {{ f.name }}<div class="text-label-small text-medium-emphasis font-400">
                  {{ f.version }}
                </div>
              </th>
            </tr>
          </thead>
          <tbody v-for="g in TABLE" :key="g.group">
            <tr>
              <th :colspan="MEASURED.length + 1" class="section text-left">
                {{ g.group }}
              </th>
            </tr>
            <tr v-for="r in g.rows" :key="r.label">
              <td class="sticky-col feature">
                {{ r.label }}
              </td>
              <td v-for="f in MEASURED" :key="f.key" class="text-center tabular-nums" :class="{ ours: f.key === 'kova' }">
                {{ r.cell(f) }}
              </td>
            </tr>
          </tbody>
          <tbody>
            <tr>
              <th :colspan="MEASURED.length + 1" class="section text-left">
                Pages: first visit / coming back, and what a first visit downloads
              </th>
            </tr>
            <tr v-for="p in pageKeys" :key="p">
              <td class="sticky-col feature">
                {{ PAGES[p] }}
              </td>
              <td v-for="f in MEASURED" :key="f.key" class="text-center tabular-nums" :class="{ ours: f.key === 'kova' }">
                <template v-if="f.pages[p]?.browser">
                  {{ ms(f.pages[p]!.browser!.coldMs) }} / {{ ms(f.pages[p]!.browser!.warmMs) }}
                  <div class="text-label-small text-medium-emphasis">
                    {{ kb(f.pages[p]!.browser!.kb) }}, {{ f.pages[p]!.browser!.requests }} requests
                  </div>
                </template>
              </td>
            </tr>
            <tr>
              <td class="sticky-col feature font-600">
                All six pages
              </td>
              <td v-for="f in MEASURED" :key="f.key" class="text-center tabular-nums font-600" :class="{ ours: f.key === 'kova' }">
                {{ ms(browsing(f)) }}
                <div class="text-label-small text-medium-emphasis font-400">
                  {{ kb(traffic(f)) }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <v-expansion-panels :rounded="[20, 20]" flat bg-color="transparent" eager>
        <v-expansion-panel class="card">
          <v-expansion-panel-title class="text-title-small">
            How it was measured
          </v-expansion-panel-title>
          <v-expansion-panel-text class="text-body-medium text-medium-emphasis">
            <ul class="list-disc pl-6 flex flex-col gap-1.5">
              <li>
                {{ R.machine.cpu }}, {{ R.machine.ramGB }} GB RAM, Docker {{ R.machine.docker }}, {{ R.machine.browser }};
                {{ MEASURED[0]?.date }}. Each forge on 4 of its cores, as on a small server (GitLab starts a worker per core it
                sees); the browser, the load and the git clients on the others. Nothing else ran meanwhile.
              </li>
              <li>
                Each forge's official image as its docs install it, nothing tuned: SQLite for Gitea and Forgejo, the Omnibus
                image for GitLab. "Tuned down" is GitLab with its docs' memory-constrained settings (one Puma process, ten
                Sidekiq threads, no Prometheus).
              </li>
              <li>Memory is what docker stats shows: the container's memory without the page cache the kernel can drop.</li>
              <li>
                Pages: from navigating until the page's content is visible (a line of the file, the README's title, the newest
                commit), in a fresh browser profile, median of five after one that warms the server. Downloads are those of
                the first visit until the network is quiet. Straight to the container, no proxy in front.
              </li>
              <li>Load: 16 clients asking one after another for 15 seconds; requests a second and the 99th percentile.</li>
              <li>
                Run it yourself: <code>scripts/bench/bench.mjs</code> in Kova's repository (its header says how), results in
                <code>scripts/bench/results.json</code>.
              </li>
            </ul>
          </v-expansion-panel-text>
        </v-expansion-panel>
      </v-expansion-panels>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="shots">
      <div class="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="shots" class="text-headline-small">
            The same page in each
          </h2>
          <p class="text-body-medium text-medium-emphasis">
            The benchmark's own screenshots of git/git. Open one to see it full size.
          </p>
        </div>
        <div class="flex flex-wrap gap-1" role="group" aria-label="Page">
          <v-btn v-for="p in pageKeys" :key="p" size="small" :variant="shotPage === p ? 'tonal' : 'text'" :color="shotPage === p ? 'primary' : undefined" :aria-pressed="shotPage === p" @click="shotPage = p">
            {{ PAGES[p] }}
          </v-btn>
        </div>
      </div>
      <template v-for="p in pageKeys" :key="p">
        <div v-show="shotPage === p" class="grid gap-4 md:grid-cols-2">
          <a v-for="f in SHOT_FORGES" :key="f.key" :href="`/forges/${f.key}-${p}.webp`" target="_blank" class="flex flex-col gap-2 group">
            <span class="text-title-small" :class="f.key === 'kova' ? 'text-primary' : 'text-medium-emphasis'">{{ f.name }}</span>
            <span class="shot block transition-transform duration-200 group-hover:-translate-y-0.5">
              <nuxt-img :src="`/forges/${f.key}-${p}.webp`" :alt="`${f.name}: ${PAGES[p].toLowerCase()} of git/git`" width="1440" height="900" sizes="xs:100vw md:50vw lg:580px" loading="lazy" />
            </span>
          </a>
        </div>
      </template>
    </section>

    <section class="flex flex-col gap-4" aria-labelledby="features">
      <h2 id="features" class="text-headline-small">
        What each one offers
      </h2>
      <div class="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        <div v-for="f in FORGES" :key="f.key" class="card p-4" :class="{ 'ours-card': f.key === 'ours' }">
          <div class="text-title-small">
            {{ f.name }}
          </div>
          <div class="text-display-small tabular-nums" :class="{ 'text-primary': f.key === 'ours' }">
            {{ score(f.key) }}<span class="text-body-medium text-medium-emphasis font-400"> / {{ allRows.length }}</span>
          </div>
          <div class="text-body-small text-medium-emphasis">
            fully there
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-4 text-body-small">
        <span v-for="(l, k) in LOOK" :key="k" class="flex items-center gap-1">
          <svg viewBox="0 0 24 24" class="size-4.5" :class="l.color" fill="currentColor" aria-hidden="true"><path :d="l.icon" /></svg>{{ l.label }}
        </span>
        <span class="text-medium-emphasis">GitLab CE is its free tier; GitHub is github.com's free plan.</span>
      </div>

      <div class="card overflow-x-auto">
        <table class="forge-table">
          <thead>
            <tr>
              <th class="sticky-col text-left">
                Feature
              </th>
              <th v-for="f in FORGES" :key="f.key" :class="{ 'text-primary': f.key === 'ours' }">
                {{ f.name }}
              </th>
            </tr>
          </thead>
          <tbody v-for="s in SECTIONS" :key="s.title">
            <tr>
              <th :colspan="FORGES.length + 1" class="section text-left">
                {{ s.title }}
              </th>
            </tr>
            <tr v-for="r in s.rows" :key="r.feature">
              <td class="sticky-col feature">
                {{ r.feature }}
              </td>
              <td v-for="f in FORGES" :key="f.key" :class="{ ours: f.key === 'ours' }">
                <div class="flex flex-col items-center gap-0.5 text-center">
                  <svg viewBox="0 0 24 24" class="size-5" :class="LOOK[mark(r[f.key])].color" fill="currentColor" role="img" :aria-label="LOOK[mark(r[f.key])].label"><path :d="LOOK[mark(r[f.key])].icon" /></svg>
                  <span v-if="note(r[f.key])" class="text-label-small text-medium-emphasis">{{ note(r[f.key]) }}</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>

<style scoped>
.forge-table {
  width: 100%;
  min-width: 52rem;
  border-collapse: collapse;
  font-size: 0.875rem;
}
.forge-table th,
.forge-table td {
  padding: 0.6rem 0.75rem;
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.07);
  vertical-align: middle;
}
.forge-table thead th {
  font-weight: 600;
  padding-top: 0.9rem;
  padding-bottom: 0.9rem;
}
.sticky-col {
  position: sticky;
  left: 0;
  z-index: 1;
  background: rgb(var(--v-theme-surface-container-low));
}
.forge-table .feature {
  min-width: 14rem;
  max-width: 18rem;
}
.forge-table .section {
  position: sticky;
  left: 0;
  background: rgb(var(--v-theme-surface-container));
  font-weight: 600;
  color: rgb(var(--v-theme-ember));
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.forge-table td.ours {
  background: rgba(var(--v-theme-brand), 0.1);
}
.ours-card {
  border-color: rgba(var(--v-theme-brand), 0.6);
  background: linear-gradient(
    180deg,
    rgba(var(--v-theme-brand), 0.25),
    rgba(var(--v-theme-surface-container-low), 0.9)
  );
}
@media (max-width: 599px) {
  .forge-table .feature {
    min-width: 9rem;
  }
}
</style>
