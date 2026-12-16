import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, color, style, ...props }: React.HTMLAttributes<HTMLSpanElement> & { color?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none whitespace-nowrap", !color && "border-border bg-muted text-muted-foreground", className)}
      style={color ? { color, borderColor: `color-mix(in oklab, ${color} 35%, transparent)`, background: `color-mix(in oklab, ${color} 12%, transparent)`, ...style } : style}
      {...props}
    />
  );
}
