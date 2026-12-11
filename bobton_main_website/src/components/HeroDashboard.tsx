import {
  ShieldCheck,
  Users,
  Bell,
  AlertTriangle,
  Sparkles,
  FileCheck2,
  Activity,
  ScanSearch,
} from "lucide-react";

function Donut() {
  const segments = [
    { label: "Low", value: 62, color: "var(--success)" },
    { label: "Medium", value: 26, color: "var(--brand)" },
    { label: "High", value: 12, color: "#e0a800" },
  ];
  const r = 26;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 70 70" className="h-[76px] w-[76px] -rotate-90">
        {segments.map((s) => {
          const len = (s.value / 100) * c;
          const el = (
            <circle
              key={s.label}
              cx="35"
              cy="35"
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth="9"
              strokeLinecap="butt"
              strokeDasharray={`${len} ${c - len}`}
              strokeDashoffset={-offset}
            />
          );
          offset += len;
          return el;
        })}
      </svg>
      <ul className="space-y-1.5">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-2 text-[11px] text-muted-foreground">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: s.color }}
              aria-hidden
            />
            {s.label}
            <span className="font-semibold text-primary">{s.value}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LineChart() {
  const pts = [8, 14, 12, 20, 18, 26, 24, 32, 36];
  const w = 220;
  const h = 60;
  const step = w / (pts.length - 1);
  const max = 40;
  const path = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${i * step},${h - (p / max) * h}`)
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-[60px] w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${path} L${w},${h} L0,${h} Z`} fill="url(#trendFill)" />
      <path
        d={path}
        fill="none"
        stroke="var(--brand)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Bars() {
  const bars = [40, 62, 48, 78, 56, 88, 70, 94];
  return (
    <div className="mt-3 flex h-[60px] items-end gap-1.5">
      {bars.map((b, i) => (
        <span
          key={i}
          className="flex-1 rounded-t-[3px] gradient-brand"
          style={{ height: `${b}%`, opacity: 0.45 + i * 0.07 }}
        />
      ))}
    </div>
  );
}

const KPIS = [
  { icon: Users, label: "Customers Screened", value: "12,480" },
  { icon: Bell, label: "Active Alerts", value: "34" },
  { icon: AlertTriangle, label: "High-Risk Customers", value: "112" },
  { icon: ShieldCheck, label: "Compliance Score", value: "94%" },
];

const PROGRESS = [
  { label: "AML Screening Status", value: 88 },
  { label: "KYC / KYB Progress", value: 76 },
  { label: "Audit Readiness Score", value: 92 },
];

const ALERTS = [
  { text: "Sanctions match — Sample Trading LLC (Demo)", tone: "high" },
  { text: "Unusual transaction pattern flagged", tone: "medium" },
  { text: "PEP review completed — cleared", tone: "low" },
];

export function HeroDashboard() {
  return (
    <div
      className="relative select-none"
      role="group"
      aria-label="Bobton360 illustrative dashboard"
    >
      <div className="absolute -inset-6 rounded-[2rem] gradient-brand opacity-10 blur-2xl" />
      <div className="relative rounded-3xl border border-white/60 bg-white/70 backdrop-blur-xl p-4 sm:p-5 shadow-elegant">
        {/* header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="grid h-7 w-7 place-items-center rounded-lg gradient-brand text-brand-foreground">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <p className="text-[12px] font-bold text-primary">Bobton360</p>
              <p className="text-[10px] text-muted-foreground">AML Compliance Overview</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-[10px] font-semibold text-success">
            <span className="h-1.5 w-1.5 rounded-full bg-success" style={{ animation: "float 3s ease-in-out infinite" }} />
            Demo
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Sample data for illustration only</p>

        {/* score + kpis */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Overall AML Compliance Score
            </p>
            <div className="mt-2 flex items-end gap-2">
              <span className="text-3xl font-extrabold text-gradient-brand leading-none">94</span>
              <span className="pb-1 text-[11px] font-semibold text-success">+6 pts</span>
            </div>
            <div className="mt-3 h-1.5 w-full rounded-full bg-brand-soft">
              <span className="block h-1.5 rounded-full gradient-brand" style={{ width: "94%" }} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {KPIS.map((k) => (
              <div
                key={k.label}
                className="rounded-xl border border-border bg-card p-2.5 shadow-soft"
              >
                <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-soft text-brand">
                  <k.icon className="h-3.5 w-3.5" />
                </span>
                <p className="mt-1.5 text-sm font-bold text-primary leading-none">{k.value}</p>
                <p className="mt-1 text-[11px] sm:text-[9.5px] text-muted-foreground leading-tight">{k.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* charts */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Customer Risk Distribution
            </p>
            <div className="mt-3">
              <Donut />
            </div>
          </div>
          {/* side by side on phones to keep the mockup compact; stacked inside the sm two-column layout */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
            <div className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Compliance Trend
                </p>
                <Activity className="h-3.5 w-3.5 text-brand" />
              </div>
              <LineChart />
            </div>
            <div className="min-w-0 rounded-2xl border border-border bg-card p-3 sm:p-4 shadow-soft">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Monthly AML Checks
                </p>
                <ScanSearch className="h-3.5 w-3.5 text-brand" />
              </div>
              <Bars />
            </div>
          </div>
        </div>

        {/* progress + monitoring */}
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {/* secondary panels are hidden on phones so the illustration doesn't dominate the hero */}
          <div className="hidden sm:block rounded-2xl border border-border bg-card p-4 shadow-soft space-y-3">
            {PROGRESS.map((p) => (
              <div key={p.label}>
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="text-muted-foreground">{p.label}</span>
                  <span className="font-semibold text-primary">{p.value}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-brand-soft">
                  <span
                    className="block h-1.5 rounded-full gradient-brand"
                    style={{ width: `${p.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Recent Compliance Alerts
              </p>
              <Bell className="h-3.5 w-3.5 text-brand" />
            </div>
            <ul className="mt-3 space-y-2">
              {ALERTS.map((a) => (
                <li key={a.text} className="flex items-start gap-2 text-[10.5px] text-muted-foreground">
                  <span
                    className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      background:
                        a.tone === "high"
                          ? "#e0a800"
                          : a.tone === "medium"
                            ? "var(--brand)"
                            : "var(--success)",
                    }}
                  />
                  <span className="leading-snug">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* footer strip */}
        <div className="mt-3 hidden sm:grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-primary">
              <Activity className="h-3.5 w-3.5 text-brand" /> Transaction Monitoring
            </p>
            <p className="mt-1 text-[9.5px] text-muted-foreground">1,204 screened today</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-primary">
              <FileCheck2 className="h-3.5 w-3.5 text-brand" /> Reports Ready
            </p>
            <p className="mt-1 text-[9.5px] text-muted-foreground">8 regulatory reports</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-3 shadow-soft">
            <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 text-brand" /> AI Compliance Assistant
            </p>
            <p className="mt-1 text-[9.5px] text-muted-foreground">3 insights suggested</p>
          </div>
        </div>
      </div>
    </div>
  );
}
