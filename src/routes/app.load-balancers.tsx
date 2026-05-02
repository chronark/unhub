import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/load-balancers")({
  component: LoadBalancersPage,
});

function LoadBalancersPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <CrossLinks />
      <LbGrid />
      <ExpandedLb />
      <SmartRoutingFooter />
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
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/network" className="hover:text-fg">Network</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Load balancers</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Load balancers</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">8</span> LBs</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">47</span> origins</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
            </span>
            <span className="text-amber">2 in failover state</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">4.2k</span> req/s LB-routed</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/healthchecks"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Health checks
        </Link>
        <Link
          to="/app/alerts"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Alerts
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New load balancer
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
    { lbl: "Load balancers", v: "8", delta: "6 healthy · 2 failover", spark: "M0,16 L20,15 L40,15 L60,15 L80,15" },
    { lbl: "Origins attached", v: "47", delta: "44 healthy · 1 failed · 2 draining", spark: "M0,14 L20,14 L40,14 L60,15 L80,14" },
    { lbl: "Failovers · 24h", v: "2", delta: "bom1 · cdg-edge", color: "amber" as const, spark: "M0,18 L10,18 L20,17 L30,16 L40,12 L50,9 L60,7 L70,7 L80,7" },
    { lbl: "p99 origin response", v: "184", unit: "ms", delta: "↓ 12ms vs prev", up: true, spark: "M0,12 L20,11 L40,12 L60,10 L80,9" },
    { lbl: "Health-check success", v: "99.94", unit: "%", delta: "47 checks · 18 PoP probes", color: "green" as const, spark: "M0,8 L20,8 L40,8 L60,8 L80,8" },
    { lbl: "Geo-routing decisions", v: "4.2k", unit: "/s", delta: "84% latency · 16% geo", spark: "M0,14 L20,12 L40,11 L60,9 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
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
   CROSS LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<{ to: "/app" | "/app/network" | "/app/cdn" | "/app/dns" | "/app/gateway" | "/app/synthetics" | "/app/topology" | "/app/deploy" | "/app/alerts" | "/app/healthchecks"; label: string }> = [
    { to: "/app/network", label: "network" },
    { to: "/app/cdn", label: "cdn" },
    { to: "/app/dns", label: "dns" },
    { to: "/app/gateway", label: "gateway" },
    { to: "/app/healthchecks", label: "health checks" },
    { to: "/app/synthetics", label: "synthetics" },
    { to: "/app/topology", label: "topology" },
    { to: "/app/alerts", label: "alerts" },
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">related</span>
      {links.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg"
        >
          {l.label}
        </Link>
      ))}
      <span className="ml-auto font-mono text-[10px] text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   LB GRID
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
  expanded?: boolean;
};

const LBS: Lb[] = [
  { id: "lb-api-prod", name: "lb-api-prod", kind: "Latency-based", origins: 10, regions: ["iad", "fra", "sin", "bom"], rps: "1.84k/s", status: "failover", p99: "0.8ms", desc: "Latency-based with geo bias · 4 region pools · primary auth-api" },
  { id: "lb-dashboard-edge", name: "lb-dashboard-edge", kind: "Geo", origins: 8, regions: ["iad", "sfo", "lhr", "fra"], rps: "412/s", status: "healthy", p99: "0.6ms", desc: "Geo-routed dashboard · client-region preference" },
  { id: "lb-billing-failover", name: "lb-billing-failover", kind: "Failover", origins: 4, regions: ["iad", "lhr"], rps: "84/s", status: "healthy", p99: "0.7ms", desc: "Stripe-backed billing · primary→secondary · 5min recovery" },
  { id: "lb-mail-pool", name: "lb-mail-pool", kind: "Random", origins: 6, regions: ["iad", "fra", "sin"], rps: "212/s", status: "healthy", p99: "1.1ms", desc: "Round-robin to SMTP relays · sticky session disabled" },
  { id: "lb-ai-providers", name: "lb-ai-providers", kind: "Weighted", origins: 5, regions: ["iad", "lhr"], rps: "1.18k/s", status: "degraded", p99: "1.4ms", desc: "Anthropic 60% · OpenAI 25% · Bedrock 15% · cost-optimized" },
  { id: "lb-asia-edge", name: "lb-asia-edge", kind: "Latency-based", origins: 6, regions: ["sin", "bom", "nrt", "icn"], rps: "284/s", status: "healthy", p99: "1.0ms", desc: "Asia-Pacific edge pool · latency-routed across 4 PoPs" },
  { id: "lb-archive-readers", name: "lb-archive-readers", kind: "Session-affinity", origins: 4, regions: ["iad", "fra"], rps: "47/s", status: "healthy", p99: "0.9ms", desc: "Cookie-bound session affinity · 30min TTL · cold-storage reads" },
  { id: "lb-canary-split", name: "lb-canary-split", kind: "Weighted", origins: 4, regions: ["iad"], rps: "184/s", status: "failover", p99: "0.7ms", desc: "Canary 5% · stable 95% · auto-revert on error spike" },
];

