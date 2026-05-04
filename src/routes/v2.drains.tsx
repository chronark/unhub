import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/drains")({
  component: DrainsPage,
});

function DrainsPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <Destinations />
      <Payload />
      <Settings />
      <Failures />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter text-fg">
          Log drains
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Forward workspace logs to external sinks. Three drains active, fourteen million events
          forwarded in the last day.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/v2/audit"
          className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
        >
          Audit log
        </Link>
        <button className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Test endpoint
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:opacity-90">
          New drain
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* Lead — the failing drain */}
        <div className="lg:border-r lg:border-line lg:pr-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            Needs attention
          </div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-red">
              84,217
            </span>
            <span className="text-[14px] text-fg-muted">events queued</span>
          </div>
          <p className="mt-3 text-[14px] leading-relaxed text-fg">
            <span className="font-medium">Datadog production</span> is failing with
            <span className="text-amber"> 429 Too Many Requests</span>. Auto-retry is active,
            backlog growing for 11 minutes.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <button className="rounded-md border border-red/40 bg-red/[0.08] px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/[0.12]">
              Retry now
            </button>
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Pause drain
            </button>
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              View logs
            </button>
          </div>
        </div>

        {/* Supporting stat — throughput */}
        <div className="lg:border-r lg:border-line lg:pr-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            Forwarded · 24h
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">
              14.2
            </span>
            <span className="text-[16px] text-fg-muted">M events</span>
          </div>
          <div className="mt-3 text-[13px] text-green">+6% vs previous day</div>
          <svg className="mt-4 h-10 w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path
              d="M0,32 L20,30 L40,28 L60,30 L80,24 L100,26 L120,20 L140,16 L160,12 L180,8 L200,6"
              fill="none"
              stroke="var(--color-fg-dim)"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Supporting stat — delivery */}
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            Delivered
          </div>
          <div className="mt-4 flex items-baseline gap-2">
            <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">
              99.97
            </span>
            <span className="text-[16px] text-fg-muted">%</span>
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="mono-num text-fg">218ms</span> p99 latency
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-[12px] text-fg-muted">
            <span className="size-1.5 rounded-full bg-green" />
            2 healthy
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="size-1.5 rounded-full bg-fg-dim" />1 paused
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="size-1.5 rounded-full bg-red" />1 failing
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DESTINATIONS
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

