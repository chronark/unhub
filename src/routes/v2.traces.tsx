import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/traces")({
  component: TracesExplorer,
});

function TracesExplorer() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <HeadlineStats />
      <HeroTrace />
      <ExploreSection />
    </div>
  );
}

/* ───────────────────────────── header ───────────────────────────── */

function Header() {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6 pt-2">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Observability / Traces
        </div>
        <h1 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tight">
          Traces
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Follow a single request as it travels across services. 14 million traces in the last 24 hours, retained for 7 days.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
          Export
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
          Share
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New view
        </button>
      </div>
    </section>
  );
}

/* ─────────────────────── three large headline stats ─────────────────────── */

function HeadlineStats() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <StatCard
          label="Traces ingested"
          value="14.0"
          unit="M"
          delta="up 8.1% vs prev 24h"
          tone="up"
        />
        <StatCard
          label="p95 latency"
          value="184"
          unit="ms"
          delta="up 12ms — investigate"
          tone="amber"
        />
        <StatCard
          label="Error traces"
          value="2,847"
          delta="0.02% of all traffic"
          tone="red"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>p50 42ms <span className="text-fg-muted normal-case">down 3ms</span></span>
        <span>p99 412ms <span className="text-amber normal-case">up 47ms</span></span>
        <span>cross-service 84% <span className="text-fg-muted normal-case">≥ 2 services</span></span>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  unit,
  delta,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  delta: string;
  tone?: "up" | "amber" | "red";
}) {
  const valueColor =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  const deltaColor =
    tone === "up"
      ? "text-green"
      : tone === "amber"
        ? "text-amber"
        : tone === "red"
          ? "text-red"
          : "text-fg-dim";
  return (
    <div className="flex flex-col gap-3 bg-surface px-6 py-7">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </span>
      <span
        className={`mono-num text-[36px] font-semibold leading-none tracking-tight ${valueColor}`}
      >
        {value}
        {unit && (
          <span className="ml-1 text-[18px] font-normal text-fg-muted">{unit}</span>
        )}
      </span>
      <span className={`mono-num text-[12px] ${deltaColor}`}>{delta}</span>
    </div>
  );
}

/* ───────────────────────── hero — selected trace ───────────────────────── */

const SPANS: Array<{
  name: string;
  svc: string;
  offset: number;
  width: number;
  depth: number;
  dur: string;
  status?: "err";
  selected?: boolean;
}> = [
  { name: "POST /v1/keys.verify", svc: "edge", offset: 0, width: 100, depth: 0, dur: "247ms" },
  { name: "edge.accept", svc: "edge", offset: 0, width: 4, depth: 1, dur: "1ms" },
  { name: "auth.handler", svc: "auth-api", offset: 4, width: 92, depth: 1, dur: "227ms" },
  { name: "jwt.verify", svc: "auth-api", offset: 6, width: 5, depth: 2, dur: "12ms" },
  { name: "redis.get·key", svc: "redis", offset: 12, width: 3, depth: 2, dur: "2ms" },
  { name: "db.query·keys", svc: "postgres", offset: 16, width: 24, depth: 2, dur: "62ms", selected: true },
  { name: "pg.connection.acquire", svc: "postgres", offset: 16, width: 18, depth: 3, dur: "44ms" },
  { name: "pg.exec", svc: "postgres", offset: 35, width: 5, depth: 3, dur: "12ms" },
  { name: "ratelimit.check", svc: "ratelimit", offset: 41, width: 5, depth: 2, dur: "12ms" },
  { name: "policy.evaluate", svc: "auth-api", offset: 47, width: 8, depth: 2, dur: "20ms" },
  { name: "audit.emit", svc: "audit", offset: 56, width: 6, depth: 2, dur: "14ms" },
  { name: "billing.charge", svc: "billing-worker", offset: 63, width: 28, depth: 2, dur: "68ms" },
  { name: "stripe.api", svc: "billing-worker", offset: 65, width: 22, depth: 3, dur: "54ms", status: "err" },
  { name: "response.encode", svc: "auth-api", offset: 92, width: 4, depth: 1, dur: "8ms" },
];

