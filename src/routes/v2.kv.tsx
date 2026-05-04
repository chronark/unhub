import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/kv")({
  component: KvDashboard,
});

function KvDashboard() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      <Header />
      <Hero />
      <Namespaces />
      <LiveTail />
      <Traffic />
      <HotKeys />
    </div>
  );
}

/* ---------- Header ---------- */

function Header() {
  return (
    <section className="flex flex-col gap-6 pt-2">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Storage</div>
          <h1 className="mt-3 text-[34px] font-semibold leading-[1.05] tracking-tight">KV</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Four namespaces serving 84k operations per second across three regions.
          </p>
        </div>
        <div className="flex shrink-0 gap-2 pt-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2">
            Defaults
          </button>
          <button className="rounded-md bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Create namespace
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Right now</Eyebrow>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="flex flex-col gap-5 bg-surface px-8 py-8 lg:col-span-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            Live throughput
          </div>
          <div className="flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight">84k</span>
            <span className="text-[16px] text-fg-muted">ops / sec, peak</span>
          </div>
          <p className="text-[14px] leading-relaxed text-fg-muted">
            Up 14% versus the previous week. 94.2% hit rate, 0.001% error rate, p99 read 1.4&nbsp;ms in iad1.
          </p>
          <svg className="mt-2 h-[120px] w-full" viewBox="0 0 600 120" preserveAspectRatio="none">
            {[20, 60, 100].map((y) => (
              <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="var(--color-line)" />
            ))}
            <path
              d="M0,108 L40,106 L80,102 L120,96 L160,90 L200,82 L240,76 L280,60 L320,48 L360,40 L400,28 L440,20 L480,12 L520,6 L560,4 L600,4 L600,120 L0,120 Z"
              fill="rgba(34,211,238,0.08)"
            />
            <path
              d="M0,108 L40,106 L80,102 L120,96 L160,90 L200,82 L240,76 L280,60 L320,48 L360,40 L400,28 L440,20 L480,12 L520,6 L560,4 L600,4"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="flex flex-col gap-px bg-line">
          <SideStat label="Keys total" value="12.4" unit="M" hint="+218k today" tone="green" />
          <SideStat label="Storage" value="842" unit="MB" hint="of 5 GB plan · 16%" />
        </div>
      </div>
    </section>
  );
}

function SideStat({
  label,
  value,
  unit,
  hint,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  tone?: "green" | "amber";
}) {
  const toneClass = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="flex flex-1 flex-col justify-center gap-2 bg-surface px-8 py-7">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="flex items-baseline gap-1.5">
        <span className="mono-num text-[28px] font-semibold leading-none tracking-tight">{value}</span>
        {unit && <span className="text-[15px] text-fg-muted">{unit}</span>}
      </div>
      <div className={`mono-num text-[12px] ${toneClass}`}>{hint}</div>
    </div>
  );
}

/* ---------- Namespaces ---------- */

const NS = [
  {
    id: "kv_4xKf2pNm",
    name: "session-cache",
    plan: "production",
    regions: ["iad1", "lhr1", "bom1"],
    keys: "8.2M",
    ops: "62k",
    ttl: "24 h",
    eviction: "lru · 2 GB cap",
    storage: "612 MB",
    breakdown: { GET: 78, SET: 18, DEL: 4 },
    live: true,
  },
  {
    id: "kv_8nR2TqWf",
    name: "feature-flags",
    plan: "production",
    regions: ["iad1", "lhr1", "bom1"],
    keys: "412",
    ops: "8.4k",
    ttl: "—",
    eviction: "manual · pinned",
    storage: "84 KB",
    breakdown: { GET: 96, SET: 4, DEL: 0 },
    live: true,
  },
  {
    id: "kv_3pLm7zJa",
    name: "idempotency",
    plan: "production",
    regions: ["iad1", "lhr1"],
    keys: "3.8M",
    ops: "12k",
    ttl: "1 h",
    eviction: "ttl",
    storage: "188 MB",
    breakdown: { GET: 12, SET: 86, DEL: 2 },
    live: true,
  },
  {
    id: "kv_9wQv2pLm",
    name: "ratelimit-state",
    plan: "staging",
    regions: ["iad1"],
    keys: "184k",
    ops: "1.8k",
    ttl: "60 s",
    eviction: "ttl + lru",
    storage: "42 MB",
    breakdown: { GET: 48, SET: 50, DEL: 2 },
    live: false,
  },
];

