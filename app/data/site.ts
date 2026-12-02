import { mdiAccountGroupOutline, mdiCheckDecagramOutline, mdiCodeBraces, mdiFeather, mdiGit, mdiPaletteOutline, mdiSourcePull, mdiTimerOutline, mdiViewColumnOutline } from '@mdi/js'

export const GITHUB = 'https://github.com/tilenpirih/kova'
export const YOUTUBE_ID = 'tvsuHnNdeog'

// The words are the README's (~/Work/self-hosted-git/README.md).
export const WHY = [
  { icon: mdiFeather, title: 'Light', text: 'One Node process spawns git for everything git does and keeps the rest in one SQLite file. Under 80 MB of RAM idle; the image caps the heap at 192 MB.' },
  { icon: mdiGit, title: 'Plain git on disk', text: 'Repositories are ordinary bare repos in a folder. Stop Kova and they still clone; copy one in and it shows up, ready to adopt.' },
  { icon: mdiPaletteOutline, title: 'A modern UI', text: 'Vuetify 4 and Material 3, a virtualized file tree and a real diff viewer: thousands of files and long diffs stay smooth. ⌘K goes anywhere.' },
  { icon: mdiTimerOutline, title: 'Work tracking included', text: 'Boards per repository and per organization, a stopwatch, time reports with an hourly rate. What small teams usually bolt on with another tool.' },
  { icon: mdiCheckDecagramOutline, title: 'GitHub\'s shapes', text: 'GitHub\'s URLs, its webhook JSON and its commit status API, so the CI and chat integrations you already have keep working.' },
]

export const GALLERY = [
  { key: 'code', label: 'Code', file: 'code', title: 'Browsing code', text: 'The whole repository\'s tree beside the file, highlighted, with blame, history and editing a click away. 4,000 files load in about 25 ms.' },
  { key: 'commit', label: 'Commits', file: 'commit', title: 'Commits', text: 'The changed files as a tree beside every diff, split or unified, with comments on lines.' },
  { key: 'pull', label: 'Pull requests', file: 'pull', title: 'Pull requests', text: 'The conversation, reviews and their verdicts, suggested changes applied with a click, and time tracked on the work itself.' },
  { key: 'board', label: 'Board', file: 'board', title: 'Kanban board', text: 'Drag cards between columns, with labels, people and time spent against the estimate. Per repository, and one across an organization.' },
  { key: 'issues', label: 'Issues', file: 'issues', title: 'Issues', text: 'Three years and 2,400 issues of history, filtered and paged on the server.' },
  { key: 'time', label: 'Time', file: 'time', title: 'Time tracking', text: 'A running stopwatch, then the month by person, with an hourly rate and a CSV export.' },
  { key: 'palette', label: '⌘K', file: 'palette', title: 'Command palette', text: 'Jump to a file, branch, repository or page, or search the code, from anywhere.' },
  { key: 'home', label: 'Home', file: 'home', title: 'Home', text: 'What happened in the repositories you watch, your organizations beside it.' },
  { key: 'themes', label: 'Themes', file: 'themes', title: 'Eleven themes', text: 'Each with a light and a dark side; the site picks one, anyone may pick their own.' },
] as const

export const PHONES = [
  { file: 'phone-repo', alt: 'A repository on a phone' },
  { file: 'phone-code', alt: 'A file on a phone' },
  { file: 'phone-board', alt: 'The board on a phone' },
  { file: 'phone-issue', alt: 'An issue on a phone' },
  { file: 'phone-time', alt: 'Time tracking on a phone' },
]

export const CAPABILITIES = [
  { icon: mdiCodeBraces, title: 'Read and write code', items: ['A virtualized, searchable file tree for the whole repository', 'Highlighted files, blame, history, line links', 'Split or unified diffs with the changed files as a tree', 'Code search per repository (git grep)', 'Edit, upload, rename and move files in the browser, as a commit or a pull request', 'Git LFS, protocol v2, partial clones, SSH built in'] },
  { icon: mdiSourcePull, title: 'Review and merge', items: ['Line comments in threads, on several lines at once', 'Suggested changes, applied with a click', 'Pending reviews, approvals, files marked viewed', 'Merge, squash or rebase without a worktree', 'Conflicts resolved in the browser', 'Protected branches and required status checks, on HTTP and SSH pushes alike'] },
  { icon: mdiViewColumnOutline, title: 'Plan and track', items: ['Issues with labels, milestones and several assignees', 'A kanban board per repository and per organization, by touch too', 'Confidential, repeating and movable issues; a branch from an issue', 'A stopwatch in the header, time typed as from–to or a duration', 'Reports by person, issue, repository or day; an hourly rate; CSV', '"Fixes #12" in a commit closes the issue'] },
  { icon: mdiAccountGroupOutline, title: 'People and around it', items: ['Organizations with teams and subgroups; collaborators by role', 'Passwords, TOTP, sign-in with GitHub, Google or OpenID Connect', 'GitHub Actions workflows on act_runner or Forgejo\'s runner', 'Webhooks in GitHub\'s JSON, or Slack, Mattermost and Discord messages', 'Wiki, snippets, releases, pull and push mirrors', 'An MCP server: Claude Code, Cursor and the like work on issues and pull requests as you'] },
]

