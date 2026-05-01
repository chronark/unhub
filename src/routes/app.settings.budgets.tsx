import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/budgets")({
  component: BudgetsSettings,
});

function BudgetsSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <Header />
      <KpiStrip />
      <BudgetsTable />
      <BudgetTrackers />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <AlertLog />
        <NotificationRules />
      </div>
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/settings">Settings</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Budgets</span>
        </div>
        <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">Budgets & alerts</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>Monitor spend and quota burn-down with thresholds</span>
          <span className="text-fg-dim">·</span>
          <span>5 active</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-red ring-3 ring-red/15" />
            1 exceeded
          </span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/15" />
            1 approaching
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Templates
        </a>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New budget
        </button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Active budgets", v: "5", delta: "across cost & quota" },
    { lbl: "Triggered · this month", v: "3", delta: "1 exceeded · 2 warned", color: "amber" as const },
    { lbl: "MTD spend", v: "$483", unit: ".21", delta: "67% of total cap" },
    { lbl: "Forecast vs budget", v: "+12", unit: "%", delta: "trending over · projected $612", color: "amber" as const },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="flex flex-col gap-1 bg-surface px-5 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
        </div>
      ))}
    </section>
  );
}

type BStatus = "within" | "approaching" | "exceeded";
type Budget = {
  name: string;
  type: "cost" | "quota";
  threshold: string;
  thresholdN: number;
  actualLabel: string;
  actualN: number;
  forecastLabel: string;
  forecastPct: number;
  unit: string;
  channels: Array<"email" | "slack" | "webhook" | "pagerduty">;
  rules: string;
  status: BStatus;
  scope: string;
  trigger?: string;
};

const BUDGETS: Budget[] = [
  {
    name: "Total monthly spend",
    type: "cost",
    threshold: "$750",
    thresholdN: 750,
    actualLabel: "$483.21",
    actualN: 483.21,
    forecastLabel: "$612 / $750",
    forecastPct: 81,
    unit: "USD",
    channels: ["email", "slack"],
    rules: "50% / 80% / 100% / forecast",
    status: "approaching",
    scope: "all features · all APIs",
  },
  {
    name: "Verifications quota burn",
    type: "quota",
    threshold: "80% of plan",
    thresholdN: 80,
    actualLabel: "78%",
    actualN: 78,
    forecastLabel: "104% projected",
    forecastPct: 104,
    unit: "% of 1M plan",
    channels: ["email", "slack"],
    rules: "70% / 80% / 100% · 1× per period",
    status: "approaching",
    scope: "all APIs",
  },
  {
    name: "Egress total",
    type: "quota",
    threshold: "50 GB",
    thresholdN: 50,
    actualLabel: "67 GB",
    actualN: 67,
    forecastLabel: "74 GB projected",
    forecastPct: 148,
    unit: "GB",
    channels: ["email", "slack", "webhook"],
    rules: "100% · once · cooldown 24h",
    status: "exceeded",
    scope: "production-api + sdk-issued",
    trigger: "ap-south-1 traffic spike Apr 19, 14:32 UTC · client retry-loop on /verify",
  },
  {
    name: "AP region cost",
    type: "cost",
    threshold: "$50",
    thresholdN: 50,
    actualLabel: "$41.20",
    actualN: 41.2,
    forecastLabel: "$52 / $50",
    forecastPct: 104,
    unit: "USD",
    channels: ["email"],
    rules: "80% / 100%",
    status: "approaching",
    scope: "ap-south-1 + ap-northeast-1",
  },
  {
    name: "DB storage",
    type: "quota",
    threshold: "5 GB",
    thresholdN: 5,
    actualLabel: "5.8 GB",
    actualN: 5.8,
    forecastLabel: "6.1 GB projected",
    forecastPct: 122,
    unit: "GB",
    channels: ["email", "pagerduty"],
    rules: "90% / 100% · 1× per day",
    status: "exceeded",
    scope: "production database",
    trigger: "audit log table grew 1.2 GB in 7 days",
  },
  {
    name: "Daily error budget",
    type: "quota",
    threshold: "0.05% of req",
    thresholdN: 0.05,
    actualLabel: "0.018%",
    actualN: 0.018,
    forecastLabel: "0.020% trend",
    forecastPct: 36,
    unit: "% errors",
    channels: ["slack"],
    rules: "100% · paged on breach",
    status: "within",
    scope: "production-api",
  },
];

