import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/streams")({
  component: StreamsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
};

function StreamsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <StreamsTable />
      <SelectedStream />
      <CrossClusterReplication />
      <LiveRecords />
      <Connectors />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Streams</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Streams</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          Ordered, partitioned, replayable event streams ·{" "}
          <strong className="text-fg">12</strong> streams ·{" "}
          <strong className="text-amber">4 consumers lagging</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Brokers</button>
        <Link to="/app/datasets" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 Schemas</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New stream</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Streams", v: "12", delta: "9 active · 3 paused", spark: "M0,15 L20,15 L40,14 L60,14 L80,13" },
    { lbl: "Total partitions", v: "284", delta: "32 stream avg · 64 max", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "In · /sec", v: "412k", delta: "↑ 8% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,9 L80,7" },
    { lbl: "Out · /sec", v: "412k", delta: "fanout factor 1.3×", spark: "M0,18 L20,15 L40,13 L60,10 L80,8" },
    { lbl: "Bytes · 24h", v: "84", unit: "GB", delta: "↑ 11% vs prev", spark: "M0,17 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Consumer groups", v: "28", delta: "across 12 streams", spark: "M0,14 L20,14 L40,13 L60,13 L80,12" },
    { lbl: "Lagging", v: "4", delta: "1 critical · 3 minor", color: "amber" as const, spark: "M0,18 L20,17 L40,14 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-3.5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[20px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[11px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[10.5px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-2 h-6 w-12" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "12", true], ["High traffic", "3"], ["Lagging", "4"], ["Compacted", "2"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search streams, consumer-group, partition or offset
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
        <option>Any retention</option>
        <option>7 days</option>
        <option>14 days</option>
        <option>30 days</option>
        <option>Forever (compacted)</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Cluster: prod</a>
    </div>
  );
}

/* =========================================================================
   STREAMS TABLE
   ========================================================================= */

type Stream = {
  name: string;
  partitions: number;
  rateIn: string;
  retention: "7d" | "14d" | "30d" | "forever";
  groups: number;
  bytes: string;
  status: "ok" | "lag" | "paused";
  selected?: boolean;
  spark: string;
  desc: string;
};

const STREAMS: Stream[] = [
  { name: "verifications", partitions: 32, rateIn: "412k", retention: "7d", groups: 8, bytes: "42 GB", status: "lag", spark: "M0,9 L20,8 L40,7 L60,6 L80,5", desc: "Every API key verification — the firehose", selected: true },
  { name: "audit-events", partitions: 16, rateIn: "8.4k", retention: "forever", groups: 5, bytes: "12 GB", status: "ok", spark: "M0,12 L20,12 L40,11 L60,11 L80,10", desc: "Append-only · log-compacted off · 7y retention" },
  { name: "customer-clickstream", partitions: 64, rateIn: "184k", retention: "30d", groups: 4, bytes: "18 GB", status: "ok", spark: "M0,11 L20,10 L40,11 L60,10 L80,9", desc: "Marketing site + dashboard interactions" },
  { name: "errors-firehose", partitions: 32, rateIn: "1.2k", retention: "30d", groups: 3, bytes: "4 GB", status: "ok", spark: "M0,15 L20,14 L40,14 L60,13 L80,13", desc: "All workspace errors · drained to Sentry + ClickHouse" },
  { name: "policy-decisions", partitions: 16, rateIn: "12k", retention: "14d", groups: 2, bytes: "1.4 GB", status: "ok", spark: "M0,13 L20,13 L40,12 L60,12 L80,12", desc: "Authz / RBAC decision audit" },
  { name: "ratelimit-decisions", partitions: 32, rateIn: "84k", retention: "7d", groups: 3, bytes: "6 GB", status: "lag", spark: "M0,10 L20,9 L40,9 L60,8 L80,7", desc: "Token-bucket allow / deny outcomes" },
  { name: "deploy-events", partitions: 16, rateIn: "0.4", retention: "forever", groups: 2, bytes: "184 MB", status: "ok", spark: "M0,16 L20,16 L40,15 L60,16 L80,15", desc: "Build + deploy lifecycle · log-compacted by deploy-id" },
  { name: "webhook-deliveries", partitions: 16, rateIn: "2.1k", retention: "14d", groups: 2, bytes: "2 GB", status: "ok", spark: "M0,14 L20,13 L40,13 L60,13 L80,12", desc: "Per-attempt delivery records · feeds /app/webhooks" },
  { name: "ai-inference-traces", partitions: 32, rateIn: "412", retention: "30d", groups: 1, bytes: "12 GB", status: "lag", spark: "M0,12 L20,11 L40,10 L60,11 L80,10", desc: "Prompt + response + tokens for every gateway call" },
  { name: "usage-meter-emit", partitions: 16, rateIn: "8.4k", retention: "forever", groups: 3, bytes: "1.8 GB", status: "ok", spark: "M0,12 L20,12 L40,11 L60,11 L80,11", desc: "Metered billing dimensions · log-compacted by customer-id" },
];

function StreamsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Streams</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 12 · click to inspect</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>cluster</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-fg-muted">prod-us-east-1</span>
          <span className="size-1 rounded-full bg-green" />
          <span className="text-green">3 brokers · ISR 9/9</span>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_90px_80px_70px_80px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>stream · purpose</span>
        <span className="text-right">parts</span>
        <span className="text-right">in /sec</span>
        <span>retention</span>
        <span className="text-right">groups</span>
        <span className="text-right">bytes</span>
        <span className="text-right">status</span>
      </div>
      {STREAMS.map((s) => <StreamRow key={s.name} s={s} />)}
    </section>
  );
}

function StreamRow({ s }: { s: Stream }) {
  const tone =
    s.status === "lag" ? "text-amber" :
    s.status === "paused" ? "text-fg-dim" :
    "text-green";
  const dot =
    s.status === "lag" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" :
    s.status === "paused" ? "bg-fg-dim" :
    "bg-green ring-3 ring-green/15";
  const cls = s.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[1fr_70px_90px_80px_70px_80px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] ${cls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
          <span className="truncate font-mono text-[12px] font-medium text-fg">{s.name}</span>
          {s.selected && (
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">selected</span>
          )}
        </div>
        <div className="mt-0.5 truncate text-[11px] text-fg-muted">{s.desc}</div>
      </div>
      <span className="mono-num text-right text-[11px] text-fg">{s.partitions}</span>
      <span className="mono-num text-right text-[11px] text-fg">{s.rateIn}</span>
      <span className="font-mono text-[11px] text-fg-muted">{s.retention}</span>
      <span className="mono-num text-right text-[11px] text-fg">{s.groups}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{s.bytes}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}>
        {s.status === "lag" ? "lag" : s.status === "paused" ? "paused" : "healthy"}
      </span>
    </div>
  );
}

/* =========================================================================
   SELECTED STREAM: verifications
   ========================================================================= */

function SelectedStream() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" />
          <h3 className="font-mono text-[14px] font-medium">verifications</h3>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">32 partitions · 3-replica</span>
          <span className="font-mono text-[11px] text-fg-muted">412k records/s · 42 GB · retention 7d</span>
          <Link to="/app/datasets" className="font-mono text-[11px] text-fg-muted hover:text-fg">schema ↗</Link>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Replay</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Snapshot</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">⚙ Rebalance</button>
        </div>
      </div>

      <PartitionHeatmap />
      <ConsumerGroups />
      <Producers />

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
        <SchemaCard />
        <ReplayWizard />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr]">
        <Compaction />
        <TieredStorage />
      </div>

      <EndToEndLatency />
    </section>
  );
}

/* =========================================================================
   PARTITION HEATMAP
   ========================================================================= */

type Part = {
  id: number;
  offset: number;
  rate: number;
  leader: number;
  replicas: 3;
  underReplicated?: boolean;
  spark: string;
};

const PARTS: Part[] = Array.from({ length: 32 }).map((_, i) => {
  const rate = [
    18412, 14218, 12842, 9842, 14442, 11218, 10412, 14412,
    13218, 12842, 11842, 10218, 14442, 13842, 12442, 11218,
    14218, 13412, 12018, 11218, 14442, 12842, 11842, 10412,
    13218, 12842, 11018, 9842, 14442, 12842, 11218, 9412,
  ][i];
  const leader = [1, 2, 3][i % 3];
  return {
    id: i,
    offset: 412_184_000 + i * 1_842 + i * 84,
    rate,
    leader,
    replicas: 3 as const,
    underReplicated: i === 17,
    spark: `M0,${10 + ((i * 7) % 4)} L10,${8 + ((i * 5) % 4)} L20,${9 + ((i * 11) % 3)} L30,${7 + ((i * 3) % 4)} L40,${8 + ((i * 13) % 3)}`,
  };
});

