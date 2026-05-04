import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/load-balancers")({
  component: LoadBalancersPage,
});

function LoadBalancersPage() {
  return (
    <div className="space-y-16">
      <Header />
      <Hero />
      <Fleet />
      <FocusedLb />
      <SmartRouting />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/network" className="hover:text-fg">network</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">load balancers</span>
      </div>

      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Load balancers</h1>
          <p className="text-[16px] leading-relaxed text-fg-muted">
            Eight pools routing 4.2k requests per second across 47 origins. Two are currently in failover.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/healthchecks"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Health checks
          </Link>
          <Link
            to="/v2/alerts"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Alerts
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New load balancer
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single primary insight
   ========================================================================= */

function Hero() {
  return (
    <section className="space-y-6">
      <Eyebrow>fleet status</Eyebrow>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* Hero stat — incident */}
        <div className="bg-surface p-8">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-amber" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-amber">2 in failover</span>
          </div>
          <div className="mono-num mt-6 text-[72px] font-semibold leading-none tracking-tighter text-fg">
            2<span className="ml-2 text-[28px] font-normal text-fg-muted">/ 8</span>
          </div>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
            <span className="font-mono text-fg">lb-api-prod</span> and{" "}
            <span className="font-mono text-fg">lb-canary-split</span> are routing around failed origins.
            Traffic auto-shifted 14 minutes ago.
          </p>
        </div>

        {/* Supporting stat — throughput */}
        <div className="bg-surface p-8">
          <Eyebrow>routed traffic</Eyebrow>
          <div className="mono-num mt-6 text-[36px] font-semibold leading-none tracking-tighter text-fg">
            4.2k
            <span className="ml-1 text-[16px] font-normal text-fg-muted">req/s</span>
          </div>
          <div className="mt-4 space-y-1 text-[13px] text-fg-muted">
            <div>84% latency-routed</div>
            <div>16% geo-routed</div>
          </div>
        </div>

        {/* Supporting stat — health */}
        <div className="bg-surface p-8">
          <Eyebrow>p99 origin response</Eyebrow>
          <div className="mono-num mt-6 text-[36px] font-semibold leading-none tracking-tighter text-fg">
            184<span className="ml-1 text-[16px] font-normal text-fg-muted">ms</span>
          </div>
          <div className="mt-4 space-y-1 text-[13px]">
            <div className="text-green">12ms faster than yesterday</div>
            <div className="text-fg-muted">99.94% health-check success</div>
          </div>
        </div>
      </div>

      <RelatedLinks />
    </section>
  );
}

function RelatedLinks() {
  const links: Array<{ to: "/v2" | "/v2/network" | "/v2/cdn" | "/v2/dns" | "/v2/gateway" | "/v2/synthetics" | "/v2/topology" | "/v2/deploy" | "/v2/alerts" | "/v2/healthchecks"; label: string }> = [
    { to: "/v2/network", label: "network" },
    { to: "/v2/cdn", label: "cdn" },
    { to: "/v2/dns", label: "dns" },
    { to: "/v2/gateway", label: "gateway" },
    { to: "/v2/healthchecks", label: "health checks" },
    { to: "/v2/synthetics", label: "synthetics" },
    { to: "/v2/topology", label: "topology" },
    { to: "/v2/alerts", label: "alerts" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[13px]">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">related</span>
      {links.map((l) => (
        <Link key={l.to} to={l.to} className="text-fg-muted hover:text-fg">
          {l.label}
        </Link>
      ))}
    </div>
  );
}

/* =========================================================================
   FLEET
   ========================================================================= */

type Lb = {
  id: string;
  name: string;
  kind: "Geo" | "Random" | "Weighted" | "Failover" | "Latency-based" | "Session-affinity";
  origins: number;
  regions: string[];
  rps: string;
  status: "healthy" | "degraded" | "failover";
  p99: string;
  desc: string;
};

const LBS: Lb[] = [
  { id: "lb-api-prod", name: "lb-api-prod", kind: "Latency-based", origins: 10, regions: ["iad", "fra", "sin", "bom"], rps: "1.84k/s", status: "failover", p99: "0.8ms", desc: "Latency-based with geo bias · primary auth-api" },
  { id: "lb-dashboard-edge", name: "lb-dashboard-edge", kind: "Geo", origins: 8, regions: ["iad", "sfo", "lhr", "fra"], rps: "412/s", status: "healthy", p99: "0.6ms", desc: "Geo-routed dashboard · client-region preference" },
  { id: "lb-billing-failover", name: "lb-billing-failover", kind: "Failover", origins: 4, regions: ["iad", "lhr"], rps: "84/s", status: "healthy", p99: "0.7ms", desc: "Stripe-backed billing · primary→secondary" },
  { id: "lb-mail-pool", name: "lb-mail-pool", kind: "Random", origins: 6, regions: ["iad", "fra", "sin"], rps: "212/s", status: "healthy", p99: "1.1ms", desc: "Round-robin to SMTP relays" },
  { id: "lb-ai-providers", name: "lb-ai-providers", kind: "Weighted", origins: 5, regions: ["iad", "lhr"], rps: "1.18k/s", status: "degraded", p99: "1.4ms", desc: "Anthropic 60% · OpenAI 25% · Bedrock 15%" },
  { id: "lb-asia-edge", name: "lb-asia-edge", kind: "Latency-based", origins: 6, regions: ["sin", "bom", "nrt", "icn"], rps: "284/s", status: "healthy", p99: "1.0ms", desc: "Asia-Pacific edge pool · 4 PoPs" },
  { id: "lb-archive-readers", name: "lb-archive-readers", kind: "Session-affinity", origins: 4, regions: ["iad", "fra"], rps: "47/s", status: "healthy", p99: "0.9ms", desc: "Cookie-bound session affinity · 30min TTL" },
  { id: "lb-canary-split", name: "lb-canary-split", kind: "Weighted", origins: 4, regions: ["iad"], rps: "184/s", status: "failover", p99: "0.7ms", desc: "Canary 5% · stable 95% · auto-revert on errors" },
];

function Fleet() {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <Eyebrow>the fleet</Eyebrow>
          <h2 className="text-[24px] font-semibold leading-tight tracking-tight">All load balancers</h2>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">8 total</span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_120px_100px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>name</span>
          <span className="text-right">origins</span>
          <span className="text-right">req/s</span>
          <span className="text-right">status</span>
        </div>
        {LBS.map((lb) => {
          const isFocus = lb.id === "lb-api-prod";
          return (
            <div
              key={lb.id}
              className={`grid grid-cols-[1fr_120px_120px_100px] items-center gap-6 border-b border-line px-6 py-5 last:border-b-0 hover:bg-surface-2 ${
                isFocus ? "bg-surface-2/40" : ""
              }`}
            >
              <div className="min-w-0 space-y-1.5">
                <div className="flex items-center gap-3">
                  <StatusDot status={lb.status} />
                  <span className="font-mono text-[14px] font-semibold text-fg">{lb.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{lb.kind}</span>
                </div>
                <p className="text-[13px] text-fg-muted">{lb.desc}</p>
                <div className="font-mono text-[11px] text-fg-dim pt-1">
                  {lb.regions.join(" · ")}
                </div>
              </div>
              <span className="mono-num text-right text-[16px] text-fg">{lb.origins}</span>
              <span className="mono-num text-right text-[16px] text-fg">{lb.rps}</span>
              <span className="text-right">
                <StatusBadge status={lb.status} />
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   FOCUSED LB · lb-api-prod
   ========================================================================= */

function FocusedLb() {
  return (
    <section className="space-y-8">
      <div className="space-y-3">
        <Eyebrow>open · needs attention</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <StatusDot status="failover" big />
              <h2 className="font-mono text-[28px] font-semibold leading-tight tracking-tight text-fg">lb-api-prod</h2>
              <StatusBadge status="failover" />
            </div>
            <p className="max-w-2xl text-[16px] leading-relaxed text-fg-muted">
              Origin <span className="font-mono text-fg">or_07_bom_a</span> failed 14 minutes ago. Its 8% share was redistributed to neighbouring pools and the load balancer is operating normally on 9 of 10 origins.
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">Force re-check</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">Drain</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas">Edit policy</button>
          </div>
        </div>
      </div>

      {/* Live traffic — hero element */}
      <div className="space-y-4">
        <Eyebrow>live traffic · last 24h</Eyebrow>
        <LiveTrafficChart />
      </div>

      {/* Origin pool */}
      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <div className="space-y-2">
            <Eyebrow>origin pool</Eyebrow>
            <h3 className="text-[18px] font-semibold tracking-tight">10 origins across 4 regions</h3>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            add origin
          </button>
        </div>
        <OriginPool />
      </div>

      {/* Routing */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <Eyebrow>routing diagram</Eyebrow>
          <h3 className="text-[18px] font-semibold tracking-tight">Edge to four regional pools</h3>
          <RoutingDiagram />
        </div>
        <div className="space-y-4">
          <Eyebrow>policy decisions · last 5m</Eyebrow>
          <h3 className="text-[18px] font-semibold tracking-tight">Picks per region</h3>
          <PolicyDecisions />
        </div>
      </div>

      {/* Policy */}
      <div className="space-y-4">
        <Eyebrow>routing policy</Eyebrow>
        <div className="flex items-end justify-between">
          <h3 className="text-[18px] font-semibold tracking-tight">Latency-based with geo bias</h3>
          <span className="font-mono text-[11px] text-fg-dim">revision r_217 · auto-applied</span>
        </div>
        <PolicyEditor />
      </div>

      {/* Configuration trio */}
      <div className="space-y-4">
        <Eyebrow>configuration</Eyebrow>
        <h3 className="text-[18px] font-semibold tracking-tight">Stickiness, health, and failover</h3>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          <div className="bg-surface p-6"><StickinessConfig /></div>
          <div className="bg-surface p-6"><HealthCheckBinding /></div>
          <div className="bg-surface p-6"><FailoverPolicy /></div>
        </div>
      </div>

      {/* Events */}
      <div className="space-y-4">
        <Eyebrow>recent activity</Eyebrow>
        <div className="flex items-end justify-between">
          <h3 className="text-[18px] font-semibold tracking-tight">Failover events</h3>
          <span className="font-mono text-[11px] text-fg-dim">last 24h · 6 events</span>
        </div>
        <FailoverEvents />
      </div>
    </section>
  );
}

/* ------ ORIGIN POOL ------ */

type Origin = {
  id: string;
  region: string;
  weight: number;
  health: "ok" | "fail" | "draining";
  p99: string;
  share: number;
};

const ORIGINS: Origin[] = [
  { id: "or_01_iad_a", region: "iad1", weight: 100, health: "ok", p99: "82ms", share: 24 },
  { id: "or_02_iad_b", region: "iad1", weight: 100, health: "ok", p99: "84ms", share: 22 },
  { id: "or_03_fra_a", region: "fra1", weight: 100, health: "ok", p99: "112ms", share: 14 },
  { id: "or_04_fra_b", region: "fra1", weight: 100, health: "ok", p99: "118ms", share: 12 },
  { id: "or_05_sin_a", region: "sin1", weight: 100, health: "ok", p99: "142ms", share: 10 },
  { id: "or_06_sin_b", region: "sin1", weight: 100, health: "ok", p99: "148ms", share: 8 },
  { id: "or_07_bom_a", region: "bom1", weight: 0, health: "fail", p99: "—", share: 0 },
  { id: "or_08_bom_b", region: "bom1", weight: 100, health: "ok", p99: "184ms", share: 5 },
  { id: "or_09_iad_c", region: "iad1", weight: 50, health: "draining", p99: "84ms", share: 3 },
  { id: "or_10_fra_c", region: "fra1", weight: 100, health: "ok", p99: "118ms", share: 2 },
];

function OriginPool() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_100px_100px_100px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>origin</span>
          <span className="text-right">p99</span>
          <span className="text-right">share</span>
          <span className="text-right">health</span>
        </div>
        {ORIGINS.map((o) => (
          <div
            key={o.id}
            className={`grid grid-cols-[1.4fr_100px_100px_100px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2 ${
              o.health === "fail" ? "bg-red/[0.04]" : ""
            }`}
          >
            <div className="min-w-0 space-y-0.5">
              <div className="font-mono text-[14px] text-fg">{o.id}</div>
              <div className="font-mono text-[11px] text-fg-dim">
                {o.region} · weight {o.weight}
              </div>
            </div>
            <span className={`mono-num text-right text-[14px] ${o.health === "fail" ? "text-red" : "text-fg-muted"}`}>{o.p99}</span>
            <span className={`mono-num text-right text-[14px] ${o.health === "fail" ? "text-red" : "text-fg"}`}>{o.share}%</span>
            <span className="text-right">
              <HealthPill health={o.health} />
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-red/30 bg-red/[0.04] px-6 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-red">incident · 14m ago</div>
        <p className="mt-2 text-[14px] leading-relaxed text-fg">
          <span className="font-mono">or_07_bom_a</span> failed 5 of 5 health checks. Weight set to 0.
          The 8% share redistributed to <span className="font-mono">or_08_bom_b</span> and{" "}
          <span className="font-mono">or_05_sin_a</span>.
        </p>
      </div>
    </div>
  );
}

/* ------ ROUTING DIAGRAM ------ */

function RoutingDiagram() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-surface p-6">
        <svg viewBox="0 0 360 240" className="w-full">
          <defs>
            <marker id="lb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
            </marker>
          </defs>

          {/* incoming edge */}
          <rect x="10" y="100" width="70" height="40" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="45" y="118" textAnchor="middle" className="font-mono fill-fg" fontSize="10">edge</text>
          <text x="45" y="132" textAnchor="middle" className="font-mono fill-fg-dim" fontSize="8">4.2k req/s</text>

          {/* edge → LB */}
          <line x1="80" y1="120" x2="140" y2="120" stroke="var(--color-fg-dim)" strokeWidth="2" markerEnd="url(#lb-arr)" />

          {/* LB diamond */}
          <polygon points="180,90 220,120 180,150 140,120" fill="var(--color-surface-2)" stroke="var(--color-fg)" strokeWidth="1.5" />
          <text x="180" y="118" textAnchor="middle" className="font-mono fill-fg" fontSize="9">lb-api-prod</text>
          <text x="180" y="130" textAnchor="middle" className="font-mono fill-fg-dim" fontSize="7">latency-based</text>

          {/* iad pool (top) */}
          <line x1="220" y1="115" x2="290" y2="40" stroke="var(--color-green)" strokeWidth="3.5" strokeOpacity="0.65" markerEnd="url(#lb-arr)" />
          <rect x="290" y="20" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="320" y="38" textAnchor="middle" className="font-mono fill-fg" fontSize="9">iad1</text>
          <text x="320" y="52" textAnchor="middle" className="font-mono fill-green" fontSize="7">3 origins · 49%</text>

          {/* fra pool */}
          <line x1="220" y1="118" x2="290" y2="92" stroke="var(--color-green)" strokeWidth="2.5" strokeOpacity="0.65" markerEnd="url(#lb-arr)" />
          <rect x="290" y="74" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="320" y="92" textAnchor="middle" className="font-mono fill-fg" fontSize="9">fra1</text>
          <text x="320" y="106" textAnchor="middle" className="font-mono fill-green" fontSize="7">3 origins · 28%</text>

          {/* sin pool */}
          <line x1="220" y1="125" x2="290" y2="148" stroke="var(--color-green)" strokeWidth="2" strokeOpacity="0.65" markerEnd="url(#lb-arr)" />
          <rect x="290" y="130" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="320" y="148" textAnchor="middle" className="font-mono fill-fg" fontSize="9">sin1</text>
          <text x="320" y="162" textAnchor="middle" className="font-mono fill-green" fontSize="7">2 origins · 18%</text>

          {/* bom pool — failed */}
          <line x1="220" y1="130" x2="270" y2="200" stroke="var(--color-red)" strokeWidth="2" strokeOpacity="0.45" strokeDasharray="3 3" />
          <line x1="270" y1="200" x2="290" y2="208" stroke="var(--color-amber)" strokeWidth="1.5" markerEnd="url(#lb-arr)" />
          <rect x="290" y="186" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-red)" strokeOpacity="0.5" />
          <text x="320" y="204" textAnchor="middle" className="font-mono fill-fg" fontSize="9">bom1</text>
          <text x="320" y="218" textAnchor="middle" className="font-mono fill-red" fontSize="7">1/2 failed · 5%</text>
          <circle cx="245" cy="170" r="3" fill="var(--color-red)" />
        </svg>
      </div>
    </div>
  );
}

/* ------ POLICY DECISIONS ------ */

function PolicyDecisions() {
  const rows = [
    { region: "iad", picks: "1,842", primary: "or_01_iad_a", p99: "82ms" },
    { region: "fra", picks: "412", primary: "or_03_fra_a", p99: "112ms" },
    { region: "sin", picks: "284", primary: "or_05_sin_a", p99: "142ms" },
    { region: "bom", picks: "184", primary: "or_08_bom_b", p99: "184ms", warn: true },
    { region: "—", picks: "184", primary: "fallback iad", p99: "82ms", note: true },
  ];
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[60px_1fr_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>region</span>
          <span>primary pick</span>
          <span className="text-right">picks/s</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-[60px_1fr_90px] items-center gap-4 border-b border-line px-6 py-4 last:border-b-0 ${
              r.warn ? "bg-amber/[0.04]" : r.note ? "bg-surface-2/40" : ""
            }`}
          >
            <span className="font-mono text-[14px] uppercase text-fg">{r.region}</span>
            <div className="min-w-0 space-y-0.5">
              <div className="truncate font-mono text-[13px] text-fg-muted">{r.primary}</div>
              <div className={`mono-num font-mono text-[11px] ${r.warn ? "text-amber" : "text-fg-dim"}`}>p99 {r.p99}</div>
            </div>
            <span className="mono-num text-right text-[14px] text-fg">{r.picks}</span>
          </div>
        ))}
      </div>
      <p className="text-[13px] text-fg-muted">
        bom1 fallback engaged. 184/s rerouted to iad1 instead of the bom1 primary.
      </p>
    </div>
  );
}

/* ------ POLICY EDITOR ------ */

function PolicyEditor() {
  const tabs = ["Geo", "Latency", "Failover", "Weighted"];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-3">
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
          {tabs.map((t, i) => (
            <button
              key={t}
              className={`rounded px-3 py-1 ${i === 1 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {t}
            </button>
          ))}
        </div>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas">Save</button>
      </div>
      <pre className="overflow-x-auto px-6 py-5 font-mono text-[13px] leading-relaxed">
{`policy: latency-based
geo_bias: enabled       `}<span className="text-fg-dim"># prefer same-continent origins</span>{`
window: 10s
threshold: p99
fallback: round-robin

`}<span className="text-cyan">when</span>{`:
  client.continent = "asia"   → prefer pool [sin, bom]
  client.continent = "europe" → prefer pool [fra]
  client.continent = "*"      → prefer pool [iad]

`}<span className="text-cyan">then</span>{`:
  pick: lowest_p99
  if origin.health = `}<span className="text-red">fail</span>{` → skip
  if origin.weight = 0     → skip
`}
      </pre>
    </div>
  );
}

/* ------ STICKINESS / HEALTH-CHECK / FAILOVER ------ */

function StickinessConfig() {
  return (
    <div className="space-y-4">
      <div>
        <Eyebrow>stickiness</Eyebrow>
        <div className="mt-2 flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="font-mono text-[13px] text-green">enabled</span>
        </div>
      </div>
      <dl className="space-y-3 text-[13px]">
        <KeyValue k="mode" v="cookie · session-affinity" />
        <KeyValue k="cookie" v="lb_session" />
        <KeyValue k="ttl" v="30 min" />
        <KeyValue k="on-fail" v="re-pick · regenerate cookie" />
      </dl>
      <p className="text-[13px] text-fg-muted">
        ~84% of clients re-routed to the same origin within the TTL window.
      </p>
    </div>
  );
}

function HealthCheckBinding() {
  return (
    <div className="space-y-4">
      <Eyebrow>health-check binding</Eyebrow>
      <Link
        to="/v2/healthchecks"
        className="block rounded-xl border border-cyan/30 bg-cyan/[0.04] px-4 py-3 hover:bg-cyan/[0.08]"
      >
        <div className="font-mono text-[14px] text-cyan">hc-api-prod-deep</div>
        <div className="mt-1 font-mono text-[11px] text-fg-muted">deep · 18 PoP probes · interval 10s</div>
      </Link>
      <dl className="space-y-3 text-[13px]">
        <KeyValue k="type" v="HTTPS · GET /healthz" />
        <KeyValue k="status" v={
          <span className="inline-flex items-center gap-1.5 text-amber">
            <span className="size-1.5 rounded-full bg-amber" />1/10 failing
          </span>
        } />
        <KeyValue k="last result" v="2s ago · 200 OK" />
      </dl>
    </div>
  );
}

function FailoverPolicy() {
  return (
    <div className="space-y-4">
      <Eyebrow>failover policy</Eyebrow>
      <p className="font-mono text-[13px] leading-relaxed text-fg-muted">
        if primary unhealthy for{" "}
        <span className="text-red">3 consecutive</span> checks{" "}
        <span className="text-fg-dim">→</span> drain{" "}
        <span className="text-fg-dim">→</span> reroute. auto-recover on{" "}
        <span className="text-green">5 consecutive</span> passes.
      </p>
      <dl className="space-y-3 text-[13px]">
        <KeyValue k="drain timeout" v="30s" />
        <KeyValue k="on-failover" v="page on-call" />
        <KeyValue k="auto-recover" v={<span className="text-green">enabled · 5/5</span>} />
      </dl>
    </div>
  );
}

/* ------ LIVE TRAFFIC CHART ------ */

function LiveTrafficChart() {
  const buckets = 24;
  const hours = Array.from({ length: buckets }, (_, i) => i);
  const data = hours.map((h) => {
    const isFail = h >= 22;
    return {
      iad: isFail ? 49 : 44,
      fra: isFail ? 28 : 26,
      sin: isFail ? 18 : 17,
      bom: isFail ? 5 : 13,
    };
  });

  const W = 720;
  const H = 200;
  const barW = W / buckets;

  function buildArea(top: (d: typeof data[number]) => number, bot: (d: typeof data[number]) => number) {
    const pts: string[] = [];
    data.forEach((d, i) => {
      const x = i * barW + barW / 2;
      const y = H - (top(d) / 100) * H;
      pts.push(`${i === 0 ? "M" : "L"}${x},${y}`);
    });
    for (let i = data.length - 1; i >= 0; i--) {
      const d = data[i];
      const x = i * barW + barW / 2;
      const y = H - (bot(d) / 100) * H;
      pts.push(`L${x},${y}`);
    }
    pts.push("Z");
    return pts.join(" ");
  }

  const iadArea = buildArea((d) => d.iad, () => 0);
  const fraArea = buildArea((d) => d.iad + d.fra, (d) => d.iad);
  const sinArea = buildArea((d) => d.iad + d.fra + d.sin, (d) => d.iad + d.fra);
  const bomArea = buildArea((d) => d.iad + d.fra + d.sin + d.bom, (d) => d.iad + d.fra + d.sin);

  return (
    <div className="space-y-4 rounded-2xl border border-line bg-surface p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <p className="text-[14px] text-fg-muted">
          Share % per region. Auto-shifted away from bom1 14 minutes ago.
        </p>
        <div className="flex items-center gap-4 font-mono text-[11px]">
          <Legend color="green" label="iad1" />
          <Legend color="cyan" label="fra1" />
          <Legend color="blue" label="sin1" />
          <Legend color="purple" label="bom1" />
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 28}`} className="w-full">
        {[0, 25, 50, 75, 100].map((p) => (
          <line key={p} x1="0" y1={H - (p / 100) * H} x2={W} y2={H - (p / 100) * H} stroke="var(--color-line)" strokeWidth="0.5" />
        ))}
        <path d={iadArea} fill="var(--color-green)" fillOpacity="0.5" />
        <path d={fraArea} fill="var(--color-cyan)" fillOpacity="0.5" />
        <path d={sinArea} fill="var(--color-blue)" fillOpacity="0.5" />
        <path d={bomArea} fill="var(--color-purple)" fillOpacity="0.5" />

        <line x1={22 * barW} y1="0" x2={22 * barW} y2={H} stroke="var(--color-red)" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx={22 * barW} cy={H - (90 / 100) * H} r="3" fill="var(--color-red)" />
        <text x={22 * barW + 8} y={H - (90 / 100) * H + 4} className="font-mono fill-red" fontSize="11">
          14m ago · or_07_bom_a failed
        </text>

        {[0, 6, 12, 18, 23].map((h) => (
          <text key={h} x={h * barW + barW / 2} y={H + 18} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="11">
            {`-${24 - h}h`}
          </text>
        ))}
      </svg>
    </div>
  );
}

/* ------ FAILOVER EVENTS ------ */

function FailoverEvents() {
  const events = [
    { ts: "10:28:14", origin: "or_07_bom_a", from: "ok", to: "fail", reason: "5 consecutive HTTP 503 · circuit opened", duration: "—" },
    { ts: "08:42:18", origin: "or_05_sin_a", from: "ok", to: "draining", reason: "deploy · graceful drain", duration: "30s" },
    { ts: "08:42:48", origin: "or_05_sin_a", from: "draining", to: "ok", reason: "deploy complete · health restored", duration: "—" },
    { ts: "06:12:04", origin: "or_03_fra_a", from: "ok", to: "fail", reason: "TCP timeout 5/5 from lhr probe", duration: "4m 11s" },
    { ts: "06:16:15", origin: "or_03_fra_a", from: "fail", to: "ok", reason: "auto-recover · 5/5 checks passed", duration: "—" },
    { ts: "02:08:22", origin: "or_09_iad_c", from: "ok", to: "draining", reason: "weight reduced 100 → 50 · canary roll", duration: "—" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[90px_1fr_180px_80px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>event</span>
        <span>transition</span>
        <span className="text-right">duration</span>
      </div>
      {events.map((e, i) => {
        const failTone = e.to === "fail" ? "text-red" : e.to === "draining" ? "text-amber" : "text-green";
        return (
          <div
            key={i}
            className={`grid grid-cols-[90px_1fr_180px_80px] items-center gap-6 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2 ${
              e.to === "fail" ? "bg-red/[0.03]" : ""
            }`}
          >
            <span className="mono-num font-mono text-[13px] text-fg-dim">{e.ts}</span>
            <div className="min-w-0 space-y-0.5">
              <div className="font-mono text-[14px] text-fg">{e.origin}</div>
              <div className="truncate text-[13px] text-fg-muted">{e.reason}</div>
            </div>
            <span className="font-mono text-[13px]">
              <span className="text-fg-dim">{e.from}</span>
              <span className="mx-2 text-fg-dim">→</span>
              <span className={failTone}>{e.to}</span>
            </span>
            <span className="mono-num text-right text-[13px] text-fg-muted">{e.duration}</span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   SMART ROUTING
   ========================================================================= */

function SmartRouting() {
  return (
    <section className="space-y-6">
      <Eyebrow>smart routing</Eyebrow>
      <div className="overflow-hidden rounded-2xl border border-cyan/30 bg-cyan/[0.03]">
        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6 bg-surface px-8 py-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">enabled · lb-api-prod</span>
              </div>
              <h3 className="text-[24px] font-semibold leading-tight tracking-tight">
                AI-routed across the backbone
              </h3>
              <p className="max-w-xl text-[14px] leading-relaxed text-fg-muted">
                Routes around congested networks and lossy peering using real-time RTT telemetry from{" "}
                <Link to="/v2/synthetics" className="text-cyan hover:underline">synthetics probes</Link>{" "}
                and the{" "}
                <Link to="/v2/topology" className="text-cyan hover:underline">topology graph</Link>.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-2">
              <SmartStat label="throughput" value="+12%" tone="green" />
              <SmartStat label="p99 latency" value="−18ms" tone="green" />
              <SmartStat label="cost" value="+$0.08/M" tone="amber" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-6 bg-surface px-8 py-8">
            <div className="space-y-2">
              <Eyebrow>status</Eyebrow>
              <div className="font-mono text-[18px] text-cyan">ENABLED</div>
              <div className="font-mono text-[13px] text-fg-dim">applied to 1 of 8 LBs</div>
            </div>
            <button
              type="button"
              className="relative inline-flex h-8 w-16 shrink-0 items-center rounded-full border border-cyan/40 bg-cyan/[0.18] transition-colors"
              aria-pressed="true"
            >
              <span className="absolute right-1 inline-block size-6 rounded-full bg-cyan [box-shadow:0_0_8px_rgba(34,211,238,0.5)]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>
  );
}

function StatusDot({ status, big }: { status: Lb["status"]; big?: boolean }) {
  const tone = status === "healthy" ? "bg-green" : status === "failover" ? "bg-red" : "bg-amber";
  const glow =
    status === "failover" ? "[box-shadow:0_0_8px_rgba(248,113,113,0.6)]" :
    status === "degraded" ? "[box-shadow:0_0_6px_rgba(251,191,36,0.5)]" : "";
  return <span className={`${big ? "size-2.5" : "size-2"} shrink-0 rounded-full ${tone} ${glow}`} />;
}

function StatusBadge({ status }: { status: Lb["status"] }) {
  const cls =
    status === "healthy" ? "text-green" :
    status === "failover" ? "text-red" :
    "text-amber";
  return (
    <span className={`font-mono text-[11px] uppercase tracking-wider ${cls}`}>{status}</span>
  );
}

function HealthPill({ health }: { health: Origin["health"] }) {
  const cls =
    health === "ok" ? "text-green" :
    health === "fail" ? "text-red" :
    "text-amber";
  const label = health === "ok" ? "healthy" : health === "fail" ? "failed" : "draining";
  return <span className={`font-mono text-[11px] uppercase tracking-wider ${cls}`}>{label}</span>;
}

function KeyValue({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line pb-2.5 last:border-b-0 last:pb-0">
      <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{k}</dt>
      <dd className="font-mono text-[13px] text-fg">{v}</dd>
    </div>
  );
}

function Legend({ color, label }: { color: "green" | "cyan" | "blue" | "purple"; label: string }) {
  const cls =
    color === "green" ? "bg-green/70" :
    color === "cyan" ? "bg-cyan/70" :
    color === "blue" ? "bg-blue/70" :
    "bg-purple/70";
  return (
    <span className="inline-flex items-center gap-1.5 text-fg-muted">
      <span className={`size-2 rounded-sm ${cls}`} />{label}
    </span>
  );
}

function SmartStat({ label, value, tone }: { label: string; value: string; tone: "green" | "amber" }) {
  const cls = tone === "green" ? "text-green" : "text-amber";
  return (
    <div className="space-y-1.5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${cls}`}>{value}</div>
    </div>
  );
}
