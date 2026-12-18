import type { Catalog } from "@/data/catalog";
import type { FlagshipProject, Project } from "@/types/project";
import type { InterviewAttempt, InterviewQuestion, PersistedData } from "@/types/progress";

export interface PracticeQuestion {
  /** stable id: "<projectId>:<key>" for generated questions, "custom:<id>" for yours */
  id: string;
  projectId: string;
  text: string;
  /** what a strong answer should cover */
  covers: string[];
  custom?: boolean;
}

export interface PracticeTarget {
  id: string;
  kind: "project" | "flagship";
  name: string;
  label: string;
  href: string;
  status: string;
  questions: PracticeQuestion[];
  /** your own notes and submission text, shown as revision material */
  notes: { label: string; text: string }[];
}

export const SCORE_LABEL: Record<number, string> = { 1: "Blanked", 2: "Shaky", 3: "OK", 4: "Good", 5: "Interview-ready" };
export const SCORE_COLOR: Record<number, string> = { 1: "#ef4444", 2: "#f97316", 3: "#eab308", 4: "#84cc16", 5: "#22c55e" };

/** Stack items that say little in an interview on their own. */
const GENERIC = new Set(["typescript", "javascript", "html5", "css3", "vite", "vercel", "netlify", "docker", "github actions", "github", "tailwind css", "vitest", "jest", "fly.io"]);

const quote = (s: string) => `“${s.replace(/\.$/, "")}”`;

function customQs(projectId: string, custom: InterviewQuestion[]): PracticeQuestion[] {
  return custom
    .filter((q) => q.projectId === projectId)
    .map((q) => ({ id: `custom:${q.id}`, projectId, text: q.text, covers: ["Your own question: answer it the way you would in a real interview."], custom: true }));
}

export function questionsForProject(p: Project, custom: InterviewQuestion[] = []): PracticeQuestion[] {
  const id = (k: string) => `${p.id}:${k}`;
  const stack = p.stack.map((s) => s.label);
  const picks = stack.filter((s) => !GENERIC.has(s.toLowerCase())).slice(0, 3);
  const qs: PracticeQuestion[] = [
    {
      id: id("pitch"),
      projectId: p.id,
      text: `Give a 60-second pitch of ${p.name}: what it does, who it's for and what makes it stand out.`,
      covers: ["The problem and the user", `Scope: ${p.description}`, p.standout ? `The hook: ${p.standout}` : "What makes it different", "One number that shows it works"],
    },
    {
      id: id("arch"),
      projectId: p.id,
      text: `Walk me through the architecture of ${p.name}. What are the main components and how does one request flow through them?`,
      covers: [`Where each piece of the stack sits: ${stack.join(", ")}`, "Data model and where state lives", "A diagram you could draw in 2 minutes", "Why this shape and not a simpler one"],
    },
  ];
  if (p.standout)
    qs.push({
      id: id("standout"),
      projectId: p.id,
      text: `How does your standout feature work: ${quote(p.standout)}? What was the hardest part to get right?`,
      covers: ["The algorithm or system behind it, not just the UI", "Edge cases and how you handled them", "How you tested it", "What you'd improve next"],
    });
  picks.slice(0, 2).forEach((label, i) =>
    qs.push({
      id: id(`stack-${i + 1}`),
      projectId: p.id,
      text: `Why did you use ${label} in ${p.name}? What alternative did you consider, and when would you pick that instead?`,
      covers: [`What ${label} solves in this project`, "One concrete alternative and its trade-off", "A situation where you'd switch"],
    }),
  );
  if (p.level >= 11)
    qs.push({
      id: id("target"),
      projectId: p.id,
      text: `The spec asks for: ${quote(p.description)}. Which number did you target, how did you measure it, and what did you change to hit it?`,
      covers: ["The exact target and the measured result", "The tool you measured with (k6, Lighthouse, a benchmark…)", "The bottleneck you found and the fix", "What the number looks like under 2x load"],
    });
  if (p.level >= 5)
    qs.push({
      id: id("testing"),
      projectId: p.id,
      text: `How did you test ${p.name}? What is covered, what isn't, and what bug did a test catch?`,
      covers: ["Unit vs integration vs end-to-end split", "What runs in CI", "A real bug a test caught", "The riskiest untested path"],
    });
  if (p.level >= 16)
    qs.push({
      id: id("scale"),
      projectId: p.id,
      text: `If usage of ${p.name} grew 10x tomorrow, what breaks first and how would you fix it?`,
      covers: ["The first bottleneck (database, CPU, a third-party limit…)", "How you'd confirm it with data", "The fix and its cost", "What you'd monitor"],
    });
  if (p.level >= 31)
    qs.push({
      id: id("failure"),
      projectId: p.id,
      text: `Describe one failure mode of ${p.name} (a crashed dependency, a slow query, a bad deploy). How does the system behave, and how do you recover?`,
      covers: ["Blast radius: what users see", "Retries, timeouts, idempotency or fallbacks in place", "How you'd detect it", "Recovery steps"],
    });
  qs.push(
    {
      id: id("tradeoff"),
      projectId: p.id,
      text: `What is one trade-off you made in ${p.name}, and what would make you choose differently?`,
      covers: ["The two options you weighed", "Why you picked one (time, cost, complexity, performance)", "The condition that would flip the decision"],
    },
    {
      id: id("redo"),
      projectId: p.id,
      text: `If you rebuilt ${p.name} today, what would you do differently?`,
      covers: ["A mistake you learned from", "A tool or design you'd change", "What you'd keep exactly the same"],
    },
  );
  return [...qs, ...customQs(p.id, custom)];
}