function PartitionHeatmap() {
  const max = Math.max(...PARTS.map((p) => p.rate));
  return (
    <div className="border-b border-line p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">partitions · 32 (4×8) · keyed by identity-id</span>
        <span className="flex items-center gap-3 font-mono text-[10px] text-fg-dim">
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan" />high</span>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan/40" />medium</span>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan/15" />low</span>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-amber" />under-replicated</span>
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2 lg:grid-cols-8">
        {PARTS.map((p) => {
          const intensity = p.rate / max; // 0..1
          const bg = p.underReplicated
            ? "bg-amber/[0.10] ring-1 ring-amber/40"
            : intensity > 0.85
            ? "bg-cyan/[0.16] ring-1 ring-cyan/40"
            : intensity > 0.65
            ? "bg-cyan/[0.10] ring-1 ring-cyan/25"
            : "bg-cyan/[0.04] ring-1 ring-cyan/15";
          return (
            <div key={p.id} className={`rounded-md ${bg} px-2 py-2`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-fg-muted">p{p.id}</span>
                <span className={`font-mono text-[9px] ${p.underReplicated ? "text-amber" : "text-fg-dim"}`}>
                  L{p.leader}·R{p.replicas}{p.underReplicated && " ⚠"}
                </span>
              </div>
              <div className="mono-num mt-0.5 text-[12px] font-semibold text-fg">{(p.rate / 1000).toFixed(1)}k</div>
              <div className="mt-0.5 flex items-center justify-between font-mono text-[9px] text-fg-dim">
                <span className="truncate">@{p.offset.toString().slice(-6)}</span>
                <svg className="h-2.5 w-7" viewBox="0 0 40 14" preserveAspectRatio="none">
                  <path d={p.spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1" opacity="0.7" />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   CONSUMER GROUPS
   ========================================================================= */

type Group = {
  name: string;
  consumers: number;
  parts: string;
  lag: number;
  lagTime: string;
  offset: number;
  status: "ok" | "lag" | "lagcrit";
};

const GROUPS: Group[] = [
  { name: "billing-meter-aggregator", consumers: 8, parts: "0-31", lag: 0, lagTime: "0ms", offset: 412_241_842, status: "ok" },
  { name: "ratelimit-evaluator", consumers: 16, parts: "0-31", lag: 0, lagTime: "0ms", offset: 412_241_842, status: "ok" },
  { name: "audit-archive-replicator", consumers: 4, parts: "0-31", lag: 412_184, lagTime: "47s", offset: 411_829_658, status: "lag" },
  { name: "ai-trainer-replicator", consumers: 2, parts: "0-15", lag: 8_184_412, lagTime: "4h 12m", offset: 404_057_430, status: "lagcrit" },
  { name: "fraud-detector", consumers: 4, parts: "0-31", lag: 184, lagTime: "112ms", offset: 412_241_658, status: "ok" },
  { name: "customer-success-realtime", consumers: 2, parts: "0-15", lag: 14_412, lagTime: "8s", offset: 412_227_430, status: "lag" },
  { name: "policy-decision-mirror", consumers: 4, parts: "16-31", lag: 412, lagTime: "184ms", offset: 412_241_430, status: "ok" },
  { name: "snowflake-sink", consumers: 2, parts: "0-31", lag: 8_412, lagTime: "2s", offset: 412_233_430, status: "lag" },
];

function ConsumerGroups() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between px-5 py-3">
        <div>
          <h4 className="text-[13px] font-medium">Consumer groups</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 groups · 4 lagging · highest committed offset 412,241,842</div>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">All</a>
          <a href="#" className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1 font-mono text-[10px] text-amber">Lagging</a>
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">+ subscribe</a>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_90px_120px_120px_140px_70px] gap-3 border-y border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>group</span>
        <span className="text-right">consumers</span>
        <span>partitions</span>
        <span className="text-right">lag (records)</span>
        <span className="text-right">lag time</span>
        <span className="text-right">latest offset</span>
        <span className="text-right">status</span>
      </div>
      {GROUPS.map((g) => {
        const tone =
          g.status === "ok" ? "text-green" :
          g.status === "lag" ? "text-amber" :
          "text-red";
        const dot =
          g.status === "ok" ? "bg-green" :
          g.status === "lag" ? "bg-amber" :
          "bg-red";
        const lagCls =
          g.status === "ok" ? "text-fg-dim" :
          g.status === "lag" ? "text-amber" :
          "text-red";
        return (
          <Link
            key={g.name}
            to="/app/workers"
            className="grid grid-cols-[1fr_70px_90px_120px_120px_140px_70px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2"
          >
            <span className="truncate text-fg">{g.name}</span>
            <span className="mono-num text-right text-fg">{g.consumers}</span>
            <span className="text-fg-muted">p[{g.parts}]</span>
            <span className={`mono-num text-right ${lagCls}`}>{g.lag.toLocaleString()}</span>
            <span className={`mono-num text-right ${lagCls}`}>{g.lagTime}</span>
            <span className="mono-num text-right text-fg-muted">@{g.offset.toLocaleString()}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {g.status === "lagcrit" ? "crit" : g.status}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

/* =========================================================================
   PRODUCERS
   ========================================================================= */

const PRODUCERS = [
  { name: "api-edge-gateway", contributes: "412k /s · 100%", p99: "4ms", schemaVer: "v3", owner: "chronark" as const },
  { name: "sdk-client-fanin", contributes: "184k /s · 45%", p99: "11ms", schemaVer: "v3", owner: "ogzhan" as const },
  { name: "internal-job-runner", contributes: "8.4k /s · 2%", p99: "8ms", schemaVer: "v3", owner: "perkinsjr" as const },
  { name: "synthetic-replayer", contributes: "1.2k /s · <1%", p99: "12ms", schemaVer: "v2", owner: "imeyer" as const },
];

function Producers() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between px-5 py-3">
        <h4 className="text-[13px] font-medium">Producers</h4>
        <Link to="/app/datasets" className="text-[11px] text-fg-muted hover:text-fg">schema registry →</Link>
      </div>
      <div className="grid grid-cols-[1fr_180px_70px_80px_46px] gap-3 border-y border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>throughput</span>
        <span className="text-right">p99</span>
        <span>schema</span>
        <span className="text-right">owner</span>
      </div>
      {PRODUCERS.map((p) => (
        <div key={p.name} className="grid grid-cols-[1fr_180px_70px_80px_46px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
          <span className="truncate text-fg">{p.name}</span>
          <span className="text-fg-muted">{p.contributes}</span>
          <span className={`mono-num text-right ${parseFloat(p.p99) > 10 ? "text-amber" : "text-fg-muted"}`}>{p.p99}</span>
          <span className={`text-fg-muted ${p.schemaVer === "v2" ? "text-amber" : ""}`}>{p.schemaVer}{p.schemaVer === "v2" && " ⚠"}</span>
          <span className="flex justify-end">
            <img src={A[p.owner]} alt={p.owner} />
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   SCHEMA CARD
   ========================================================================= */

function SchemaCard() {
  return (
    <div className="border-b border-line p-5 lg:border-r">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">schema · verification.proto · v3</span>
        <Link to="/app/datasets" className="text-[11px] text-fg-muted hover:text-fg">Edit →</Link>
      </div>
      <pre className="overflow-x-auto rounded border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10.5px] leading-relaxed">
{`syntax = `}<span className="text-amber">"proto3"</span>{`;
package unkey.events.v3;

message Verification {
  `}<span className="text-cyan">string</span>{`   id          = `}<span className="text-amber">1</span>{`; `}<span className="text-fg-dim">// ulid</span>{`
  `}<span className="text-cyan">int64</span>{`    timestamp   = `}<span className="text-amber">2</span>{`; `}<span className="text-fg-dim">// unix nanos</span>{`
  `}<span className="text-cyan">string</span>{`   key_id      = `}<span className="text-amber">3</span>{`;
  `}<span className="text-cyan">string</span>{`   identity_id = `}<span className="text-amber">4</span>{`;
  `}<span className="text-cyan">string</span>{`   workspace   = `}<span className="text-amber">5</span>{`;
  `}<span className="text-cyan">string</span>{`   environment = `}<span className="text-amber">6</span>{`;
  `}<span className="text-cyan">Outcome</span>{`  outcome     = `}<span className="text-amber">7</span>{`;
  `}<span className="text-cyan">int64</span>{`    latency_us  = `}<span className="text-amber">8</span>{`;
  `}<span className="text-cyan">string</span>{`   region      = `}<span className="text-amber">9</span>{`;
  `}<span className="text-cyan">string</span>{`   ip_country  = `}<span className="text-amber">10</span>{`;
  `}<span className="text-cyan">map</span>{`<string, string> meta = `}<span className="text-amber">11</span>{`;
  `}<span className="text-cyan">RateLimit</span>{` ratelimit  = `}<span className="text-amber">12</span>{`;

  enum Outcome {
    UNKNOWN     = `}<span className="text-amber">0</span>{`;
    VALID       = `}<span className="text-amber">1</span>{`;
    EXPIRED     = `}<span className="text-amber">2</span>{`;
    REVOKED     = `}<span className="text-amber">3</span>{`;
    RATE_LIMIT  = `}<span className="text-amber">4</span>{`;
  }
}`}
      </pre>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <KV k="format" v="protobuf" />
        <KV k="evolution" v="forward + backward" />
        <KV k="avg size" v="218 bytes" />
      </div>
    </div>
  );
}

/* =========================================================================
   REPLAY WIZARD
   ========================================================================= */

function ReplayWizard() {
  const incidents = [
    { x: 0.18, label: "deploy v412" },
    { x: 0.42, label: "key.revoked spike" },
    { x: 0.71, label: "deploy v413" },
    { x: 0.86, label: "incident #4128" },
  ];
  return (
    <div className="border-b border-line p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">replay window</span>
        <span className="font-mono text-[10px] text-fg-dim">to consumer-group: ai-trainer-replicator</span>
      </div>
      <div className="rounded border border-line bg-surface-2 p-3">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <div className="font-mono text-[10px] text-fg-dim">from offset</div>
            <div className="mono-num text-[13px] text-fg">@404,057,430</div>
            <div className="mono-num text-[10px] text-fg-muted">≈ 4h 12m ago</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] text-fg-dim">to offset</div>
            <div className="mono-num text-[13px] text-fg">@412,241,842</div>
            <div className="mono-num text-[10px] text-fg-muted">latest</div>
          </div>
        </div>
        <svg viewBox="0 0 400 64" className="w-full">
          <line x1="6" y1="40" x2="394" y2="40" stroke="var(--color-line-strong)" strokeWidth="1" />
          {Array.from({ length: 48 }).map((_, i) => {
            const h = 6 + ((i * 11) % 18);
            return <rect key={i} x={6 + i * 8.1} y={40 - h} width="6" height={h} fill="var(--color-cyan)" opacity="0.3" />;
          })}
          <rect x="48" y="6" width="346" height="40" fill="var(--color-cyan)" opacity="0.10" stroke="var(--color-cyan)" strokeWidth="1" strokeDasharray="3 3" />
          {incidents.map((m, i) => (
            <g key={i}>
              <line x1={6 + m.x * 388} y1="3" x2={6 + m.x * 388} y2="46" stroke="var(--color-amber)" strokeWidth="1" opacity="0.7" />
              <text x={6 + m.x * 388} y="62" textAnchor="middle" fontSize="8" fill="var(--color-amber)" className="font-mono">{m.label}</text>
            </g>
          ))}
          <circle cx="48" cy="40" r="4" fill="var(--color-cyan)" />
          <circle cx="394" cy="40" r="4" fill="var(--color-cyan)" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>-7d</span><span>-3d</span><span>-24h</span><span>-4h</span><span>now</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">Estimate</button>
        <button className="rounded-md border border-fg bg-fg px-2.5 py-1.5 text-[11px] font-semibold text-canvas hover:bg-fg/90">▶ Replay 8.2M records</button>
      </div>
      <div className="mt-2 font-mono text-[10px] text-fg-dim">throttled to 50k /s · ETA 2m 44s · idempotent on event id</div>
    </div>
  );
}

/* =========================================================================
   COMPACTION
   ========================================================================= */

function Compaction() {
  return (
    <div className="border-b border-line p-5 lg:border-r">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">compaction</span>
        <span className="font-mono text-[10px] text-fg-dim">policy: time-based retention</span>
      </div>
      <div className="rounded border border-line bg-surface-2 p-3">
        <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
          <KV k="strategy" v="time-based · 7d" />
          <KV k="key extractor" v="identity-id" />
          <KV k="dedupe window" v="not enabled" />
          <KV k="tombstones" v="—" />
          <KV k="segment size" v="1 GB" />
          <KV k="cleanup interval" v="60s" />
        </div>
        <div className="mt-3 rounded border border-line bg-surface px-3 py-2 text-[11px] text-fg-muted">
          <p>Every event is retained for 7 days. The <span className="font-mono text-fg">audit-events</span> stream uses log-compaction by key (most recent value per identity-id is retained forever). Switch with caution — compaction breaks ordering guarantees for old offsets.</p>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
          <div className="rounded border border-line bg-surface px-2 py-2">
            <div className="text-fg-dim">compacted</div>
            <div className="mono-num mt-0.5 text-[13px] text-fg">—</div>
          </div>
          <div className="rounded border border-line bg-surface px-2 py-2">
            <div className="text-fg-dim">live segments</div>
            <div className="mono-num mt-0.5 text-[13px] text-fg">42</div>
          </div>
          <div className="rounded border border-line bg-surface px-2 py-2">
            <div className="text-fg-dim">ratio</div>
            <div className="mono-num mt-0.5 text-[13px] text-fg-muted">n/a</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   TIERED STORAGE
   ========================================================================= */

function TieredStorage() {
  const tiers = [
    { name: "hot", desc: "last 24h on NVMe SSD", bytes: "8 GB", color: "var(--color-red)", w: 8 },
    { name: "warm", desc: "1-7d on HDD", bytes: "34 GB", color: "var(--color-amber)", w: 34 },
    { name: "cold", desc: "S3 archive · longer than 7d", bytes: "—", color: "var(--color-cyan)", w: 0 },
  ];
  const total = 42;
  return (
    <div className="border-b border-line p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">tiered storage · 42 GB total</span>
        <span className="font-mono text-[10px] text-green">auto-tiering enabled</span>
      </div>
      <div className="mb-3 flex h-3 overflow-hidden rounded border border-line bg-surface-2">
        {tiers.filter((t) => t.w > 0).map((t) => (
          <span key={t.name} style={{ width: `${(t.w / total) * 100}%`, background: t.color, opacity: 0.7 }} />
        ))}
      </div>
      <div className="space-y-2">
        {tiers.map((t) => (
          <div key={t.name} className="flex items-center gap-3 rounded border border-line bg-surface-2 px-3 py-2">
            <span className="size-2 rounded-sm" style={{ background: t.color }} />
            <div className="min-w-0">
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg">{t.name}</div>
              <div className="font-mono text-[10px] text-fg-muted">{t.desc}</div>
            </div>
            <span className="ml-auto mono-num text-[12px] font-semibold text-fg">{t.bytes}</span>
          </div>
        ))}
      </div>
      <Link to="/app/buckets" className="mt-3 block rounded border border-line-strong bg-surface px-3 py-1.5 text-center font-mono text-[10.5px] text-fg-muted hover:text-fg">
        → cold tier · s3://unkey-streams-archive/verifications/
      </Link>
    </div>
  );
}

/* =========================================================================
   END-TO-END LATENCY
   ========================================================================= */

function EndToEndLatency() {
  const data = [42, 38, 44, 41, 39, 47, 51, 48, 44, 41, 39, 38, 41, 44, 47, 49, 51, 48, 45, 42, 41, 38, 36, 39];
  const max = 60;
  return (
    <div className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">end-to-end latency · producer → broker → consumer · p99 · last 24h</span>
        <span className="font-mono text-[10px] text-fg-dim">SLO: p99 &lt; 100ms · current 47ms</span>
      </div>
      <div className="relative h-[120px] rounded border border-line bg-surface-2 px-3 pt-3">
        <svg viewBox="0 0 240 100" className="h-full w-full" preserveAspectRatio="none">
          <line x1="0" y1={100 - (50 / max) * 100} x2="240" y2={100 - (50 / max) * 100} stroke="var(--color-line-strong)" strokeWidth="0.6" strokeDasharray="2 2" />
          <text x="2" y={100 - (50 / max) * 100 - 2} fontSize="6" fill="var(--color-fg-dim)" className="font-mono">50ms</text>
          <line x1="0" y1={100 - (100 / max) * 100} x2="240" y2={100 - (100 / max) * 100} stroke="var(--color-amber)" strokeWidth="0.6" strokeDasharray="2 2" opacity="0.5" />
          <path
            d={"M0," + (100 - (data[0] / max) * 100) + " " + data.map((v, i) => `L${(i / (data.length - 1)) * 240},${100 - (v / max) * 100}`).join(" ") + " L240,100 L0,100 Z"}
            fill="var(--color-cyan)"
            opacity="0.12"
          />
          <path
            d={"M0," + (100 - (data[0] / max) * 100) + " " + data.map((v, i) => `L${(i / (data.length - 1)) * 240},${100 - (v / max) * 100}`).join(" ")}
            stroke="var(--color-cyan)"
            strokeWidth="1.4"
            fill="none"
          />
        </svg>
      </div>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2 text-center font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5"><div className="text-fg-dim">p50</div><div className="mono-num mt-0.5 text-[12px] text-fg">11ms</div></div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5"><div className="text-fg-dim">p95</div><div className="mono-num mt-0.5 text-[12px] text-fg">38ms</div></div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5"><div className="text-fg-dim">p99</div><div className="mono-num mt-0.5 text-[12px] text-fg">47ms</div></div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5"><div className="text-fg-dim">p99.9</div><div className="mono-num mt-0.5 text-[12px] text-amber">112ms</div></div>
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-CLUSTER REPLICATION
   ========================================================================= */

function CrossClusterReplication() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Cross-cluster replication</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Replicating <span className="font-mono text-fg">audit-events</span> to backup-region cluster ·
            replication lag <span className="font-mono text-amber">412 ms</span>
          </div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Mirror stream</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface-2/30 px-5 py-5">
          <svg viewBox="0 0 460 220" className="w-full">
            <defs>
              <marker id="rep-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
              </marker>
              <marker id="rep-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-amber)" />
              </marker>
            </defs>
            <circle cx="60" cy="110" r="34" fill="var(--color-cyan)" opacity="0.1" />
            <circle cx="60" cy="110" r="22" fill="var(--color-surface)" stroke="var(--color-cyan)" strokeWidth="1.4" />
            <text x="60" y="108" textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono" fontWeight="600">us-east-1</text>
            <text x="60" y="120" textAnchor="middle" fontSize="7" fill="var(--color-fg-muted)" className="font-mono">primary</text>

            <circle cx="240" cy="50" r="22" fill="var(--color-surface)" stroke="var(--color-fg-dim)" strokeWidth="1" />
            <text x="240" y="48" textAnchor="middle" fontSize="9" fill="var(--color-fg)" className="font-mono">eu-west-1</text>
            <text x="240" y="60" textAnchor="middle" fontSize="7" fill="var(--color-fg-muted)" className="font-mono">replica · 412ms</text>

            <circle cx="240" cy="170" r="22" fill="var(--color-surface)" stroke="var(--color-fg-dim)" strokeWidth="1" />
            <text x="240" y="168" textAnchor="middle" fontSize="9" fill="var(--color-fg)" className="font-mono">ap-south-1</text>
            <text x="240" y="180" textAnchor="middle" fontSize="7" fill="var(--color-fg-muted)" className="font-mono">replica · 184ms</text>

            <circle cx="420" cy="110" r="22" fill="var(--color-surface)" stroke="var(--color-amber)" strokeWidth="1.4" strokeDasharray="3 2" />
            <text x="420" y="108" textAnchor="middle" fontSize="9" fill="var(--color-amber)" className="font-mono">us-west-2</text>
            <text x="420" y="120" textAnchor="middle" fontSize="7" fill="var(--color-fg-muted)" className="font-mono">backup · DR</text>

            <path d="M 82 110 Q 160 80, 218 50" fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" markerEnd="url(#rep-arrow)" />
            <path d="M 82 110 Q 160 140, 218 170" fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" markerEnd="url(#rep-arrow)" />
            <path d="M 82 110 C 240 90, 240 130, 398 110" fill="none" stroke="var(--color-amber)" strokeWidth="1.6" strokeDasharray="4 3" markerEnd="url(#rep-arrow-amber)" />

            <text x="150" y="76" textAnchor="middle" fontSize="8" fill="var(--color-fg-muted)" className="font-mono">412ms · 184k/s</text>
            <text x="150" y="156" textAnchor="middle" fontSize="8" fill="var(--color-fg-muted)" className="font-mono">184ms · 184k/s</text>
            <text x="240" y="105" textAnchor="middle" fontSize="8" fill="var(--color-amber)" className="font-mono">async DR · 4s</text>
          </svg>
        </div>
        <div className="border-t border-line bg-surface px-5 py-5 lg:border-l lg:border-t-0">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">replication state</div>
          <div className="rounded border border-line bg-surface-2 p-3">
            <div className="space-y-1.5 font-mono text-[11px]">
              <KV k="primary" v="us-east-1" />
              <KV k="replicas" v="eu-west-1, ap-south-1" />
              <KV k="dr region" v="us-west-2 (async)" />
              <KV k="topology" v="active-passive" />
              <KV k="quorum" v="2 of 3" />
              <KV k="failover" v="auto · 30s detection" />
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
            <div className="rounded border border-line bg-surface-2 px-2 py-2">
              <div className="text-fg-dim">replication rps</div>
              <div className="mono-num mt-0.5 text-[13px] text-fg">184k</div>
            </div>
            <div className="rounded border border-line bg-surface-2 px-2 py-2">
              <div className="text-fg-dim">divergence</div>
              <div className="mono-num mt-0.5 text-[13px] text-fg-muted">0 records</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE RECORDS
   ========================================================================= */

const LIVE: Array<{ ts: string; stream: string; partition: number; offset: string; key: string; value: string; producer: string; consumed: string }> = [
  { ts: "10:42:18.612", stream: "verifications", partition: 14, offset: "412,241,842", key: "ident_8nR2Tq4m", value: '{"keyId":"key_3kFq","outcome":"VALID","latency_us":2412}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.611", stream: "verifications", partition: 7, offset: "412,241,841", key: "ident_4xKfJa6B", value: '{"keyId":"key_4mK","outcome":"VALID","latency_us":1842}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.610", stream: "verifications", partition: 22, offset: "412,241,840", key: "ident_2pLwSm9a", value: '{"keyId":"key_2pL","outcome":"RATE_LIMIT","latency_us":1218}', producer: "api-edge-gateway", consumed: "7/8" },
  { ts: "10:42:18.609", stream: "verifications", partition: 18, offset: "412,241,839", key: "ident_7zJmRb1x", value: '{"keyId":"key_7zJ","outcome":"VALID","latency_us":2814}', producer: "sdk-client-fanin", consumed: "8/8" },
  { ts: "10:42:18.608", stream: "verifications", partition: 3, offset: "412,241,838", key: "ident_9wQrKn3v", value: '{"keyId":"key_9wQ","outcome":"VALID","latency_us":1942}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.607", stream: "verifications", partition: 11, offset: "412,241,837", key: "ident_6kGhFs2r", value: '{"keyId":"key_6kG","outcome":"EXPIRED","latency_us":1118}', producer: "api-edge-gateway", consumed: "7/8" },
  { ts: "10:42:18.606", stream: "verifications", partition: 28, offset: "412,241,836", key: "ident_1aBcDeFg", value: '{"keyId":"key_1aB","outcome":"VALID","latency_us":2118}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.605", stream: "verifications", partition: 5, offset: "412,241,835", key: "ident_4xKfJa9B", value: '{"keyId":"key_4xK","outcome":"VALID","latency_us":1742}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.604", stream: "verifications", partition: 19, offset: "412,241,834", key: "ident_5xVnPlKj", value: '{"keyId":"key_5xV","outcome":"REVOKED","latency_us":1418}', producer: "api-edge-gateway", consumed: "7/8" },
  { ts: "10:42:18.603", stream: "verifications", partition: 24, offset: "412,241,833", key: "ident_8mRpTq4n", value: '{"keyId":"key_8mR","outcome":"VALID","latency_us":1942}', producer: "sdk-client-fanin", consumed: "8/8" },
  { ts: "10:42:18.602", stream: "verifications", partition: 0, offset: "412,241,832", key: "ident_3kFq2nR8", value: '{"keyId":"key_3kF","outcome":"VALID","latency_us":2218}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.601", stream: "verifications", partition: 12, offset: "412,241,831", key: "ident_4mKfJa6B", value: '{"keyId":"key_4mK","outcome":"VALID","latency_us":1818}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.600", stream: "verifications", partition: 30, offset: "412,241,830", key: "ident_2pLwQs4r", value: '{"keyId":"key_2pL","outcome":"VALID","latency_us":2018}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.599", stream: "verifications", partition: 9, offset: "412,241,829", key: "ident_7zJmTb9k", value: '{"keyId":"key_7zJ","outcome":"VALID","latency_us":1942}', producer: "api-edge-gateway", consumed: "7/8" },
  { ts: "10:42:18.598", stream: "verifications", partition: 17, offset: "412,241,828", key: "ident_9wQrYn2v", value: '{"keyId":"key_9wQ","outcome":"VALID","latency_us":2118}', producer: "api-edge-gateway", consumed: "8/8" },
  { ts: "10:42:18.597", stream: "verifications", partition: 26, offset: "412,241,827", key: "ident_6kGhPs2r", value: '{"keyId":"key_6kG","outcome":"VALID","latency_us":1742}', producer: "internal-job-runner", consumed: "8/8" },
];

function LiveRecords() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="text-[13px] font-medium">Live records · verifications</span>
          <span className="font-mono text-[11px] text-fg-muted">tail · 412k/s</span>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">All partitions</a>
          <Link to="/app/logs" className="text-xs text-fg-muted hover:text-fg">Open logs →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[100px_60px_120px_140px_1fr_120px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span className="text-right">part</span>
        <span className="text-right">offset</span>
        <span>key</span>
        <span>value</span>
        <span>producer</span>
        <span className="text-right">groups</span>
      </div>
      {LIVE.map((r, i) => (
        <div
          key={r.offset + i}
          className={`grid grid-cols-[100px_60px_120px_140px_1fr_120px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] ${i === 0 ? "animate-pulse bg-cyan/[0.03]" : "hover:bg-surface-2"}`}
        >
          <span className="text-fg-dim">{r.ts}</span>
          <span className="mono-num text-right text-fg">p{r.partition}</span>
          <span className="mono-num text-right text-fg-muted">@{r.offset}</span>
          <span className="truncate text-fg">{r.key}</span>
          <span className="truncate text-fg-muted">{r.value}</span>
          <span className="truncate text-fg-muted">{r.producer}</span>
          <span className="mono-num text-right text-cyan">{r.consumed}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   CONNECTORS
   ========================================================================= */

type Connector = {
  name: string;
  desc: string;
  kind: "source" | "sink";
  rate: string;
  status: "ok" | "warn" | "err";
  err?: string;
  link?: string;
};

const CONNECTORS: Connector[] = [
  { name: "postgres-cdc-source", desc: "Debezium logical decoding · workspace_db", kind: "source", rate: "412 /s", status: "ok" },
  { name: "s3-archive-sink", desc: "Parquet · 1h batches · s3://unkey-streams-archive", kind: "sink", rate: "412k /s", status: "ok" },
  { name: "bigquery-sink", desc: "Streaming insert → unkey.analytics.verifications_v3", kind: "sink", rate: "184k /s", status: "ok" },
  { name: "snowflake-sink", desc: "Snowpipe · auto-ingest from S3 staging", kind: "sink", rate: "412k /s", status: "warn", err: "lag 8s · re-trying SAS token" },
  { name: "webhooks-sink", desc: "Per-event webhook fanout", kind: "sink", rate: "2.1k /s", status: "ok", link: "/app/webhooks" },
  { name: "clickhouse-sink", desc: "ReplicatedMergeTree · obs-cluster", kind: "sink", rate: "412k /s", status: "ok" },
];

function Connectors() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Connectors</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 source/sink connectors · 1 source, 5 sinks</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Connector</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {CONNECTORS.map((c) => {
          const dot = c.status === "ok" ? "bg-green ring-3 ring-green/15" : c.status === "warn" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" : "bg-red";
          const tone = c.status === "ok" ? "text-green" : c.status === "warn" ? "text-amber" : "text-red";
          const kindCls = c.kind === "source" ? "border-cyan/30 text-cyan bg-cyan/[0.04]" : "border-purple/30 text-purple bg-purple/[0.04]";
          const Body = (
            <div className="bg-surface px-4 py-3.5 hover:bg-surface-2">
              <div className="mb-1.5 flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="truncate text-[12px] font-medium text-fg">{c.name}</span>
                <span className={`ml-auto rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${kindCls}`}>{c.kind}</span>
              </div>
              <div className="truncate font-mono text-[10.5px] text-fg-muted">{c.desc}</div>
              <div className="mt-2 flex items-center justify-between border-t border-line pt-2 font-mono text-[10px]">
                <span className="text-fg-dim">throughput</span>
                <span className="mono-num text-fg">{c.rate}</span>
              </div>
              <div className="mt-1 flex items-center justify-between font-mono text-[10px]">
                <span className={tone}>{c.err || (c.status === "ok" ? "no errors" : "—")}</span>
                <span className="text-fg-dim">last {c.status === "ok" ? "ok 2s" : "err 4m"}</span>
              </div>
            </div>
          );
          return c.link ? (
            <Link key={c.name} to={c.link}>{Body}</Link>
          ) : (
            <div key={c.name}>{Body}</div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   small KV
   ========================================================================= */

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line/50 py-1 last:border-b-0">
      <span className="font-mono uppercase tracking-wider text-fg-muted">{k}</span>
      <span className="font-mono text-fg">{v}</span>
    </div>
  );
}