function StatusPill({ s }: { s: BStatus }) {
  const map = {
    within: { c: "border-green/30 bg-green/[0.07] text-green", l: "within budget" },
    approaching: { c: "border-amber/30 bg-amber/[0.07] text-amber", l: "approaching" },
    exceeded: { c: "border-red/30 bg-red/[0.07] text-red", l: "exceeded" },
  } as const;
  return (
    <span className={`inline-flex items-center justify-center rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${map[s].c}`}>
      {map[s].l}
    </span>
  );
}

function ChannelIcons({ channels }: { channels: Budget["channels"] }) {
  const map = {
    email: { l: "✉", t: "email" },
    slack: { l: "#", t: "slack" },
    webhook: { l: "↯", t: "webhook" },
    pagerduty: { l: "!", t: "pagerduty" },
  } as const;
  return (
    <div className="flex items-center gap-1">
      {channels.map((c) => (
        <span
          key={c}
          title={map[c].t}
          className="grid size-5 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-muted"
        >
          {map[c].l}
        </span>
      ))}
    </div>
  );
}

function BudgetsTable() {
  return (
    <section>
      <SectionHead title="Budgets" sub="One row per budget. Click to edit thresholds, channels, and notification rules." />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_70px_120px_120px_140px_100px_140px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>name</span>
          <span>type</span>
          <span className="text-right">threshold</span>
          <span className="text-right">actual</span>
          <span className="text-right">forecast</span>
          <span>channels</span>
          <span>rules</span>
          <span className="text-right">status</span>
        </div>

        {BUDGETS.map((b, i) => {
          const isExceeded = b.status === "exceeded";
          return (
            <div key={i}>
              <div
                className={`grid grid-cols-[1.6fr_70px_120px_120px_140px_100px_140px_120px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2 ${
                  isExceeded ? "bg-red/[0.025]" : ""
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-medium text-fg">{b.name}</span>
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-fg-dim">scope: {b.scope}</div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{b.type}</span>
                <span className="mono-num text-right text-fg">{b.threshold}</span>
                <span
                  className={`mono-num text-right ${
                    b.status === "exceeded"
                      ? "text-red"
                      : b.status === "approaching"
                        ? "text-amber"
                        : "text-fg"
                  }`}
                >
                  {b.actualLabel}
                </span>
                <span
                  className={`mono-num text-right ${
                    b.forecastPct >= 100 ? "text-red" : b.forecastPct >= 80 ? "text-amber" : "text-fg-muted"
                  }`}
                >
                  {b.forecastLabel}
                </span>
                <ChannelIcons channels={b.channels} />
                <span className="truncate font-mono text-[10px] text-fg-muted">{b.rules}</span>
                <span className="text-right">
                  <StatusPill s={b.status} />
                </span>
              </div>

              {b.trigger && (
                <div className="grid grid-cols-[1.6fr_70px_120px_120px_140px_100px_140px_120px] gap-3 border-t border-line bg-red/[0.04] px-5 py-2.5 text-[11px]">
                  <div className="col-span-full flex items-start gap-2 pl-1">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-red">what triggered it</span>
                        <span className="font-mono text-[10px] text-fg-muted">expand ▾</span>
                      </div>
                      <div className="mt-0.5 leading-snug text-fg-muted">{b.trigger}</div>
                      <div className="mt-1 flex flex-wrap gap-2 font-mono text-[10px] text-fg-dim">
                        <a href="#" className="hover:text-fg">View metric →</a>
                        <span>·</span>
                        <a href="#" className="hover:text-fg">Open incident</a>
                        <span>·</span>
                        <a href="#" className="hover:text-fg">Snooze 24h</a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
          <span>
            6 budgets · <span className="text-red">2 exceeded</span> · <span className="text-amber">2 approaching</span> ·{" "}
            <span className="text-green">2 within budget</span>
          </span>
          <a href="#" className="font-mono text-[11px] hover:text-fg">
            + Add from template
          </a>
        </div>
      </div>
    </section>
  );
}

function BudgetTrackers() {
  return (
    <section>
      <SectionHead title="Visual tracker" sub="Actual vs threshold vs projected end-of-period for each budget." />
      <div className="rounded-xl border border-line bg-surface px-5 py-5">
        <div className="flex flex-col gap-4">
          {BUDGETS.map((b, i) => (
            <Tracker key={i} b={b} />
          ))}
        </div>
        <div className="mt-5 flex items-center gap-4 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-3 rounded bg-fg-muted" />
            actual
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-3 rounded bg-fg-muted/40" />
            projected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-px bg-fg-muted" />
            threshold
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-px bg-red" />
            breach
          </span>
        </div>
      </div>
    </section>
  );
}

function Tracker({ b }: { b: Budget }) {
  const total = Math.max(b.forecastPct, 100) + 10;
  const actualPct = Math.min((b.actualN / b.thresholdN) * 100, total);
  const projPct = Math.min(b.forecastPct, total);
  const thresholdLeft = (100 / total) * 100;
  const breached = b.status === "exceeded";
  const approaching = b.status === "approaching";

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-medium text-fg">{b.name}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{b.type}</span>
          <StatusPill s={b.status} />
        </div>
        <div className="font-mono text-[11px] text-fg-muted">
          <span className={breached ? "text-red" : approaching ? "text-amber" : "text-fg"}>{b.actualLabel}</span>
          <span className="text-fg-dim"> / </span>
          <span className="text-fg-muted">{b.threshold}</span>
        </div>
      </div>
      <div className="relative h-2 overflow-hidden rounded bg-surface-2">
        {/* projected */}
        <span
          className={`absolute left-0 top-0 block h-full ${breached ? "bg-red/40" : approaching ? "bg-amber/40" : "bg-fg-muted/30"}`}
          style={{ width: `${(projPct / total) * 100}%` }}
        />
        {/* actual */}
        <span
          className={`absolute left-0 top-0 block h-full ${breached ? "bg-red" : approaching ? "bg-amber" : "bg-fg-muted"}`}
          style={{ width: `${(actualPct / total) * 100}%` }}
        />
        {/* threshold marker */}
        <span
          className="absolute top-[-2px] block h-[calc(100%+4px)] w-px bg-fg"
          style={{ left: `${thresholdLeft}%` }}
        />
      </div>
      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>{b.scope}</span>
        <span>
          forecast{" "}
          <span className={b.forecastPct >= 100 ? "text-red" : b.forecastPct >= 80 ? "text-amber" : "text-fg-muted"}>
            {b.forecastPct}%
          </span>
          {" "}of threshold
        </span>
      </div>
    </div>
  );
}

const ALERTS = [
  { ts: "Apr 22 · 14:34 UTC", budget: "Egress total", channel: "slack", recipient: "#unkey-billing", status: "delivered", level: "100%" },
  { ts: "Apr 22 · 14:34 UTC", budget: "Egress total", channel: "email", recipient: "billing@chronark.com", status: "delivered", level: "100%" },
  { ts: "Apr 22 · 14:34 UTC", budget: "Egress total", channel: "webhook", recipient: "https://ops.chronark.com/budgets", status: "delivered", level: "100%" },
  { ts: "Apr 21 · 09:12 UTC", budget: "Total monthly spend", channel: "email", recipient: "billing@chronark.com", status: "delivered", level: "80%" },
  { ts: "Apr 21 · 09:12 UTC", budget: "Total monthly spend", channel: "slack", recipient: "#unkey-billing", status: "delivered", level: "80%" },
  { ts: "Apr 19 · 14:32 UTC", budget: "DB storage", channel: "pagerduty", recipient: "P-CHRONARK-DB", status: "failed", level: "100%" },
  { ts: "Apr 19 · 14:32 UTC", budget: "DB storage", channel: "email", recipient: "billing@chronark.com", status: "delivered", level: "100%" },
  { ts: "Apr 18 · 06:08 UTC", budget: "Verifications quota burn", channel: "email", recipient: "billing@chronark.com", status: "delivered", level: "70%" },
  { ts: "Apr 18 · 06:08 UTC", budget: "Verifications quota burn", channel: "slack", recipient: "#unkey-billing", status: "delivered", level: "70%" },
  { ts: "Apr 12 · 03:00 UTC", budget: "Total monthly spend", channel: "email", recipient: "billing@chronark.com", status: "delivered", level: "50%" },
];

function AlertLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Alert delivery log</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 10 budget alerts · 9 delivered, 1 failed</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
          Full log →
        </a>
      </div>
      <div className="grid grid-cols-[120px_1fr_70px_1fr_80px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>budget</span>
        <span>level</span>
        <span>channel · recipient</span>
        <span className="text-right">status</span>
      </div>
      {ALERTS.map((a, i) => {
        const tone = a.status === "delivered" ? "text-green" : "text-red";
        const channelStyle =
          a.channel === "slack"
            ? "text-fg"
            : a.channel === "pagerduty"
              ? "text-amber"
              : a.channel === "webhook"
                ? "text-cyan"
                : "text-fg-muted";
        return (
          <div
            key={i}
            className="grid grid-cols-[120px_1fr_70px_1fr_80px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2"
          >
            <span className="text-fg-dim">{a.ts}</span>
            <span className="truncate text-fg">{a.budget}</span>
            <span className="text-fg-muted">{a.level}</span>
            <span className="truncate">
              <span className={`mr-1.5 ${channelStyle}`}>{a.channel}</span>
              <span className="text-fg-dim">{a.recipient}</span>
            </span>
            <span className={`text-right uppercase tracking-wider ${tone}`}>{a.status}</span>
          </div>
        );
      })}
    </div>
  );
}

function NotificationRules() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-[14px] font-semibold tracking-tight">Notification rules</h3>
        <span className="font-mono text-[10px] text-fg-dim">applied to new budgets</span>
      </div>

      <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Trigger when</div>
      <div className="flex flex-col gap-2">
        {[
          { l: "50% reached", desc: "Heads-up — you're halfway through the budget.", on: true },
          { l: "80% reached", desc: "Warning threshold. Most teams use this for early action.", on: true },
          { l: "100% reached", desc: "Budget exceeded. Goes to ops/Slack.", on: true },
          { l: "Forecasted to exceed", desc: "Linear projection puts you over by end of period.", on: true },
          { l: "Anomaly detection", desc: "ML-based — fires on unusual deviation from rolling baseline.", on: false },
        ].map((r, i) => (
          <label
            key={i}
            className="flex items-start gap-3 rounded-md border border-line bg-surface-2 px-3 py-2.5 cursor-pointer hover:bg-canvas"
          >
            <span
              className={`mt-0.5 grid size-4 place-items-center rounded border ${r.on ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-dim"}`}
            >
              {r.on && (
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                </svg>
              )}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[12px] font-medium text-fg">{r.l}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{r.desc}</div>
            </div>
          </label>
        ))}
      </div>

      <div className="mb-3 mt-5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Notify</div>
      <div className="flex flex-col gap-3">
        <div>
          <div className="mb-1 text-[11px] text-fg-muted">Email recipients</div>
          <div className="flex flex-wrap gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-2">
            {["billing@chronark.com", "ops@chronark.com", "andreas@unkey.com"].map((e) => (
              <span
                key={e}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg"
              >
                {e}
                <button className="text-fg-dim hover:text-red">×</button>
              </span>
            ))}
            <input
              placeholder="add@email.com"
              className="min-w-[140px] flex-1 bg-transparent font-mono text-[10px] text-fg outline-none placeholder:text-fg-dim"
            />
          </div>
        </div>

        <div>
          <div className="mb-1 text-[11px] text-fg-muted">Slack channel</div>
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px]">
            <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">#</span>
            <input
              defaultValue="unkey-billing"
              className="w-full bg-transparent font-mono text-[11px] text-fg outline-none"
            />
            <span className="ml-2 rounded-full border border-green/30 bg-green/[0.07] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              connected
            </span>
          </div>
        </div>

        <div>
          <div className="mb-1 text-[11px] text-fg-muted">Webhook URL</div>
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px]">
            <input
              defaultValue="https://ops.chronark.com/webhooks/budget"
              className="w-full bg-transparent font-mono text-[10px] text-fg outline-none"
            />
            <button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted hover:bg-canvas">
              Test
            </button>
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
            <span>signing key: <span className="text-fg-muted">whsec_3xQv9Lp8nFx72…</span></span>
            <a href="#" className="hover:text-fg">Rotate</a>
          </div>
        </div>

        <div>
          <div className="mb-1 text-[11px] text-fg-muted">PagerDuty service</div>
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px]">
            <input
              defaultValue="P-CHRONARK-DB"
              className="w-full bg-transparent font-mono text-[11px] text-fg outline-none"
            />
            <span className="ml-2 font-mono text-[10px] text-fg-dim">routing key set</span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-3.5">
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <span className="size-1 rounded-full bg-fg-muted" />
          changes apply on save · last edit by chronark · 4d ago
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] font-medium hover:bg-surface-2">
            Reset
          </button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[11px] font-semibold text-canvas hover:bg-fg/90">
            Save defaults
          </button>
        </div>
      </div>
    </div>
  );
}

function SectionHead({
  title,
  sub,
  action,
}: {
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>
      </div>
      {action}
    </div>
  );
}
