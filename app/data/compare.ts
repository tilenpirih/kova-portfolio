import results from './bench.json'

// Ported from Kova's app/pages/compare.vue. bench.json is a copy of ~/Work/self-hosted-git/scripts/bench/results.json
// (bench.mjs's measurements, one machine); copy it again after a new run. The features were checked against each
// forge's docs, release notes and UI at the version measured (December 2026).

interface Page { html: { ms: number, kb: number }, browser?: { coldMs: number, warmMs: number, kb: number, jsKb: number, requests: number } }
export interface Load { rps: number, p50: number, p99: number, errors: number, crashed?: string }
interface Result {
  name: string
  version: string
  image: string
  imageMB: number
  firstStartS: number
  restartS: number
  idleEmpty: { memMB: number, cpuPct: number }
  idleAfter: { memMB: number, cpuPct: number }
  pushS: number
  pushPeakMB: number
  browsePeakMB: number
  loadPeakMB: number
  clonePeakMB: number
  diskMB: number
  processes: number
  clone: { fullS: number, shallowS: number }
  pages: Record<string, Page>
  load: Record<string, Load>
  date: string
}
export const R = results as unknown as { machine: Record<string, string | number>, repo: { name: string, commit: string, commits: number, files: number, refs: number }, forges: Record<string, Result> }

// Kova first; GitLab twice, as installed and tuned down as its docs suggest for small machines. Kova on Bun is an
// experiment, not compared.
export const MEASURED = (['kova', 'gitea', 'forgejo', 'gitlab', 'gitlab-lite'] as const).filter(k => R.forges[k]).map(key => ({ key, ...R.forges[key]! }))
export type Measured = typeof MEASURED[number]
export const forge = (key: Measured['key']) => MEASURED.find(f => f.key === key)!

export const size = (mb: number) => mb >= 1000 ? `${(mb / 1024).toFixed(1)} GB` : `${Math.round(mb)} MB`
export const secs = (s: number) => s >= 100 ? `${Math.floor(s / 60)} min ${Math.round(s % 60)} s` : s >= 10 ? `${Math.round(s)} s` : `${s.toFixed(1)} s`
export const ms = (x: number) => x >= 1000 ? `${(x / 1000).toFixed(1)} s` : `${Math.round(x)} ms`
export const kb = (x: number) => x >= 1000 ? `${(x / 1024).toFixed(1)} MB` : `${Math.round(x)} KB`
export const times = (a: number, b: number) => `${Math.round(a / b)}×`

export const PAGES = { home: 'Repository home', tree: 'A folder', file: 'A 7,000-line file', commits: 'History', commit: 'A commit', blame: 'Blame' } as const
export const pageKeys = Object.keys(PAGES) as (keyof typeof PAGES)[]
/** The six pages' first visits added up: one number for "how long the pages take", each page weighing its own. */
export const browsing = (f: Measured) => pageKeys.reduce((sum, p) => sum + (f.pages[p]?.browser?.coldMs ?? 0), 0)
export const traffic = (f: Measured) => pageKeys.reduce((sum, p) => sum + (f.pages[p]?.browser?.kb ?? 0), 0)

export interface Chart { title: string, note: string, value: (f: Measured) => number, fmt: (x: number) => string, higher?: boolean }

// Lower is better unless `higher`.
export const CHARTS: Chart[] = [
  { title: 'Memory when idle', note: 'After the push, the pages, the load and the clones, left alone for a minute', value: f => f.idleAfter.memMB, fmt: size },
  { title: 'Pushing git/git', note: `${R.repo.commits.toLocaleString('en')} commits and ${R.repo.refs.toLocaleString('en')} branches and tags into an empty repo`, value: f => f.pushS, fmt: secs },
  { title: 'Six pages, first visit', note: 'From navigating until the content shows, empty cache, added up', value: browsing, fmt: ms },
  { title: 'Memory at most, under load', note: '16 clients at once for 15 seconds', value: f => f.loadPeakMB, fmt: size },
  { title: 'Docker image', note: 'What docker pull downloads, unpacked', value: f => f.imageMB, fmt: size },
  { title: 'Restart', note: 'From docker restart until it answers again', value: f => f.restartS, fmt: secs },
]

export function bars(chart: Chart) {
  const max = Math.max(...MEASURED.map(chart.value))
  return MEASURED
    .map(f => ({ key: f.key, name: f.name, value: chart.value(f), pct: Math.max(0.6, chart.value(f) / max * 100) }))
    .toSorted((a, b) => chart.higher ? b.value - a.value : a.value - b.value)
}

