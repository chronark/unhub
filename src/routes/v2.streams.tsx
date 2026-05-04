import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/streams")({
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
    <div className="space-y-12">
      <Header />
      <Headline />
      <StreamsSection />
      <SelectedStreamSection />
      <ReplicationSection />
      <LiveSection />
      <ConnectorsSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Streams</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Streams</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Ordered, partitioned, replayable event streams powering verifications,
            audit, billing and downstream analytics.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Brokers</button>
          <Link to="/v2/datasets" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Schemas</Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New stream</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE — single most important insight + 3 large stats
   ========================================================================= */

function Headline() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Right now</div>
      <p className="mt-3 max-w-3xl text-[22px] font-medium leading-snug tracking-tight text-fg">
        <span className="text-amber">ai-trainer-replicator</span> is{" "}
        <span className="text-amber">4h 12m behind</span> on{" "}
        <span className="font-mono">verifications</span> — 8.2M records to catch up.
        Three other groups are minor-lagging.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        <BigStat label="Throughput" value="412k" unit="rec/s" sub="up 8% vs prev hour" tone="green" />
        <BigStat label="Streams" value="12" sub="9 active · 3 paused" />
        <BigStat label="Consumer lag" value="4" sub="1 critical · 3 minor" tone="amber" />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  sub,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  tone?: "green" | "amber";
}) {
  const color = tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="bg-surface px-6 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mono-num mt-2 text-[34px] font-semibold leading-none tracking-tighter ${color}`}>
        {value}
        {unit && <span className="ml-1.5 text-[14px] font-normal text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   STREAMS SECTION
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
  { name: "errors-firehose", partitions: 32, rateIn: "1.2k", retention: "30d", groups: 3, bytes: "4 GB", status: "ok", spark: "M0,15 L20,14 L40,14 L60,13 L80,13", desc: "Workspace errors · drained to Sentry + ClickHouse" },
  { name: "policy-decisions", partitions: 16, rateIn: "12k", retention: "14d", groups: 2, bytes: "1.4 GB", status: "ok", spark: "M0,13 L20,13 L40,12 L60,12 L80,12", desc: "Authz / RBAC decision audit" },
  { name: "ratelimit-decisions", partitions: 32, rateIn: "84k", retention: "7d", groups: 3, bytes: "6 GB", status: "lag", spark: "M0,10 L20,9 L40,9 L60,8 L80,7", desc: "Token-bucket allow / deny outcomes" },
  { name: "deploy-events", partitions: 16, rateIn: "0.4", retention: "forever", groups: 2, bytes: "184 MB", status: "ok", spark: "M0,16 L20,16 L40,15 L60,16 L80,15", desc: "Build + deploy lifecycle · log-compacted by deploy-id" },
  { name: "webhook-deliveries", partitions: 16, rateIn: "2.1k", retention: "14d", groups: 2, bytes: "2 GB", status: "ok", spark: "M0,14 L20,13 L40,13 L60,13 L80,12", desc: "Per-attempt delivery records · feeds /app/webhooks" },
  { name: "ai-inference-traces", partitions: 32, rateIn: "412", retention: "30d", groups: 1, bytes: "12 GB", status: "lag", spark: "M0,12 L20,11 L40,10 L60,11 L80,10", desc: "Prompt + response + tokens for every gateway call" },
  { name: "usage-meter-emit", partitions: 16, rateIn: "8.4k", retention: "forever", groups: 3, bytes: "1.8 GB", status: "ok", spark: "M0,12 L20,12 L40,11 L60,11 L80,11", desc: "Metered billing dimensions · log-compacted by customer-id" },
];

function StreamsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Inventory"
        title="All streams"
        meta="10 of 12 · cluster prod-us-east-1 · 3 brokers · ISR 9/9"
      />

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["All", "12", true], ["High traffic", "3"], ["Lagging", "4"], ["Compacted", "2"]].map(([l, n, a]) => (
            <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[13px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
        <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          Search streams, groups or offsets
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
        </div>
        <select className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2">
          <option>Any retention</option>
          <option>7 days</option>
          <option>14 days</option>
          <option>30 days</option>
          <option>Forever (compacted)</option>
        </select>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_90px_120px_100px_90px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Stream</span>
          <span className="text-right">Parts</span>
          <span className="text-right">In /sec</span>
          <span>Retention</span>
          <span className="text-right">Status</span>
        </div>
        {STREAMS.map((s) => <StreamRow key={s.name} s={s} />)}
      </div>
    </section>
  );
}

function StreamRow({ s }: { s: Stream }) {
  const tone =
    s.status === "lag" ? "text-amber" :
    s.status === "paused" ? "text-fg-dim" :
    "text-green";
  const dot =
    s.status === "lag" ? "bg-amber" :
    s.status === "paused" ? "bg-fg-dim" :
    "bg-green";
  const cls = s.selected ? "bg-surface-2" : "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[1fr_90px_120px_100px_90px] items-center gap-4 border-t border-line/60 px-6 py-4 text-[13px] ${cls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
          <span className="truncate font-mono text-[14px] font-medium text-fg">{s.name}</span>
          {s.selected && (
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">selected</span>
          )}
        </div>
        <div className="mt-1 truncate text-[13px] text-fg-muted">{s.desc}</div>
      </div>
      <span className="mono-num text-right text-fg">{s.partitions}</span>
      <span className="mono-num text-right text-fg">{s.rateIn}</span>
      <span className="font-mono text-fg-muted">{s.retention}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${tone}`}>
        {s.status === "lag" ? "lag" : s.status === "paused" ? "paused" : "healthy"}
      </span>
    </div>
  );
}

/* =========================================================================
   SELECTED STREAM
   ========================================================================= */

function SelectedStreamSection() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Inspecting</div>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h2 className="font-mono text-[28px] font-semibold leading-none tracking-tighter">verifications</h2>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            32 partitions · 3-replica · retention 7d · 412k rec/s · 42 GB stored. The
            firehose backing every API key verification.{" "}
            <Link to="/v2/datasets" className="text-fg underline-offset-4 hover:underline">View schema</Link>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Replay</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Snapshot</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">Rebalance</button>
        </div>
      </div>

      <div className="mt-10 space-y-12">
        <PartitionHeatmap />
        <ConsumerGroups />
        <Producers />
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
          <SchemaCard />
          <ReplayWizard />
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Compaction />
          <TieredStorage />
        </div>
        <EndToEndLatency />
      </div>
    </section>
  );
}

/* =========================================================================
   SECTION HEAD HELPER
   ========================================================================= */

function SectionHead({ eyebrow, title, meta, action }: { eyebrow: string; title: string; meta?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</div>
        <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight">{title}</h2>
        {meta && <p className="mt-1.5 text-[14px] text-fg-muted">{meta}</p>}
      </div>
      {action}
    </div>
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
    <div>
      <SectionHead
        eyebrow="Partitions"
        title="32 partitions, keyed by identity-id"
        meta="One under-replicated · all others healthy"
        action={
          <span className="flex items-center gap-3 font-mono text-[11px] text-fg-dim">
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan" />high</span>
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan/40" />medium</span>
            <span className="flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-amber" />under-replicated</span>
          </span>
        }
      />
      <div className="mt-5 grid grid-cols-4 gap-2.5 lg:grid-cols-8">
        {PARTS.map((p) => {
          const intensity = p.rate / max;
          const bg = p.underReplicated
            ? "bg-amber/[0.10] ring-1 ring-amber/40"
            : intensity > 0.85
            ? "bg-cyan/[0.16] ring-1 ring-cyan/40"
            : intensity > 0.65
            ? "bg-cyan/[0.10] ring-1 ring-cyan/25"
            : "bg-cyan/[0.04] ring-1 ring-cyan/15";
          return (
            <div key={p.id} className={`rounded-md ${bg} px-2.5 py-2.5`}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-fg-muted">p{p.id}</span>
                <span className={`font-mono text-[9px] ${p.underReplicated ? "text-amber" : "text-fg-dim"}`}>
                  L{p.leader}·R{p.replicas}
                </span>
              </div>
              <div className="mono-num mt-1 text-[14px] font-semibold text-fg">{(p.rate / 1000).toFixed(1)}k</div>
              <div className="mt-1 truncate font-mono text-[9px] text-fg-dim">@{p.offset.toString().slice(-6)}</div>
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
    <div>
      <SectionHead
        eyebrow="Consumers"
        title="Consumer groups"
        meta="8 groups · 4 lagging · highest committed offset @412,241,842"
      />
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_90px_140px_160px_90px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Group</span>
          <span className="text-right">Consumers</span>
          <span className="text-right">Lag (records)</span>
          <span className="text-right">Lag time</span>
          <span className="text-right">Status</span>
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
              to="/v2/workers"
              className="grid grid-cols-[1fr_90px_140px_160px_90px] items-center gap-4 border-t border-line/60 px-6 py-3.5 text-[13px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="truncate font-mono text-[13px] text-fg">{g.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-fg-muted">p[{g.parts}]</div>
              </div>
              <span className="mono-num text-right text-fg">{g.consumers}</span>
              <span className={`mono-num text-right ${lagCls}`}>{g.lag.toLocaleString()}</span>
              <span className={`mono-num text-right ${lagCls}`}>{g.lagTime}</span>
              <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${tone}`}>
                <span className={`size-1 rounded-full ${dot}`} />
                {g.status === "lagcrit" ? "crit" : g.status}
              </span>
            </Link>
          );
        })}
      </div>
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
    <div>
      <SectionHead
        eyebrow="Producers"
        title="Producers"
        meta="4 producers writing to verifications"
        action={<Link to="/v2/datasets" className="text-[13px] text-fg-muted hover:text-fg">Schema registry</Link>}
      />
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_200px_90px_90px_56px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Name</span>
          <span>Throughput</span>
          <span className="text-right">p99</span>
          <span>Schema</span>
          <span className="text-right">Owner</span>
        </div>
        {PRODUCERS.map((p) => (
          <div key={p.name} className="grid grid-cols-[1fr_200px_90px_90px_56px] items-center gap-4 border-t border-line/60 px-6 py-3.5 text-[13px] hover:bg-surface-2">
            <span className="truncate font-mono text-fg">{p.name}</span>
            <span className="font-mono text-fg-muted">{p.contributes}</span>
            <span className={`mono-num text-right ${parseFloat(p.p99) > 10 ? "text-amber" : "text-fg-muted"}`}>{p.p99}</span>
            <span className={`font-mono ${p.schemaVer === "v2" ? "text-amber" : "text-fg-muted"}`}>{p.schemaVer}</span>
            <span className="flex justify-end">
              <img src={A[p.owner]} alt={p.owner} className="size-6 rounded-full" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SCHEMA CARD
   ========================================================================= */

function SchemaCard() {
  return (
    <div>
      <SectionHead
        eyebrow="Schema"
        title="verification.proto"
        meta="protobuf · v3 · forward + backward compatible · 218 bytes avg"
        action={<Link to="/v2/datasets" className="text-[13px] text-fg-muted hover:text-fg">Edit</Link>}
      />
      <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-surface p-5 font-mono text-[12px] leading-relaxed">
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
    <div>
      <SectionHead
        eyebrow="Replay"
        title="Replay window"
        meta="Target consumer-group: ai-trainer-replicator"
      />
      <div className="mt-5 rounded-xl border border-line bg-surface p-5">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">From offset</div>
            <div className="mono-num mt-1 text-[18px] text-fg">@404,057,430</div>
            <div className="mono-num mt-0.5 text-[12px] text-fg-muted">≈ 4h 12m ago</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">To offset</div>
            <div className="mono-num mt-1 text-[18px] text-fg">@412,241,842</div>
            <div className="mono-num mt-0.5 text-[12px] text-fg-muted">latest</div>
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
        <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>-7d</span><span>-3d</span><span>-24h</span><span>-4h</span><span>now</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Estimate</button>
          <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Replay 8.2M records</button>
        </div>
        <div className="mt-3 font-mono text-[11px] text-fg-muted">throttled to 50k /s · ETA 2m 44s · idempotent on event id</div>
      </div>
    </div>
  );
}

/* =========================================================================
   COMPACTION
   ========================================================================= */

function Compaction() {
  return (
    <div>
      <SectionHead
        eyebrow="Compaction"
        title="Time-based retention"
        meta="7d retention · key extractor: identity-id"
      />
      <div className="mt-5 rounded-xl border border-line bg-surface p-5">
        <p className="text-[14px] leading-relaxed text-fg-muted">
          Every event is retained for 7 days. The{" "}
          <span className="font-mono text-fg">audit-events</span> stream uses
          log-compaction by key (most recent value per identity-id is retained
          forever). Switch with caution — compaction breaks ordering guarantees
          for old offsets.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          <Stat label="Compacted" value="—" />
          <Stat label="Live segments" value="42" />
          <Stat label="Ratio" value="n/a" muted />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, muted, tone }: { label: string; value: string; muted?: boolean; tone?: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface-2 px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1.5 text-[18px] font-semibold ${tone || (muted ? "text-fg-muted" : "text-fg")}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   TIERED STORAGE
   ========================================================================= */

function TieredStorage() {
  const tiers = [
    { name: "hot", desc: "last 24h on NVMe SSD", bytes: "8 GB", color: "var(--color-red)", w: 8 },
    { name: "warm", desc: "1–7d on HDD", bytes: "34 GB", color: "var(--color-amber)", w: 34 },
    { name: "cold", desc: "S3 archive · longer than 7d", bytes: "—", color: "var(--color-cyan)", w: 0 },
  ];
  const total = 42;
  return (
    <div>
      <SectionHead
        eyebrow="Storage"
        title="Tiered storage"
        meta="42 GB total · auto-tiering enabled"
      />
      <div className="mt-5 rounded-xl border border-line bg-surface p-5">
        <div className="mb-4 flex h-3 overflow-hidden rounded border border-line bg-surface-2">
          {tiers.filter((t) => t.w > 0).map((t) => (
            <span key={t.name} style={{ width: `${(t.w / total) * 100}%`, background: t.color, opacity: 0.7 }} />
          ))}
        </div>
        <div className="space-y-2.5">
          {tiers.map((t) => (
            <div key={t.name} className="flex items-center gap-4 rounded-lg border border-line bg-surface-2 px-4 py-3">
              <span className="size-2.5 rounded-sm" style={{ background: t.color }} />
              <div className="min-w-0">
                <div className="font-mono text-[12px] uppercase tracking-wider text-fg">{t.name}</div>
                <div className="mt-0.5 text-[12px] text-fg-muted">{t.desc}</div>
              </div>
              <span className="ml-auto mono-num text-[16px] font-semibold text-fg">{t.bytes}</span>
            </div>
          ))}
        </div>
        <Link to="/v2/buckets" className="mt-4 block rounded-md border border-line-strong bg-surface px-4 py-2 text-center font-mono text-[12px] text-fg-muted hover:text-fg">
          s3://unkey-streams-archive/verifications/
        </Link>
      </div>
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
    <div>
      <SectionHead
        eyebrow="Latency"
        title="End-to-end · last 24h"
        meta="producer → broker → consumer · SLO p99 < 100ms"
      />
      <div className="mt-5 rounded-xl border border-line bg-surface p-5">
        <div className="relative h-[140px] rounded-lg border border-line bg-surface-2 px-3 pt-3">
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
              strokeWidth="1.6"
              fill="none"
            />
          </svg>
        </div>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
        </div>
        <div className="mt-5 grid grid-cols-4 gap-3">
          <Stat label="p50" value="11ms" />
          <Stat label="p95" value="38ms" />
          <Stat label="p99" value="47ms" />
          <Stat label="p99.9" value="112ms" tone="text-amber" />
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-CLUSTER REPLICATION
   ========================================================================= */

function ReplicationSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Replication"
        title="Cross-cluster"
        meta="audit-events mirrored to backup-region · replication lag 412ms"
        action={<button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Mirror stream</button>}
      />
      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-6 py-6">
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
        <div className="bg-surface p-6">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">State</div>
          <div className="mt-3 space-y-2 font-mono text-[13px]">
            <KV k="primary" v="us-east-1" />
            <KV k="replicas" v="eu-west-1, ap-south-1" />
            <KV k="dr region" v="us-west-2 (async)" />
            <KV k="topology" v="active-passive" />
            <KV k="quorum" v="2 of 3" />
            <KV k="failover" v="auto · 30s" />
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Stat label="Replication rps" value="184k" />
            <Stat label="Divergence" value="0" muted />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE RECORDS
   ========================================================================= */

const LIVE: Array<{ ts: string; partition: number; offset: string; key: string; value: string; producer: string }> = [
  { ts: "10:42:18.612", partition: 14, offset: "412,241,842", key: "ident_8nR2Tq4m", value: '{"keyId":"key_3kFq","outcome":"VALID","latency_us":2412}', producer: "api-edge-gateway" },
  { ts: "10:42:18.611", partition: 7, offset: "412,241,841", key: "ident_4xKfJa6B", value: '{"keyId":"key_4mK","outcome":"VALID","latency_us":1842}', producer: "api-edge-gateway" },
  { ts: "10:42:18.610", partition: 22, offset: "412,241,840", key: "ident_2pLwSm9a", value: '{"keyId":"key_2pL","outcome":"RATE_LIMIT","latency_us":1218}', producer: "api-edge-gateway" },
  { ts: "10:42:18.609", partition: 18, offset: "412,241,839", key: "ident_7zJmRb1x", value: '{"keyId":"key_7zJ","outcome":"VALID","latency_us":2814}', producer: "sdk-client-fanin" },
  { ts: "10:42:18.608", partition: 3, offset: "412,241,838", key: "ident_9wQrKn3v", value: '{"keyId":"key_9wQ","outcome":"VALID","latency_us":1942}', producer: "api-edge-gateway" },
  { ts: "10:42:18.607", partition: 11, offset: "412,241,837", key: "ident_6kGhFs2r", value: '{"keyId":"key_6kG","outcome":"EXPIRED","latency_us":1118}', producer: "api-edge-gateway" },
  { ts: "10:42:18.606", partition: 28, offset: "412,241,836", key: "ident_1aBcDeFg", value: '{"keyId":"key_1aB","outcome":"VALID","latency_us":2118}', producer: "api-edge-gateway" },
  { ts: "10:42:18.605", partition: 5, offset: "412,241,835", key: "ident_4xKfJa9B", value: '{"keyId":"key_4xK","outcome":"VALID","latency_us":1742}', producer: "api-edge-gateway" },
  { ts: "10:42:18.604", partition: 19, offset: "412,241,834", key: "ident_5xVnPlKj", value: '{"keyId":"key_5xV","outcome":"REVOKED","latency_us":1418}', producer: "api-edge-gateway" },
  { ts: "10:42:18.603", partition: 24, offset: "412,241,833", key: "ident_8mRpTq4n", value: '{"keyId":"key_8mR","outcome":"VALID","latency_us":1942}', producer: "sdk-client-fanin" },
  { ts: "10:42:18.602", partition: 0, offset: "412,241,832", key: "ident_3kFq2nR8", value: '{"keyId":"key_3kF","outcome":"VALID","latency_us":2218}', producer: "api-edge-gateway" },
  { ts: "10:42:18.601", partition: 12, offset: "412,241,831", key: "ident_4mKfJa6B", value: '{"keyId":"key_4mK","outcome":"VALID","latency_us":1818}', producer: "api-edge-gateway" },
];

function LiveSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Tail"
        title="Live records"
        meta="verifications · 412k records/s"
        action={
          <div className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open logs</Link>
          </div>
        }
      />
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_60px_130px_1fr_140px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span className="text-right">Part</span>
          <span className="text-right">Offset</span>
          <span>Value</span>
          <span>Producer</span>
        </div>
        {LIVE.map((r, i) => (
          <div
            key={r.offset + i}
            className={`grid grid-cols-[110px_60px_130px_1fr_140px] items-center gap-4 border-t border-line/60 px-6 py-2.5 font-mono text-[12px] ${i === 0 ? "bg-cyan/[0.04]" : "hover:bg-surface-2"}`}
          >
            <span className="text-fg-dim">{r.ts}</span>
            <span className="mono-num text-right text-fg">p{r.partition}</span>
            <span className="mono-num text-right text-fg-muted">@{r.offset}</span>
            <span className="truncate text-fg-muted">{r.value}</span>
            <span className="truncate text-fg-muted">{r.producer}</span>
          </div>
        ))}
      </div>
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
  { name: "webhooks-sink", desc: "Per-event webhook fanout", kind: "sink", rate: "2.1k /s", status: "ok", link: "/v2/webhooks" },
  { name: "clickhouse-sink", desc: "ReplicatedMergeTree · obs-cluster", kind: "sink", rate: "412k /s", status: "ok" },
];

function ConnectorsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Connectors"
        title="Sources & sinks"
        meta="6 connectors · 1 source, 5 sinks"
        action={<button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Add connector</button>}
      />
      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {CONNECTORS.map((c) => {
          const tone = c.status === "ok" ? "text-green" : c.status === "warn" ? "text-amber" : "text-red";
          const dot = c.status === "ok" ? "bg-green" : c.status === "warn" ? "bg-amber" : "bg-red";
          const kindCls = c.kind === "source" ? "text-cyan" : "text-purple";
          const Body = (
            <div className="bg-surface px-5 py-5 hover:bg-surface-2">
              <div className="flex items-center gap-2.5">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="truncate text-[14px] font-medium text-fg">{c.name}</span>
                <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${kindCls}`}>{c.kind}</span>
              </div>
              <div className="mt-2 truncate font-mono text-[12px] text-fg-muted">{c.desc}</div>
              <div className="mt-4 flex items-baseline justify-between">
                <span className="mono-num text-[20px] font-semibold text-fg">{c.rate}</span>
                <span className={`font-mono text-[11px] ${tone}`}>{c.err || (c.status === "ok" ? "healthy" : "—")}</span>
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
    <div className="flex items-baseline justify-between gap-2 border-b border-line/50 py-1.5 last:border-b-0">
      <span className="font-mono uppercase tracking-wider text-[11px] text-fg-muted">{k}</span>
      <span className="font-mono text-fg">{v}</span>
    </div>
  );
}
