import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type * as React from "react";
import { DIFFICULTY_COLOR, DIFFICULTY_LABEL, DOMAIN_SHORT, SERIES } from "@/data/constants";
import type { Difficulty } from "@/types/project";
import { formatDate } from "@/utils/dateHelpers";

const AXIS = { stroke: "var(--chart-text)", fontSize: 11, tickLine: false, axisLine: false } as const;
const GRID = { stroke: "var(--chart-grid)", strokeDasharray: "0", vertical: false } as const;

function TooltipBox({ active, payload, label, fmtLabel }: { active?: boolean; payload?: { name: string; value: number; color: string; payload: Record<string, unknown> }[]; label?: string; fmtLabel?: (l: string) => string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-card px-3 py-2 text-xs shadow-xl">
      {label !== undefined && <div className="mb-1 font-medium">{fmtLabel ? fmtLabel(String(label)) : label}</div>}
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-muted-foreground">
          <span className="size-2 rounded-sm" style={{ background: p.color }} />
          <span>{p.name}</span>
          <span className="ml-auto pl-3 font-medium tabular text-foreground">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function ChartEmpty({ children, height = 220 }: { children: React.ReactNode; height?: number }) {
  return <div className="grid place-items-center rounded-lg border border-dashed border-border text-center text-xs text-muted-foreground" style={{ height }}>{children}</div>;
}

const monthLabel = (m: string) => formatDate(m + "-15", { month: "short", year: "2-digit" });

export function CompletionOverTime({ data, height = 220 }: { data: { month: string; completed: number; cumulative: number }[]; height?: number }) {
  if (!data.length) return <ChartEmpty height={height}>No completed projects yet — submit your first project to start this chart.</ChartEmpty>;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="cumFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SERIES[0]} stopOpacity={0.35} />
            <stop offset="100%" stopColor={SERIES[0]} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid {...GRID} />
        <XAxis dataKey="month" tickFormatter={monthLabel} {...AXIS} />
        <YAxis allowDecimals={false} {...AXIS} />
        <Tooltip content={<TooltipBox fmtLabel={monthLabel} />} cursor={{ stroke: "var(--chart-text)", strokeDasharray: "3 3" }} />
        <Area type="monotone" dataKey="cumulative" name="Total completed" stroke={SERIES[0]} strokeWidth={2} fill="url(#cumFill)" activeDot={{ r: 4 }} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function MasteryByDomain({ data, height = 260 }: { data: { id: string; name: string; mastered: number; active: number; notStarted: number }[]; height?: number }) {
  const rows = data.map((d) => ({ ...d, label: DOMAIN_SHORT[d.id] ?? d.name }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={rows} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }} barCategoryGap={6}>
        <CartesianGrid stroke="var(--chart-grid)" horizontal={false} />
        <XAxis type="number" {...AXIS} allowDecimals={false} />
        <YAxis type="category" dataKey="label" width={64} {...AXIS} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        <Legend iconType="square" iconSize={8} wrapperStyle={{ fontSize: 11, color: "var(--chart-text)" }} />
        <Bar dataKey="mastered" name="Mastered" stackId="a" fill="#22c55e" stroke="var(--card)" strokeWidth={2} />
        <Bar dataKey="active" name="In progress" stackId="a" fill={SERIES[0]} stroke="var(--card)" strokeWidth={2} />
        <Bar dataKey="notStarted" name="Not started" stackId="a" fill="#3f3f46" fillOpacity={0.55} stroke="var(--card)" strokeWidth={2} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function CompletionByDifficulty({ data, height = 220 }: { data: { difficulty: Difficulty; total: number; completed: number }[]; height?: number }) {
  const rows = data.map((d) => ({ ...d, name: DIFFICULTY_LABEL[d.difficulty] }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={rows} margin={{ top: 8, right: 8, left: -20, bottom: 0 }} barGap={2}>
        <CartesianGrid {...GRID} />
        <XAxis dataKey="name" {...AXIS} />
        <YAxis allowDecimals={false} {...AXIS} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        <Bar dataKey="total" name="Total" fill="var(--muted)" radius={[4, 4, 0, 0]} maxBarSize={28} />
        <Bar dataKey="completed" name="Completed" radius={[4, 4, 0, 0]} maxBarSize={28}>
          {rows.map((r) => <Cell key={r.difficulty} fill={DIFFICULTY_COLOR[r.difficulty]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function WeeklyActivity({ data, height = 220 }: { data: { week: string; minutes: number; events: number }[]; height?: number }) {
  const any = data.some((d) => d.minutes || d.events);
  if (!any) return <ChartEmpty height={height}>No activity in this period yet.</ChartEmpty>;
  const rows = data.map((d) => ({ ...d, hours: Math.round((d.minutes / 60) * 10) / 10 }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={rows} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid {...GRID} />
        <XAxis dataKey="week" tickFormatter={(w) => formatDate(w, { day: "numeric", month: "short" })} {...AXIS} />
        <YAxis allowDecimals={false} {...AXIS} />
        <Tooltip content={<TooltipBox fmtLabel={(w) => `Week of ${formatDate(w, { day: "numeric", month: "short" })}`} />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        <Legend iconType="square" iconSize={8} wrapperStyle={{ fontSize: 11, color: "var(--chart-text)" }} />
        <Bar dataKey="hours" name="Learning hours" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={22} />
        <Bar dataKey="events" name="Tracked actions" fill={SERIES[1]} radius={[4, 4, 0, 0]} maxBarSize={22} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MonthlyBars({ data, dataKey, name, color = SERIES[0], height = 220 }: { data: Record<string, unknown>[]; dataKey: string; name: string; color?: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid {...GRID} />
        <XAxis dataKey="month" tickFormatter={monthLabel} {...AXIS} />
        <YAxis allowDecimals={false} {...AXIS} />
        <Tooltip content={<TooltipBox fmtLabel={monthLabel} />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        <Bar dataKey={dataKey} name={name} fill={color} radius={[4, 4, 0, 0]} maxBarSize={26} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DomainRadar({ data, height = 260 }: { data: { id: string; name: string; percent: number; mastered: number; active: number; total: number }[]; height?: number }) {
  const rows = data.map((d) => ({ domain: DOMAIN_SHORT[d.id] ?? d.name, Mastered: d.percent, Engaged: Math.round(((d.mastered + d.active) / Math.max(1, d.total)) * 100) }));
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RadarChart data={rows} outerRadius="72%">
        <PolarGrid stroke="var(--chart-grid)" />
        <PolarAngleAxis dataKey="domain" tick={{ fill: "var(--chart-text)", fontSize: 11 }} />
        <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
        <Tooltip content={<TooltipBox />} />
        <Legend iconType="square" iconSize={8} wrapperStyle={{ fontSize: 11, color: "var(--chart-text)" }} />
        <Radar name="Engaged %" dataKey="Engaged" stroke={SERIES[0]} fill={SERIES[0]} fillOpacity={0.15} strokeWidth={2} />
        <Radar name="Mastered %" dataKey="Mastered" stroke="#22c55e" fill="#22c55e" fillOpacity={0.25} strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function HorizontalCount({ data, height, color = SERIES[0], name = "Count" }: { data: { name: string; count: number }[]; height?: number; color?: string; name?: string }) {
  return (
    <ResponsiveContainer width="100%" height={height ?? Math.max(120, data.length * 28)}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
        <XAxis type="number" hide allowDecimals={false} />
        <YAxis type="category" dataKey="name" width={140} {...AXIS} />
        <Tooltip content={<TooltipBox />} cursor={{ fill: "var(--muted)", opacity: 0.4 }} />
        <Bar dataKey="count" name={name} fill={color} radius={[0, 4, 4, 0]} maxBarSize={16} label={{ position: "right", fill: "var(--chart-text)", fontSize: 11 }} />
      </BarChart>
    </ResponsiveContainer>
  );
}