export function loadCell(l?: Load) {
  if (!l)
    return '–'
  if (l.crashed)
    return `crashed (${Math.round(l.rps)}/s before)`
  // GitLab's own rate limit on raw files answers 429 to most of them.
  return `${Math.round(l.rps)}/s, p99 ${ms(l.p99)}${l.errors ? `, ${l.errors.toLocaleString('en')} refused` : ''}`
}

export const TABLE: { group: string, rows: { label: string, cell: (f: Measured) => string }[] }[] = [
  {
    group: 'Footprint',
    rows: [
      { label: 'Docker image', cell: f => size(f.imageMB) },
      { label: 'Processes running', cell: f => String(f.processes) },
      { label: 'Memory, idle and empty', cell: f => size(f.idleEmpty.memMB) },
      { label: 'Memory, idle after use', cell: f => size(f.idleAfter.memMB) },
      { label: 'Memory, at most under load', cell: f => size(f.loadPeakMB) },
      { label: 'CPU when idle (one core)', cell: f => `${f.idleAfter.cpuPct.toFixed(1)} %` },
      { label: 'Disk with git/git', cell: f => size(f.diskMB) },
      { label: 'First start', cell: f => secs(f.firstStartS) },
      { label: 'Restart', cell: f => secs(f.restartS) },
    ],
  },
  {
    group: 'Git',
    rows: [
      { label: 'Push git/git (HTTP)', cell: f => secs(f.pushS) },
      { label: 'Clone git/git', cell: f => secs(f.clone.fullS) },
      { label: 'Clone, depth 1 (as CI does)', cell: f => secs(f.clone.shallowS) },
    ],
  },
  {
    group: 'Under load (16 at once, 15 s)',
    rows: [
      { label: 'Repository home', cell: f => loadCell(f.load.home) },
      { label: 'Raw file', cell: f => loadCell(f.load.raw) },
      { label: 'A 7,000-line file', cell: f => loadCell(f.load.file) },
    ],
  },
]

export type Mark = 'yes' | 'partial' | 'planned' | 'no'
type Cell = Mark | [Mark, string]
interface Row { feature: string, ours: Cell, gitea: Cell, forgejo: Cell, gitlab: Cell, github: Cell }

export const FORGES = [
  { key: 'ours', name: 'Kova' },
  { key: 'gitea', name: 'Gitea' },
  { key: 'forgejo', name: 'Forgejo' },
  { key: 'gitlab', name: 'GitLab CE' },
  { key: 'github', name: 'GitHub' },
] as const

