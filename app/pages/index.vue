<script setup lang="ts">
import { mdiArrowRight, mdiChevronDown, mdiGithub, mdiScaleBalance } from '@mdi/js'
import { CHARTS, forge, secs, size, times } from '~/data/compare'
import { CAPABILITIES, FAQ, GITHUB, PHONES, STACK, WHY } from '~/data/site'

useSeoMeta({ title: 'Kova · a lightweight self-hosted git forge' })

// The headline numbers, straight from the benchmark so they can't drift from it.
const kova = forge('kova')
const gitea = forge('gitea')
const forgejo = forge('forgejo')
const gitlab = forge('gitlab')
const STATS = [
  { value: size(kova.idleAfter.memMB), label: 'of memory when idle', vs: `${times(gitea.idleAfter.memMB, kova.idleAfter.memMB)} less than Gitea, ${times(gitlab.idleAfter.memMB, kova.idleAfter.memMB)} less than GitLab` },
  { value: secs(kova.pushS), label: 'to push all of git/git', vs: `Gitea ${secs(gitea.pushS)}, Forgejo ${secs(forgejo.pushS)}` },
  { value: `${kova.load.file!.rps}/s`, label: 'big file pages under load', vs: `${times(kova.load.file!.rps, gitea.load.file!.rps)} Gitea's, on ${size(kova.loadPeakMB)} of memory` },
  { value: String(kova.processes), label: 'processes in one container', vs: `GitLab runs ${gitlab.processes}` },
]
const HOME_CHARTS = CHARTS.slice(0, 4)

const RUN = `curl -O https://raw.githubusercontent.com/tilenpirih/kova/main/compose.yaml
docker compose up -d   # http://localhost:3000, git over SSH on port 2222`
const RUNNER = `docker run -d --name kova-runner --restart unless-stopped \\
  -v /var/run/docker.sock:/var/run/docker.sock -v kova-runner:/data \\
  -e GITEA_INSTANCE_URL=https://git.example.com \\
  -e GITEA_RUNNER_REGISTRATION_TOKEN=<token> \\
  gitea/act_runner:latest`
const MCP = `claude mcp add --transport http kova https://git.example.com/api/mcp \\
  --header "Authorization: Bearer $TOKEN"`
</script>

