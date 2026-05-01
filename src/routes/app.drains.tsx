import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/drains")({
  component: DrainsPage,
});

function DrainsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <DrainsTable />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.1fr_1fr]">
        <ExamplePayload />
        <Configuration />
      </div>
      <DeliveryFooter />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Log drains</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">3</span>
          <span>drains</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">14.2M</span>
          <span>events forwarded /24h</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">99.97%</span>
          <span>delivered</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Audit
        </Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          Test endpoint
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas">
          + New drain
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    {
      lbl: "Active drains",
      v: "2",
      sub: "/4 · 1 paused · 1 failing",
      color: "amber" as const,
      spark: "M0,16 L20,16 L40,15 L60,15 L80,15",
    },
    {
      lbl: "Events forwarded · 24h",
      v: "14.2",
      unit: "M",
      sub: "↑ 6% vs prev",
      up: true,
      spark: "M0,22 L8,20 L16,18 L24,21 L32,16 L40,18 L48,14 L56,12 L64,10 L72,8 L80,6",
    },
    {
      lbl: "Delivery success",
      v: "99.97",
      unit: "%",
      sub: "p99 latency 218ms",
      spark: "M0,4 L20,4 L40,5 L60,4 L80,4",
    },
    {
      lbl: "Backlog",
      v: "84,217",
      sub: "events queued · datadog drain",
      color: "red" as const,
      spark: "M0,18 L10,17 L20,16 L30,14 L40,11 L50,8 L60,5 L70,3 L80,2",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div
          key={x.lbl}
          className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2"
        >
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && (
              <span className="ml-px text-[13px] font-normal tracking-tight text-fg-muted">
                {x.unit}
              </span>
            )}
          </span>
          <span
            className={`mono-num text-[11px] ${
              x.color === "red"
                ? "text-red"
                : x.color === "amber"
                ? "text-amber"
                : x.up
                ? "text-green"
                : "text-fg-muted"
            }`}
          >
            {x.sub}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "red"
                  ? "var(--color-red)"
                  : x.color === "amber"
                  ? "var(--color-amber)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   DRAINS TABLE
   ========================================================================= */

type DrainStatus = "delivering" | "paused" | "failing";
type DrainType = "s3" | "datadog" | "snowflake" | "bigquery" | "http" | "otlp";

type Drain = {
  name: string;
  type: DrainType;
  typeLabel: string;
  endpoint: string;
  events: ("verifications" | "audit" | "gateway" | "deployments")[];
  filter: string;
  rps: string;
  spark: number[];
  success: string;
  last: string;
  backlog: number;
  status: DrainStatus;
  reason?: string;
};

const DRAINS: Drain[] = [
  {
    name: "S3 archive",
    type: "s3",
    typeLabel: "S3",
    endpoint: "s3://unkey-logs-prod/year=2026/month=05/",
    events: ["verifications", "audit", "gateway"],
    filter: "*",
    rps: "164",
    spark: [12, 14, 13, 15, 14, 16, 15, 14, 13, 12, 14, 15, 14, 16, 17, 16, 15, 14, 13, 14, 16, 15, 17, 18],
    success: "100.00%",
    last: "now",
    backlog: 0,
    status: "delivering",
  },
  {
    name: "Datadog production",
    type: "datadog",
    typeLabel: "Datadog",
    endpoint: "https://http-intake.logs.datadoghq.com/api/v2/logs",
    events: ["verifications", "audit"],
    filter: "result != valid OR latency > 200ms",
    rps: "—",
    spark: [18, 17, 18, 16, 17, 14, 12, 8, 4, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    success: "82.41%",
    last: "11m ago",
    backlog: 84217,
    status: "failing",
    reason: "API quota exceeded · 429 Too Many Requests",
  },
  {
    name: "Snowflake warehouse",
    type: "snowflake",
    typeLabel: "Snowflake",
    endpoint: "snowpipe://unkey.us-east-1/UNKEY_DB.RAW.LOGS",
    events: ["verifications", "audit", "gateway", "deployments"],
    filter: "*",
    rps: "118",
    spark: [10, 11, 10, 12, 11, 13, 12, 11, 10, 9, 11, 12, 11, 13, 14, 13, 12, 11, 10, 11, 13, 12, 14, 15],
    success: "99.99%",
    last: "now",
    backlog: 12,
    status: "delivering",
  },
  {
    name: "BigQuery analytics",
    type: "bigquery",
    typeLabel: "BigQuery",
    endpoint: "bq://unkey-analytics.warehouse.events_2026",
    events: ["verifications", "gateway"],
    filter: "region != 'iad1'",
    rps: "—",
    spark: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4],
    success: "—",
    last: "paused 2d ago",
    backlog: 0,
    status: "paused",
    reason: "paused by chronark · cost review",
  },
];

function DrainsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Destinations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Forward workspace logs to external sinks · ordered by throughput
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span>
            <span className="mr-1 inline-block size-1.5 rounded-full bg-green" />
            delivering 2
          </span>
          <span>·</span>
          <span>
            <span className="mr-1 inline-block size-1.5 rounded-full bg-fg-muted" />
            paused 1
          </span>
          <span>·</span>
          <span className="text-red">
            <span className="mr-1 inline-block size-1.5 rounded-full bg-red" />
            failing 1
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line">
        {DRAINS.map((d) => (
          <DrainRow key={d.name} d={d} />
        ))}
      </div>
    </section>
  );
}

function DrainRow({ d }: { d: Drain }) {
  const failing = d.status === "failing";
  const paused = d.status === "paused";
  const tone = failing ? "red" : paused ? "muted" : "green";
  return (
    <div
      className={`group relative bg-surface px-5 py-4 hover:bg-surface-2 ${
        failing ? "ring-1 ring-inset ring-red/20" : ""
      }`}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr_120px_120px_90px]">
        {/* Left — name, type, endpoint */}
        <div className="flex min-w-0 items-start gap-3">
          <DrainTypeIcon type={d.type} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[13px] font-medium text-fg">{d.name}</span>
              <StatusPill status={d.status} />
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
              <span className="rounded-sm border border-line-strong bg-surface-2 px-1 py-px text-fg-muted">
                {d.typeLabel}
              </span>
              <span className="truncate">{maskEndpoint(d.endpoint)}</span>
            </div>
            {d.reason && (
              <div
                className={`mt-1.5 font-mono text-[10px] ${
                  failing ? "text-red" : "text-fg-muted"
                }`}
              >
                {failing ? "▲" : "⏸"} {d.reason}
              </div>
            )}
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {d.events.map((e) => (
                <span
                  key={e}
                  className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted"
                >
                  {e}
                </span>
              ))}
            </div>
            <div className="mt-2 truncate font-mono text-[10px] text-fg-dim">
              <span className="mr-1 text-fg-muted">filter:</span>
              {d.filter === "*" ? (
                <span className="text-fg-muted">* (all events)</span>
              ) : (
                <code className="text-fg">{d.filter}</code>
              )}
            </div>
          </div>
        </div>

        {/* Throughput sparkline */}
        <div className="flex flex-col justify-center">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            throughput · 24h
          </div>
          <div className="mt-1.5 flex h-7 items-end gap-px">
            {d.spark.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${
                  failing ? "bg-red/40" : paused ? "bg-fg-dim" : "bg-fg-muted"
                }`}
                style={{ height: `${Math.max(4, h * 4)}%` }}
              />
            ))}
          </div>
          <div className="mt-1 flex items-baseline gap-1.5">
            <span
              className={`mono-num text-sm font-semibold ${
                failing ? "text-red" : paused ? "text-fg-dim" : "text-fg"
              }`}
            >
              {d.rps}
            </span>
            <span className="font-mono text-[10px] text-fg-muted">events/s</span>
          </div>
        </div>

        {/* Success rate */}
        <div className="flex flex-col justify-center">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            delivered
          </div>
          <div
            className={`mono-num mt-1 text-sm font-semibold ${
              failing ? "text-red" : paused ? "text-fg-dim" : "text-fg"
            }`}
          >
            {d.success}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">last {d.last}</div>
        </div>

        {/* Backlog */}
        <div className="flex flex-col justify-center">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            retry queue
          </div>
          <div
            className={`mono-num mt-1 text-sm font-semibold ${
              d.backlog > 1000 ? "text-red" : d.backlog > 0 ? "text-amber" : "text-fg-muted"
            }`}
          >
            {d.backlog.toLocaleString()}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
            {d.backlog > 1000 ? "back-pressure" : d.backlog > 0 ? "draining" : "no backlog"}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-start justify-end gap-1">
          {failing && (
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-red hover:bg-red/10">
              retry
            </button>
          )}
          {paused && (
            <button className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
              resume
            </button>
          )}
          {d.status === "delivering" && (
            <button className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
              pause
            </button>
          )}
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
            edit
          </button>
        </div>
      </div>
    </div>
  );
}

function maskEndpoint(url: string) {
  if (url.length <= 56) return url;
  return url.slice(0, 38) + "…" + url.slice(-14);
}

function StatusPill({ status }: { status: DrainStatus }) {
  if (status === "delivering") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-green">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        delivering
      </span>
    );
  }
  if (status === "failing") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-red/40 bg-red/[0.08] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-red">
        <span className="size-1.5 rounded-full bg-red" />
        failing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
      <span className="size-1.5 rounded-full bg-fg-dim" />
      paused
    </span>
  );
}

function DrainTypeIcon({ type }: { type: DrainType }) {
  const c = { width: "16", height: "16", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  const map: Record<DrainType, { letter: string; color: string }> = {
    s3: { letter: "S3", color: "text-amber" },
    datadog: { letter: "DD", color: "text-purple" },
    snowflake: { letter: "SF", color: "text-cyan" },
    bigquery: { letter: "BQ", color: "text-blue" },
    http: { letter: "≡", color: "text-fg-muted" },
    otlp: { letter: "OT", color: "text-green" },
  };
  const { letter, color } = map[type];
  return (
    <span
      className={`grid size-9 shrink-0 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[10px] font-semibold ${color}`}
    >
      {type === "http" ? <svg {...c}><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm0 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 0 1 5 5h-1a4 4 0 1 0-4 4v1a5 5 0 0 1 0-10Z" /></svg> : letter}
    </span>
  );
}

/* =========================================================================
   EXAMPLE PAYLOAD
   ========================================================================= */

function ExamplePayload() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Example payload</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            One NDJSON record per event · gzip-compressed in flight
          </div>
        </div>
        <div className="flex gap-1">
          <span className="rounded border border-fg bg-fg px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-canvas">
            ndjson
          </span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
            gzip
          </span>
        </div>
      </div>
      <pre className="overflow-x-auto bg-surface-2 p-4 font-mono text-[11px] leading-relaxed text-fg">
{`{
  `}<span className="text-cyan">"timestamp"</span>{`: `}<span className="text-green">"2026-05-01T10:42:18.421Z"</span>{`,
  `}<span className="text-cyan">"event_type"</span>{`: `}<span className="text-green">"key.verified"</span>{`,
  `}<span className="text-cyan">"request_id"</span>{`: `}<span className="text-green">"req_01HSJ4kf"</span>{`,
  `}<span className="text-cyan">"trace_id"</span>{`: `}<span className="text-green">"1-67318b22-aa12cd34"</span>{`,
  `}<span className="text-cyan">"workspace_id"</span>{`: `}<span className="text-green">"ws_unkey_inc"</span>{`,
  `}<span className="text-cyan">"api_id"</span>{`: `}<span className="text-green">"api_4xKf2"</span>{`,
  `}<span className="text-cyan">"key_id"</span>{`: `}<span className="text-green">"k_3xQv9LpZ8nFx"</span>{`,
  `}<span className="text-cyan">"identity"</span>{`: {
    `}<span className="text-cyan">"id"</span>{`: `}<span className="text-green">"id_2x8Nm"</span>{`,
    `}<span className="text-cyan">"external_id"</span>{`: `}<span className="text-green">"fireworks-ai"</span>{`
  },
  `}<span className="text-cyan">"region"</span>{`: `}<span className="text-green">"iad1"</span>{`,
  `}<span className="text-cyan">"latency_ms"</span>{`: `}<span className="text-amber">8</span>{`,
  `}<span className="text-cyan">"result"</span>{`: `}<span className="text-green">"valid"</span>{`,
  `}<span className="text-cyan">"http"</span>{`: {
    `}<span className="text-cyan">"method"</span>{`: `}<span className="text-green">"POST"</span>{`,
    `}<span className="text-cyan">"path"</span>{`: `}<span className="text-green">"/v1/keys.verify"</span>{`,
    `}<span className="text-cyan">"status"</span>{`: `}<span className="text-amber">200</span>{`
  },
  `}<span className="text-cyan">"client"</span>{`: {
    `}<span className="text-cyan">"ip"</span>{`: `}<span className="text-green">"73.42.18.221"</span>{`,
    `}<span className="text-cyan">"user_agent"</span>{`: `}<span className="text-green">"unkey-go/0.4.2"</span>{`,
    `}<span className="text-cyan">"country"</span>{`: `}<span className="text-green">"US"</span>{`
  },
  `}<span className="text-cyan">"ratelimit"</span>{`: {
    `}<span className="text-cyan">"limit"</span>{`: `}<span className="text-amber">5000</span>{`,
    `}<span className="text-cyan">"remaining"</span>{`: `}<span className="text-amber">4814</span>{`,
    `}<span className="text-cyan">"reset"</span>{`: `}<span className="text-amber">1714564938</span>{`
  }
}`}
      </pre>

      <div className="border-t border-line px-5 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          Schema · v3 stable
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px]">
          {[
            ["timestamp", "string · RFC3339"],
            ["event_type", "enum (38 values)"],
            ["request_id", "string · ULID"],
            ["trace_id", "string · W3C"],
            ["workspace_id", "string"],
            ["api_id", "string · nullable"],
            ["key_id", "string · nullable"],
            ["identity", "object · nullable"],
            ["region", "string"],
            ["latency_ms", "int64"],
            ["result", "enum (valid|denied|expired|…)"],
            ["http", "object"],
            ["client", "object · ip,ua,country"],
            ["ratelimit", "object · nullable"],
          ].map(([f, t]) => (
            <div
              key={f}
              className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-b-0"
            >
              <code className="font-mono text-[11px] text-fg">{f}</code>
              <span className="text-[10px] text-fg-muted">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONFIGURATION
   ========================================================================= */

function Configuration() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Configuration</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Defaults for new drains · per-drain overrides supported</div>
      </div>

      <ConfigGroup label="Format">
        <div className="grid grid-cols-4 gap-1">
          {[
            { name: "JSON", desc: "pretty", on: false },
            { name: "NDJSON", desc: "one per line", on: true },
            { name: "Avro", desc: "schema'd", on: false },
            { name: "Parquet", desc: "columnar", on: false },
          ].map((f) => (
            <button
              key={f.name}
              className={`flex flex-col items-start rounded border px-2.5 py-1.5 text-left ${
                f.on
                  ? "border-fg bg-fg-muted/[0.08] text-fg"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              <span className="font-mono text-[11px] font-semibold">{f.name}</span>
              <span className="font-mono text-[9px] text-fg-dim">{f.desc}</span>
            </button>
          ))}
        </div>
      </ConfigGroup>

      <ConfigGroup label="Batching">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Batch size" value="500" unit="records" />
          <Field label="Max wait" value="5" unit="seconds" />
          <Field label="Max bytes" value="4" unit="MiB" />
          <Field label="Parallelism" value="8" unit="workers" />
        </div>
      </ConfigGroup>

      <ConfigGroup label="Compression">
        <div className="grid grid-cols-3 gap-1">
          {[
            { name: "none", on: false },
            { name: "gzip", on: true },
            { name: "zstd", on: false },
          ].map((c) => (
            <button
              key={c.name}
              className={`rounded border px-2 py-1 text-center font-mono text-[11px] ${
                c.on
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="mt-2 font-mono text-[10px] text-fg-dim">
          ~6.8× ratio on observed payloads · negotiated per destination
        </div>
      </ConfigGroup>

      <ConfigGroup label="Retry policy">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Max retries" value="8" unit="" />
          <Field label="Backoff" value="exp · 2s..5m" unit="" />
          <Field label="DLQ" value="s3://…/dlq/" unit="" />
          <Field label="Alert at" value=">1k" unit="backlog" />
        </div>
      </ConfigGroup>

      <ConfigGroup label="Authentication">
        <div className="space-y-2">
          {[
            { drain: "S3 archive", method: "IAM Role", value: "arn:aws:iam::4218:role/UnkeyDrain", ok: true },
            { drain: "Datadog production", method: "API Key", value: "DD-API-KEY ··············4f2a", ok: true },
            { drain: "Snowflake warehouse", method: "Key-pair (RSA-4096)", value: "fp:SHA256:9k…", ok: true },
            { drain: "BigQuery analytics", method: "Service Account", value: "logs@unkey-prod.iam.gservice…", ok: false },
          ].map((a) => (
            <div
              key={a.drain}
              className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-line py-1.5 last:border-b-0"
            >
              <div className="min-w-0">
                <div className="truncate text-[12px] text-fg">{a.drain}</div>
                <div className="truncate font-mono text-[10px] text-fg-dim">
                  <span className="text-fg-muted">{a.method}</span> · {a.value}
                </div>
              </div>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  a.ok ? "text-fg-muted" : "text-fg-dim"
                }`}
              >
                {a.ok ? "valid" : "expired soon"}
              </span>
            </div>
          ))}
        </div>
      </ConfigGroup>

      <ConfigGroup label="Privacy">
        <div className="space-y-1.5">
          {[
            { name: "Redact key plaintexts", on: true, desc: "always · cannot be disabled" },
            { name: "Hash IP addresses (HMAC-SHA256)", on: false, desc: "per-workspace salt" },
            { name: "Drop user-agent", on: false, desc: "compliance: minimize PII" },
            { name: "Encrypt at rest (CMK)", on: true, desc: "AWS KMS · alias/unkey-drains" },
          ].map((s) => (
            <label
              key={s.name}
              className="flex cursor-pointer items-start gap-2 py-0.5 text-[11px]"
            >
              <input
                type="checkbox"
                defaultChecked={s.on}
                className="mt-0.5 size-3 rounded border-line-strong"
              />
              <span className="flex-1">
                <span className="text-fg">{s.name}</span>
                <span className="ml-2 text-[10px] text-fg-dim">{s.desc}</span>
              </span>
            </label>
          ))}
        </div>
      </ConfigGroup>
    </section>
  );
}