export const SECTIONS: { title: string, rows: Row[] }[] = [
  {
    title: 'Running it',
    rows: [
      { feature: 'What runs', ours: ['yes', 'One Node process and git'], gitea: ['yes', 'One Go binary and git (and OpenSSH in the image)'], forgejo: ['yes', 'One Go binary and git (and OpenSSH in the image)'], gitlab: ['no', 'Puma, Sidekiq, Gitaly, Workhorse, PostgreSQL, Redis, NGINX and more'], github: ['no', 'Hosted; Enterprise Server is a VM'] },
      { feature: 'Database', ours: ['yes', 'SQLite, built into Node'], gitea: ['yes', 'SQLite, MySQL, PostgreSQL, MSSQL'], forgejo: ['yes', 'SQLite, MySQL, PostgreSQL'], gitlab: ['partial', 'PostgreSQL only'], github: 'no' },
      { feature: 'Plain git repos on disk', ours: ['yes', 'owner/name.git, clonable without the app'], gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'Bare repos at hashed paths'], github: 'no' },
      { feature: 'One container, one volume', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'One image, three volumes'], github: 'no' },
    ],
  },
  {
    title: 'Code',
    rows: [
      { feature: 'File tree beside the code', ours: ['yes', 'Virtualized, searchable; drag to move files'], gitea: ['partial', 'No search'], forgejo: ['no', 'Beside diffs only'], gitlab: 'yes', github: 'yes' },
      { feature: 'Diffs: split or unified, file tree, highlighting', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Blame', ours: ['partial', 'Not highlighted yet'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Branches and tags; zip/tar.gz download', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Code search', ours: ['yes', 'Per repo (git grep)'], gitea: ['yes', 'Per repo; an indexer for all repos'], forgejo: ['yes', 'Per repo; an indexer for all repos'], gitlab: ['partial', 'Per project; wider needs Elasticsearch or Zoekt'], github: 'yes' },
      { feature: 'Edit, upload, rename and delete files in the browser', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Git LFS', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Protocol v2, partial clones', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'SSH without an extra server', ours: ['yes', 'Built in'], gitea: ['yes', 'Built in, or OpenSSH'], forgejo: ['yes', 'Built in, or OpenSSH'], gitlab: ['partial', 'OpenSSH, or gitlab-sshd'], github: 'yes' },
      { feature: 'Archive, rename and transfer repos', ours: ['partial', 'Old URLs don\'t redirect yet'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Pull and push mirrors', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'Pull mirrors are a paid tier'], github: 'no' },
      { feature: 'Wiki', ours: ['yes', 'Folders, uploads, search'], gitea: ['yes', 'No search'], forgejo: 'yes', gitlab: ['yes', 'Group wikis are a paid tier'], github: 'yes' },
      { feature: 'Snippets', ours: ['yes', 'Git-backed, clonable'], gitea: 'no', forgejo: 'no', gitlab: 'yes', github: ['yes', 'Gists'] },
    ],
  },
  {
    title: 'Pull requests and review',
    rows: [
      { feature: 'Merge, squash, rebase', ours: ['yes', 'Without a worktree'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Approve or ask for changes', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'Approvals don\'t block merging on Free'], github: 'yes' },
      { feature: 'Line comments, threads, resolve', ours: ['yes', 'Several lines at once; on commits too'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Pending reviews, files marked viewed', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Suggested changes, applied with a click', ours: 'yes', gitea: 'no', forgejo: ['planned', 'In v18'], gitlab: 'yes', github: 'yes' },
      { feature: 'Resolve conflicts in the browser', ours: ['yes', 'Text files'], gitea: 'no', forgejo: 'no', gitlab: 'yes', github: 'yes' },
      { feature: 'Revert a merged pull request', ours: ['yes', 'In a new pull request'], gitea: ['partial', 'Revert a commit onto a branch'], forgejo: ['partial', 'Revert a commit onto a branch'], gitlab: 'yes', github: 'yes' },
      { feature: 'Protected branches: who pushes, who merges, approvals', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'Required approvals are a paid tier'], github: ['partial', 'Private repos need a paid plan'] },
      { feature: 'Required status checks', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'Pipelines must pass; external checks are Ultimate'], github: 'yes' },
      { feature: '"Fixes #12" closes the issue on merge', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
    ],
  },
  {
    title: 'Issues and planning',
    rows: [
      { feature: 'Issues with labels, several assignees', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', 'One assignee on Free'], github: 'yes' },
      { feature: 'Markdown editor: toolbar, preview, pasted pictures', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Kanban boards', ours: ['yes', 'Per repo and across an organization; drag, keyboard, phones'], gitea: ['yes', 'Projects, per repo or organization'], forgejo: ['yes', 'Projects, per repo or organization'], gitlab: ['yes', 'One group board on Free'], github: ['yes', 'Projects'] },
      { feature: 'Milestones with progress', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Confidential issues', ours: 'yes', gitea: 'no', forgejo: 'no', gitlab: 'yes', github: ['partial', 'Security advisories'] },
      { feature: 'Move an issue to another repo', ours: 'yes', gitea: 'no', forgejo: 'no', gitlab: 'yes', github: 'yes' },
      { feature: 'Create a branch from an issue', ours: 'yes', gitea: 'no', forgejo: 'no', gitlab: 'yes', github: 'yes' },
      { feature: 'Repeating issues', ours: ['yes', 'Daily, weekly, monthly'], gitea: 'no', forgejo: 'no', gitlab: 'no', github: 'no' },
      { feature: 'Time tracking with a stopwatch', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: ['partial', '/spend and /estimate, no stopwatch'], github: 'no' },
      { feature: 'Time reports: periods, people, CSV, hourly rate', ours: 'yes', gitea: ['partial', 'Per organization, no CSV'], forgejo: ['partial', 'A sum on the issue list'], gitlab: ['partial', 'Per project'], github: 'no' },
    ],
  },
  {
    title: 'Around it',
    rows: [
      { feature: 'Releases with files', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Webhooks, notifications, email', ours: ['yes', 'Slack and Discord formats too'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Browser push notifications', ours: 'yes', gitea: 'no', forgejo: 'no', gitlab: 'no', github: ['no', 'In its phone app'] },
      { feature: 'CI/CD', ours: ['partial', 'Gitea\'s and Forgejo\'s runner, same workflows; no artifacts or cron yet'], gitea: ['yes', 'Gitea Actions'], forgejo: ['yes', 'Forgejo Actions'], gitlab: 'yes', github: 'yes' },
      { feature: 'MCP server for AI assistants', ours: ['yes', 'Built in'], gitea: ['partial', 'A separate server'], forgejo: ['partial', 'Community servers'], gitlab: ['yes', 'Built in, Free since 19.2'], github: 'yes' },
      { feature: 'Package registry', ours: ['no', 'Not a goal'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Federation', ours: 'no', gitea: 'no', forgejo: ['partial', 'Early: following repos'], gitlab: 'no', github: 'no' },
    ],
  },
  {
    title: 'Accounts and admin',
    rows: [
      { feature: 'Two-factor sign-in (TOTP)', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Passkeys and security keys', ours: 'no', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Sessions you can sign out remotely', ours: 'yes', gitea: 'no', forgejo: 'no', gitlab: 'yes', github: 'yes' },
      { feature: 'Organizations and teams', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'yes' },
      { feature: 'Subgroups (nested organizations)', ours: ['yes', 'Roles and teams reach down'], gitea: 'no', forgejo: 'no', gitlab: 'yes', github: ['partial', 'Nested teams only'] },
      { feature: 'Organization and repo access tokens', ours: ['yes', 'Bots with a role'], gitea: ['partial', 'Bot accounts, made by site admins'], forgejo: ['no', 'Tokens limited to chosen repos'], gitlab: 'yes', github: ['partial', 'Fine-grained tokens, apps'] },
      { feature: 'Sign in with GitHub, Google, OpenID Connect', ours: 'yes', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'no' },
      { feature: 'LDAP', ours: 'no', gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: ['partial', 'Enterprise Server'] },
      { feature: 'Audit log', ours: 'no', gitea: ['yes', 'Since 28, off by default'], forgejo: 'no', gitlab: ['partial', 'Sign-ins only on Free'], github: ['partial', 'Organizations; more on Enterprise'] },
      { feature: 'Branding: logo, theme from one colour, every colour', ours: 'yes', gitea: ['partial', 'Custom CSS and templates'], forgejo: ['partial', 'Custom CSS and templates'], gitlab: ['partial', 'Logo and messages'], github: 'no' },
    ],
  },
  {
    title: 'How it feels',
    rows: [
      { feature: 'Material 3 design, light and dark', ours: 'yes', gitea: ['partial', 'Its own; dark theme'], forgejo: ['partial', 'Its own; dark theme'], gitlab: ['partial', 'Pajamas; dark mode'], github: ['partial', 'Primer; dark mode'] },
      { feature: 'Themes', ours: ['yes', 'Eleven, each light and dark, per person'], gitea: ['partial', 'Light, dark, colour-blind'], forgejo: ['partial', 'A few built in'], gitlab: ['partial', 'Light, dark, navigation colours'], github: ['partial', 'Light, dark, colour-blind'] },
      { feature: 'Phone layout with bottom navigation, installable', ours: 'yes', gitea: 'partial', forgejo: 'partial', gitlab: 'partial', github: ['partial', 'And an app'] },
      { feature: 'Command palette (⌘K)', ours: ['yes', 'Files, branches, repos, pages, code'], gitea: ['partial', 'Go to file, repo switcher'], forgejo: ['partial', 'Go to file'], gitlab: 'yes', github: 'yes' },
      { feature: 'Languages', ours: ['planned', 'English now'], gitea: 'yes', forgejo: 'yes', gitlab: 'yes', github: 'partial' },
    ],
  },
]

export const mark = (cell: Cell) => Array.isArray(cell) ? cell[0] : cell
export const note = (cell: Cell) => Array.isArray(cell) ? cell[1] : ''
export const allRows = SECTIONS.flatMap(s => s.rows)
export const score = (key: typeof FORGES[number]['key']) => allRows.filter(r => mark(r[key]) === 'yes').length

// The same page of git/git in each forge, screenshotted by bench.mjs (public/forges, converted to WebP).
export const SHOT_FORGES = [
  { key: 'kova', name: 'Kova' },
  { key: 'gitea', name: 'Gitea' },
  { key: 'forgejo', name: 'Forgejo' },
  { key: 'gitlab', name: 'GitLab CE' },
] as const