function LbGrid() {
  return (
    <section className="mb-4">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-[13px] font-medium">Load balancers</h3>
        <span className="font-mono text-[10px] text-fg-dim">8 LBs · click a card for details</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {LBS.map((lb) => <LbCard key={lb.id} lb={lb} />)}
      </div>
    </section>
  );
}

function LbCard({ lb }: { lb: Lb }) {
  const tone = lb.status === "healthy" ? "green" : lb.status === "failover" ? "red" : "amber";
  const toneClass =
    lb.status === "healthy" ? "text-green border-green/30 bg-green/[0.05]" :
    lb.status === "failover" ? "text-red border-red/30 bg-red/[0.05]" :
    "text-amber border-amber/30 bg-amber/[0.05]";
  const isExpanded = lb.id === "lb-api-prod";
  return (
    <div
      className={`flex flex-col gap-2.5 rounded-xl border bg-surface p-4 hover:bg-surface-2 ${
        isExpanded ? "border-fg/40 ring-1 ring-fg/10" : "border-line"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full bg-${tone} ${
          lb.status === "failover" ? "[box-shadow:0_0_6px_rgba(248,113,113,0.55)]" :
          lb.status === "degraded" ? "[box-shadow:0_0_5px_rgba(251,191,36,0.45)]" : ""
        }`} />
        <span className="font-mono text-[12px] font-semibold text-fg truncate">{lb.name}</span>
        {isExpanded && (
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
            open
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${toneClass}`}>
          {lb.status}
        </span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
          {lb.kind}
        </span>
      </div>
      <p className="text-[11px] text-fg-muted">{lb.desc}</p>
      <div className="grid grid-cols-3 gap-2 border-t border-line pt-2.5 font-mono text-[10px]">
        <div>
          <div className="text-fg-dim uppercase tracking-wider">origins</div>
          <div className="mono-num text-[12px] text-fg">{lb.origins}</div>
        </div>
        <div>
          <div className="text-fg-dim uppercase tracking-wider">req/s</div>
          <div className="mono-num text-[12px] text-fg">{lb.rps}</div>
        </div>
        <div>
          <div className="text-fg-dim uppercase tracking-wider">lb p99</div>
          <div className="mono-num text-[12px] text-fg">{lb.p99}</div>
        </div>
      </div>
      <div className="flex flex-wrap gap-1">
        {lb.regions.map((r) => (
          <span key={r} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">{r}</span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   EXPANDED LB · lb-api-prod
   ========================================================================= */

function ExpandedLb() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-fg/30 bg-surface ring-1 ring-fg/5">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.6)]" />
            <h3 className="font-mono text-[14px] font-semibold text-fg">lb-api-prod</h3>
            <span className="rounded-full border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">
              failover
            </span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
              Latency-based
            </span>
          </div>
          <div className="mt-1 text-[11px] text-fg-muted">
            10 origins across 4 regions · primary auth-api pool · bom1 origin failed 14m ago — traffic auto-shifted
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↻ Force re-check</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⇄ Drain</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Edit policy</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1fr]">
        <div className="bg-surface p-5">
          <OriginPool />
        </div>
        <div className="bg-surface p-5">
          <RoutingDiagram />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface p-5">
          <PolicyEditor />
        </div>
        <div className="bg-surface p-5">
          <PolicyDecisions />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-3">
        <div className="bg-surface p-5">
          <StickinessConfig />
        </div>
        <div className="bg-surface p-5">
          <HealthCheckBinding />
        </div>
        <div className="bg-surface p-5">
          <FailoverPolicy />
        </div>
      </div>

      <div className="border-t border-line p-5">
        <LiveTrafficChart />
      </div>

      <div className="border-t border-line p-5">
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
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Origin pool</h4>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">10 origins · 4 regions · 1 failed · 1 draining</div>
        </div>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
          + add
        </button>
      </div>
      <div className="grid grid-cols-[1fr_50px_70px_60px_50px_30px] gap-2 border-b border-line pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>id · region</span>
        <span className="text-right">weight</span>
        <span className="text-right">p99</span>
        <span className="text-right">share</span>
        <span className="text-right">health</span>
        <span />
      </div>
      <div>
        {ORIGINS.map((o) => {
          const tone = o.health === "ok" ? "green" : o.health === "fail" ? "red" : "amber";
          const symbol = o.health === "ok" ? "✓" : o.health === "fail" ? "✕" : "~";
          return (
            <div
              key={o.id}
              className={`grid grid-cols-[1fr_50px_70px_60px_50px_30px] items-center gap-2 border-t border-line py-1.5 text-[11px] hover:bg-surface-2 ${
                o.health === "fail" ? "bg-red/[0.04]" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] text-fg">{o.id}</div>
                <div className="font-mono text-[9px] text-fg-dim">{o.region}</div>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className="mono-num text-[10px] text-fg-muted">{o.weight}</span>
                <span className="h-1 w-12 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${o.health === "fail" ? "bg-red" : "bg-fg-muted"}`} style={{ width: `${o.weight}%` }} />
                </span>
              </div>
              <span className={`mono-num text-right text-[11px] ${o.health === "fail" ? "text-red" : "text-fg-muted"}`}>{o.p99}</span>
              <span className={`mono-num text-right text-[11px] ${o.health === "fail" ? "text-red" : "text-fg"}`}>{o.share}%</span>
              <span className={`text-right font-mono text-[11px] text-${tone} ${o.health === "fail" ? "[text-shadow:0_0_4px_rgba(248,113,113,0.55)]" : ""}`}>
                {symbol}
              </span>
              <button className="text-right font-mono text-[14px] text-fg-dim hover:text-fg">⋯</button>
            </div>
          );
        })}
      </div>
      <div className="mt-3 rounded-md border border-red/30 bg-red/[0.04] px-3 py-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-red/80">incident · 14m ago</div>
        <div className="mt-0.5 text-[11px] text-fg">
          <span className="font-mono text-fg">or_07_bom_a</span> health-check failed 5/5 · weight set to 0 · share 8% redistributed to{" "}
          <span className="font-mono text-fg">or_08_bom_b</span> + <span className="font-mono text-fg">or_05_sin_a</span>
        </div>
      </div>
    </div>
  );
}