// The tour on YouTube, chapter by chapter (scripts/demo-video/.work/out/kova-tour-hf-chapters.txt).
export const CHAPTERS = [
  ['0:00', 'Intro'],
  ['0:08', 'Sign in and home'],
  ['0:30', 'A repository'],
  ['1:04', 'Browsing code'],
  ['1:43', 'History, branches and releases'],
  ['2:24', 'Issues and milestones'],
  ['3:19', 'The kanban board'],
  ['4:16', 'A pull request, reviewed and merged'],
  ['5:27', 'Editing in the browser'],
  ['6:09', 'Your settings: themes, keys, two-factor'],
  ['7:00', 'Plain git from a terminal'],
  ['7:37', 'Time tracking'],
  ['8:15', 'Notifications'],
  ['8:33', 'Repository settings and webhooks'],
  ['9:16', 'Organizations and new repositories'],
  ['9:44', 'Site administration'],
  ['10:23', 'Subgroups'],
  ['11:00', 'Issues: branches, confidential, repeating, moving'],
  ['11:41', 'Reviews on several lines, and reverts'],
  ['12:09', 'Pinned repositories and snippets'],
  ['12:36', 'The wiki: folders, search, files'],
  ['12:57', 'Following, push notifications, access tokens'],
  ['13:24', 'On a phone'],
].map(([at, title]) => ({ at: at!, title: title!, s: at!.split(':').reduce((sum, n) => sum * 60 + Number(n), 0) }))

export const FAQ = [
  { q: 'How is it different from Gitea or Forgejo?', a: 'Same idea, a light forge you host yourself. Kova spends its effort on the UI, and has boards and time tracking built in. It measures lighter too: a third of their memory idle, and git/git pushes in a third of the time. Gitea and Forgejo have years in production, package registries, LDAP and passkeys.' },
  { q: 'Does it run CI?', a: 'Yes, on runners you add: Gitea\'s act_runner or Forgejo\'s runner, in Docker on any machine. GitHub Actions workflows with matrices, needs, secrets and live logs, results as checks on commits and pull requests. An outside CI that listens to webhooks and reports commit statuses works too.' },
  { q: 'Can I move my repositories in, or out?', a: 'Yes. Migrate from GitHub, GitLab, Gitea or Forgejo, import from a URL, or copy bare repos into the data folder and adopt them. Out is the same: they are plain git, and a push mirror keeps a copy elsewhere up to date.' },
  { q: 'Why SQLite and not Postgres?', a: 'One file next to the repositories, through Node\'s built-in node:sqlite: no server, no native module, nothing to tune. Running on several nodes is not a goal.' },
  { q: 'Will it scale to my company?', a: 'If one machine is enough, very likely, and one machine goes a long way. On 4 cores with the git/git repository, one Kova process served 52 of its heaviest pages a second (about 500 people reading code at the same moment) in under 300 MB of RAM; by GitLab\'s own sizing, the traffic of some 11,000 users. KOVA_WORKERS=4 puts every core to work: twice the pages, ~16,000 by that yardstick. Those are a synthetic test\'s ceilings, so leave room. What Kova doesn\'t do: several machines behind a load balancer, LDAP or SAML (OpenID Connect covers Keycloak, Entra and Authentik), runner fleets, package registries. That\'s GitLab\'s ground.' },
  { q: 'Is it ready?', a: 'Kova is young and moves fast: there are no releases yet. Try it on something you can lose before you trust it with something you can\'t.' },
]

export const STACK = ['Nuxt 4', 'Vuetify 4', 'UnoCSS', 'node:sqlite', 'git CLI', '@pierre/trees', '@pierre/diffs', 'ssh2']
