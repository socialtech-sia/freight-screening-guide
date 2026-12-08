import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { TREND } from "@/lib/portal-data";

const SERIES = [
  { key: "cleared", color: "var(--success)", label: "Cleared", dot: "bg-success" },
  { key: "review", color: "var(--warning)", label: "Review", dot: "bg-warning" },
  { key: "blocked", color: "var(--destructive)", label: "Blocked", dot: "bg-destructive" },
] as const;

export function TrendChart(): React.JSX.Element {
  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-4 text-xs font-semibold text-muted-foreground">
        {SERIES.map((s) => <span key={s.key} className="inline-flex items-center gap-1.5"><span className={`size-2.5 rounded-full ${s.dot}`} />{s.label}</span>)}
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={TREND} margin={{ left: -24, right: 8, top: 4 }}>
            <defs>
              {SERIES.map((s) => (
                <linearGradient key={s.key} id={`g-${s.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.color} stopOpacity={0.35} />
                  <stop offset="100%" stopColor={s.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 6" stroke="var(--border)" vertical={false} />
            <XAxis dataKey="day" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} interval={4} />
            <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} allowDecimals={false} />
            <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid var(--border)", fontSize: 12 }} />
            {SERIES.map((s) => <Area key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2.5} fill={`url(#g-${s.key})`} isAnimationActive={false} />)}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
