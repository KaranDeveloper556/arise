import { useEffect, useState } from "react";
import { Textarea } from "@/components/ui/input";

/** Debounced auto-saving note field. */
export function NoteField({ label, hint, value, onSave, rows = 5 }: { label: string; hint?: string; value: string; onSave: (v: string) => void; rows?: number }) {
  const [v, setV] = useState(value);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  useEffect(() => setV(value), [value]);
  useEffect(() => {
    if (v === value) return;
    setState("saving");
    const t = setTimeout(() => {
      onSave(v);
      setState("saved");
    }, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v]);
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label className="text-xs font-medium text-muted-foreground">{label}</label>
        <span className="text-[10px] text-muted-foreground">{state === "saving" ? "Saving…" : state === "saved" ? "Saved" : ""}</span>
      </div>
      <Textarea value={v} onChange={(e) => setV(e.target.value)} rows={rows} placeholder={hint} />
    </div>
  );
}