<template>
  <div class="relative">
    <div class="site-grid" />

    <!-- Hero -->
    <section class="wrap pt-14 sm:pt-20 pb-10 flex flex-col items-center text-center gap-6">
      <span class="inline-flex items-center gap-2 rounded-full hairline bg-surface/60 px-3 py-1 text-label-small text-medium-emphasis">
        <span class="size-1.5 rounded-full bg-ember shadow-[0_0_10px_rgb(255_138_61)]" />
        Self-hosted · One container · AGPL-3.0
      </span>
      <h1 class="text-hero max-w-[56rem]">
        <span class="grad-text">A git forge you host</span> <span class="text-ember">yourself.</span>
      </h1>
      <p class="lead text-[1.125rem]">
        Code, pull requests with review, issues on kanban boards and time tracking, with a UI you don't mind spending the
        day in. One Node process, the git binary and one SQLite file: one container and one folder to back up.
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <v-btn to="/#run" :active="false" color="brand" size="large" variant="flat" :append-icon="mdiArrowRight">
          Get started
        </v-btn>
        <v-btn to="/compare" size="large" variant="outlined" class="!border-on-surface/20" :prepend-icon="mdiScaleBalance">
          Compare with Gitea and GitLab
        </v-btn>
        <v-btn :href="GITHUB" target="_blank" rel="noopener" size="large" variant="text" :prepend-icon="mdiGithub">
          Source
        </v-btn>
      </div>
      <div class="w-full max-w-[1100px] mt-6">
        <trailer-player />
      </div>
    </section>

    <!-- Numbers -->
    <section class="wrap py-10" aria-label="Measured">
      <div class="grid gap-3 grid-cols-2 lg:grid-cols-4">
        <div v-for="s in STATS" :key="s.label" class="card p-5 reveal">
          <div class="text-[2rem] sm:text-[2.5rem] font-800 tracking-[-.03em] leading-none text-primary tabular-nums">
            {{ s.value }}
          </div>
          <div class="text-title-small mt-2">
            {{ s.label }}
          </div>
          <div class="text-body-small text-medium-emphasis mt-1">
            {{ s.vs }}
          </div>
        </div>
      </div>
      <p class="text-body-small text-medium-emphasis text-center mt-4">
        The same repository, git/git, in each forge on the same 4 cores, one at a time.
        <nuxt-link to="/compare" class="text-primary underline underline-offset-3">How it was measured</nuxt-link>
      </p>
    </section>

    <!-- Why -->
    <section id="features" class="wrap py-16 flex flex-col gap-10">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">Why Kova</span>
        <h2 class="text-section max-w-[44rem]">
          Lighter than Gitea. Nicer to spend the day in.
        </h2>
        <p class="lead">
          GitLab needs gigabytes of RAM and a fleet of services; Gitea and Forgejo are light but look and feel dated. Kova
          measures lighter still, with a UI you don't mind spending the day in.
        </p>
      </div>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div v-for="w in WHY" :key="w.title" class="card p-5 flex flex-col gap-3 reveal">
          <span class="grid place-items-center size-10 rounded-xl bg-brand/20 text-primary">
            <svg viewBox="0 0 24 24" class="size-5.5" fill="currentColor" aria-hidden="true"><path :d="w.icon" /></svg>
          </span>
          <h3 class="text-title-medium">
            {{ w.title }}
          </h3>
          <p class="text-body-small text-medium-emphasis">
            {{ w.text }}
          </p>
        </div>
      </div>
    </section>

    <!-- Screenshots -->
    <section class="wrap py-12 flex flex-col gap-8">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">See it</span>
        <h2 class="text-section">
          Everything your team needs, in one place.
        </h2>
      </div>
      <shot-gallery class="reveal" />
    </section>

    <!-- Capabilities -->
    <section class="wrap py-12">
      <div class="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <div v-for="c in CAPABILITIES" :key="c.title" class="card p-6 flex flex-col gap-4 reveal">
          <div class="flex items-center gap-3">
            <span class="grid place-items-center size-10 rounded-xl bg-ember/15 text-ember">
              <svg viewBox="0 0 24 24" class="size-5.5" fill="currentColor" aria-hidden="true"><path :d="c.icon" /></svg>
            </span>
            <h3 class="text-title-large">
              {{ c.title }}
            </h3>
          </div>
          <ul class="list-none p-0 flex flex-col gap-2">
            <li v-for="item in c.items" :key="item" class="flex gap-2.5 text-body-small text-medium-emphasis">
              <span class="mt-[.45rem] size-1.5 shrink-0 rounded-full bg-primary/70" />{{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Phones -->
    <section class="py-16 overflow-hidden">
      <div class="wrap grid gap-10 lg:grid-cols-[22rem_1fr] items-center">
        <div class="flex flex-col gap-3 reveal">
          <span class="eyebrow">On a phone</span>
          <h2 class="text-section">
            Its own layouts, not a squeezed desktop.
          </h2>
          <p class="lead">
            Navigation along the bottom, tabs that scroll, board columns that snap, drag and drop that works by touch.
            Installable as an app, with push notifications.
          </p>
        </div>
        <div class="phones flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 lg:mx-0 lg:px-0">
          <div v-for="p in PHONES" :key="p.file" class="phone snap-center shrink-0 reveal">
            <nuxt-img :src="`/shots/${p.file}.webp`" :alt="p.alt" width="540" height="960" sizes="xs:200px md:230px" densities="x1 x2" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section id="compare" class="wrap py-16 flex flex-col gap-10">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">Compared</span>
        <h2 class="text-section max-w-[48rem]">
          Measured next to Gitea, Forgejo and GitLab.
        </h2>
        <p class="lead">
          git/git, all 83,187 commits, pushed into each forge on the same machine, then the same pages, clones and load.
          Kova's bar is the blue one.
        </p>
      </div>
      <div class="grid gap-3 md:grid-cols-2">
        <bench-bars v-for="c in HOME_CHARTS" :key="c.title" :chart="c" class="reveal" />
      </div>

      <div class="flex flex-col gap-4 mt-6">
        <div class="flex flex-col items-center text-center gap-2 reveal">
          <h3 class="text-headline-small">
            The same page, side by side
          </h3>
          <p class="text-body-medium text-medium-emphasis">
            Drag across the picture: Kova on the left, the other forge on the right.
          </p>
        </div>
        <compare-slider class="reveal" />
      </div>

      <div class="flex justify-center">
        <v-btn to="/compare" color="brand" variant="tonal" size="large" :append-icon="mdiArrowRight">
          The full comparison
        </v-btn>
      </div>
    </section>

    <!-- Tour -->
    <section id="tour" class="wrap py-16 flex flex-col gap-8">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">The tour</span>
        <h2 class="text-section">
          Fourteen minutes, all of it.
        </h2>
        <p class="lead">
          A small web agency working on a client's website, on Kova's demo data, narrated. Jump to any chapter.
        </p>
      </div>
      <tour-player class="reveal" />
    </section>

    <!-- Run it -->
    <section id="run" class="wrap py-16 flex flex-col gap-8">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">Run it</span>
        <h2 class="text-section">
          One container. Two commands.
        </h2>
        <p class="lead">
          <code class="text-primary">ghcr.io/tilenpirih/kova</code>, for amd64 and arm64. The first account to register
          becomes the site admin; everything to back up is the <code class="text-primary">/data</code> volume.
        </p>
      </div>
      <div class="max-w-[46rem] w-full mx-auto flex flex-col gap-3 reveal">
        <code-block :code="RUN" />
        <p class="text-body-small text-medium-emphasis text-center">
          Upgrading is <code>docker compose pull &amp;&amp; docker compose up -d</code>; the database is copied before
          its schema changes. HTTPS with Caddy or nginx, SSH on port 22 and backups are in
          <a :href="`${GITHUB}/blob/main/docs/deploy.md`" target="_blank" rel="noopener" class="text-primary underline underline-offset-3">docs/deploy.md</a>.
        </p>
      </div>
      <div class="grid gap-4 lg:grid-cols-2 mt-4">
        <div class="min-w-0 flex flex-col gap-3 reveal">
          <div>
            <h3 class="text-title-large">
              CI on runners you already know
            </h3>
            <p class="text-body-small text-medium-emphasis mt-1">
              GitHub Actions workflows on Gitea's act_runner or Forgejo's runner: matrices, needs, secrets, live logs,
              results as checks a protected branch can require.
            </p>
          </div>
          <code-block :code="RUNNER" />
        </div>
        <div class="min-w-0 flex flex-col gap-3 reveal">
          <div>
            <h3 class="text-title-large">
              Your AI assistant, as you
            </h3>
            <p class="text-body-small text-medium-emphasis mt-1">
              An MCP server at <code>/api/mcp</code>: Claude Code, Cursor and the like read and work on issues and pull
              requests with your token and your access.
            </p>
          </div>
          <code-block :code="MCP" />
        </div>
      </div>
    </section>

    <!-- Architecture -->
    <section class="wrap py-16 grid gap-10 lg:grid-cols-[1fr_1.2fr] items-center">
      <div class="flex flex-col gap-4 reveal">
        <span class="eyebrow">Under the hood</span>
        <h2 class="text-section">
          Boring on purpose.
        </h2>
        <p class="lead">
          Git is the source of truth for code; SQLite holds what git doesn't know. Merges run without a worktree:
          <code>merge-tree</code>, <code>commit-tree</code>, then <code>update-ref</code> with the old SHA, so a branch
          that moved meanwhile fails instead of losing a push.
        </p>
        <div class="flex flex-wrap gap-2">
          <span v-for="s in STACK" :key="s" class="rounded-lg hairline bg-surface/60 px-2.5 py-1 text-label-small text-medium-emphasis">{{ s }}</span>
        </div>
      </div>
      <div class="arch reveal" aria-label="Architecture: browsers and git clients talk to one Node process, which spawns git on bare repositories and keeps the rest in SQLite">
        <div class="flex flex-col gap-2">
          <div class="node">
            Browser
          </div>
          <div class="node">
            git client
          </div>
        </div>
        <div class="arrow" aria-hidden="true">
          <span>HTTP · SSH</span>
        </div>
        <div class="node node-main flex flex-col gap-2">
          <div class="text-label-small text-ember uppercase tracking-[.12em] font-700">
            One Node process
          </div>
          <div class="sub">
            Pages (SSR), JSON API, git smart HTTP
          </div>
          <div class="sub">
            SSH server
          </div>
          <div class="sub">
            Mirrors, git maintenance
          </div>
        </div>
        <div class="arrow" aria-hidden="true">
          <span>spawn</span>
        </div>
        <div class="flex flex-col gap-2">
          <div class="node">
            <code>git</code> → bare repos
          </div>
          <div class="node">
            <code>app.db</code> SQLite
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section id="faq" class="wrap py-16 flex flex-col gap-8 max-w-[52rem]">
      <div class="flex flex-col items-center text-center gap-3 reveal">
        <span class="eyebrow">FAQ</span>
        <h2 class="text-section">
          Questions people ask
        </h2>
      </div>
      <div class="flex flex-col gap-2">
        <details v-for="f in FAQ" :key="f.q" class="faq card reveal">
          <summary class="flex items-center justify-between gap-4 cursor-pointer px-5 py-4 text-title-medium">
            {{ f.q }}
            <svg viewBox="0 0 24 24" class="chev size-5 shrink-0 text-medium-emphasis" fill="currentColor" aria-hidden="true"><path :d="mdiChevronDown" /></svg>
          </summary>
          <p class="px-5 pb-5 text-body-medium text-medium-emphasis">
            {{ f.a }}
          </p>
        </details>
      </div>
    </section>

    <!-- Closing -->
    <section class="wrap py-10">
      <div class="closing card relative overflow-hidden px-6 py-14 flex flex-col items-center text-center gap-5 reveal">
        <img src="/logo.svg" alt="" width="64" height="64" loading="lazy">
        <h2 class="text-section">
          Plain git underneath.
        </h2>
        <p class="lead">
          Stop Kova and your repositories still clone. Try it on something you can lose, then on everything else.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <v-btn to="/#run" :active="false" color="brand" size="large" variant="flat" :append-icon="mdiArrowRight">
            Get started
          </v-btn>
          <v-btn :href="GITHUB" target="_blank" rel="noopener" size="large" variant="outlined" class="!border-on-surface/20" :prepend-icon="mdiGithub">
            Star it on GitHub
          </v-btn>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.phones {
  scrollbar-width: none;
}
.phone {
  width: 200px;
  border-radius: 28px;
  padding: 6px;
  background: linear-gradient(160deg, #3a3f4d, #151820);
  box-shadow:
    0 30px 60px -20px rgb(0 0 0 / 0.8),
    0 0 60px -20px rgba(var(--v-theme-brand), 0.5);
}
.phone :deep(img) {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 22px;
}
@media (min-width: 840px) {
  .phone {
    width: 230px;
  }
  .phone:nth-child(even) {
    margin-top: 2.5rem;
  }
}

.arch {
  display: grid;
  grid-template-columns: 1fr auto 1.3fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
}
.node {
  border-radius: 14px;
  padding: 0.75rem 0.9rem;
  border: 1px solid rgba(var(--v-theme-on-surface), 0.1);
  background: rgba(var(--v-theme-surface-container-low), 0.85);
  font-size: 0.8125rem;
  text-align: center;
}
.node-main {
  padding: 1rem;
  border-color: rgba(var(--v-theme-brand), 0.6);
  background: linear-gradient(
    180deg,
    rgba(var(--v-theme-brand), 0.22),
    rgba(var(--v-theme-surface-container-low), 0.9)
  );
  box-shadow: 0 0 60px -15px rgba(var(--v-theme-brand), 0.7);
}
.sub {
  border-radius: 10px;
  padding: 0.45rem 0.6rem;
  background: rgba(var(--v-theme-surface), 0.7);
  font-size: 0.75rem;
}
.arrow {
  position: relative;
  width: 2.5rem;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgb(var(--v-theme-primary)));
}
.arrow::after {
  content: '';
  position: absolute;
  right: -1px;
  top: -4px;
  border: 5px solid transparent;
  border-left-color: rgb(var(--v-theme-primary));
  border-right: 0;
}
.arrow span {
  position: absolute;
  bottom: 6px;
  left: 50%;
  translate: -50% 0;
  white-space: nowrap;
  font-size: 0.625rem;
  color: rgba(var(--v-theme-on-surface), 0.6);
}
@media (max-width: 599px) {
  .arch {
    grid-template-columns: 1fr;
    justify-items: stretch;
  }
  .arrow {
    justify-self: center;
    width: 2px;
    height: 2rem;
    background: linear-gradient(180deg, transparent, rgb(var(--v-theme-primary)));
  }
  .arrow::after {
    right: -4px;
    top: auto;
    bottom: -1px;
    border: 5px solid transparent;
    border-top-color: rgb(var(--v-theme-primary));
    border-bottom: 0;
  }
  .arrow span {
    bottom: auto;
    top: 50%;
    left: 12px;
    translate: 0 -50%;
  }
}

.faq summary {
  list-style: none;
}
.faq summary::-webkit-details-marker {
  display: none;
}
.faq[open] .chev {
  rotate: 180deg;
}
.chev {
  transition: rotate 0.2s ease;
}

.closing {
  background:
    radial-gradient(40rem 20rem at 50% 0%, rgba(var(--v-theme-brand), 0.35), transparent 70%),
    radial-gradient(20rem 14rem at 85% 100%, rgba(var(--v-theme-ember), 0.14), transparent 70%),
    rgb(var(--v-theme-surface-container-low));
}
</style>
