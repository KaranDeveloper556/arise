import { useState } from "react";
import { Check, Pencil, Plus, RotateCcw, Trash2, X } from "lucide-react";
import type { ChecklistItem } from "@/types/progress";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { checklistPercent } from "@/services/progressService";
import { cn } from "@/lib/utils";

export function ChecklistEditor({
  items,
  onToggle,
  onAdd,
  onEdit,
  onRemove,
  onReset,
  placeholder = "Add a task…",
  emptyText = "No items yet.",
}: {
  items: ChecklistItem[];
  onToggle: (id: string) => void;
  onAdd: (text: string) => void;
  onEdit: (id: string, text: string) => void;
  onRemove: (id: string) => void;
  onReset?: () => void;
  placeholder?: string;
  emptyText?: string;
}) {
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const pct = checklistPercent(items);
  const done = items.filter((i) => i.done).length;

  const submit = () => {
    const t = draft.trim();
    if (!t) return;
    onAdd(t);
    setDraft("");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <Progress value={pct} className="flex-1" color="#22c55e" />
        <span className="text-xs text-muted-foreground tabular">
          {done}/{items.length} · {pct}%
        </span>
        {onReset && (
          <Button variant="ghost" size="icon" onClick={onReset} title="Restore default checklist" aria-label="Restore default checklist">
            <RotateCcw />
          </Button>
        )}
      </div>
      {items.length === 0 && <p className="text-xs text-muted-foreground">{emptyText}</p>}
      <ul className="divide-y divide-border rounded-lg border border-border">
        {items.map((it) => (
          <li key={it.id} className="group flex items-center gap-3 px-3 py-2">
            <Checkbox checked={it.done} onChange={() => onToggle(it.id)} label={it.text} />
            {editing === it.id ? (
              <form
                className="flex flex-1 items-center gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (editText.trim()) onEdit(it.id, editText.trim());
                  setEditing(null);
                }}
              >
                <Input autoFocus value={editText} onChange={(e) => setEditText(e.target.value)} className="h-7" aria-label="Edit item" />
                <Button type="submit" variant="ghost" size="icon" aria-label="Save"><Check /></Button>
                <Button variant="ghost" size="icon" onClick={() => setEditing(null)} aria-label="Cancel"><X /></Button>
              </form>
            ) : (
              <>
                <span className={cn("flex-1 text-sm", it.done && "text-muted-foreground line-through")}>{it.text}</span>
                <div className="flex opacity-0 transition-opacity group-hover:opacity-100 focus-within:opacity-100">
                  <Button variant="ghost" size="icon" aria-label="Edit item" onClick={() => { setEditing(it.id); setEditText(it.text); }}>
                    <Pencil />
                  </Button>
                  <Button variant="ghost" size="icon" aria-label="Remove item" onClick={() => onRemove(it.id)}>
                    <Trash2 />
                  </Button>
                </div>
              </>
            )}
          </li>
        ))}
        <li className="px-3 py-2">
          <form className="flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); submit(); }}>
            <Plus className="size-4 text-muted-foreground" />
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={placeholder}
              aria-label={placeholder}
              className="h-7 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
            />
            {draft && <Button type="submit" size="sm" variant="secondary">Add</Button>}
          </form>
        </li>
      </ul>
    </div>
  );
}
