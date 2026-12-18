# ARISE – Personal Engineering Tracker

A frontend-only, single-user engineering command center. It covers the 100-level project ladder, the 7 flagship projects and the God-level technology roadmap. It is built with React 19,TypeScript, Vite, Tailwind CSS v4, shadcn-style components (Radix UI), Lucide, Recharts, Motion and Zustand.

## Run it

```bash
npm install
npm run dev            # http://localhost:5173 (clean URLs, e.g. /projects/level-006)
npm run build          # production build in dist/ (includes the Netlify SPA fallback)
npm run build:single   # one self-contained dist-single/index.html with hash routing (works on any static host)
npm run typecheck
```

There is no backend, no login and no API. All personal data lives in the browser's `localStorage` under the key `arise-engineering-tracker`. Back it up from **Settings → Export JSON / Copy JSON**.

## Deploy to Netlify

1. Run `npm run build`. This writes the site to `dist/`.
2. Open [app.netlify.com/drop](https://app.netlify.com/drop), or a site's **Deploys** tab, and drag the `dist` folder onto the page.

The app uses clean URLs (`/projects`, `/analytics`, …). `public/_redirects` holds the line `/*  /index.html  200`. Vite copies it into `dist/` on every build, so refreshing or opening a direct link serves the app instead of a 404. Don't delete it.

For Git-based deploys instead of drag-and-drop, use build command `npm run build` and publish directory `dist`.

Your data stays in each visitor's own browser (`localStorage`). A new domain starts empty, so use **Settings → Export JSON** on the old one and **Import** on the new one to move your progress.

## Source data (from your two PDFs)

The project data follows **"100 level project ladder and 7 flagship startup projects (v3)"** (Dec 2026).

| What | Count | Where |
|---|---|---|
| Ladder projects (Levels 1–100) with original names, "what you build", standout feature and full stacks | 100 | `src/data/generated/projects.data.ts` |
| Flagship projects (all 7 fields, 7 features + 2 v3 signature features, market, production bar, "why a company") | 7 | `src/data/generated/flagships.data.ts` |
| Roadmap items across 9 domains / 99 subcategories | 784 (776 unique) | `src/data/generated/roadmap.data.ts`, `technologies.data.ts` |
| Technologies named only in project stacks (e.g. NestJS, Hono, Kubernetes, React Native, Expo) | 77 | marked `source: "ladder"` |

The generated files come from `scripts/`:

- `build_roadmap.py`: reads the roadmap PDF, using font sizes to tell domains, subcategories and items apart.
- `build_projects.py`: reads the project ladder tables (written for the older 4-column layout; the v3 tables, with the extra "Standout feature" column, were extracted by text position into `scripts/source/projects_raw.json`).
- `gen_data.py`: links every stack item to roadmap technologies through an explicit alias table, assigns categories and difficulty, and writes the TypeScript files. To add or remap data, edit the alias table or the source JSON in `scripts/source/` and rerun `python3 scripts/gen_data.py src/data/generated`.

The roadmap's 7 core domains keep their original subcategories. "Systems and production" and "Product manager skills" are also in the PDF, so they were kept rather than dropped.

The v3 ladder rule is built into each project's definition of done and default checklist: deployed, README with a demo GIF and an architecture diagram, tests from level 5, CI from level 11, the target number measured from level 11, and the standout feature shipped.

**Difficulty** follows the ladder's bands: 1–15 Beginner, 16–30 Intermediate, 31–60 Advanced, 61–90 Expert, 91–100 Master.
**Categories** come from the domains of each project's linked technologies. Full-Stack is added when a project has both frontend and backend. Distributed Systems, Developer Tools, System Design and Mobile are hand-assigned by scope. You can add your own categories per project.

## Habit and practice features

- **Build streak with freezes** (Dashboard, Analytics → Activity): any tracked action, learning session, journal entry, finished resource or interview answer counts for the day. Every 7 active days earns a streak freeze (up to 2 banked); a missed day spends one automatically. Freezes are derived from your activity, not stored, so they can't drift. The 12-month heatmap marks frozen days.
- **Achievements** (`/achievements`): 40 badges across projects, flagships, technologies, habits, learning, interview prep and reflection, each computed from real data with progress toward the target. A popup announces new ones; on first run, badges you already earned are recorded silently.
- **Interview prep** (`/interview`, plus an *Interview prep* tab on every level and flagship): questions are generated from the project's scope, standout feature, stack, target number and (for flagships) production bar and v3 features. You can add your own. Rate each answer 1–5; sessions pick unanswered and low-scored questions first, and the hints include your own notes and submission text.
- **Linked resources**: every resource has a status (To read → Reading → Done) and can link to a technology or a project. Project and flagship pages show a reading list that includes resources saved for any technology in their stack.

## Key rules implemented

- A project becomes **Completed** only through an explicit submission: a required repository URL plus a confirmation dialog. Finishing the checklist only *suggests* submitting.
- Suggested stack ≠ implemented. On each project you confirm which technologies you actually implemented. Submitted technologies form each technology's implementation history.
- A technology is crossed out only when its status is **Mastered**. You set that by ticking it on the roadmap, choosing it from the status menu, or passing the mastery self-assessment. Submitting a project can optionally move a "Not Started" technology to "Practicing" (a setting), never to Mastered.
- Flagship progress (checklist and milestones) is independent of the ladder.
- Linked goals (complete a project, master a technology, N projects or N hours in a period) track themselves from real data and complete themselves.
- All analytics are computed from stored data. Empty states show when there is no data, and nothing is simulated.
- Import validates the backup with Zod before replacing anything. Reset requires typing `RESET`.

## Structure

```
src/
  data/        generated source data (read-only), catalog merge layer, constants
  types/       project, technology, progress types
  store/       Zustand store composed from slices (projects, technologies, collections, settings), persisted
  services/    storage, import/export, progress rules, analytics
  utils/       date helpers, technology↔project relationship index
  hooks/       catalog / relationship hooks
  components/  layout, ui (shadcn-style), shared, projects, technologies, tracking, dashboard, analytics
  pages/       one file per route
```

Static definitions use stable ids (`level-006`, `flagship-1-ai-finance-copilot`, `prisma`). Progress is stored separately and keyed by those ids, so updating definitions never erases progress.