/* ------ ROUTING DIAGRAM ------ */

function RoutingDiagram() {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Routing diagram</h4>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">Edge → LB → 4 regional origin pools · line weight ∝ traffic share</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">live</span>
      </div>
      <svg viewBox="0 0 360 240" className="w-full">
        <defs>
          <marker id="lb-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
          </marker>
          <marker id="lb-arr-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-red)" />
          </marker>
        </defs>

        {/* incoming edge */}
        <rect x="10" y="100" width="70" height="40" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="45" y="118" textAnchor="middle" className="font-mono fill-fg" fontSize="10">edge</text>
        <text x="45" y="132" textAnchor="middle" className="font-mono fill-fg-dim" fontSize="8">4.2k req/s</text>

        {/* edge → LB */}
        <line x1="80" y1="120" x2="140" y2="120" stroke="var(--color-fg-dim)" strokeWidth="2.5" markerEnd="url(#lb-arr)" />

        {/* LB diamond */}
        <polygon points="180,90 220,120 180,150 140,120" fill="var(--color-surface-2)" stroke="var(--color-fg)" strokeWidth="1.5" />
        <text x="180" y="118" textAnchor="middle" className="font-mono fill-fg" fontSize="9">lb-api-prod</text>
        <text x="180" y="130" textAnchor="middle" className="font-mono fill-fg-dim" fontSize="7">latency-based</text>

        {/* LB → 4 pools */}
        {/* iad pool (top) */}
        <line x1="220" y1="115" x2="290" y2="40" stroke="var(--color-green)" strokeWidth="4" strokeOpacity="0.7" markerEnd="url(#lb-arr)" />
        <rect x="290" y="20" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="320" y="38" textAnchor="middle" className="font-mono fill-fg" fontSize="9">iad1</text>
        <text x="320" y="52" textAnchor="middle" className="font-mono fill-green" fontSize="7">3 origins · 49%</text>

        {/* fra pool */}
        <line x1="220" y1="118" x2="290" y2="92" stroke="var(--color-green)" strokeWidth="3" strokeOpacity="0.7" markerEnd="url(#lb-arr)" />
        <rect x="290" y="74" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="320" y="92" textAnchor="middle" className="font-mono fill-fg" fontSize="9">fra1</text>
        <text x="320" y="106" textAnchor="middle" className="font-mono fill-green" fontSize="7">3 origins · 28%</text>

        {/* sin pool */}
        <line x1="220" y1="125" x2="290" y2="148" stroke="var(--color-green)" strokeWidth="2" strokeOpacity="0.7" markerEnd="url(#lb-arr)" />
        <rect x="290" y="130" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="320" y="148" textAnchor="middle" className="font-mono fill-fg" fontSize="9">sin1</text>
        <text x="320" y="162" textAnchor="middle" className="font-mono fill-green" fontSize="7">2 origins · 18%</text>

        {/* bom pool — failed line */}
        <line x1="220" y1="130" x2="270" y2="200" stroke="var(--color-red)" strokeWidth="3" strokeOpacity="0.45" strokeDasharray="3 3" className="animate-pulse" />
        <line x1="270" y1="200" x2="290" y2="208" stroke="var(--color-amber)" strokeWidth="1.5" markerEnd="url(#lb-arr)" />
        <rect x="290" y="186" width="60" height="40" rx="4" fill="var(--color-surface-2)" stroke="var(--color-red)" strokeOpacity="0.5" />
        <text x="320" y="204" textAnchor="middle" className="font-mono fill-fg" fontSize="9">bom1</text>
        <text x="320" y="218" textAnchor="middle" className="font-mono fill-red" fontSize="7">1/2 failed · 5%</text>
        <circle cx="245" cy="170" r="4" fill="var(--color-red)" className="animate-pulse" />
        <text x="252" y="173" className="font-mono fill-red" fontSize="7">severed</text>
      </svg>
      <div className="mt-3 grid grid-cols-4 gap-2 font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">iad1</div>
          <div className="mono-num text-[11px] text-green">49%</div>
        </div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">fra1</div>
          <div className="mono-num text-[11px] text-green">28%</div>
        </div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">sin1</div>
          <div className="mono-num text-[11px] text-green">18%</div>
        </div>
        <div className="rounded border border-red/30 bg-red/[0.04] px-2 py-1.5">
          <div className="text-red/80 uppercase tracking-wider">bom1</div>
          <div className="mono-num text-[11px] text-red">5%</div>
        </div>
      </div>
    </div>
  );
}

