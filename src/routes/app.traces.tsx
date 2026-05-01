import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/traces")({
  component: TracesExplorer,
});

function TracesExplorer() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr_400px]">
        <Facets />
        <TraceTable />
        <FlameGraph />
      </div>
      <TraceSummary />
    </>
  );
}

function Header() {
  return (
    <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Traces</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          Request traces across services
          <span className="mx-1.5 text-fg-dim">·</span>
          <strong className="font-medium text-fg">14 M traces</strong> last 24h
          <span className="mx-1.5 text-fg-dim">·</span>
          retention 7d
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Export</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↗ Share</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">+ New view</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const items: Array<{ lbl: string; v: string; unit?: string; delta: string; up?: boolean; color?: "amber" | "red" }> = [
    { lbl: "Traces · 24h", v: "14.0", unit: " M", delta: "↑ 8.1% vs prev 24h", up: true },
    { lbl: "p50 trace", v: "42", unit: "ms", delta: "↓ 3ms" },
    { lbl: "p95 trace", v: "184", unit: "ms", delta: "↑ 12ms", color: "amber" },
    { lbl: "p99 trace", v: "412", unit: "ms", delta: "↑ 47ms · investigate", color: "amber" },
    { lbl: "Error traces", v: "2,847", delta: "0.02% of all", color: "red" },
    { lbl: "Cross-service", v: "84%", delta: "≥ 2 services", up: true },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {items.map((k) => (
        <div key={k.lbl} className="flex min-h-[100px] flex-col gap-1.5 bg-surface px-4 py-3.5">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${k.color === "red" ? "text-red" : k.color === "amber" ? "text-amber" : ""}`}>
            {k.v}
            {k.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${k.up ? "text-green" : k.color === "red" ? "text-red" : k.color === "amber" ? "text-amber" : "text-fg-dim"}`}>{k.delta}</span>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">TraceQL</span>
        <code className="flex-1 font-mono text-[12px]">
          <span className="text-cyan">service</span><span className="text-fg-muted">=</span>
          <span className="text-green">{"{auth-api, billing-worker}"}</span>
          {" AND "}
          <span className="text-cyan">duration</span><span className="text-fg-muted">{">"}</span><span className="text-amber">100ms</span>
          {" AND "}
          <span className="text-cyan">status</span><span className="text-fg-muted">!=</span><span className="text-green">ok</span>
        </code>
        <span className="rounded-full border border-amber/30 bg-amber/[0.05] px-2 py-px font-mono text-[10px] text-amber">847 traces</span>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⌘S Save</button>
      </div>
      <div className="flex flex-wrap items-center gap-2 px-3 py-2 text-[11px]">
        <FilterPicker label="service" value="3 selected" />
        <FilterPicker label="status" value="error" />
        <FilterPicker label="duration" value="≥ 100ms" />
        <FilterPicker label="region" value="all" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">range</span>
        <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
          {["15m", "1h", "24h", "7d"].map((r) => (
            <button key={r} className={`px-2 py-1 font-mono text-[11px] ${r === "1h" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}>{r}</button>
          ))}
        </div>
        <div className="ml-auto flex h-7 items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" /></svg>
          <input placeholder="search by trace id..." className="w-[200px] bg-transparent font-mono text-[11px] text-fg placeholder:text-fg-dim outline-none" />
        </div>
      </div>
    </div>
  );
}

function FilterPicker({ label, value }: { label: string; value: string }) {
  return (
    <button className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] hover:bg-surface-2">
      <span className="text-fg-muted">{label}:</span>
      <span className="text-fg">{value}</span>
      <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
    </button>
  );
}

function Facets() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-3.5 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Facets</h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear</button>
      </div>

      <FacetGroup label="Service">
        {[
          ["auth-api", 4218, true],
          ["billing-worker", 1827, true],
          ["webhook-dispatcher", 884, true],
          ["postgres-query", 612, false],
          ["edge-router", 412, false],
          ["audit-emitter", 184, false],
        ].map(([n, c, on]) => <Facet key={n as string} name={n as string} count={c as number} on={on as boolean} />)}
      </FacetGroup>

      <FacetGroup label="Span name">
        {[
          ["POST /v1/keys.verify", 2841, false],
          ["db.query", 1842, false],
          ["redis.get", 1247, false],
          ["http.client", 884, false],
          ["jwt.verify", 412, false],
        ].map(([n, c, on]) => <Facet key={n as string} name={n as string} count={c as number} on={on as boolean} />)}
      </FacetGroup>

      <FacetGroup label="Status code">
        {[
          ["200", 38421, true],
          ["401", 412, false],
          ["404", 287, false],
          ["429", 184, false],
          ["503", 84, true],
        ].map(([n, c, on]) => <Facet key={n as string} name={n as string} count={c as number} on={on as boolean} />)}
      </FacetGroup>

      <FacetGroup label="Latency bucket">
        <div className="font-mono text-[10px] text-fg-muted">distribution · p50 8ms · p99 412ms</div>
        <div className="mt-2 flex h-2.5 items-end gap-px">
          {[3, 8, 14, 22, 28, 22, 18, 14, 10, 7, 4, 3, 2, 6].map((h, i) => (
            <span key={i} className={`flex-1 ${i === 13 ? "bg-amber" : "bg-fg-muted"}`} style={{ height: `${h * 4}%` }} />
          ))}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim"><span>0</span><span>500ms+</span></div>
      </FacetGroup>

      <FacetGroup label="Trace tag">
        {[
          ["customer:fireworks-ai", 287, false],
          ["customer:cal.com", 184, false],
          ["region:iad1", 1841, false],
          ["region:gru1", 487, false],
          ["env:production", 4187, true],
        ].map(([n, c, on]) => <Facet key={n as string} name={n as string} count={c as number} on={on as boolean} />)}
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-3.5 border-t border-line pt-2.5 first:border-t-0 first:pt-0">
      <div className="mb-1 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function Facet({ name, count, on }: { name: string; count: number; on: boolean }) {
  return (
    <label className="flex items-center gap-2 py-0.5 text-[11px] cursor-pointer">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className="flex-1 truncate font-mono text-[11px] text-fg">{name}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

const TRACES = [
  { id: "1a4f8c2d…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 4, spans: 12, dur: "8ms", durPct: 4, status: "ok" as const, ts: "10:42:18.421" },
  { id: "2b5e9d3a…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 3, spans: 9, dur: "12ms", durPct: 6, status: "ok" as const, ts: "10:42:18.388" },
  { id: "3c8f1e4b…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 4, spans: 14, dur: "247ms", durPct: 38, status: "err" as const, ts: "10:42:18.221", selected: true },
  { id: "4d2a6f1c…", root: "POST /v1/billing.charge", svc: "billing-worker", svcs: 5, spans: 18, dur: "1.8s", durPct: 92, status: "ok" as const, ts: "10:42:18.102" },
  { id: "5e7b3c8d…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 3, spans: 11, dur: "9ms", durPct: 4, status: "ok" as const, ts: "10:42:18.014" },
  { id: "6f9c4e2a…", root: "GET /v1/keys.verify", svc: "auth-api", svcs: 2, spans: 6, dur: "4ms", durPct: 2, status: "ok" as const, ts: "10:42:17.991" },
  { id: "7a1d8b5e…", root: "POST /v1/webhook.deliver", svc: "webhook-dispatcher", svcs: 4, spans: 16, dur: "247ms", durPct: 38, status: "err" as const, ts: "10:42:17.847" },
  { id: "8b3e7f1c…", root: "POST /v1/ratelimit/limit", svc: "auth-api", svcs: 2, spans: 7, dur: "11ms", durPct: 5, status: "ok" as const, ts: "10:42:17.782" },
  { id: "9c5f2a8d…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 4, spans: 13, dur: "240ms", durPct: 36, status: "warn" as const, ts: "10:42:17.621" },
  { id: "ad4b6e9c…", root: "GET /v1/api.list", svc: "auth-api", svcs: 3, spans: 10, dur: "18ms", durPct: 8, status: "ok" as const, ts: "10:42:17.512" },
  { id: "be7c1f3a…", root: "POST /v1/audit.emit", svc: "audit-emitter", svcs: 2, spans: 5, dur: "8ms", durPct: 4, status: "ok" as const, ts: "10:42:17.421" },
  { id: "cf2a8d5b…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 4, spans: 14, dur: "12ms", durPct: 6, status: "ok" as const, ts: "10:42:17.318" },
  { id: "d18e3f2c…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 4, spans: 15, dur: "412ms", durPct: 62, status: "warn" as const, ts: "10:42:17.184" },
  { id: "e2c9b7d1…", root: "POST /v1/identities.create", svc: "auth-api", svcs: 5, spans: 22, dur: "82ms", durPct: 20, status: "ok" as const, ts: "10:42:17.082" },
  { id: "f4d1a8c3…", root: "POST /v1/keys.verify", svc: "auth-api", svcs: 3, spans: 8, dur: "9ms", durPct: 4, status: "ok" as const, ts: "10:42:16.984" },
  { id: "07e3b1f5…", root: "POST /v1/jobs.process", svc: "billing-worker", svcs: 5, spans: 19, dur: "1.2s", durPct: 78, status: "ok" as const, ts: "10:42:16.847" },
];

function TraceTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[120px_1fr_120px_60px_50px_120px_60px_100px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>trace id</span>
        <span>operation</span>
        <span>entry</span>
        <span className="text-right">svcs</span>
        <span className="text-right">spans</span>
        <span>duration</span>
        <span className="text-right">status</span>
        <span className="text-right">when</span>
      </div>
      <div className="max-h-[680px] overflow-y-auto">
        {TRACES.map((t, i) => {
          const cls = t.status === "err" ? "text-red" : t.status === "warn" ? "text-amber" : "text-fg-muted";
          const dot = t.status === "err" ? "bg-red" : t.status === "warn" ? "bg-amber" : "bg-fg-muted";
          const rowCls = t.selected ? "bg-surface-2 ring-1 ring-fg/15" : "hover:bg-surface-2";
          return (
            <div key={i} className={`grid grid-cols-[120px_1fr_120px_60px_50px_120px_60px_100px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] ${rowCls}`}>
              <span className="truncate text-fg">{t.id}</span>
              <span className="truncate text-fg">{t.root}</span>
              <span className="truncate text-fg-muted">{t.svc}</span>
              <span className="mono-num text-right text-fg-muted">{t.svcs}</span>
              <span className="mono-num text-right text-fg-muted">{t.spans}</span>
              <span className="flex items-center gap-2">
                <span className="block h-1 flex-1 overflow-hidden rounded bg-canvas">
                  <span className={`block h-full rounded ${t.status === "err" ? "bg-red" : t.status === "warn" ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${t.durPct}%` }} />
                </span>
                <span className={`mono-num shrink-0 ${cls === "text-fg-muted" ? "text-fg" : cls}`}>{t.dur}</span>
              </span>
              <span className={`inline-flex items-center justify-end gap-1 text-[10px] ${cls}`}>
                <span className={`size-1 rounded-full ${dot}`} /> {t.status}
              </span>
              <span className="mono-num text-right text-fg-dim">{t.ts}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 16 / <strong className="text-fg">847</strong> traces · live · 1s tail</span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

const SPANS: Array<{ name: string; svc: string; offset: number; width: number; depth: number; dur: string; status?: "err"; selected?: boolean }> = [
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

function FlameGraph() {
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-red" />
          <span className="font-mono text-[12px] text-fg">trace 3c8f1e4b…</span>
          <span className="ml-auto rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] text-red">err · 503</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-muted">
          POST /v1/keys.verify · 247ms · 14 spans · 4 services
        </div>
      </div>

      {/* time axis */}
      <div className="flex border-b border-line bg-surface-2 px-3 py-1 font-mono text-[9px] text-fg-dim">
        {[0, 50, 100, 150, 200, 247].map((t, i) => (
          <span key={t} className={`flex-1 ${i === 5 ? "text-right" : ""}`}>{t}ms</span>
        ))}
      </div>

      <div className="space-y-px px-3 py-2.5">
        {SPANS.map((s, i) => {
          const color = SERVICE_COLORS[s.svc] || "var(--color-fg-muted)";
          const isErr = s.status === "err";
          return (
            <div key={i} className="relative h-[20px]" style={{ marginLeft: `${s.depth * 8}px` }}>
              <div
                className={`absolute inset-y-0 flex items-center overflow-hidden rounded-[2px] px-1.5 font-mono text-[10px] text-canvas ${s.selected ? "ring-1 ring-fg" : ""} ${isErr ? "ring-1 ring-red" : ""}`}
                style={{
                  left: `${s.offset}%`,
                  width: `${s.width}%`,
                  background: isErr ? "var(--color-red)" : color,
                  opacity: isErr ? 1 : 0.85,
                }}
              >
                <span className="truncate font-medium" style={{ color: isErr ? "var(--color-canvas)" : "var(--color-canvas)" }}>{s.name}</span>
                {s.width > 18 && <span className="ml-auto opacity-80">{s.dur}</span>}
              </div>
              {s.width <= 18 && (
                <span
                  className="absolute top-0 h-[20px] flex items-center pl-1 font-mono text-[10px] text-fg-muted"
                  style={{ left: `calc(${s.offset + s.width}% + 4px)` }}
                >
                  {s.dur}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* attributes panel */}
      <div className="border-t border-line bg-surface-2 px-4 py-3">
        <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="size-1 rounded-full bg-cyan" />
          attributes · db.query·keys
        </div>
        <div className="space-y-1 font-mono text-[10.5px]">
          {([
            ["service.name", "postgres-primary"],
            ["db.system", "postgresql"],
            ["db.statement", "SELECT * FROM keys WHERE k = $1"],
            ["db.rows_affected", "1"],
            ["http.status_code", "503", "err"],
            ["span.kind", "client"],
            ["pool.acquire_ms", "44"],
            ["region", "iad1"],
          ] as Array<[string, string, string?]>).map(([k, v, lvl]) => (
            <div key={k} className="grid grid-cols-[140px_1fr] gap-2 border-t border-line py-1 first:border-t-0">
              <span className="text-fg-muted">{k}</span>
              <span className={`break-all ${lvl === "err" ? "text-red" : "text-fg"}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function TraceSummary() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-6">
        {[
          ["Spans", "14"],
          ["Services", "4"],
          ["DB calls", "8"],
          ["Cache calls", "3"],
          ["Total duration", "247 ms"],
          ["Errors", "1", "red"],
        ].map(([k, v, color]) => (
          <div key={k} className="flex flex-col gap-1 bg-surface px-4 py-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</span>
            <span className={`mono-num text-[18px] font-semibold tracking-tight ${color === "red" ? "text-red" : "text-fg"}`}>{v}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-line bg-surface-2 px-4 py-3 text-[11px] text-fg-muted">
        <span className="size-2 rounded-full bg-red" />
        <span>1 error in <strong className="font-mono text-fg">stripe.api</strong> span · billing-worker · code 503 · 54ms</span>
        <Link to="/app/logs" className="ml-auto font-mono text-[11px] text-fg-muted hover:text-fg">View related logs →</Link>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Open trace →</a>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Compare to baseline →</a>
      </div>
    </section>
  );
}
