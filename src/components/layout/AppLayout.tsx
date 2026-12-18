import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { Flame, Menu, X } from "lucide-react";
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
        <div className="grid size-8 place-items-center rounded-lg border border-border bg-gradient-to-br from-indigo-500/25 to-transparent">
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
            <div className="px-2 pb-1.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/70">{g}</div>
            {NAV.filter((n) => n.group === g).map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors",
                    isActive ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )
                }
              >
                <n.icon className="size-4" />
                {n.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="m-3 rounded-lg border border-border bg-card p-3">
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

export function AppLayout() {
  useThemeSync();
  useGoalAutoCompletion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [loc.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-border bg-sidebar lg:block">
        <SidebarContent />
      </aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-64 border-r border-border bg-sidebar">
            <button className="absolute right-3 top-5 text-muted-foreground cursor-pointer" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="size-5" />
            </button>
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
      <header className="sticky top-0 z-20 flex h-12 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur lg:hidden">
        <button onClick={() => setMobileOpen(true)} aria-label="Open menu" className="cursor-pointer">
          <Menu className="size-5" />
        </button>
        <span className="text-sm font-semibold tracking-wide">ARISE</span>
      </header>
      <main className="lg:pl-60">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </div>
      </main>
      <AchievementToast />
    </div>
  );
}