function ConfigGroup({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line px-5 py-3.5 first:border-t-0">
      <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-0.5 mono-num text-[13px] font-semibold text-fg">
        {value}
        {unit && <span className="ml-1 font-mono text-[10px] font-normal text-fg-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* =========================================================================
   DELIVERY FOOTER — recent failures + tail
   ========================================================================= */

function DeliveryFooter() {
  const failures = [
    {
      ts: "10:31:18",
      drain: "Datadog production",
      code: "429",
      msg: "API quota exceeded · retry after 60s",
      attempts: 8,
    },
    {
      ts: "10:30:42",
      drain: "Datadog production",
      code: "429",
      msg: "API quota exceeded · retry after 60s",
      attempts: 6,
    },
    {
      ts: "10:30:11",
      drain: "Datadog production",
      code: "429",
      msg: "API quota exceeded · retry after 60s",
      attempts: 4,
    },
    {
      ts: "09:14:08",
      drain: "BigQuery analytics",
      code: "401",
      msg: "credentials rejected · service account expired",
      attempts: 3,
    },
    {
      ts: "08:42:18",
      drain: "Snowflake warehouse",
      code: "503",
      msg: "transient · backoff 2s · resolved",
      attempts: 1,
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent delivery failures</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Auto-retry with exponential backoff · escalates to DLQ after 8 attempts
          </div>
        </div>
        <Link to="/app/logs" className="text-[11px] text-fg-muted hover:text-fg">
          Open in Logs →
        </Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_60px_1fr_70px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>drain</span>
        <span>code</span>
        <span>message</span>
        <span className="text-right">attempts</span>
      </div>
      {failures.map((f, i) => {
        const tone =
          f.code === "401" ? "text-red" : f.code === "429" ? "text-amber" : "text-fg-muted";
        return (
          <div
            key={i}
            className="grid grid-cols-[80px_1fr_60px_1fr_70px] items-center gap-3 border-t border-line px-5 py-2 font-mono text-[11px] hover:bg-surface-2"
          >
            <span className="mono-num text-fg-dim">{f.ts}</span>
            <span className="truncate text-fg">{f.drain}</span>
            <span className={tone}>{f.code}</span>
            <span className="truncate text-fg-muted">{f.msg}</span>
            <span className="mono-num text-right text-fg">{f.attempts}/8</span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          DLQ depth · <strong className="text-fg">412</strong> events · oldest 14m
        </span>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
          replay DLQ
        </button>
      </div>
    </section>
  );
}