export function questionsForFlagship(f: FlagshipProject, custom: InterviewQuestion[] = []): PracticeQuestion[] {
  const id = (k: string) => `${f.id}:${k}`;
  const qs: PracticeQuestion[] = [
    {
      id: id("pitch"),
      projectId: f.id,
      text: `Pitch ${f.name} as if to an investor: the problem, the market and why now.`,
      covers: [`Market: ${f.market}`, `Why a company: ${f.whyCompany}`, "Who pays and how much", "Your unfair advantage"],
    },
    {
      id: id("arch"),
      projectId: f.id,
      text: `Walk me through the architecture of ${f.name} across frontend, backend, data, AI and infrastructure.`,
      covers: f.fields.map((x) => `${x.label}: ${x.raw}`),
    },
    {
      id: id("bar"),
      projectId: f.id,
      text: f.productionBar ? `How do you prove ${f.name} meets its production bar: ${quote(f.productionBar)}?` : `What does "production-ready" mean for ${f.name}, and how do you prove it?`,
      covers: ["How you measure each part of the bar", "The test or load setup", "Dashboards and alerts", "What you do when you miss it"],
    },
  ];
  f.features.slice(0, 3).forEach((feat, i) =>
    qs.push({
      id: id(`feature-${i + 1}`),
      projectId: f.id,
      text: `How does ${quote(feat)} work end to end?`,
      covers: ["Components involved and data flow", "Failure handling", "How you evaluated or tested it"],
    }),
  );
  (f.newFeatures ?? []).forEach((feat, i) =>
    qs.push({
      id: id(`new-${i + 1}`),
      projectId: f.id,
      text: `Design the signature feature ${quote(feat)}. What is the hardest technical problem in it?`,
      covers: ["The core algorithm or model", "Data you need and where it comes from", "Abuse, privacy or safety risks", "How you'd ship it safely (flags, canary, evals)"],
    }),
  );
  qs.push(
    {
      id: id("security"),
      projectId: f.id,
      text: `What are the biggest security and compliance risks in ${f.name}, and how do you handle them?`,
      covers: ["Sensitive data and where it lives", "AuthN/AuthZ and tenant isolation", "Audit logging and compliance needs", "One attack you designed against"],
    },
    {
      id: id("scale"),
      projectId: f.id,
      text: `${f.name} grows 10x in a quarter. What breaks first, and what is your plan?`,
      covers: ["The first bottleneck", "Cost per request or user at 10x", "Which part you'd re-architect and which you'd just scale"],
    },
    {
      id: id("tradeoff"),
      projectId: f.id,
      text: `What is the most important trade-off you made in ${f.name}, and what would make you revisit it?`,
      covers: ["The options", "Why you chose", "The trigger to change course"],
    },
  );
  return [...qs, ...customQs(f.id, custom)];
}

