import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/dashboard")({
  component: DashboardEditor,
});

function DashboardEditor() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Performance />
      <Traffic />
      <Operations />
      <LogTail />
      <Footer />
    </div>
  );
}

/* ─────────────────────────── header ─────────────────────────── */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
        <Link to="/v2/dashboards" className="hover:text-fg">
          Dashboards
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">API health overview</span>
        <span className="ml-2 rounded-full border border-line bg-surface px-2 py-px text-[10px] uppercase tracking-wider text-fg-muted">
          v14
        </span>
      </div>

      <div className="flex flex-col gap-3">
        <h1 className="text-[34px] font-semibold leading-[1.1] tracking-tight text-fg">
          API health overview
        </h1>
        <p className="max-w-2xl text-[16px] leading-relaxed text-fg-muted">
          Production traffic across four regions over the last 24 hours. Live, auto-refreshing every minute.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
        <ScopeChip label="env" value="production" />
        <ScopeChip label="api" value="production-api" />
        <ScopeChip label="region" value="all" />
        <span className="mx-1 hidden h-4 w-px bg-line lg:block" />
        <TimeRange />
        <span className="ml-auto inline-flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span className="size-1.5 rounded-full bg-cyan" />
          live · 4,213 events/s
        </span>
      </div>
    </header>
  );
}

function ScopeChip({ label, value }: { label: string; value: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px] hover:bg-surface-2">
      <span className="text-fg-muted">{label}=</span>
      <span className="text-fg">{value}</span>
    </button>
  );
}

