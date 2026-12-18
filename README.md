<div align="center">

# ⚔️ ARISE

### Your personal engineering command center

Climb a **100-level project ladder**, build **7 flagship startup projects**, and master a **784-item technology roadmap**, all tracked in one fast, private, offline-first app.

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge)
![Netlify](https://img.shields.io/badge/Netlify_ready-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)

**No backend · No login · No tracking.** Your data never leaves your browser.

https://arise-studios-karan.vercel.app/

</div>

---

## 📖 Table of contents

- [Why ARISE?](#-why-arise)
- [Features](#-features)
- [What's inside](#-whats-inside)
- [Tech stack](#-tech-stack)
- [Getting started](#-getting-started)
- [Deploying](#-deploying)
- [How progress works](#-how-progress-works)
- [Project structure](#-project-structure)
- [Regenerating the data](#-regenerating-the-data)
- [Your data and privacy](#-your-data-and-privacy)

---

## 🎯 Why ARISE?

Most learning trackers let you tick a box and call it done. ARISE is stricter, on purpose:

- A project only counts as **Completed** when you submit a real repository link.
- A technology is only **Mastered** when you say so, or pass its self-assessment. Shipping a project with it is not enough.
- Every chart, streak and badge is **computed from what you actually did**. Nothing is simulated.

It turns a long roadmap into a daily habit, and it keeps an honest record of how you grew as an engineer.

---

## ✨ Features

| | Feature | What it does |
|---|---|---|
| 🏠 | **Dashboard** | Journey grid, build streak, activity feed and next steps at a glance |
| 🪜 | **100-level project ladder** | Every level with its scope, standout feature, stack, checklist and definition of done |
| 🚀 | **7 flagship projects** | Startup-grade builds with features, market, production bar and milestones |
| 🧠 | **Technology roadmap** | 9 domains, 99 subcategories, status per technology, mastery self-assessment |
| 📚 | **Learning tracker** | Log learning sessions and hours |
| ✅ | **Submissions** | Ship projects with a repo URL and confirm which technologies you really used |
| 📓 | **Engineering journal** | Write down what you learned and decided |
| 🎯 | **Goals & milestones** | Goals linked to real data (finish a project, master a tech, N projects or N hours) that complete themselves |
| ⚔️ | **Challenges** | Extra practice to stretch yourself |
| 🎤 | **Interview prep** | Questions generated from each project's scope and stack; rate your answers 1–5 |
| 🏆 | **Achievements** | 40 badges with live progress and unlock popups |
| 📊 | **Analytics** | Charts and a 12-month activity heatmap |
| 🔗 | **Resources** | Reading list (To read → Reading → Done) linked to technologies and projects |
| ⌨️ | **Command search** | Jump anywhere with <kbd>⌘</kbd> <kbd>K</kbd> / <kbd>Ctrl</kbd> <kbd>K</kbd> |
| 💾 | **Backup & restore** | Export or import everything as JSON, validated before anything is replaced |

### 🔥 Build streak with freezes

Any tracked action counts for the day: project work, a learning session, a journal entry, a finished resource or an interview answer. Every **7 active days earns a streak freeze** (up to 2 banked), and a missed day spends one automatically. Freezes are derived from your activity rather than stored, so they can never drift out of sync.

### 🎤 Interview prep that knows your projects

Every level and flagship has its own *Interview prep* tab. Questions come from the project's scope, standout feature, stack and target number. Practice sessions pick unanswered and low-scored questions first, and hints include your own notes and submission text.

---

## 📦 What's inside

ARISE ships with a full curriculum, generated from two source PDFs: the roadmap, and *"100 level project ladder and 7 flagship startup projects (v3)"*.

| Content | Count |
|---|---|
| Ladder projects (Levels 1–100) | **100** |
| Flagship startup projects | **7** |
| Roadmap items | **784** (776 unique) |
| Domains / subcategories | **9 / 99** |
| Extra technologies found only in project stacks (NestJS, Hono, Kubernetes, React Native, Expo …) | **77** |
| Achievements | **40** |

**Difficulty bands**

| Levels | 1–15 | 16–30 | 31–60 | 61–90 | 91–100 |
|---|---|---|---|---|---|
| Band | 🟢 Beginner | 🔵 Intermediate | 🟣 Advanced | 🟠 Expert | 🔴 Master |

**The 7 flagships**

1. AI finance copilot for small businesses
2. AI incident copilot for engineering teams
3. Live learning platform with AI tutor
4. AI hiring platform with voice interviews
5. Edge commerce builder with AI shopping assistant
6. Farmer advisor app with crop doctor
7. AI API security gateway

**Domains:** Frontend · Backend · Database · AI · Testing · DevOps · Infrastructure · Systems and production · Product manager skills

---

## 🛠 Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19 · TypeScript · Vite |
| Styling | Tailwind CSS v4 · shadcn-style components on Radix UI · Lucide icons |
| State | Zustand (sliced store, persisted to `localStorage`) |
| Charts & motion | Recharts · Motion |
| Routing | React Router (clean URLs, or hash routing for the single-file build) |
| Validation | Zod (backup import) |
| Data pipeline | Python scripts that turn the source PDFs into typed TypeScript data |

---

## 🚀 Getting started

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/KaranDeveloper556/arise.git
cd arise
npm install
npm run dev
```

Open **http://localhost:5173**.

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with clean URLs (e.g. `/projects/level-006`) |
| `npm run build` | Production build in `dist/`, including the Netlify SPA fallback |
| `npm run build:single` | One self-contained `dist-single/index.html` with hash routing; works on any static host or straight from disk |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Type-check the project |

---

## 🌐 Deploying

### Netlify (drag and drop)

1. Run `npm run build`.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist` folder onto the page.

### Netlify (from Git)

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |

> [!IMPORTANT]
> Keep `public/_redirects`. It holds `/*  /index.html  200`, which makes refreshes and direct links like `/analytics` load the app instead of a 404.

### Anywhere else

Run `npm run build:single` and upload the single `dist-single/index.html` to any static host. It uses hash routing, so no server rules are needed.

---

## 🧭 How progress works

ARISE follows a few deliberate rules:

- **Completion needs proof.** A project is *Completed* only after a submission with a required repository URL and a confirmation step. Finishing the checklist just *suggests* submitting.
- **Suggested stack ≠ implemented stack.** When you submit, you confirm which technologies you actually used. Those submissions build each technology's implementation history.
- **Mastery is explicit.** A technology is crossed out only when its status is **Mastered**: ticked on the roadmap, set from the status menu, or earned by passing the mastery self-assessment. Submitting a project can optionally move a technology from *Not Started* to *Practicing*, never to *Mastered*.
- **Flagships are independent.** Their checklists and milestones don't depend on the ladder.
- **The v3 ladder rule is built in.** Every level's definition of done includes: deployed, a README with a demo GIF and an architecture diagram, tests from level 5, CI from level 11, the target number measured from level 11, and the standout feature shipped.
- **No fake numbers.** Analytics show empty states until there is real data.

---

## 🗂 Project structure

```
arise/
├── public/
│   └── _redirects          # SPA fallback for Netlify
├── scripts/
│   ├── source/             # extracted roadmap + project JSON
│   ├── build_roadmap.py    # roadmap PDF → JSON
│   ├── build_projects.py   # project ladder PDF → JSON
│   └── gen_data.py         # JSON → typed TypeScript data
└── src/
    ├── data/               # generated read-only data, catalog merge layer, constants
    ├── types/              # project, technology, progress types
    ├── store/              # Zustand store from slices (projects, technologies, collections, settings)
    ├── services/           # storage, import/export, progress rules, analytics, achievements, interview
    ├── utils/              # date helpers, technology ↔ project index
    ├── hooks/              # catalog and relationship hooks
    ├── components/         # layout, ui, shared, projects, technologies, tracking, dashboard, analytics
    └── pages/              # one file per route
```

Static definitions use stable ids (`level-006`, `flagship-1-ai-finance-copilot`, `prisma`). Progress is stored separately and keyed by those ids, so **updating the curriculum never erases your progress**.

---

## 🔄 Regenerating the data

The files in `src/data/generated/` are produced by the scripts in `scripts/`:

- **`build_roadmap.py`** reads the roadmap PDF and uses font sizes to tell domains, subcategories and items apart.
- **`build_projects.py`** reads the project ladder tables. The v3 tables, with the extra "Standout feature" column, were extracted by text position into `scripts/source/projects_raw.json`.
- **`gen_data.py`** links every stack item to roadmap technologies through an explicit alias table, assigns categories and difficulty, and writes the TypeScript files.

To add or remap data, edit the alias table or the JSON in `scripts/source/`, then run:

```bash
python3 scripts/gen_data.py src/data/generated
```

**Categories** come from the domains of each project's linked technologies. *Full-Stack* is added when a project has both frontend and backend. *Distributed Systems*, *Developer Tools*, *System Design* and *Mobile* are assigned by hand based on scope. You can also add your own categories per project.

---

## 🔒 Your data and privacy

- Everything is stored in your browser's `localStorage` under the key `arise-engineering-tracker`.
- There is no server, no account and no analytics.
- **Back up regularly** from **Settings → Export JSON / Copy JSON**.
- **Moving to a new domain or browser?** It starts empty. Export on the old one and **Import** on the new one. Imports are validated with Zod before anything is replaced.
- **Reset** wipes everything and asks you to type `RESET` first.

---

<div align="center">

Built by [**Karan**](https://github.com/KaranDeveloper556) · If ARISE helps you level up, give it a ⭐

</div>
