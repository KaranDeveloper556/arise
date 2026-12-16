import { useEffect, useState } from "react";
import { Award } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useAppStore } from "@/store";

/** A self-assessment gate: Mastered (and the strikethrough) only after every criterion is confirmed. */
export function MasteryAssessment({ techId, name, implementedCount, open, onOpenChange }: { techId: string; name: string; implementedCount: number; open: boolean; onOpenChange: (o: boolean) => void }) {
  const tp = useAppStore((s) => s.techProgress[techId]);
  const pass = useAppStore((s) => s.passAssessment);
  const checklistDone = !!tp && tp.checklist.length > 0 && tp.checklist.every((c) => c.done);
  const criteria = [
    { key: "explain", label: `I can explain ${name}'s core concepts without looking at notes.` },
    { key: "implemented", label: `I've implemented ${name} in real work.`, auto: implementedCount > 0, autoNote: `${implementedCount} submitted project${implementedCount === 1 ? "" : "s"}` },
    { key: "debug", label: "I can debug common problems and read its errors confidently." },
    { key: "tradeoffs", label: "I know its trade-offs and when to choose an alternative." },
    { key: "production", label: "I know its production practices (configuration, performance, security)." },
    { key: "checklist", label: "My learning checklist for it is complete.", auto: checklistDone, autoNote: tp?.checklist.length ? `${tp.checklist.filter((c) => c.done).length}/${tp.checklist.length} done` : "no checklist yet" },
  ];
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (open) setChecked(Object.fromEntries(criteria.filter((c) => c.auto).map((c) => [c.key, true])));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const allOk = criteria.every((c) => checked[c.key]);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={`Mastery assessment · ${name}`} description="Be honest — mastery is the only status that crosses a technology off your roadmap.">
        <ul className="space-y-3">
          {criteria.map((c) => (
            <li key={c.key} className="flex items-start gap-3 text-sm">
              <Checkbox checked={!!checked[c.key]} onChange={(v) => setChecked((x) => ({ ...x, [c.key]: v }))} label={c.label} className="mt-0.5" />
              <div>
                <p>{c.label}</p>
                {c.autoNote && <p className="text-[11px] text-muted-foreground">From your data: {c.autoNote}</p>}
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => onOpenChange(false)}>Not yet</Button>
          <Button variant="success" disabled={!allOk} onClick={() => { pass(techId, name); onOpenChange(false); }}><Award />Pass & mark mastered</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