function TimeRange() {
  const ranges = ["1h", "6h", "24h", "7d", "30d"];
  return (
    <div className="flex items-center gap-px overflow-hidden rounded-md border border-line bg-surface">
      {ranges.map((r) => (
        <button
          key={r}
          className={`px-2.5 py-1.5 font-mono text-[11px] ${
            r === "24h" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"
          }`}
        >
          {r}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────── hero ─────────────────────────── */

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Headline</Eyebrow>
      <div className="grid grid-cols-1 gap-10 rounded-2xl border border-line bg-surface px-8 py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-14 lg:px-10 lg:py-12">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Verifications · last 24h
          </span>
          <div className="mono-num text-[64px] font-semibold leading-none tracking-tighter text-fg">
            14.2<span className="ml-2 text-[24px] font-normal text-fg-muted tracking-tight">M</span>
          </div>
          <div className="flex items-center gap-3 text-[14px]">
            <span className="mono-num inline-flex items-center gap-1 rounded-full border border-green/30 bg-green/[0.07] px-2 py-0.5 text-green">
              ↑ 8.2%
            </span>
            <span className="text-fg-muted">vs previous 24h</span>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-fg-muted">
            All four regions trending up. No drops, peak of 5,142 rps at 14:20 UTC.
          </p>
        </div>

        <div className="flex flex-col justify-end gap-4">
          <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
            {[20, 60, 100, 140].map((y) => (
              <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />
            ))}
            {[
              [24, "5k"],
              [64, "3.75k"],
              [104, "2.5k"],
              [144, "1.25k"],
            ].map(([y, label]) => (
              <text
                key={String(y)}
                x="32"
                y={y as number}
                textAnchor="end"
                className="font-mono"
                fontSize="9"
                fill="var(--color-fg-dim)"
              >
                {label}
              </text>
            ))}
            {[
              [80, "00"],
              [200, "06"],
              [320, "12"],
              [440, "18"],
              [560, "24"],
            ].map(([x, label]) => (
              <text
                key={String(x)}
                x={x as number}
                y="172"
                textAnchor="middle"
                className="font-mono"
                fontSize="9"
                fill="var(--color-fg-dim)"
              >
                {label}
              </text>
            ))}
            <path
              d="M40,140 L80,138 L120,140 L160,136 L200,134 L240,132 L280,130 L320,128 L360,124 L400,122 L440,120 L480,118 L520,116 L560,114 L600,112"
              fill="none"
              stroke="var(--color-blue)"
              strokeWidth="1.4"
            />
            <path
              d="M40,118 L80,114 L120,116 L160,108 L200,104 L240,100 L280,96 L320,90 L360,86 L400,82 L440,78 L480,72 L520,68 L560,64 L600,60"
              fill="none"
              stroke="var(--color-fg-dim)"
              strokeWidth="1.4"
            />
            <path
              d="M40,90 L80,86 L120,82 L160,74 L200,68 L240,62 L280,56 L320,50 L360,46 L400,42 L440,38 L480,34 L520,30 L560,28 L600,24"
              fill="none"
              stroke="var(--color-fg-muted)"
              strokeWidth="1.4"
            />
            <path
              d="M40,68 L80,60 L120,54 L160,48 L200,40 L240,32 L280,28 L320,22 L360,18 L400,14 L440,12 L480,10 L520,8 L560,8 L600,6"
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.8"
            />
          </svg>
          <Legend
            items={[
              ["us-east-1", "var(--color-fg)"],
              ["eu-west-1", "var(--color-fg-muted)"],
              ["ap-south-1", "var(--color-fg-dim)"],
              ["sa-east-1", "var(--color-blue)"],
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────── performance ─────────────────────────── */

function Performance() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Performance</Eyebrow>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="p99 latency"
          value="87"
          unit="ms"
          delta="↓ 4ms vs 24h avg"
          deltaTone="green"
          context="All routes"
        />
        <BigStat
          label="Error rate"
          value="0.02"
          unit="%"
          delta="2,847 of 14M"
          deltaTone="muted"
          context="5xx · last 24h"
        />
        <BigStat
          label="Active keys"
          value="3,418"
          delta="+ 142 new this week"
          deltaTone="muted"
          context="Verified · last 7d"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Section title="Latency percentiles" subtitle="Lower is better">
          <svg className="h-[180px] w-full" viewBox="0 0 400 150" preserveAspectRatio="none">
            {[20, 60, 100, 130].map((y) => (
              <line key={y} x1="36" y1={y} x2="400" y2={y} stroke="var(--color-line)" />
            ))}
            {[
              [24, "100"],
              [64, "75"],
              [104, "50"],
              [134, "25"],
            ].map(([y, label]) => (
              <text
                key={String(y)}
                x="30"
                y={y as number}
                textAnchor="end"
                className="font-mono"
                fontSize="9"
                fill="var(--color-fg-dim)"
              >
                {label}
              </text>
            ))}
            <path
              d="M36,40 L80,42 L120,38 L160,40 L200,38 L240,42 L280,40 L320,38 L360,40 L400,38"
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.8"
            />
            <path
              d="M36,80 L80,82 L120,80 L160,82 L200,80 L240,82 L280,80 L320,78 L360,80 L400,80"
              fill="none"
              stroke="var(--color-fg-muted)"
              strokeWidth="1.4"
            />
            <path
              d="M36,120 L80,122 L120,118 L160,120 L200,122 L240,118 L280,120 L320,118 L360,120 L400,118"
              fill="none"
              stroke="var(--color-fg-dim)"
              strokeWidth="1.4"
            />
          </svg>
          <div className="mt-6 grid grid-cols-3 gap-6 border-t border-line pt-5">
            {[
              ["p50", "9 ms"],
              ["p95", "52 ms"],
              ["p99", "87 ms"],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{k}</span>
                <span className="mono-num text-[20px] font-semibold tracking-tight text-fg">{v}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Status code breakdown" subtitle="Last 24 hours">
          <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
            {[20, 60, 100, 140].map((y) => (
              <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />
            ))}
            <path
              d="M40,30 L80,28 L120,32 L160,28 L200,26 L240,30 L280,28 L320,32 L360,28 L400,30 L440,28 L480,32 L520,30 L560,28 L600,30 L600,160 L40,160 Z"
              fill="rgba(161,161,170,0.18)"
            />
            <path
              d="M40,30 L80,28 L120,32 L160,28 L200,26 L240,30 L280,28 L320,32 L360,28 L400,30 L440,28 L480,32 L520,30 L560,28 L600,30"
              fill="none"
              stroke="var(--color-fg-muted)"
              strokeWidth="1.4"
            />
            <path
              d="M40,148 L80,146 L120,148 L160,144 L200,146 L240,142 L280,144 L320,140 L360,142 L400,138 L440,140 L480,136 L520,138 L560,134 L600,132"
              fill="none"
              stroke="var(--color-amber)"
              strokeWidth="1.4"
            />
            <path
              d="M40,158 L80,158 L120,156 L160,158 L200,158 L240,156 L280,144 L320,158 L360,158 L400,158 L440,158 L480,158 L520,156 L560,158 L600,158"
              fill="none"
              stroke="var(--color-red)"
              strokeWidth="1.4"
            />
          </svg>
          <div className="mt-6 grid grid-cols-3 gap-6 border-t border-line pt-5">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">2xx</span>
              <span className="mono-num text-[20px] font-semibold text-fg">14.18 M</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">4xx</span>
              <span className="mono-num text-[20px] font-semibold text-amber">28.4 k</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">5xx</span>
              <span className="mono-num text-[20px] font-semibold text-red">2,847</span>
            </div>
          </div>
        </Section>
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  delta,
  deltaTone,
  context,
}: {
  label: string;
  value: string;
  unit?: string;
  delta: string;
  deltaTone: "green" | "muted" | "amber" | "red";
  context: string;
}) {
  const tone =
    deltaTone === "green"
      ? "text-green"
      : deltaTone === "amber"
        ? "text-amber"
        : deltaTone === "red"
          ? "text-red"
          : "text-fg-muted";
  return (
    <div className="flex flex-col gap-4 bg-surface px-7 py-8">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{context}</span>
      <div className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
        {value}
        {unit && (
          <span className="ml-1.5 text-[18px] font-normal text-fg-muted tracking-tight">{unit}</span>
        )}
      </div>
      <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
        <span className="text-[14px] text-fg">{label}</span>
        <span className={`mono-num text-[13px] ${tone}`}>{delta}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────── traffic ─────────────────────────── */

function Traffic() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Traffic</Eyebrow>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Section title="Top routes" subtitle="By share of requests">
          <div className="-mx-1">
            <div className="grid grid-cols-[1fr_72px_60px] gap-4 px-1 pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <span>Route</span>
              <span className="text-right">req/s</span>
              <span className="text-right">p99</span>
            </div>
            {(
              [
                ["GET /v1/keys.verify", 76, "3,201", "12ms"],
                ["POST /v1/keys", 22, "1,842", "47ms"],
                ["GET /v1/ratelimit", 19, "1,624", "8ms"],
                ["GET /v1/api.list", 11, "942", "18ms"],
                ["POST /v1/ratelimit/limit", 8, "681", "14ms"],
                ["GET /v1/analytics", 4, "324", "142ms", true],
              ] as Array<[string, number, string, string, boolean?]>
            ).map(([path, share, rps, p99, amber]) => (
              <div
                key={path}
                className="grid grid-cols-[1fr_72px_60px] items-center gap-4 border-t border-line px-1 py-4 text-[14px]"
              >
                <div className="flex min-w-0 flex-col gap-2">
                  <span className="truncate font-mono text-[13px] text-fg">{path}</span>
                  <span className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <span
                      className={`block h-full rounded-full ${amber ? "bg-amber" : "bg-fg-muted"}`}
                      style={{ width: `${share}%` }}
                    />
                  </span>
                </div>
                <span className={`mono-num text-right text-[14px] ${amber ? "text-amber" : "text-fg"}`}>
                  {rps}
                </span>
                <span
                  className={`mono-num text-right text-[13px] ${amber ? "text-amber" : "text-fg-muted"}`}
                >
                  {p99}
                </span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Top consumers" subtitle="By volume in the last 24 hours">
          <div className="-mx-1">
            <div className="grid grid-cols-[20px_1fr_90px_80px] gap-4 px-1 pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <span />
              <span>Customer</span>
              <span className="text-right">req · 24h</span>
              <span className="text-right">trend</span>
            </div>
            {(
              [
                [1, "fireworks-ai", "ws_fireworks_xa3", "2.13 M", "M0,12 L10,11 L20,10 L30,8 L40,7 L50,6 L60,5 L70,4 L80,3"],
                [2, "cal.com", "ws_calcom_92k", "1.84 M", "M0,10 L10,11 L20,9 L30,10 L40,8 L50,9 L60,7 L70,8 L80,6"],
                [3, "mintlify", "ws_mintlify_pl", "1.21 M", "M0,8 L10,9 L20,7 L30,9 L40,8 L50,7 L60,9 L70,8 L80,7"],
                [4, "midday", "ws_midday_q4n", "842 k", "M0,14 L10,12 L20,13 L30,11 L40,12 L50,10 L60,11 L70,9 L80,8"],
                [5, "dub", "ws_dub_sf2", "601 k", "M0,12 L10,12 L20,11 L30,12 L40,10 L50,11 L60,10 L70,11 L80,10"],
              ] as Array<[number, string, string, string, string]>
            ).map(([rank, name, sub, req, spark]) => (
              <div
                key={rank}
                className="grid grid-cols-[20px_1fr_90px_80px] items-center gap-4 border-t border-line px-1 py-4 text-[14px]"
              >
                <span className="mono-num text-[12px] text-fg-dim">#{rank}</span>
                <div className="min-w-0">
                  <div className="truncate text-[14px] font-medium text-fg">{name}</div>
                  <div className="truncate font-mono text-[11px] text-fg-muted">{sub}</div>
                </div>
                <span className="mono-num text-right text-[14px] text-fg">{req}</span>
                <svg className="h-6 w-full" viewBox="0 0 80 16">
                  <path d={spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
                </svg>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  );
}

/* ─────────────────────────── operations ─────────────────────────── */

function Operations() {
  const regions: Array<[string, string, string, string, boolean]> = [
    ["us-east-1", "iad1", "984", "38ms", false],
    ["eu-west-1", "lhr1", "612", "44ms", false],
    ["ap-south-1", "bom1", "412", "82ms", true],
    ["sa-east-1", "gru1", "176", "94ms", false],
  ];
  const alerts: Array<[string, string, string, string, string]> = [
    ["sa-east-1 cold start regression", "p99 cold-start crossed 300ms threshold", "warn", "amber", "12m ago"],
    ["fireworks-ai 4xx spike", "429 ratelimited 412 in last 5m", "warn", "amber", "47m ago"],
    ["postgres-replica-eu lag", "lag 4.2s · streaming OK", "info", "blue", "1h"],
    ["disk pressure · iad1-04", "disk usage 88% on cache pod", "ok", "muted", "3h"],
  ];
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Operations</Eyebrow>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <Section title="Region health" subtitle="4 of 4 healthy · avg 9ms">
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {regions.map(([name, code, rps, p99, amber]) => (
              <div key={name} className="flex flex-col gap-3 bg-surface px-5 py-5">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`size-1.5 rounded-full ${
                      amber ? "bg-amber" : "bg-green"
                    }`}
                  />
                  <span className="font-mono text-[13px] text-fg">{name}</span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                    {code}
                  </span>
                </div>
                <div className="flex items-baseline gap-5">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">rps</span>
                    <span className="mono-num text-[18px] font-semibold text-fg">{rps}</span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p99</span>
                    <span className={`mono-num text-[18px] font-semibold ${amber ? "text-amber" : "text-fg"}`}>
                      {p99}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Recent alerts"
          subtitle="2 active warnings"
          action={
            <Link to="/v2/alerts" className="font-mono text-[11px] text-fg-muted hover:text-fg">
              All alerts →
            </Link>
          }
        >
          <div className="-mx-1">
            {alerts.map(([title, sub, lvl, color, ago], i) => (
              <div
                key={i}
                className="flex items-start gap-4 border-t border-line px-1 py-4 first:border-t-0 first:pt-0"
              >
                <span
                  className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                    color === "amber"
                      ? "bg-amber"
                      : color === "red"
                        ? "bg-red"
                        : color === "blue"
                          ? "bg-blue"
                          : "bg-fg-muted"
                  }`}
                />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="truncate text-[14px] font-medium text-fg">{title}</div>
                  <div className="truncate font-mono text-[12px] text-fg-muted">{sub}</div>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    color === "amber"
                      ? "border-amber/30 bg-amber/[0.07] text-amber"
                      : color === "red"
                        ? "border-red/30 bg-red/[0.07] text-red"
                        : color === "blue"
                          ? "border-blue/30 bg-blue/[0.07] text-blue"
                          : "border-line bg-surface-2 text-fg-muted"
                  }`}
                >
                  {lvl}
                </span>
                <span className="mono-num shrink-0 text-right text-[12px] text-fg-dim">{ago}</span>
              </div>
            ))}
          </div>
        </Section>
      </div>
    </section>
  );
}

/* ─────────────────────────── log tail ─────────────────────────── */

function LogTail() {
  const rows: Array<[string, string, string, string, string, string, string, string]> = [
    ["10:42:18.421", "warn", "POST /v1/keys.verify", "k_2pLwSm…", "—", "iad1", "112ms", "429 · ratelimited"],
    ["10:42:18.388", "ok", "POST /v1/keys.verify", "k_3xQv9Lp…", "fireworks-ai", "iad1", "8ms", "200 · valid"],
    ["10:42:18.341", "ok", "POST /v1/keys.verify", "k_8nR2Tq…", "cal.com", "lhr1", "11ms", "200 · valid"],
    ["10:42:18.221", "err", "POST /v1/keys.verify", "k_1aBcDe…", "—", "gru1", "312ms", "503 · 5xx"],
    ["10:42:18.118", "warn", "POST /v1/keys.verify", "k_2pLwSm…", "—", "iad1", "9ms", "429 · ratelimited"],
    ["10:42:18.014", "ok", "POST /v1/keys.verify", "k_3xQv9Lp…", "fireworks-ai", "iad1", "9ms", "200 · valid"],
    ["10:42:17.991", "warn", "GET /v1/keys.verify", "k_old_test…", "—", "iad1", "4ms", "401 · expired"],
    ["10:42:17.872", "ok", "POST /v1/ratelimit/limit", "k_4mKfJa…", "midday", "iad1", "7ms", "200 · valid"],
  ];
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Live log tail</Eyebrow>
      <Section
        title="Latest verifications"
        subtitle="Tailing in real time"
        action={
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
              <span className="size-1.5 rounded-full bg-cyan" />
              tailing
            </span>
            <Link to="/v2/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">
              Open logs →
            </Link>
          </div>
        }
      >
        <div className="-mx-1">
          <div className="grid grid-cols-[120px_60px_1fr_140px_80px_120px] gap-4 px-1 pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            <span>Timestamp</span>
            <span>Level</span>
            <span>Route · key</span>
            <span>Identity</span>
            <span className="text-right">Latency</span>
            <span className="text-right">Result</span>
          </div>
          {rows.map(([ts, lvl, route, key, id, _region, lat, res], i) => {
            const lvlCls =
              lvl === "err" ? "text-red" : lvl === "warn" ? "text-amber" : "text-fg-muted";
            const dot = lvl === "err" ? "bg-red" : lvl === "warn" ? "bg-amber" : "bg-green";
            return (
              <div
                key={i}
                className="grid grid-cols-[120px_60px_1fr_140px_80px_120px] items-center gap-4 border-t border-line px-1 py-3 font-mono text-[12px]"
              >
                <span className="mono-num text-fg-dim">{ts}</span>
                <span className={`inline-flex items-center gap-1.5 text-[11px] ${lvlCls}`}>
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  {lvl}
                </span>
                <span className="truncate">
                  <span className="text-fg-muted">{route}</span>
                  <span className="ml-2 text-fg">{key}</span>
                </span>
                <span className="truncate text-fg-muted">{id}</span>
                <span className="mono-num text-right text-fg-muted">{lat}</span>
                <span className={`text-right ${lvlCls}`}>{res}</span>
              </div>
            );
          })}
        </div>
      </Section>
    </section>
  );
}

/* ─────────────────────────── footer ─────────────────────────── */

function Footer() {
  return (
    <footer className="flex flex-wrap items-center gap-4 border-t border-line pt-6 text-[13px] text-fg-muted">
      <span>Auto-saved 12s ago</span>
      <span className="text-fg-dim">·</span>
      <a href="#" className="hover:text-fg">
        View history
      </a>
      <span className="text-fg-dim">·</span>
      <span>12 widgets · 5 sections</span>
      <div className="ml-auto flex flex-wrap items-center gap-2">
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Export JSON
        </button>
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Save as new
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Save
        </button>
      </div>
    </footer>
  );
}

/* ─────────────────────────── primitives ─────────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{children}</span>
  );
}

function Section({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface px-6 py-6 lg:px-7 lg:py-7">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h2 className="text-[18px] font-semibold tracking-tight text-fg">{title}</h2>
          {subtitle && <p className="text-[13px] text-fg-muted">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}

function Legend({ items }: { items: Array<[string, string]> }) {
  return (
    <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-fg-muted">
      {items.map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-1.5">
          <span className="inline-block size-1.5 rounded-sm" style={{ background: color }} />
          {label}
        </span>
      ))}
    </div>
  );
}