const PRACTICE_STATUSES = new Set(["in_progress", "on_hold", "completed"]);

/** Projects and flagships you can practise: anything started, in progress, on hold or completed. */
export function practiceTargets(catalog: Catalog, data: PersistedData): PracticeTarget[] {
  const out: PracticeTarget[] = [];
  for (const p of catalog.projects) {
    const pr = data.projectProgress[p.id];
    if (!pr || !PRACTICE_STATUSES.has(pr.status)) continue;
    const sub = data.submissions[p.id];
    out.push({
      id: p.id,
      kind: "project",
      name: p.name,
      label: `L${String(p.level).padStart(2, "0")} ${p.name}`,
      href: `/projects/${p.id}`,
      status: pr.status,
      questions: questionsForProject(p, data.interviewQuestions),
      notes: [
        { label: "Architecture decisions", text: pr.notes.architecture },
        { label: "Problems encountered", text: pr.notes.problems },
        { label: "How I solved them", text: pr.notes.solutions },
        { label: "Lessons", text: pr.notes.lessons },
        { label: "Submission: decisions", text: sub?.decisions ?? "" },
        { label: "Submission: challenges", text: sub?.challenges ?? "" },
      ].filter((n) => n.text.trim()),
    });
  }
  for (const f of catalog.flagships) {
    const fp = data.flagshipProgress[f.id];
    if (!fp || !PRACTICE_STATUSES.has(fp.status)) continue;
    const sub = data.submissions[f.id];
    out.push({
      id: f.id,
      kind: "flagship",
      name: f.name,
      label: `Flagship ${f.number}: ${f.name}`,
      href: `/advanced-projects/${f.id}`,
      status: fp.status,
      questions: questionsForFlagship(f, data.interviewQuestions),
      notes: [
        { label: "Architecture", text: fp.notes.architecture },
        { label: "Challenges", text: fp.notes.challenges },
        { label: "Submission: decisions", text: sub?.decisions ?? "" },
      ].filter((n) => n.text.trim()),
    });
  }
  return out;
}

/** Latest attempt per question id. */
export function latestScores(attempts: InterviewAttempt[]): Map<string, InterviewAttempt> {
  const m = new Map<string, InterviewAttempt>();
  for (const a of attempts) {
    const cur = m.get(a.questionId);
    if (!cur || a.at > cur.at) m.set(a.questionId, a);
  }
  return m;
}

/** Readiness = average of your latest score per question, with unanswered questions counting as 0. */
export function readiness(questions: PracticeQuestion[], latest: Map<string, InterviewAttempt>) {
  const answered = questions.filter((q) => latest.has(q.id));
  const sum = answered.reduce((a, q) => a + (latest.get(q.id)?.score ?? 0), 0);
  return {
    answered: answered.length,
    total: questions.length,
    percent: questions.length ? Math.round((sum / (questions.length * 5)) * 100) : 0,
  };
}

/** Picks the questions that need work most: never answered first, then lowest latest score, then least recent. */
export function pickSession(questions: PracticeQuestion[], latest: Map<string, InterviewAttempt>, n = 5): PracticeQuestion[] {
  return [...questions]
    .map((q, i) => ({ q, i, l: latest.get(q.id) }))
    .sort((a, b) => {
      if (!a.l !== !b.l) return a.l ? 1 : -1;
      if (!a.l || !b.l) return a.i - b.i;
      return a.l.score - b.l.score || a.l.at.localeCompare(b.l.at);
    })
    .slice(0, n)
    .map((x) => x.q);
}