function Namespaces() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Namespaces"
        title="Four namespaces"
        sub="Click any row to browse keys."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] items-center gap-6 border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Name</span>
          <span className="text-right">Keys</span>
          <span className="text-right">Ops / sec</span>
          <span className="text-right">Storage</span>
          <span className="w-24 text-right">TTL</span>
        </div>
        {NS.map((n) => (
          <NamespaceRow key={n.id} n={n} />
        ))}
      </div>
    </section>
  );
}

function NamespaceRow({ n }: { n: typeof NS[number] }) {
  return (
    <div className="grid grid-cols-[1.4fr_1fr_1fr_0.8fr_auto] items-center gap-6 border-t border-line px-7 py-5 hover:bg-surface-2">
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`size-1.5 rounded-full ${n.live ? "bg-green ring-3 ring-green/15" : "bg-fg-dim"}`}
          />
          <span className="text-[15px] font-medium tracking-tight">{n.name}</span>
          <span className="font-mono text-[11px] text-fg-dim">{n.plan}</span>
        </div>
        <div className="flex items-center gap-2 pl-4 font-mono text-[11px] text-fg-muted">
          {n.regions.join(" · ")}
        </div>
      </div>
      <span className="mono-num text-right text-[15px] font-medium">{n.keys}</span>
      <span className="mono-num text-right text-[15px] font-medium">{n.ops}</span>
      <span className="mono-num text-right text-[14px] text-fg-muted">{n.storage}</span>
      <span className="mono-num w-24 text-right text-[12px] text-fg-muted">{n.ttl}</span>
    </div>
  );
}

/* ---------- Live tail (expanded namespace) ---------- */

const KEYS = [
  { ts: "now", key: "sess:fireworks-ai:k_3xQv9Lp", value: '{"user_id":"u_4mKfJa","scopes":["api.read","api.write"],"exp":1762304012,"region":"iad1"}', ttl: "23h 58m", region: "iad1" },
  { ts: "1s", key: "sess:cal.com:k_8nR2Tq", value: '{"user_id":"u_2pLwSm","scopes":["api.read"],"exp":1762304011}', ttl: "23h 58m", region: "lhr1" },
  { ts: "1s", key: "sess:midday:k_4mKfJa", value: '{"user_id":"u_5xVnPl","scopes":["api.read","webhooks.write"],"exp":1762304010}', ttl: "12h 04m", region: "iad1" },
  { ts: "2s", key: "sess:fireworks-ai:k_3xQv9Lp", value: "<cached>", ttl: "23h 58m", region: "iad1", hit: true },
  { ts: "2s", key: "sess:dub:k_5xVnPl", value: '{"user_id":"u_8tBxKn","scopes":["api.read"],"exp":1762304009,"plan":"team"}', ttl: "1h 12m", region: "lhr1" },
  { ts: "3s", key: "sess:papermark:k_7zJmRb", value: '{"user_id":"u_6qZf3t","scopes":["api.read"],"exp":1762304008}', ttl: "11h 48m", region: "lhr1" },
  { ts: "3s", key: "sess:mintlify:k_9wQrKn", value: '{"user_id":"u_9pLrKn","scopes":["api.read","api.write","docs.publish"],"exp":1762304007}', ttl: "23h 56m", region: "iad1" },
  { ts: "4s", key: "sess:formbricks:k_1aBcDe", value: '{"user_id":"u_1jHsKn","scopes":["api.read"],"exp":1762304006}', ttl: "47m", region: "bom1" },
  { ts: "4s", key: "sess:midday:k_6kGhFs", value: '{"user_id":"u_5wVnPl","scopes":["api.read","webhooks.write"],"exp":1762304005}', ttl: "8h 22m", region: "lhr1" },
  { ts: "5s", key: "sess:fireworks-ai:k_3xQv9Lp", value: "<cached>", ttl: "23h 58m", region: "iad1", hit: true },
  { ts: "5s", key: "sess:cal.com:k_2pLwSm", value: '{"user_id":"u_3kFqKn","scopes":["api.read"],"exp":1762304004,"plan":"growth"}', ttl: "23h 55m", region: "iad1" },
  { ts: "6s", key: "sess:dub:k_8tBxKn", value: "<expired>", ttl: "—", region: "lhr1", expired: true },
];

