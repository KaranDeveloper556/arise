import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useAppStore } from "@/store";
import { useCatalog } from "@/hooks/useCatalog";
import { evaluateAchievements, TIER_COLOR } from "@/services/achievementService";
import { AchievementBadge } from "@/pages/Achievements";
import { Button } from "@/components/ui/button";

/**
 * Announces achievements unlocked since you last saw them. On first run (no seen list yet) it records
 * everything already unlocked silently, so existing progress doesn't trigger a flood of popups.
 */
export function AchievementToast() {
  const catalog = useCatalog();
  const data = useAppStore();
  const update = useAppStore((s) => s.updateSettings);
  const unlocked = useMemo(() => evaluateAchievements(catalog, data).filter((a) => a.unlocked), [catalog, data]);
  const seen = data.settings.seenAchievements;

  useEffect(() => {
    if (seen === undefined) update({ seenAchievements: unlocked.map((a) => a.id) });
  }, [seen, unlocked, update]);

  const fresh = seen ? unlocked.filter((a) => !seen.includes(a.id)) : [];
  const dismiss = () => update({ seenAchievements: [...new Set([...(seen ?? []), ...fresh.map((a) => a.id)])] });
  const first = fresh[0];

  return (
    <AnimatePresence>
      {first && (
        <motion.div
          key={first.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24 }}
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-50 w-[min(92vw,22rem)] md:bottom-4 rounded-xl border bg-card p-4 shadow-2xl"
          style={{ borderColor: `${TIER_COLOR[first.tier]}80` }}
          role="status"
        >
          <button onClick={dismiss} className="absolute right-2 top-2 text-muted-foreground hover:text-foreground cursor-pointer" aria-label="Dismiss"><X className="size-4" /></button>
          <p className="text-[10px] font-medium uppercase tracking-wider" style={{ color: TIER_COLOR[first.tier] }}>Achievement unlocked{fresh.length > 1 ? ` · +${fresh.length - 1} more` : ""}</p>
          <div className="mt-2 flex items-center gap-3">
            <AchievementBadge a={first} />
            <div className="min-w-0">
              <p className="font-semibold">{first.title}</p>
              <p className="text-xs text-muted-foreground">{first.description}</p>
            </div>
          </div>
          <div className="mt-3 flex justify-end gap-2">
            <Button size="sm" variant="ghost" onClick={dismiss}>Nice</Button>
            <Button size="sm" variant="secondary" asChild><Link to="/achievements" onClick={dismiss}>View all</Link></Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