const SERVICE_COLORS: Record<string, string> = {
  edge: "var(--color-fg-muted)",
  "auth-api": "var(--color-blue)",
  redis: "var(--color-purple)",
  postgres: "var(--color-cyan)",
  ratelimit: "var(--color-amber)",
  audit: "var(--color-fg-dim)",
  "billing-worker": "var(--color-green)",
};

function HeroTrace() {
  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow tone="red">Selected trace · error</Eyebrow>
          <h2 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight">
            POST /v1/keys.verify
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Trace <span className="font-mono text-fg">3c8f1e4b…</span> — 247 ms across 4 services and 14 spans. A 503 from Stripe is the dominant cost.
          </p>
        </div>
        <span className="rounded-full border border-red/30 bg-red/[0.05] px-2.5 py-1 font-mono text-[11px] text-red">
          err · 503
        </span>
      </div>

      {/* hero summary stats */}
      <div className="mt-6 grid grid-cols-2 gap-x-10 gap-y-5 sm:grid-cols-4">
        <SummaryStat label="Total duration" value="247" unit="ms" />
        <SummaryStat label="Spans" value="14" />
        <SummaryStat label="Services" value="4" />
        <SummaryStat label="Errors" value="1" tone="red" />
      </div>

      {/* flame graph + attributes */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-line bg-surface">
          {/* time axis */}
          <div className="flex border-b border-line px-5 pt-4 pb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            {[0, 50, 100, 150, 200, 247].map((t, i) => (
              <span key={t} className={`flex-1 ${i === 5 ? "text-right" : ""}`}>
                {t}ms
              </span>
            ))}
          </div>

          <div className="space-y-1 px-5 py-5">
            {SPANS.map((s, i) => {
              const color = SERVICE_COLORS[s.svc] || "var(--color-fg-muted)";
              const isErr = s.status === "err";
              return (
                <div
                  key={i}
                  className="relative h-[24px]"
                  style={{ marginLeft: `${s.depth * 10}px` }}
                >
                  <div
                    className={`absolute inset-y-0 flex items-center overflow-hidden rounded-[3px] px-2 font-mono text-[11px] ${
                      s.selected ? "ring-1 ring-fg" : ""
                    } ${isErr ? "ring-1 ring-red" : ""}`}
                    style={{
                      left: `${s.offset}%`,
                      width: `${s.width}%`,
                      background: isErr ? "var(--color-red)" : color,
                      opacity: isErr ? 1 : 0.85,
                    }}
                  >
                    <span className="truncate font-medium text-canvas">{s.name}</span>
                    {s.width > 18 && (
                      <span className="ml-auto text-canvas opacity-80">{s.dur}</span>
                    )}
                  </div>
                  {s.width <= 18 && (
                    <span
                      className="absolute top-0 flex h-[24px] items-center pl-2 font-mono text-[11px] text-fg-muted"
                      style={{ left: `calc(${s.offset + s.width}% + 4px)` }}
                    >
                      {s.dur}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* services legend */}
          <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-5 py-4 font-mono text-[11px] text-fg-muted">
            {Object.entries(SERVICE_COLORS).map(([svc, c]) => (
              <span key={svc} className="inline-flex items-center gap-2">
                <span className="size-2 rounded-sm" style={{ background: c }} />
                {svc}
              </span>
            ))}
          </div>
        </div>

        {/* attributes */}
        <aside className="rounded-2xl border border-line bg-surface">
          <div className="border-b border-line px-5 py-4">
            <Eyebrow tone="cyan">Span attributes</Eyebrow>
            <div className="mt-2 font-mono text-[13px] text-fg">db.query · keys</div>
            <div className="mt-1 font-mono text-[11px] text-fg-muted">
              postgres-primary · 62 ms
            </div>
          </div>
          <dl className="px-5 py-3 font-mono text-[12px]">
            {(
              [
                ["service.name", "postgres-primary"],
                ["db.system", "postgresql"],
                ["db.statement", "SELECT * FROM keys WHERE k = $1"],
                ["db.rows_affected", "1"],
                ["http.status_code", "503", "err"],
                ["span.kind", "client"],
                ["pool.acquire_ms", "44"],
                ["region", "iad1"],
              ] as Array<[string, string, string?]>
            ).map(([k, v, lvl]) => (
              <div
                key={k}
                className="grid grid-cols-[120px_1fr] items-start gap-3 border-t border-line py-2.5 first:border-t-0"
              >
                <dt className="text-fg-muted">{k}</dt>
                <dd className={`break-all ${lvl === "err" ? "text-red" : "text-fg"}`}>
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      {/* error blame + cross-links */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl border border-line bg-surface px-5 py-4 text-[13px]">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-red" />
          <span className="text-fg-muted">
            1 error in <span className="font-mono text-fg">stripe.api</span> ·
            billing-worker · code 503 · 54ms
          </span>
        </span>
        <Link
          to="/v2/logs"
          className="ml-auto font-mono text-[12px] text-fg-muted hover:text-fg"
        >
          View related logs →
        </Link>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          Open trace →
        </a>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          Compare to baseline →
        </a>
      </div>
    </section>
  );
}

function SummaryStat({
  label,
  value,
  unit,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "red";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div
        className={`mt-1.5 mono-num text-[28px] font-semibold leading-none tracking-tight ${
          tone === "red" ? "text-red" : "text-fg"
        }`}
      >
        {value}
        {unit && <span className="ml-1 text-[14px] font-normal text-fg-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* ─────────────────────── explore — query, facets, table ─────────────────────── */

function ExploreSection() {
  return (
    <section>
      <Eyebrow>Explore</Eyebrow>
      <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
        Filter and search across traces
      </h2>
      <p className="mt-2 max-w-2xl text-[14px] text-fg-muted">
        TraceQL on top, faceted filters on the side, results below.
      </p>

      <div className="mt-6 flex flex-col gap-6">
        <QueryBar />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
          <Facets />
          <TraceTable />
        </div>
      </div>
    </section>
  );
}

function QueryBar() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          TraceQL
        </span>
        <code className="flex-1 font-mono text-[13px] leading-relaxed">
          <span className="text-cyan">service</span>
          <span className="text-fg-muted">=</span>
          <span className="text-green">{"{auth-api, billing-worker}"}</span>{" "}
          AND <span className="text-cyan">duration</span>
          <span className="text-fg-muted">{">"}</span>
          <span className="text-amber">100ms</span> AND{" "}
          <span className="text-cyan">status</span>
          <span className="text-fg-muted">!=</span>
          <span className="text-green">ok</span>
        </code>
        <span className="rounded-full border border-amber/30 bg-amber/[0.05] px-2.5 py-1 font-mono text-[11px] text-amber">
          847 traces
        </span>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[12px] text-fg-muted hover:text-fg">
          ⌘S Save
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4 text-[12px]">
        <FilterPicker label="service" value="3 selected" />
        <FilterPicker label="status" value="error" />
        <FilterPicker label="duration" value="≥ 100ms" />
        <FilterPicker label="region" value="all" />
        <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          range
        </span>
        <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
          {["15m", "1h", "24h", "7d"].map((r) => (
            <button
              key={r}
              className={`px-2.5 py-1.5 font-mono text-[12px] ${
                r === "1h"
                  ? "bg-fg text-canvas"
                  : "text-fg-muted hover:bg-surface-2 hover:text-fg"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="ml-auto flex h-8 items-center gap-2 rounded-md border border-line-strong bg-surface px-3">
          <svg
            width="11"
            height="11"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="text-fg-dim"
          >
            <path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" />
          </svg>
          <input
            placeholder="search by trace id..."
            className="w-[220px] bg-transparent font-mono text-[12px] text-fg placeholder:text-fg-dim outline-none"
          />
        </div>
      </div>
    </div>
  );
}

function FilterPicker({ label, value }: { label: string; value: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[12px] hover:bg-surface-2">
      <span className="text-fg-muted">{label}:</span>
      <span className="text-fg">{value}</span>
      <svg
        width="9"
        height="9"
        viewBox="0 0 16 16"
        fill="currentColor"
        className="text-fg-dim"
      >
        <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
      </svg>
    </button>
  );
}

function Facets() {
  return (
    <aside className="flex flex-col gap-7">
      <FacetGroup label="Service">
        {[
          ["auth-api", 4218, true],
          ["billing-worker", 1827, true],
          ["webhook-dispatcher", 884, true],
          ["postgres-query", 612, false],
          ["edge-router", 412, false],
          ["audit-emitter", 184, false],
        ].map(([n, c, on]) => (
          <Facet
            key={n as string}
            name={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Span name">
        {[
          ["POST /v1/keys.verify", 2841, false],
          ["db.query", 1842, false],
          ["redis.get", 1247, false],
          ["http.client", 884, false],
          ["jwt.verify", 412, false],
        ].map(([n, c, on]) => (
          <Facet
            key={n as string}
            name={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Status code">
        {[
          ["200", 38421, true],
          ["401", 412, false],
          ["404", 287, false],
          ["429", 184, false],
          ["503", 84, true],
        ].map(([n, c, on]) => (
          <Facet
            key={n as string}
            name={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Latency">
        <div className="font-mono text-[11px] text-fg-muted">
          p50 8ms · p99 412ms
        </div>
        <div className="mt-3 flex h-3 items-end gap-px">
          {[3, 8, 14, 22, 28, 22, 18, 14, 10, 7, 4, 3, 2, 6].map((h, i) => (
            <span
              key={i}
              className={`flex-1 ${i === 13 ? "bg-amber" : "bg-fg-muted"}`}
              style={{ height: `${h * 4}%` }}
            />
          ))}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>0</span>
          <span>500ms+</span>
        </div>
      </FacetGroup>

      <FacetGroup label="Tag">
        {[
          ["customer:fireworks-ai", 287, false],
          ["customer:cal.com", 184, false],
          ["region:iad1", 1841, false],
          ["region:gru1", 487, false],
          ["env:production", 4187, true],
        ].map(([n, c, on]) => (
          <Facet
            key={n as string}
            name={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}

function Facet({
  name,
  count,
  on,
}: {
  name: string;
  count: number;
  on: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-0.5 text-[12px]">
      <input
        type="checkbox"
        defaultChecked={on}
        className="size-3 rounded border-line-strong"
      />
      <span className="flex-1 truncate font-mono text-fg">{name}</span>
      <span className="mono-num text-[11px] text-fg-dim">
        {count.toLocaleString()}
      </span>
    </label>
  );
}

const TRACES = [
  { id: "1a4f8c2d…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 12, dur: "8ms", durPct: 4, status: "ok" as const, ts: "10:42:18.421" },
  { id: "2b5e9d3a…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 9, dur: "12ms", durPct: 6, status: "ok" as const, ts: "10:42:18.388" },
  { id: "3c8f1e4b…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 14, dur: "247ms", durPct: 38, status: "err" as const, ts: "10:42:18.221", selected: true },
  { id: "4d2a6f1c…", root: "POST /v1/billing.charge", svc: "billing-worker", spans: 18, dur: "1.8s", durPct: 92, status: "ok" as const, ts: "10:42:18.102" },
  { id: "5e7b3c8d…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 11, dur: "9ms", durPct: 4, status: "ok" as const, ts: "10:42:18.014" },
  { id: "6f9c4e2a…", root: "GET /v1/keys.verify", svc: "auth-api", spans: 6, dur: "4ms", durPct: 2, status: "ok" as const, ts: "10:42:17.991" },
  { id: "7a1d8b5e…", root: "POST /v1/webhook.deliver", svc: "webhook-dispatcher", spans: 16, dur: "247ms", durPct: 38, status: "err" as const, ts: "10:42:17.847" },
  { id: "8b3e7f1c…", root: "POST /v1/ratelimit/limit", svc: "auth-api", spans: 7, dur: "11ms", durPct: 5, status: "ok" as const, ts: "10:42:17.782" },
  { id: "9c5f2a8d…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 13, dur: "240ms", durPct: 36, status: "warn" as const, ts: "10:42:17.621" },
  { id: "ad4b6e9c…", root: "GET /v1/api.list", svc: "auth-api", spans: 10, dur: "18ms", durPct: 8, status: "ok" as const, ts: "10:42:17.512" },
  { id: "be7c1f3a…", root: "POST /v1/audit.emit", svc: "audit-emitter", spans: 5, dur: "8ms", durPct: 4, status: "ok" as const, ts: "10:42:17.421" },
  { id: "cf2a8d5b…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 14, dur: "12ms", durPct: 6, status: "ok" as const, ts: "10:42:17.318" },
  { id: "d18e3f2c…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 15, dur: "412ms", durPct: 62, status: "warn" as const, ts: "10:42:17.184" },
  { id: "e2c9b7d1…", root: "POST /v1/identities.create", svc: "auth-api", spans: 22, dur: "82ms", durPct: 20, status: "ok" as const, ts: "10:42:17.082" },
  { id: "f4d1a8c3…", root: "POST /v1/keys.verify", svc: "auth-api", spans: 8, dur: "9ms", durPct: 4, status: "ok" as const, ts: "10:42:16.984" },
  { id: "07e3b1f5…", root: "POST /v1/jobs.process", svc: "billing-worker", spans: 19, dur: "1.2s", durPct: 78, status: "ok" as const, ts: "10:42:16.847" },
];

function TraceTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[140px_1fr_140px_140px_80px_110px] gap-4 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>trace id</span>
        <span>operation</span>
        <span>service</span>
        <span>duration</span>
        <span className="text-right">status</span>
        <span className="text-right">when</span>
      </div>
      <div className="max-h-[640px] overflow-y-auto">
        {TRACES.map((t, i) => {
          const cls =
            t.status === "err"
              ? "text-red"
              : t.status === "warn"
                ? "text-amber"
                : "text-fg-muted";
          const dot =
            t.status === "err"
              ? "bg-red"
              : t.status === "warn"
                ? "bg-amber"
                : "bg-green";
          const rowCls = t.selected
            ? "bg-surface-2"
            : "hover:bg-surface-2";
          return (
            <div
              key={i}
              className={`grid grid-cols-[140px_1fr_140px_140px_80px_110px] items-center gap-4 border-t border-line/60 px-5 py-3.5 font-mono text-[12px] ${rowCls}`}
            >
              <span className="truncate text-fg">{t.id}</span>
              <span className="truncate text-fg">{t.root}</span>
              <span className="truncate text-fg-muted">{t.svc}</span>
              <span className="flex items-center gap-2.5">
                <span className="block h-1 flex-1 overflow-hidden rounded bg-canvas">
                  <span
                    className={`block h-full rounded ${
                      t.status === "err"
                        ? "bg-red"
                        : t.status === "warn"
                          ? "bg-amber"
                          : "bg-fg-muted"
                    }`}
                    style={{ width: `${t.durPct}%` }}
                  />
                </span>
                <span className={`mono-num shrink-0 ${cls === "text-fg-muted" ? "text-fg" : cls}`}>
                  {t.dur}
                </span>
              </span>
              <span
                className={`inline-flex items-center justify-end gap-1.5 text-[11px] ${cls}`}
              >
                <span className={`size-1.5 rounded-full ${dot}`} /> {t.status}
              </span>
              <span className="mono-num text-right text-fg-dim">{t.ts}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[12px] text-fg-muted">
        <span>
          showing 16 of <strong className="text-fg">847</strong> traces · live · 1s tail
        </span>
        <span className="font-mono text-[11px] text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

/* ───────────────────────────── shared ───────────────────────────── */

function Eyebrow({
  children,
  tone,
}: {
  children: React.ReactNode;
  tone?: "red" | "cyan";
}) {
  const color =
    tone === "red"
      ? "text-red"
      : tone === "cyan"
        ? "text-cyan"
        : "text-fg-dim";
  return (
    <div
      className={`font-mono text-[11px] uppercase tracking-[0.14em] ${color}`}
    >
      {children}
    </div>
  );
}