function LiveTail() {
  const n = NS[0];
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Live tail"
        title="session-cache"
        sub="Most recent keys across all regions, refreshed every second."
      />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="flex items-center gap-3 border-b border-line px-7 py-4">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="text-[13px] font-medium">Tailing</span>
            <span className="font-mono text-[11px] text-fg-muted">12 of 8.2M · prefix sess:</span>
          </div>

          <div className="grid grid-cols-[44px_240px_1fr_84px] gap-4 border-b border-line px-7 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            <span>Ago</span>
            <span>Key</span>
            <span>Value</span>
            <span className="text-right">TTL</span>
          </div>

          <div className="max-h-[460px] overflow-y-auto">
            {KEYS.map((r, i) => {
              const ttlTone = r.expired
                ? "text-fg-dim"
                : r.ttl.includes("m") && !r.ttl.includes("h")
                ? "text-amber"
                : "text-fg-muted";
              return (
                <div
                  key={i}
                  className="grid grid-cols-[44px_240px_1fr_84px] items-center gap-4 border-t border-line px-7 py-3 font-mono text-[12px] hover:bg-surface-2"
                >
                  <span className="text-fg-dim">{r.ts}</span>
                  <span className="flex items-center gap-2 truncate">
                    <span
                      className={`size-1 shrink-0 rounded-full ${r.expired ? "bg-fg-dim" : r.hit ? "bg-green" : "bg-fg-muted"}`}
                    />
                    <span className={`truncate ${r.expired ? "text-fg-dim line-through" : "text-fg"}`}>
                      {r.key}
                    </span>
                  </span>
                  <span
                    className={`truncate text-[11px] ${r.hit ? "text-fg-dim" : r.expired ? "text-fg-dim italic" : "text-fg-muted"}`}
                  >
                    {r.value}
                  </span>
                  <span className={`mono-num text-right ${ttlTone}`}>{r.ttl}</span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-line px-7 py-3 text-[12px] text-fg-muted">
            <span>
              <span className="mono-num text-fg">12</span> of 8,200,000 keys
            </span>
            <div className="flex gap-1">
              {["←", "1", "2", "3", "→"].map((p, i) => (
                <a
                  key={p + i}
                  href="#"
                  className={`rounded border px-2.5 py-0.5 font-mono text-[11px] ${
                    i === 1
                      ? "border-fg bg-fg text-canvas"
                      : "border-line-strong bg-surface text-fg-muted hover:text-fg"
                  }`}
                >
                  {p}
                </a>
              ))}
            </div>
          </div>
        </div>

        <NamespaceSide n={n} />
      </div>
    </section>
  );
}

function NamespaceSide({ n }: { n: typeof NS[number] }) {
  return (
    <aside className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <Eyebrow>Configuration</Eyebrow>
        <div className="flex flex-col gap-3 text-[13px]">
          <Setting k="ID" v={n.id} mono />
          <Setting k="Default TTL" v={n.ttl} />
          <Setting k="Eviction" v={n.eviction} />
          <Setting k="Max value" v="256 KB" />
          <Setting k="Replication" v="multi-region" />
          <Setting k="Consistency" v="~50 ms" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Eyebrow>Region distribution</Eyebrow>
        <div className="flex flex-col gap-3">
          {[
            { r: "iad1", share: 64, ops: "39.7k" },
            { r: "lhr1", share: 28, ops: "17.4k" },
            { r: "bom1", share: 8, ops: "4.9k" },
          ].map((x) => (
            <div key={x.r} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between font-mono text-[12px]">
                <span className="text-fg">{x.r}</span>
                <span className="mono-num text-fg-muted">{x.ops}</span>
              </div>
              <span className="h-1 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-fg-muted" style={{ width: `${x.share}%` }} />
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Eyebrow>Used by</Eyebrow>
        <div className="flex flex-col gap-2">
          {[
            { name: "production-api", env: "production" },
            { name: "sdk-issued", env: "production" },
          ].map((a) => (
            <Link
              key={a.name}
              to="/v2/api"
              className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2.5 hover:bg-surface-2"
            >
              <span className="size-1.5 rounded-full bg-green" />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-medium">{a.name}</div>
                <div className="font-mono text-[11px] text-fg-dim">{a.env}</div>
              </div>
              <span className="text-fg-dim">→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <Eyebrow>Quick actions</Eyebrow>
        <div className="flex flex-col gap-2 text-[13px]">
          {[
            { label: "Bulk import", hint: "CSV · JSON", tone: "" },
            { label: "Snapshot", hint: "4h ago", tone: "" },
            { label: "Flush prefix", hint: "caution", tone: "amber" },
          ].map((a) => (
            <a
              key={a.label}
              href="#"
              className="flex items-center justify-between rounded-md border border-line bg-surface px-3 py-2.5 hover:bg-surface-2"
            >
              <span>{a.label}</span>
              <span
                className={`font-mono text-[11px] ${a.tone === "amber" ? "text-amber" : "text-fg-dim"}`}
              >
                {a.hint}
              </span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

function Setting({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-line pb-2.5 last:border-b-0 last:pb-0">
      <span className="text-fg-muted">{k}</span>
      <span className={`text-fg ${mono ? "font-mono text-[11px]" : "font-mono text-[12px]"}`}>{v}</span>
    </div>
  );
}

/* ---------- Traffic ---------- */

function Traffic() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Traffic"
        title="Operations · last hour"
        sub="All namespaces combined."
      />

      <div className="rounded-2xl border border-line bg-surface px-8 py-8">
        <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
          {[30, 90, 150].map((y) => (
            <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />
          ))}
          {[
            [34, "100k"],
            [94, "50k"],
            [154, "0"],
          ].map(([y, l]) => (
            <text
              key={String(y)}
              x="32"
              y={y as number}
              textAnchor="end"
              className="font-mono text-[10px]"
              fill="var(--color-fg-dim)"
            >
              {l}
            </text>
          ))}
          <path
            d="M40,160 L80,156 L120,150 L160,142 L200,134 L240,124 L280,116 L320,96 L360,80 L400,70 L440,52 L480,42 L520,32 L560,24 L600,18 L600,160 L40,160 Z"
            fill="rgba(250,250,250,0.05)"
          />
          <path
            d="M40,160 L80,156 L120,150 L160,142 L200,134 L240,124 L280,116 L320,96 L360,80 L400,70 L440,52 L480,42 L520,32 L560,24 L600,18"
            fill="none"
            stroke="var(--color-fg)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>

        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4">
          <TrafficStat label="Total · 1h" value="182M" />
          <TrafficStat label="Peak" value="84k/s" />
          <TrafficStat label="Hit rate" value="94.2%" tone="green" />
          <TrafficStat label="Errors" value="0.001%" />
        </div>
      </div>
    </section>
  );
}

function TrafficStat({ label, value, tone }: { label: string; value: string; tone?: "green" }) {
  const toneClass = tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex flex-col gap-2 bg-surface px-6 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[22px] font-semibold leading-none tracking-tight ${toneClass}`}>
        {value}
      </div>
    </div>
  );
}

/* ---------- Hot keys ---------- */

function HotKeys() {
  const rows = [
    { k: "sess:fireworks-ai:k_3xQv9Lp", n: "session-cache", ops: "412k" },
    { k: "flag:billing.v2", n: "feature-flags", ops: "284k" },
    { k: "sess:cal.com:k_8nR2Tq", n: "session-cache", ops: "184k" },
    { k: "rl:fireworks-ai:60s", n: "ratelimit-state", ops: "142k" },
    { k: "idem:8a2b…fde2", n: "idempotency", ops: "98k" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Hot keys"
        title="Most-requested keys"
        sub="Last hour, across all namespaces."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {rows.map((r, i) => (
          <div
            key={r.k}
            className={`grid grid-cols-[1fr_auto_120px] items-center gap-6 px-7 py-4 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="truncate font-mono text-[13px] text-fg">{r.k}</span>
            <span className="font-mono text-[12px] text-fg-dim">{r.n}</span>
            <span className="mono-num text-right text-[14px] font-medium">{r.ops}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Shared atoms ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{children}</div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <div className="flex flex-col gap-3">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
        {sub && <p className="text-[14px] text-fg-muted">{sub}</p>}
      </div>
    </div>
  );
}