/* ------ POLICY EDITOR ------ */

function PolicyEditor() {
  const tabs = ["Geo", "Latency", "Failover", "Weighted"];
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Routing policy</h4>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">Latency-based with geo bias · revision r_217 · auto-applied</div>
        </div>
        <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Save</button>
      </div>

      <div className="mb-3 flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
        {tabs.map((t, i) => (
          <button
            key={t}
            className={`flex-1 rounded px-2 py-1 ${
              i === 1 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {t}{i === 1 && <span className="ml-1 text-fg-dim">·active</span>}
          </button>
        ))}
      </div>

      <pre className="overflow-x-auto rounded-md border border-line bg-surface-2/50 p-3 font-mono text-[11px] leading-relaxed">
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

function PolicyDecisions() {
  const rows = [
    { region: "iad", picks: "1,842", primary: "or_01_iad_a", p99: "82ms" },
    { region: "fra", picks: "412", primary: "or_03_fra_a", p99: "112ms" },
    { region: "sin", picks: "284", primary: "or_05_sin_a", p99: "142ms" },
    { region: "bom", picks: "184", primary: "or_08_bom_b", p99: "184ms", warn: true },
    { region: "—", picks: "184", primary: "fallback iad", p99: "82ms", note: true },
  ];
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h4 className="text-[12px] font-semibold">Decisions per region</h4>
        <span className="font-mono text-[10px] text-fg-dim">last 5m</span>
      </div>
      <div className="grid grid-cols-[40px_1fr_60px_70px] gap-2 border-b border-line pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>region</span>
        <span>primary pick</span>
        <span className="text-right">picks/s</span>
        <span className="text-right">p99</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className={`grid grid-cols-[40px_1fr_60px_70px] items-center gap-2 border-t border-line py-1.5 text-[11px] ${
            r.warn ? "bg-amber/[0.03]" : r.note ? "bg-surface-2/40" : ""
          }`}
        >
          <span className="font-mono text-[11px] uppercase text-fg">{r.region}</span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{r.primary}</span>
          <span className="mono-num text-right text-[11px] text-fg">{r.picks}</span>
          <span className={`mono-num text-right text-[11px] ${r.warn ? "text-amber" : "text-fg-muted"}`}>{r.p99}</span>
        </div>
      ))}
      <div className="mt-3 rounded-md border border-line bg-surface-2/40 px-3 py-2 font-mono text-[10px] text-fg-muted">
        <span className="text-fg-dim">note · </span>
        bom1 fallback engaged · routing 184/s to iad1 instead of bom1 primary
      </div>
    </div>
  );
}

/* ------ STICKINESS / HEALTH-CHECK BINDING / FAILOVER ------ */

function StickinessConfig() {
  return (
    <div>
      <h4 className="mb-2 text-[12px] font-semibold">Stickiness</h4>
      <div className="mb-3 flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-green" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-green">enabled</span>
      </div>
      <div className="space-y-2 text-[11px]">
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">mode</span>
          <span className="font-mono text-fg">cookie · session-affinity</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">cookie</span>
          <span className="font-mono text-fg">lb_session</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">ttl</span>
          <span className="font-mono text-fg">30min</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">on-fail</span>
          <span className="font-mono text-fg">re-pick · regenerate cookie</span>
        </div>
      </div>
      <div className="mt-3 font-mono text-[10px] text-fg-dim">
        ~84% of clients re-routed to same origin within TTL window
      </div>
    </div>
  );
}

function HealthCheckBinding() {
  return (
    <div>
      <h4 className="mb-2 text-[12px] font-semibold">Health-check binding</h4>
      <Link
        to="/app/healthchecks"
        className="mb-3 flex items-center justify-between rounded-md border border-cyan/30 bg-cyan/[0.04] px-3 py-2 hover:bg-cyan/[0.08]"
      >
        <div>
          <div className="font-mono text-[11px] text-cyan">hc-api-prod-deep</div>
          <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted">deep · 18 PoP probes · interval 10s</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">↗</span>
      </Link>
      <div className="space-y-2 text-[11px]">
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">type</span>
          <span className="font-mono text-fg">HTTPS · GET /healthz</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">status</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
            1/10 origin failing
          </span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">last result</span>
          <span className="font-mono text-fg">2s ago · 200 OK</span>
        </div>
      </div>
    </div>
  );
}

function FailoverPolicy() {
  return (
    <div>
      <h4 className="mb-2 text-[12px] font-semibold">Failover policy</h4>
      <div className="mb-3 rounded-md border border-line bg-surface-2/40 p-3 font-mono text-[11px] leading-relaxed text-fg-muted">
        if primary unhealthy for{" "}
        <span className="text-red">3 consecutive</span> checks{" "}
        <span className="text-fg-dim">→</span> drain{" "}
        <span className="text-fg-dim">→</span> reroute<br />
        <span className="text-fg-dim">auto-recover when </span>
        <span className="text-green">5 consecutive</span> checks pass
      </div>
      <div className="space-y-1.5 text-[11px]">
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">drain timeout</span>
          <span className="font-mono text-fg">30s</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">on-failover</span>
          <span className="font-mono text-fg">page on-call</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">auto-recover</span>
          <span className="font-mono text-green">enabled · 5/5</span>
        </div>
      </div>
    </div>
  );
}

/* ------ LIVE TRAFFIC CHART ------ */

function LiveTrafficChart() {
  // 24h stacked area · 24 hourly buckets · 4 region pools
  const buckets = 24;
  const hours = Array.from({ length: buckets }, (_, i) => i);
  // baseline shares per region (iad, fra, sin, bom). bom drops to ~0 at 14m ago (last bucket-ish ~22-23)
  const data = hours.map((h) => {
    const isFail = h >= 22;
    return {
      iad: isFail ? 49 : 44,
      fra: isFail ? 28 : 26,
      sin: isFail ? 18 : 17,
      bom: isFail ? 5 : 13,
    };
  });

  // total at each bucket = 100. Stacked area paths.
  const W = 720;
  const H = 140;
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
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Live traffic · stacked by region · 24h</h4>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">share % per origin region · auto-shifted away from bom1 at 14m ago</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-green/70" />iad1</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-cyan/70" />fra1</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-blue/70" />sin1</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-purple/70" />bom1</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H + 24}`} className="w-full">
        {/* gridlines */}
        {[0, 25, 50, 75, 100].map((p) => (
          <line key={p} x1="0" y1={H - (p / 100) * H} x2={W} y2={H - (p / 100) * H} stroke="var(--color-line)" strokeWidth="0.5" />
        ))}
        {/* stacked areas */}
        <path d={iadArea} fill="var(--color-green)" fillOpacity="0.5" />
        <path d={fraArea} fill="var(--color-cyan)" fillOpacity="0.5" />
        <path d={sinArea} fill="var(--color-blue)" fillOpacity="0.5" />
        <path d={bomArea} fill="var(--color-purple)" fillOpacity="0.5" />

        {/* failure annotation */}
        <line x1={22 * barW} y1="0" x2={22 * barW} y2={H} stroke="var(--color-red)" strokeWidth="1" strokeDasharray="2 2" />
        <circle cx={22 * barW} cy={H - (90 / 100) * H} r="3" fill="var(--color-red)" />
        <text x={22 * barW + 6} y={H - (90 / 100) * H + 4} className="font-mono fill-red" fontSize="9">
          14m ago · or_07_bom_a failed · drained
        </text>

        {/* hour ticks */}
        {[0, 6, 12, 18, 23].map((h) => (
          <text key={h} x={h * barW + barW / 2} y={H + 14} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="9">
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
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h4 className="text-[12px] font-semibold">Recent failover events</h4>
        <span className="font-mono text-[10px] text-fg-dim">last 24h · 6 events</span>
      </div>
      <div className="grid grid-cols-[80px_140px_140px_1fr_60px] gap-2 border-b border-line pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>origin</span>
        <span>transition</span>
        <span>reason</span>
        <span className="text-right">dur</span>
      </div>
      {events.map((e, i) => {
        const failTone = e.to === "fail" ? "text-red" : e.to === "draining" ? "text-amber" : "text-green";
        return (
          <div
            key={i}
            className={`grid grid-cols-[80px_140px_140px_1fr_60px] items-center gap-2 border-t border-line py-1.5 text-[11px] hover:bg-surface-2 ${
              e.to === "fail" ? "bg-red/[0.03]" : ""
            }`}
          >
            <span className="font-mono text-[10px] text-fg-dim mono-num">{e.ts}</span>
            <span className="truncate font-mono text-[11px] text-fg">{e.origin}</span>
            <span className="font-mono text-[10px]">
              <span className="text-fg-dim">{e.from}</span>
              <span className="mx-1 text-fg-dim">→</span>
              <span className={failTone}>{e.to}</span>
            </span>
            <span className="truncate text-[11px] text-fg-muted">{e.reason}</span>
            <span className="mono-num text-right text-[10px] text-fg-dim">{e.duration}</span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   ARGO-STYLE SMART ROUTING FOOTER
   ========================================================================= */

function SmartRoutingFooter() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-cyan/[0.03]">
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-5 py-4">
          <div className="flex items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-cyan/30 bg-cyan/[0.06] font-mono text-[14px] text-cyan">
              ⤳
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-[13px] font-semibold text-fg">Argo-style smart routing</h4>
                <span className="rounded-full border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                  enabled · lb-api-prod
                </span>
              </div>
              <p className="mt-1 text-[11px] text-fg-muted">
                AI-routed across the backbone · routes around congested networks and lossy peering · uses real-time RTT telemetry from{" "}
                <Link to="/app/synthetics" className="text-cyan hover:underline">synthetics probes</Link>{" "}
                and{" "}
                <Link to="/app/topology" className="text-cyan hover:underline">topology graph</Link>.
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
                <div className="rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
                  <div className="text-fg-dim uppercase tracking-wider">throughput</div>
                  <div className="mono-num mt-0.5 text-[12px] text-green">+12%</div>
                </div>
                <div className="rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
                  <div className="text-fg-dim uppercase tracking-wider">p99 latency</div>
                  <div className="mono-num mt-0.5 text-[12px] text-green">−18ms</div>
                </div>
                <div className="rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
                  <div className="text-fg-dim uppercase tracking-wider">cost</div>
                  <div className="mono-num mt-0.5 text-[12px] text-amber">+$0.08/M req</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between bg-surface px-5 py-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">smart routing</div>
            <div className="mt-1 font-mono text-[16px] text-cyan">ENABLED</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">applied to 1 of 8 LBs</div>
          </div>
          <button
            type="button"
            className="relative inline-flex h-7 w-14 items-center rounded-full border border-cyan/40 bg-cyan/[0.18] transition-colors"
            aria-pressed="true"
          >
            <span className="absolute right-1 inline-block size-5 rounded-full bg-cyan shadow [box-shadow:0_0_8px_rgba(34,211,238,0.5)]" />
          </button>
        </div>
      </div>
    </section>
  );
}
