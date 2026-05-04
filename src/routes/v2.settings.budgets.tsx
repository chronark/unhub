import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/budgets")({
  component: BudgetsSettings,
});

function BudgetsSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-14">
      <Header />
      <Hero />
      <BudgetsSection />
      <TrackerSection />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <AlertLogSection />
        <RulesSection />
      </div>
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between gap-6">
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <Link to="/v2">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/v2/settings">Settings</Link>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.05] tracking-tighter">Budgets and alerts</h1>
        <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
          Set spend caps and quota thresholds. Get notified before bills surprise you.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Templates
        </a>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New budget
        </button>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      <div className="flex flex-col gap-3 bg-surface px-7 py-7 lg:col-span-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Month-to-date spend</span>
        <div className="flex items-baseline gap-3">
          <span className="mono-num text-[56px] font-semibold leading-none tracking-tighter text-fg">$483</span>
          <span className="mono-num text-[20px] font-normal leading-none tracking-tight text-fg-muted">.21</span>
          <span className="mono-num text-[14px] text-fg-dim">of $750 cap</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
          <span className="block h-full bg-amber" style={{ width: "64%" }} />
        </div>
        <div className="mt-1 flex items-center gap-2 text-[13px] text-fg-muted">
          <span className="text-amber">Forecast $612</span>
          <span className="text-fg-dim">·</span>
          <span>+12% vs cap, trending over before period end</span>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-6 bg-surface px-7 py-7">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Status</span>
          <div className="mt-3 flex flex-col gap-2.5 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-fg">
                <span className="size-1.5 rounded-full bg-red ring-3 ring-red/15" />
                Exceeded
              </span>
              <span className="mono-num text-fg-muted">2</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-fg">
                <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/15" />
                Approaching
              </span>
              <span className="mono-num text-fg-muted">2</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-fg">
                <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
                Within budget
              </span>
              <span className="mono-num text-fg-muted">2</span>
            </div>
          </div>
        </div>
        <div className="border-t border-line pt-3 text-[12px] text-fg-muted">
          <span className="mono-num text-fg">6</span> active budgets across cost and quota
        </div>
      </div>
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
    within: { c: "border-green/30 bg-green/[0.07] text-green", l: "within" },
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
    email: { l: "@", t: "email" },
    slack: { l: "#", t: "slack" },
    webhook: { l: "~", t: "webhook" },
    pagerduty: { l: "!", t: "pagerduty" },
  } as const;
  return (
    <div className="flex items-center gap-1">
      {channels.map((c) => (
        <span
          key={c}
          title={map[c].t}
          className="grid size-5 place-items-center rounded border border-line bg-surface-2 font-mono text-[10px] text-fg-muted"
        >
          {map[c].l}
        </span>
      ))}
    </div>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-6 max-w-2xl">
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</div>
      <h2 className="text-[24px] font-semibold leading-tight tracking-tighter">{title}</h2>
      {sub && <p className="mt-1.5 text-[14px] leading-relaxed text-fg-muted">{sub}</p>}
    </div>
  );
}

function BudgetsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Configured"
        title="Active budgets"
        sub="Cost caps and quota thresholds. Click a row to adjust thresholds and channels."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_120px_140px_120px_120px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Budget</span>
          <span className="text-right">Actual</span>
          <span className="text-right">Forecast</span>
          <span>Channels</span>
          <span className="text-right">Status</span>
        </div>

        {BUDGETS.map((b, i) => {
          const isExceeded = b.status === "exceeded";
          return (
            <div key={i} className="border-t border-line">
              <div
                className={`grid grid-cols-[1.6fr_120px_140px_120px_120px] items-center gap-4 px-6 py-4 text-[13px] hover:bg-surface-2 ${
                  isExceeded ? "bg-red/[0.02]" : ""
                }`}
              >
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-fg">{b.name}</div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
                    <span className="uppercase tracking-wider">{b.type}</span>
                    <span>·</span>
                    <span className="truncate">{b.scope}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`mono-num text-[15px] ${
                      b.status === "exceeded"
                        ? "text-red"
                        : b.status === "approaching"
                          ? "text-amber"
                          : "text-fg"
                    }`}
                  >
                    {b.actualLabel}
                  </div>
                  <div className="mono-num mt-0.5 text-[11px] text-fg-dim">of {b.threshold}</div>
                </div>
                <div className="text-right">
                  <div
                    className={`mono-num text-[13px] ${
                      b.forecastPct >= 100 ? "text-red" : b.forecastPct >= 80 ? "text-amber" : "text-fg-muted"
                    }`}
                  >
                    {b.forecastLabel}
                  </div>
                  <div className="mono-num mt-0.5 text-[11px] text-fg-dim">{b.rules}</div>
                </div>
                <ChannelIcons channels={b.channels} />
                <span className="text-right">
                  <StatusPill s={b.status} />
                </span>
              </div>

              {b.trigger && (
                <div className="border-t border-line bg-red/[0.03] px-6 py-3.5">
                  <div className="flex items-start gap-3">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-red" />
                    <div className="min-w-0 flex-1">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-red">What triggered it</div>
                      <div className="mt-1 text-[13px] leading-snug text-fg-muted">{b.trigger}</div>
                      <div className="mt-2 flex flex-wrap gap-3 font-mono text-[11px] text-fg-dim">
                        <a href="#" className="hover:text-fg">View metric</a>
                        <a href="#" className="hover:text-fg">Open incident</a>
                        <a href="#" className="hover:text-fg">Snooze 24h</a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <div className="flex items-center justify-between border-t border-line px-6 py-3.5 text-[12px] text-fg-muted">
          <span>6 budgets total</span>
          <a href="#" className="font-mono text-[11px] hover:text-fg">
            Add from template
          </a>
        </div>
      </div>
    </section>
  );
}

function TrackerSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Visual"
        title="Burn-down trackers"
        sub="Actual vs threshold vs projected end-of-period for each budget."
      />
      <div className="rounded-xl border border-line bg-surface px-7 py-7">
        <div className="flex flex-col gap-6">
          {BUDGETS.map((b, i) => (
            <Tracker key={i} b={b} />
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-3 rounded bg-fg-muted" />
            Actual
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-3 rounded bg-fg-muted/40" />
            Projected
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-px bg-fg-muted" />
            Threshold
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-3 w-px bg-red" />
            Breach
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
      <div className="mb-2 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="text-[14px] font-medium text-fg">{b.name}</span>
          <StatusPill s={b.status} />
        </div>
        <div className="font-mono text-[12px]">
          <span className={breached ? "text-red" : approaching ? "text-amber" : "text-fg"}>{b.actualLabel}</span>
          <span className="text-fg-dim"> / </span>
          <span className="text-fg-muted">{b.threshold}</span>
        </div>
      </div>
      <div className="relative h-2 overflow-hidden rounded bg-surface-2">
        <span
          className={`absolute left-0 top-0 block h-full ${breached ? "bg-red/40" : approaching ? "bg-amber/40" : "bg-fg-muted/30"}`}
          style={{ width: `${(projPct / total) * 100}%` }}
        />
        <span
          className={`absolute left-0 top-0 block h-full ${breached ? "bg-red" : approaching ? "bg-amber" : "bg-fg-muted"}`}
          style={{ width: `${(actualPct / total) * 100}%` }}
        />
        <span
          className="absolute top-[-2px] block h-[calc(100%+4px)] w-px bg-fg"
          style={{ left: `${thresholdLeft}%` }}
        />
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-dim">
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

function AlertLogSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Recent"
        title="Alert delivery"
        sub="Last 10 alerts. 9 delivered, 1 failed."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[140px_1fr_90px] gap-4 px-5 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Timestamp</span>
          <span>Budget · Channel</span>
          <span className="text-right">Status</span>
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
              className="grid grid-cols-[140px_1fr_90px] items-center gap-4 border-t border-line px-5 py-3.5 text-[12px] hover:bg-surface-2"
            >
              <span className="font-mono text-[11px] text-fg-dim">{a.ts}</span>
              <div className="min-w-0">
                <div className="truncate text-[13px] text-fg">
                  {a.budget} <span className="text-fg-dim">· {a.level}</span>
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px]">
                  <span className={`mr-1.5 uppercase tracking-wider ${channelStyle}`}>{a.channel}</span>
                  <span className="text-fg-dim">{a.recipient}</span>
                </div>
              </div>
              <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${tone}`}>{a.status}</span>
            </div>
          );
        })}
        <div className="border-t border-line px-5 py-3 text-right">
          <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            View full log
          </a>
        </div>
      </div>
    </section>
  );
}

function RulesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Defaults"
        title="Notification rules"
        sub="Applied to every new budget unless overridden."
      />
      <div className="flex flex-col gap-7 rounded-xl border border-line bg-surface px-6 py-6">
        <div>
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Trigger when</div>
          <div className="flex flex-col gap-1.5">
            {[
              { l: "50% reached", desc: "Heads-up — halfway through the budget.", on: true },
              { l: "80% reached", desc: "Warning threshold. Most teams use this for early action.", on: true },
              { l: "100% reached", desc: "Budget exceeded. Goes to ops/Slack.", on: true },
              { l: "Forecasted to exceed", desc: "Linear projection puts you over by end of period.", on: true },
              { l: "Anomaly detection", desc: "ML-based — fires on unusual deviation from baseline.", on: false },
            ].map((r, i) => (
              <label
                key={i}
                className="flex items-start gap-3 rounded-md px-2 py-2 cursor-pointer hover:bg-surface-2"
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
                  <div className="text-[13px] font-medium text-fg">{r.l}</div>
                  <div className="mt-0.5 text-[12px] leading-snug text-fg-muted">{r.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="border-t border-line pt-6">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Notify</div>
          <div className="flex flex-col gap-5">
            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg">Email recipients</div>
              <div className="flex flex-wrap gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-2">
                {["billing@chronark.com", "ops@chronark.com", "andreas@unkey.com"].map((e) => (
                  <span
                    key={e}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg"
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
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[12px] font-medium text-fg">Slack</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-green">connected</span>
              </div>
              <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2">
                <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">#</span>
                <input
                  defaultValue="unkey-billing"
                  className="w-full bg-transparent font-mono text-[11px] text-fg outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg">Webhook</div>
              <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2">
                <input
                  defaultValue="https://ops.chronark.com/webhooks/budget"
                  className="w-full bg-transparent font-mono text-[10px] text-fg outline-none"
                />
                <button className="ml-2 rounded border border-line bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted hover:bg-canvas">
                  Test
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
                <span>signing key: <span className="text-fg-muted">whsec_3xQv9Lp8nFx72…</span></span>
                <a href="#" className="hover:text-fg">Rotate</a>
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[12px] font-medium text-fg">PagerDuty</div>
              <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2">
                <input
                  defaultValue="P-CHRONARK-DB"
                  className="w-full bg-transparent font-mono text-[11px] text-fg outline-none"
                />
                <span className="ml-2 font-mono text-[10px] text-fg-dim">routing key set</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line pt-4">
          <span className="font-mono text-[11px] text-fg-dim">Last edit by chronark · 4d ago</span>
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Reset
            </button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
              Save defaults
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
