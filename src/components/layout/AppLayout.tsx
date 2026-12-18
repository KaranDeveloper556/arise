import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Cpu, Flame, FolderKanban, LayoutDashboard, Menu, MessagesSquare, X } from "lucide-react";
import { NAV } from "./nav";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { projectStats, streakInfo, goalProgress } from "@/services/analyticsService";
import { Progress } from "@/components/ui/progress";
import { CommandSearch } from "./CommandSearch";
import { AchievementToast } from "./AchievementToast";

function useThemeSync() {
  const theme = useAppStore((s) => s.settings.theme);
  useEffect(() => {
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    if (theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
}

/** Linked goals (project / technology / count / hours) complete themselves when real data reaches the target. */
function useGoalAutoCompletion() {
  const catalog = useCatalog();
  const state = useAppStore();
  useEffect(() => {
    for (const g of state.goals) {
      if (g.completedAt || g.kind === "manual") continue;
      const p = goalProgress(g, catalog, state);
      if (p.current >= p.target) state.completeGoal(g.id, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.projectProgress, state.flagshipProgress, state.techProgress, state.learning, state.goals, catalog]);
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const catalog = useCatalog();
  const data = useAppStore();
  const stats = projectStats(catalog, data);
  const streak = streakInfo(data);
  const groups = [...new Set(NAV.map((n) => n.group))];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-4 pb-4 pt-5">
        <div className="grid size-8 place-items-center rounded-lg border border-primary/25 bg-gradient-to-br from-indigo-500/30 via-indigo-500/10 to-transparent shadow-[0_0_20px_-6px_var(--primary)]">
          <svg viewBox="0 0 32 32" className="size-5" aria-hidden>
            <path d="M8 24 16 7l8 17" stroke="var(--primary)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M11.5 18h9" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity=".6" />
          </svg>
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-wide">ARISE</div>
          <div className="text-[11px] text-muted-foreground">Engineering command center</div>
        </div>
      </div>
      <div className="px-3 pb-3">
        <CommandSearch onNavigate={onNavigate} />
      </div>
      <nav className="flex-1 overflow-y-auto px-3" aria-label="Main">
        {groups.map((g) => (
          <div key={g} className="mb-4">
            <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground/60">{g}</div>
            {NAV.filter((n) => n.group === g).map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "group relative flex items-center gap-2.5 rounded-md px-2 py-2 text-sm transition-colors lg:py-1.5",
                    isActive ? "bg-primary/10 font-medium text-foreground" : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && <span className="absolute inset-y-1.5 -left-3 w-[3px] rounded-r-full bg-primary" aria-hidden />}
                    <n.icon className={cn("size-4 shrink-0 transition-colors", isActive ? "text-primary" : "text-muted-foreground/80 group-hover:text-foreground")} />
                    {n.label}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="surface m-3 rounded-lg border border-border bg-card p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Level</span>
          <span className="font-mono tabular">{stats.level.allDone ? "100 ✓" : `${String(stats.level.level).padStart(2, "0")} / 100`}</span>
        </div>
        <Progress value={stats.ladderCompleted} className="mt-2" height={4} />
        <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{stats.completed}/{stats.total} projects</span>
          <span className="flex items-center gap-1"><Flame className="size-3.5 text-orange-400" />{streak.current}d</span>
        </div>
      </div>
    </div>
  );
}

/** The page the user is on, for the mobile header (longest matching nav prefix). */
function useCurrentNav() {
  const { pathname } = useLocation();
  return [...NAV].sort((a, b) => b.to.length - a.to.length).find((n) => (n.to === "/" ? pathname === "/" : pathname.startsWith(n.to)));
}

const TABS = [
  { to: "/", label: "Home", icon: LayoutDashboard },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/technologies", label: "Tech", icon: Cpu },
  { to: "/interview", label: "Interview", icon: MessagesSquare },
];

export function AppLayout() {
  useThemeSync();
  useGoalAutoCompletion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const loc = useLocation();
  const current = useCurrentNav();
  const streak = streakInfo(useAppStore());
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setMobileOpen(false);
  }, [loc.pathname]);
  // drawer: Escape closes it, and the page behind must not scroll
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-border bg-sidebar lg:block">
        <SidebarContent />
      </aside>

      <div className={cn("fixed inset-0 z-40 lg:hidden", !mobileOpen && "pointer-events-none")} aria-hidden={!mobileOpen}>
        <div className={cn("absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200", mobileOpen ? "opacity-100" : "opacity-0")} onClick={() => setMobileOpen(false)} />
        <aside
          className={cn(
            "absolute inset-y-0 left-0 w-[17rem] max-w-[85vw] border-r border-border bg-sidebar shadow-2xl transition-transform duration-200 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <button className="absolute right-3 top-5 grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-muted cursor-pointer" onClick={() => setMobileOpen(false)} aria-label="Close menu" tabIndex={mobileOpen ? 0 : -1}>
            <X className="size-5" />
          </button>
          {mobileOpen && <SidebarContent onNavigate={() => setMobileOpen(false)} />}
        </aside>
      </div>

      <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/80 px-2 backdrop-blur-md sm:px-4 lg:hidden">
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="grid size-9 place-items-center rounded-md hover:bg-muted cursor-pointer">
          <Menu className="size-5" />
        </button>
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">ARISE</div>
          <div className="truncate text-sm font-semibold leading-tight">{current?.label ?? "Details"}</div>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-border bg-card px-2 py-1 text-xs tabular" title="Build streak">
          <Flame className="size-3.5 text-orange-400" />{streak.current}d
        </span>
        <CommandSearch compact hotkey={false} />
      </header>

      <main className="pb-[calc(4.5rem+env(safe-area-inset-bottom))] md:pb-0 lg:pl-60">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <Outlet />
        </div>
      </main>

      <nav aria-label="Quick" className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/90 backdrop-blur-md md:hidden">
        <div className="grid grid-cols-5">
          {TABS.map((t) => (
            <NavLink
              key={t.to}
              to={t.to}
              end={t.to === "/"}
              className={({ isActive }) => cn("flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium transition-colors", isActive ? "text-primary" : "text-muted-foreground")}
            >
              <t.icon className="size-5" />
              {t.label}
            </NavLink>
          ))}
          <button onClick={() => setMobileOpen(true)} className="flex flex-col items-center gap-0.5 py-2 text-[10px] font-medium text-muted-foreground cursor-pointer">
            <Menu className="size-5" />
            More
          </button>
        </div>
      </nav>
      <AchievementToast />
    </div>
  );
}