function Destinations() {
  return (
    <section>
      <SectionHead eyebrow="Destinations" title="Four drains" hint="Ordered by throughput" />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {DRAINS.map((d, i) => (
          <DrainRow key={d.name} d={d} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function DrainRow({ d, first }: { d: Drain; first: boolean }) {
  const failing = d.status === "failing";
  const paused = d.status === "paused";
  return (
    <div
      className={`group grid grid-cols-1 items-center gap-6 px-6 py-6 hover:bg-surface-2 lg:grid-cols-[1.6fr_1fr_140px_140px_auto] ${
        first ? "" : "border-t border-line"
      }`}
    >
      {/* Left — name, type, endpoint, filter, events */}
      <div className="flex min-w-0 items-start gap-4">
        <DrainTypeIcon type={d.type} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5">
            <span className="text-[16px] font-medium text-fg">{d.name}</span>
            <StatusPill status={d.status} />
          </div>
          <div className="mt-1.5 truncate font-mono text-[12px] text-fg-muted">
            {maskEndpoint(d.endpoint)}
          </div>
          {d.reason && (
            <div
              className={`mt-2 text-[12px] ${failing ? "text-red" : "text-fg-muted"}`}
            >
              {d.reason}
            </div>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-fg-dim">
            <span className="font-mono uppercase tracking-wider">
              {d.events.join(" · ")}
            </span>
            <span>·</span>
            <span className="font-mono">
              {d.filter === "*" ? "all events" : d.filter}
            </span>
          </div>
        </div>
      </div>

      {/* Throughput */}
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Throughput
        </div>
        <div className="mt-2 flex h-7 items-end gap-px">
          {d.spark.map((h, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${
                failing ? "bg-red/40" : paused ? "bg-fg-dim/60" : "bg-fg-muted"
              }`}
              style={{ height: `${Math.max(4, h * 4)}%` }}
            />
          ))}
        </div>
        <div className="mt-2 flex items-baseline gap-1.5">
          <span
            className={`mono-num text-[14px] font-semibold ${
              failing ? "text-red" : paused ? "text-fg-dim" : "text-fg"
            }`}
          >
            {d.rps}
          </span>
          <span className="text-[11px] text-fg-muted">events/s</span>
        </div>
      </div>

      {/* Delivered */}
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Delivered
        </div>
        <div
          className={`mono-num mt-2 text-[18px] font-semibold ${
            failing ? "text-red" : paused ? "text-fg-dim" : "text-fg"
          }`}
        >
          {d.success}
        </div>
        <div className="mt-1 text-[11px] text-fg-muted">last {d.last}</div>
      </div>

      {/* Backlog */}
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          Queue
        </div>
        <div
          className={`mono-num mt-2 text-[18px] font-semibold ${
            d.backlog > 1000 ? "text-red" : d.backlog > 0 ? "text-amber" : "text-fg-muted"
          }`}
        >
          {d.backlog.toLocaleString()}
        </div>
        <div className="mt-1 text-[11px] text-fg-muted">
          {d.backlog > 1000 ? "back-pressure" : d.backlog > 0 ? "draining" : "no backlog"}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-1.5">
        {failing && (
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1.5 text-[11px] font-medium text-red hover:bg-red/[0.1]">
            Retry
          </button>
        )}
        {paused && (
          <button className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            Resume
          </button>
        )}
        {d.status === "delivering" && (
          <button className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            Pause
          </button>
        )}
        <button className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          Edit
        </button>
      </div>
    </div>
  );
}

function maskEndpoint(url: string) {
  if (url.length <= 64) return url;
  return url.slice(0, 44) + "…" + url.slice(-16);
}

function StatusPill({ status }: { status: DrainStatus }) {
  if (status === "delivering") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] text-green">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        Delivering
      </span>
    );
  }
  if (status === "failing") {
    return (
      <span className="inline-flex items-center gap-1.5 text-[11px] text-red">
        <span className="size-1.5 rounded-full bg-red" />
        Failing
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-fg-muted">
      <span className="size-1.5 rounded-full bg-fg-dim" />
      Paused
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
      className={`grid size-10 shrink-0 place-items-center rounded-md border border-line bg-surface-2 font-mono text-[11px] font-semibold ${color}`}
    >
      {type === "http" ? <svg {...c}><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm0 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1Zm0 2a5 5 0 0 1 5 5h-1a4 4 0 1 0-4 4v1a5 5 0 0 1 0-10Z" /></svg> : letter}
    </span>
  );
}

/* =========================================================================
   PAYLOAD
   ========================================================================= */

function Payload() {
  return (
    <section>
      <SectionHead
        eyebrow="Payload"
        title="What we send"
        hint="One NDJSON record per event, gzip-compressed"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Example record
            </span>
            <div className="flex items-center gap-1.5">
              <span className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                ndjson
              </span>
              <span className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                gzip
              </span>
            </div>
          </div>
          <pre className="overflow-x-auto bg-surface p-6 font-mono text-[12px] leading-[1.7] text-fg">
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
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
              Schema
            </span>
            <span className="text-[11px] text-fg-muted">v3 · stable</span>
          </div>
          <div className="px-5 py-2">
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
            ].map(([f, t], i, arr) => (
              <div
                key={f}
                className={`flex items-baseline justify-between gap-4 py-2.5 ${
                  i < arr.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <code className="font-mono text-[12px] text-fg">{f}</code>
                <span className="text-[11px] text-fg-muted">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SETTINGS
   ========================================================================= */

function Settings() {
  return (
    <section>
      <SectionHead
        eyebrow="Configuration"
        title="Defaults"
        hint="Per-drain overrides supported"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SettingCard label="Format">
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "JSON", desc: "pretty", on: false },
              { name: "NDJSON", desc: "one per line", on: true },
              { name: "Avro", desc: "schema'd", on: false },
              { name: "Parquet", desc: "columnar", on: false },
            ].map((f) => (
              <button
                key={f.name}
                className={`flex flex-col items-start rounded-md border px-3 py-2.5 text-left ${
                  f.on
                    ? "border-fg bg-surface-2 text-fg"
                    : "border-line bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
                }`}
              >
                <span className="text-[13px] font-semibold">{f.name}</span>
                <span className="mt-0.5 text-[11px] text-fg-dim">{f.desc}</span>
              </button>
            ))}
          </div>
        </SettingCard>

        <SettingCard label="Compression">
          <div className="grid grid-cols-3 gap-2">
            {[
              { name: "none", on: false },
              { name: "gzip", on: true },
              { name: "zstd", on: false },
            ].map((c) => (
              <button
                key={c.name}
                className={`rounded-md border px-3 py-2.5 text-center font-mono text-[12px] ${
                  c.on
                    ? "border-fg bg-fg text-canvas"
                    : "border-line bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
          <div className="mt-3 text-[11px] text-fg-muted">
            ~6.8x ratio observed · negotiated per destination
          </div>
        </SettingCard>

        <SettingCard label="Batching">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Field label="Batch size" value="500" unit="records" />
            <Field label="Max wait" value="5" unit="seconds" />
            <Field label="Max bytes" value="4" unit="MiB" />
            <Field label="Parallelism" value="8" unit="workers" />
          </div>
        </SettingCard>

        <SettingCard label="Retry policy">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4">
            <Field label="Max retries" value="8" unit="" />
            <Field label="Backoff" value="exp · 2s..5m" unit="" />
            <Field label="DLQ" value="s3://…/dlq/" unit="" />
            <Field label="Alert at" value=">1k" unit="backlog" />
          </div>
        </SettingCard>

        <SettingCard label="Authentication">
          <div>
            {[
              { drain: "S3 archive", method: "IAM Role", value: "arn:aws:iam::4218:role/UnkeyDrain", ok: true },
              { drain: "Datadog production", method: "API Key", value: "DD-API-KEY ··············4f2a", ok: true },
              { drain: "Snowflake warehouse", method: "Key-pair (RSA-4096)", value: "fp:SHA256:9k…", ok: true },
              { drain: "BigQuery analytics", method: "Service Account", value: "logs@unkey-prod.iam.gservice…", ok: false },
            ].map((a, i, arr) => (
              <div
                key={a.drain}
                className={`grid grid-cols-[1fr_auto] items-center gap-3 py-3 ${
                  i < arr.length - 1 ? "border-b border-line" : ""
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-[13px] text-fg">{a.drain}</div>
                  <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">
                    {a.method} · {a.value}
                  </div>
                </div>
                <span
                  className={`text-[11px] ${a.ok ? "text-green" : "text-amber"}`}
                >
                  {a.ok ? "Valid" : "Expiring soon"}
                </span>
              </div>
            ))}
          </div>
        </SettingCard>

        <SettingCard label="Privacy">
          <div className="space-y-3">
            {[
              { name: "Redact key plaintexts", on: true, desc: "always · cannot be disabled" },
              { name: "Hash IP addresses (HMAC-SHA256)", on: false, desc: "per-workspace salt" },
              { name: "Drop user-agent", on: false, desc: "compliance · minimize PII" },
              { name: "Encrypt at rest (CMK)", on: true, desc: "AWS KMS · alias/unkey-drains" },
            ].map((s) => (
              <label
                key={s.name}
                className="flex cursor-pointer items-start gap-3"
              >
                <input
                  type="checkbox"
                  defaultChecked={s.on}
                  className="mt-0.5 size-3.5 rounded border-line"
                />
                <span className="flex-1">
                  <span className="text-[13px] text-fg">{s.name}</span>
                  <span className="mt-0.5 block text-[11px] text-fg-muted">{s.desc}</span>
                </span>
              </label>
            ))}
          </div>
        </SettingCard>
      </div>
    </section>
  );
}

function SettingCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </div>
      {children}
    </div>
  );
}

function Field({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div>
      <div className="text-[11px] text-fg-muted">{label}</div>
      <div className="mono-num mt-1 text-[16px] font-semibold text-fg">
        {value}
        {unit && <span className="ml-1.5 text-[11px] font-normal text-fg-muted">{unit}</span>}
      </div>
    </div>
  );
}

/* =========================================================================
   FAILURES
   ========================================================================= */

function Failures() {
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
    <section>
      <SectionHead
        eyebrow="Recent failures"
        title="Last 24 hours"
        hint="Auto-retry with exponential backoff. Escalates to DLQ after 8 attempts."
        action={
          <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">
            Open in Logs →
          </Link>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[90px_1fr_60px_70px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted lg:grid-cols-[90px_1.2fr_60px_1fr_70px]">
          <span>Time</span>
          <span>Drain</span>
          <span>Code</span>
          <span className="hidden lg:inline">Message</span>
          <span className="text-right">Attempts</span>
        </div>
        {failures.map((f, i) => {
          const tone =
            f.code === "401" ? "text-red" : f.code === "429" ? "text-amber" : "text-fg-muted";
          return (
            <div
              key={i}
              className="grid grid-cols-[90px_1fr_60px_70px] items-center gap-4 border-t border-line px-6 py-4 text-[12px] hover:bg-surface-2 lg:grid-cols-[90px_1.2fr_60px_1fr_70px]"
            >
              <span className="mono-num font-mono text-fg-muted">{f.ts}</span>
              <span className="truncate text-fg">{f.drain}</span>
              <span className={`mono-num font-mono ${tone}`}>{f.code}</span>
              <span className="hidden truncate text-fg-muted lg:inline">{f.msg}</span>
              <span className="mono-num text-right font-mono text-fg">{f.attempts}/8</span>
            </div>
          );
        })}
        <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-2 px-6 py-4 text-[12px]">
          <span className="text-fg-muted">
            DLQ depth · <span className="mono-num font-semibold text-fg">412</span> events · oldest 14m
          </span>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Replay DLQ
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function SectionHead({
  eyebrow,
  title,
  hint,
  action,
}: {
  eyebrow: string;
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h2>
        {hint && <p className="mt-1.5 text-[13px] text-fg-muted">{hint}</p>}
      </div>
      {action}
    </div>
  );
}
