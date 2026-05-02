import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/mesh")({
  component: MeshPage,
});

function MeshPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <MeshServices />
      <MeshGraph />
      <SelectedEdge />
      <TrafficPolicies />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <CertificateAuthority />
        <IdentityAuthz />
      </div>
      <OutlierDetections />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <WasmFilters />
        <RightStack />
      </div>
      <FooterStrip />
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
          <span className="text-fg">Service mesh</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Service mesh</h1>
          <span className="rounded border border-cyan/40 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            mtls strict
          </span>
        </div>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">47</strong> services in mesh ·{" "}
          mTLS enforced ·{" "}
          <strong className="text-fg">4.2k</strong> req/s sidecar-routed ·{" "}
          <strong className="text-fg">12</strong> traffic policies
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ↻ Reload sidecars
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⤓ Export config
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New policy
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; sub: string; tone?: "green" | "amber" | "red" }> = [
    { lbl: "Services", v: "47", sub: "all sidecar-injected" },
    { lbl: "mTLS coverage", v: "100%", sub: "strict mode", tone: "green" },
    { lbl: "Sidecar version", v: "1.21.4", sub: "homogeneous", tone: "green" },
    { lbl: "Mesh req/s", v: "4.2k", sub: "+ 312/s east-west" },
    { lbl: "Failed mTLS · 24h", v: "0", sub: "no handshake errors", tone: "green" },
    { lbl: "Virtual services", v: "12", sub: "8 active · 4 canary" },
    { lbl: "Outliers · 24h", v: "4", sub: "auto-ejected", tone: "amber" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4 lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-4 hover:bg-surface-2">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div
            className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${
              x.tone === "amber" ? "text-amber" : x.tone === "red" ? "text-red" : x.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
          </div>
          <div className="mono-num mt-0.5 text-[11px] text-fg-muted">{x.sub}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SERVICES IN MESH (~14 rows)
   ========================================================================= */

type MeshSvc = {
  name: string;
  ns: string;
  ver: string;
  inj: boolean;
  mode: "STRICT" | "PERMISSIVE";
  inb: string;
  outb: string;
  err: string;
  p99: string;
  updated: string;
  warn?: boolean;
};

const SERVICES: MeshSvc[] = [
  { name: "auth-api", ns: "auth", ver: "1.21.4", inj: true, mode: "STRICT", inb: "1,842/s", outb: "412/s", err: "0.01%", p99: "0.4ms", updated: "12d" },
  { name: "billing-worker", ns: "billing", ver: "1.21.4", inj: true, mode: "STRICT", inb: "412/s", outb: "184/s", err: "0.04%", p99: "0.6ms", updated: "12d" },
  { name: "mail-service", ns: "mail", ver: "1.21.4", inj: true, mode: "PERMISSIVE", inb: "184/s", outb: "84/s", err: "0.31%", p99: "0.8ms", updated: "8d", warn: true },
  { name: "webhook-dispatcher", ns: "webhooks", ver: "1.21.4", inj: true, mode: "STRICT", inb: "812/s", outb: "1,842/s", err: "0.02%", p99: "0.5ms", updated: "12d" },
  { name: "analytics-ingestor", ns: "analytics", ver: "1.21.4", inj: true, mode: "STRICT", inb: "1,472/s", outb: "284/s", err: "0.00%", p99: "0.3ms", updated: "12d" },
  { name: "billing-cron", ns: "billing", ver: "1.21.4", inj: true, mode: "STRICT", inb: "—", outb: "12/s", err: "0.00%", p99: "0.4ms", updated: "12d" },
  { name: "audit-service", ns: "audit", ver: "1.21.4", inj: true, mode: "STRICT", inb: "284/s", outb: "12/s", err: "0.00%", p99: "0.4ms", updated: "12d" },
  { name: "ai-inference", ns: "ai", ver: "1.21.4", inj: true, mode: "STRICT", inb: "84/s", outb: "284/s", err: "0.12%", p99: "0.7ms", updated: "12d" },
  { name: "stripe-client", ns: "billing", ver: "1.21.4", inj: true, mode: "STRICT", inb: "184/s", outb: "—", err: "0.04%", p99: "0.4ms", updated: "12d" },
  { name: "postgres-primary", ns: "data", ver: "1.21.4", inj: true, mode: "STRICT", inb: "812/s", outb: "—", err: "0.00%", p99: "0.3ms", updated: "12d" },
  { name: "kv-sessions", ns: "data", ver: "1.21.4", inj: true, mode: "STRICT", inb: "1,472/s", outb: "—", err: "0.00%", p99: "0.2ms", updated: "12d" },
  { name: "kv-ratelimits", ns: "data", ver: "1.21.4", inj: true, mode: "STRICT", inb: "412/s", outb: "—", err: "0.00%", p99: "0.2ms", updated: "12d" },
  { name: "search-api", ns: "search", ver: "1.21.4", inj: true, mode: "STRICT", inb: "184/s", outb: "84/s", err: "0.02%", p99: "0.5ms", updated: "12d" },
  { name: "image-resizer", ns: "media", ver: "1.21.4", inj: true, mode: "STRICT", inb: "84/s", outb: "12/s", err: "0.00%", p99: "0.4ms", updated: "12d" },
];

function MeshServices() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Services in mesh</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 of 47 · all sidecars on 1.21.4 · scrape interval 2s</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">strict 13</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">permissive 1</span>
          <Link to="/app/deploys" className="ml-2 text-fg-muted hover:text-fg">All services →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[160px_90px_70px_50px_100px_100px_90px_60px_60px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>service</span>
        <span>namespace</span>
        <span>version</span>
        <span className="text-center">inj</span>
        <span>mtls</span>
        <span className="text-right">inbound</span>
        <span className="text-right">outbound</span>
        <span className="text-right">err</span>
        <span className="text-right">p99</span>
        <span className="text-right">updated</span>
      </div>
      {SERVICES.map((s) => (
        <Link
          key={s.name}
          to="/app/deploy"
          className={`grid grid-cols-[160px_90px_70px_50px_100px_100px_90px_60px_60px_60px] items-center gap-3 border-t border-line px-5 py-2 text-xs hover:bg-surface-2 ${s.warn ? "bg-amber/[0.03]" : ""}`}
        >
          <span className="truncate font-medium text-[12.5px] text-fg">{s.name}</span>
          <span className="font-mono text-[11px] text-fg-muted">{s.ns}</span>
          <span className="font-mono text-[11px] text-fg-muted">{s.ver}</span>
          <span className="text-center text-green">✓</span>
          <span className={`font-mono text-[10px] uppercase tracking-wider ${s.mode === "PERMISSIVE" ? "text-amber" : "text-green"}`}>{s.mode.toLowerCase()}</span>
          <span className="mono-num text-right font-mono text-[11px] text-fg">{s.inb}</span>
          <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{s.outb}</span>
          <span className={`mono-num text-right font-mono text-[11px] ${s.warn ? "text-amber" : Number.parseFloat(s.err) > 0.1 ? "text-amber" : "text-fg"}`}>{s.err}</span>
          <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{s.p99}</span>
          <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{s.updated}</span>
        </Link>
      ))}
    </section>
  );
}

/* =========================================================================
   MESH GRAPH (live SVG)
   ========================================================================= */

type MNode = { id: string; name: string; x: number; y: number; size: number; color: string };
type MEdge = { from: string; to: string; mtls: boolean; weight: number; rps?: string; selected?: boolean };

const MNODES: MNode[] = [
  { id: "gateway", name: "gateway", x: 40, y: 250, size: 30, color: "var(--color-cyan)" },
  { id: "auth-api", name: "auth-api", x: 220, y: 90, size: 38, color: "var(--color-blue)" },
  { id: "billing-worker", name: "billing-worker", x: 220, y: 200, size: 26, color: "var(--color-blue)" },
  { id: "mail-service", name: "mail-service", x: 220, y: 310, size: 22, color: "var(--color-blue)" },
  { id: "webhook-dispatcher", name: "webhook-dispatcher", x: 220, y: 420, size: 28, color: "var(--color-blue)" },
  { id: "analytics-ingestor", name: "analytics", x: 220, y: 510, size: 24, color: "var(--color-blue)" },
  { id: "ai-inference", name: "ai-inference", x: 420, y: 60, size: 20, color: "var(--color-purple)" },
  { id: "auth-api-fast", name: "auth-api · v2 canary", x: 420, y: 130, size: 18, color: "var(--color-cyan)" },
  { id: "postgres-primary", name: "postgres-primary", x: 600, y: 90, size: 30, color: "var(--color-purple)" },
  { id: "kv-sessions", name: "kv-sessions", x: 600, y: 180, size: 26, color: "var(--color-green)" },
  { id: "kv-ratelimits", name: "kv-ratelimits", x: 600, y: 250, size: 22, color: "var(--color-green)" },
  { id: "stripe-client", name: "stripe-client", x: 420, y: 230, size: 20, color: "#7c3aed" },
  { id: "audit-service", name: "audit-service", x: 600, y: 380, size: 22, color: "var(--color-blue)" },
  { id: "search-api", name: "search-api", x: 420, y: 470, size: 18, color: "var(--color-blue)" },
];

const MEDGES: MEdge[] = [
  { from: "gateway", to: "auth-api", mtls: true, weight: 4, rps: "1.8k/s" },
  { from: "gateway", to: "billing-worker", mtls: true, weight: 2 },
  { from: "gateway", to: "mail-service", mtls: false, weight: 1 },
  { from: "gateway", to: "webhook-dispatcher", mtls: true, weight: 2 },
  { from: "gateway", to: "analytics-ingestor", mtls: true, weight: 3 },
  { from: "auth-api", to: "postgres-primary", mtls: true, weight: 3, rps: "412/s", selected: true },
  { from: "auth-api", to: "kv-sessions", mtls: true, weight: 4 },
  { from: "auth-api", to: "kv-ratelimits", mtls: true, weight: 2 },
  { from: "auth-api", to: "auth-api-fast", mtls: true, weight: 1 },
  { from: "auth-api", to: "ai-inference", mtls: true, weight: 1 },
  { from: "billing-worker", to: "stripe-client", mtls: true, weight: 2 },
  { from: "billing-worker", to: "postgres-primary", mtls: true, weight: 1 },
  { from: "webhook-dispatcher", to: "audit-service", mtls: true, weight: 2 },
  { from: "webhook-dispatcher", to: "billing-worker", mtls: true, weight: 1 },
  { from: "mail-service", to: "search-api", mtls: true, weight: 1 },
  { from: "analytics-ingestor", to: "audit-service", mtls: true, weight: 2 },
];

function meshNodeById(id: string) {
  return MNODES.find((n) => n.id === id)!;
}

function MeshGraph() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Live mesh topology</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 services · 16 active edges · click an edge for pair-stats · refreshed 2s ago</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-green" />
          </span>
          <span className="text-fg-muted">live · 4.2k req/s</span>
        </div>
      </div>
      <div className="relative bg-surface-2/30">
        <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
        <svg viewBox="0 0 800 580" className="relative w-full">
          <defs>
            <marker id="m-arrow-mtls" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-green)" />
            </marker>
            <marker id="m-arrow-plain" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-red)" />
            </marker>
            <marker id="m-arrow-sel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
            </marker>
          </defs>

          {/* edges with animated dashes for live traffic */}
          {MEDGES.map((e, i) => {
            const a = meshNodeById(e.from);
            const b = meshNodeById(e.to);
            const ax = a.x + a.size;
            const ay = a.y + a.size / 2;
            const bx = b.x;
            const by = b.y + b.size / 2;
            const dx = (bx - ax) / 2;
            const d = `M ${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
            const stroke = e.selected ? "var(--color-cyan)" : e.mtls ? "var(--color-green)" : "var(--color-red)";
            const sw = e.selected ? 2 : 0.8 + e.weight * 0.45;
            const op = e.selected ? 1 : e.mtls ? 0.55 : 0.7;
            const marker = e.selected ? "url(#m-arrow-sel)" : e.mtls ? "url(#m-arrow-mtls)" : "url(#m-arrow-plain)";
            return (
              <g key={i}>
                <path d={d} fill="none" stroke={stroke} strokeWidth={sw} opacity={op} markerEnd={marker} strokeDasharray={!e.mtls ? "5 4" : undefined} />
                {/* live traffic dot animation */}
                <circle r={1.8} fill={stroke} opacity={e.selected ? 1 : 0.85}>
                  <animateMotion dur={`${2.4 - Math.min(1.6, e.weight * 0.2)}s`} repeatCount="indefinite" path={d} />
                </circle>
                {e.rps && (
                  <text x={(ax + bx) / 2} y={(ay + by) / 2 - 6} textAnchor="middle" fontSize="9" className="font-mono fill-fg-muted">
                    {e.rps}
                  </text>
                )}
              </g>
            );
          })}

          {/* nodes */}
          {MNODES.map((n) => {
            const r = n.size / 2;
            const cx = n.x + r;
            const cy = n.y + r;
            const isSelected = n.id === "auth-api" || n.id === "postgres-primary";
            return (
              <g key={n.id}>
                <circle cx={cx} cy={cy} r={r + 4} fill="none" stroke={isSelected ? "var(--color-cyan)" : "transparent"} strokeWidth={isSelected ? 1.2 : 0} opacity={0.5} />
                <circle cx={cx} cy={cy} r={r} fill={n.color} opacity={0.18} />
                <circle cx={cx} cy={cy} r={r} fill="none" stroke={n.color} strokeWidth={1.2} opacity={0.7} />
                <circle cx={cx} cy={cy} r={Math.max(3, r * 0.35)} fill={n.color} opacity={0.9} />
                <text x={cx} y={n.y + n.size + 12} textAnchor="middle" fontSize="10" className="font-mono fill-fg" fontWeight="500">{n.name}</text>
              </g>
            );
          })}

          {/* selected edge label */}
          <g transform="translate(360, 100)">
            <rect x={-6} y={-4} width={148} height={28} rx={4} fill="var(--color-surface)" stroke="var(--color-cyan)" strokeOpacity={0.5} />
            <text x={4} y={10} fontSize="8" className="font-mono uppercase tracking-wider fill-cyan">selected edge</text>
            <text x={4} y={20} fontSize="10" className="font-mono fill-fg">auth-api → postgres-primary</text>
          </g>
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><span className="mr-1.5 inline-block h-px w-4 align-middle" style={{ background: "var(--color-green)" }} />mtls verified</span>
        <span><span className="mr-1.5 inline-block h-px w-4 align-middle" style={{ background: "var(--color-red)" }} />plain · alarm</span>
        <span><span className="mr-1.5 inline-block h-px w-4 align-middle" style={{ background: "var(--color-cyan)" }} />selected pair</span>
        <span className="ml-auto text-fg-dim">node size · request volume · edge thickness · traffic share</span>
      </div>
    </section>
  );
}

/* =========================================================================
   SELECTED EDGE STATS PANEL
   ========================================================================= */

function SelectedEdge() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="flex items-center gap-3 border-b border-cyan/30 bg-cyan/[0.04] px-5 py-3">
        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">selected edge</span>
        <span className="font-mono text-[12px] text-fg">auth-api</span>
        <span className="text-fg-dim">→</span>
        <span className="font-mono text-[12px] text-fg">postgres-primary</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-green">mtls verified ✓</span>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-6">
        <Stat lbl="req/s" v="412" />
        <Stat lbl="p50" v="3.2ms" />
        <Stat lbl="p99" v="12ms" />
        <Stat lbl="error rate" v="0.01%" tone="green" />
        <Stat lbl="bytes/s" v="184 KB" />
        <Stat lbl="connections" v="38 · h2" />
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        <div className="bg-surface px-5 py-3">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">tls</div>
          <div className="font-mono text-[11.5px] text-fg">SPIFFE://chronark/sa/auth-api</div>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">→ SPIFFE://chronark/sa/postgres-primary</div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[10.5px]">
            <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">TLS 1.3</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-fg-muted">ECDHE-ECDSA</span>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-fg-muted">AES-256-GCM</span>
          </div>
        </div>
        <div className="bg-surface px-5 py-3">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">certificate</div>
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span className="text-fg">cert-auth-api-7d8f.pem</span>
            <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px text-[9px] uppercase tracking-wider text-amber">expires 14d</span>
          </div>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">SHA-256: 9f:42:1c:18:8b:74:d2:e0:21:c8:a4:91:f0:b3:d7:55</div>
          <div className="mt-2 flex items-center gap-2">
            <Link to="/app/secrets" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
              KMS rotation →
            </Link>
            <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 text-[11px] font-medium text-cyan hover:bg-cyan/15">
              Rotate now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ lbl, v, tone }: { lbl: string; v: string; tone?: "green" | "amber" | "red" }) {
  const cls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num mt-0.5 text-[16px] font-semibold ${cls}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   TRAFFIC POLICIES (12 rows)
   ========================================================================= */

type Policy = {
  name: string;
  kind: "VirtualService" | "DestinationRule" | "ServiceEntry" | "EnvoyFilter" | "AuthorizationPolicy" | "Sidecar";
  scope: string;
  state: "active" | "rolling" | "shadow" | "disabled";
  detail: string;
  hits: string;
  cyan?: boolean;
};

const POLICIES: Policy[] = [
  {
    name: "auth-api · canary v2.0.132",
    kind: "VirtualService",
    scope: "host=auth-api · header(x-canary)|10%",
    state: "rolling",
    detail: "10% of traffic shifted to v2 subset · primary 90% · auto-promote on 1.5x error budget",
    hits: "184/s",
    cyan: true,
  },
  {
    name: "billing-worker retries · 3x exp backoff",
    kind: "VirtualService",
    scope: "host=billing-worker",
    state: "active",
    detail: "retries: 3 · perTryTimeout=2s · retryOn: 5xx,reset,connect-failure",
    hits: "412/s",
  },
  {
    name: "stripe-client · circuit breaker @ 5%",
    kind: "DestinationRule",
    scope: "host=stripe-client",
    state: "active",
    detail: "outlierDetection: consecutive5xx=5 · interval=30s · baseEjectionTime=60s",
    hits: "184/s",
  },
  {
    name: "billing-worker chaos · 5% latency",
    kind: "VirtualService",
    scope: "host=billing-worker",
    state: "active",
    detail: "fault.delay: 5% probability · fixedDelay 5s · scope=staging shadow only",
    hits: "12/s",
  },
  {
    name: "ai-inference rate-limit · 1000 rps",
    kind: "EnvoyFilter",
    scope: "host=ai-inference",
    state: "active",
    detail: "global rate limit · token bucket 1000/s · descriptor=any-caller",
    hits: "284/s",
  },
  {
    name: "outlier eject · 5x 5xx in 30s",
    kind: "DestinationRule",
    scope: "*",
    state: "active",
    detail: "applies cluster-wide · ejected pods retry every 30s · backoff 2x",
    hits: "—",
  },
  {
    name: "header-routing /v1/keys.verify",
    kind: "VirtualService",
    scope: "path=/v1/keys.verify",
    state: "active",
    detail: "match.path=/v1/keys.verify → auth-api-fast pool · weight=100",
    hits: "1.4k/s",
  },
  {
    name: "session-affinity · x-customer-id",
    kind: "DestinationRule",
    scope: "host=auth-api",
    state: "active",
    detail: "loadBalancer.consistentHash.httpHeaderName=x-customer-id",
    hits: "1.8k/s",
  },
  {
    name: "request-mirror 1% → staging",
    kind: "VirtualService",
    scope: "host=auth-api",
    state: "shadow",
    detail: "mirror to auth-api-staging at 1.0% · shadow only · ignored response",
    hits: "18/s",
  },
  {
    name: "timeout · 5s default · 30s for ai-inference",
    kind: "VirtualService",
    scope: "*",
    state: "active",
    detail: "default 5000ms · override host=ai-inference 30000ms",
    hits: "—",
  },
  {
    name: "retry-budget · 20% of total",
    kind: "DestinationRule",
    scope: "*",
    state: "active",
    detail: "circuit breaker · maxRetries 20% of total in flight",
    hits: "—",
  },
  {
    name: "cross-namespace block",
    kind: "AuthorizationPolicy",
    scope: "any → ns!=allowed",
    state: "active",
    detail: "default-deny inter-namespace traffic · explicit allow list (14 rules)",
    hits: "—",
  },
];

function TrafficPolicies() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Traffic policies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 policies · 1 rolling · 1 shadow · evaluated at sidecar p99 0.4ms</div>
        </div>
        <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New policy</button>
      </div>
      <div className="grid grid-cols-[1fr_140px_90px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>policy · scope</span>
        <span>kind</span>
        <span>state</span>
        <span className="text-right">hits</span>
      </div>
      {POLICIES.map((p) => {
        const stateCls =
          p.state === "rolling" ? "text-cyan" :
          p.state === "shadow" ? "text-fg-dim" :
          p.state === "disabled" ? "text-fg-dim" :
          "text-green";
        const stateDot =
          p.state === "rolling" ? "bg-cyan ring-3 ring-cyan/15 animate-pulse" :
          p.state === "shadow" ? "bg-fg-dim" :
          p.state === "disabled" ? "bg-fg-dim" :
          "bg-green";
        return (
          <div key={p.name} className={`border-t border-line px-4 py-2.5 hover:bg-surface-2 ${p.cyan ? "ring-1 ring-cyan/20 ring-inset" : ""}`}>
            <div className="grid grid-cols-[1fr_140px_90px_80px] items-center gap-3 text-xs">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`size-1.5 rounded-full ${stateDot}`} />
                  <span className="truncate text-[12.5px] text-fg">{p.name}</span>
                </div>
                <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-dim">{p.scope}</div>
              </div>
              <span className="font-mono text-[10.5px] text-fg-muted">{p.kind}</span>
              <span className={`font-mono text-[10px] uppercase tracking-wider ${stateCls}`}>{p.state}</span>
              <span className="mono-num text-right font-mono text-[11px] text-fg">{p.hits}</span>
            </div>
            <div className="mt-1.5 truncate font-mono text-[10.5px] text-fg-muted">└ {p.detail}</div>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   CERTIFICATE AUTHORITY
   ========================================================================= */

function CertificateAuthority() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Certificate authority</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">SPIFFE/SPIRE · auto-rotation enabled · last rotation 28d ago</div>
        </div>
        <Link to="/app/secrets" className="text-[11px] text-fg-muted hover:text-fg">/app/secrets →</Link>
      </div>
      <div className="px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">root ca · fingerprint</div>
        <div className="mt-1 font-mono text-[11.5px] text-fg break-all">
          spiffe://chronark · SHA-256: 7c:42:91:f8:18:b4:21:e0:c8:a4:91:f0:b3:d7:55:8e:91:c2:d4:71:f8:18:b4:21:e0:c8:a4:91:f0:b3:d7:55
        </div>
        <div className="mt-1 font-mono text-[10.5px] text-fg-muted">valid until 2027-04-15 · 24m days remaining</div>
        <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line">
          <div className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">intermediates</div>
            <div className="mono-num text-[14px] font-semibold text-fg">4</div>
            <div className="font-mono text-[10px] text-fg-dim">3 active · 1 standby</div>
          </div>
          <div className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-amber">expiring</div>
            <div className="mono-num text-[14px] font-semibold text-amber">1</div>
            <div className="font-mono text-[10px] text-amber">in 14d · auto-renew</div>
          </div>
          <div className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">leaf certs</div>
            <div className="mono-num text-[14px] font-semibold text-fg">142</div>
            <div className="font-mono text-[10px] text-fg-dim">24h ttl · auto</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] text-fg-muted">issuers</span>
          {["int-iad-01", "int-lhr-01", "int-bom-01", "int-standby"].map((i, idx) => (
            <span key={i} className={`rounded border px-1.5 py-px font-mono text-[10px] ${idx === 2 ? "border-amber/30 bg-amber/[0.06] text-amber" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
              {i}
            </span>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3">
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Rotate intermediate</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">View chain</button>
          <a href="#" className="ml-auto text-[11px] text-fg-muted hover:text-fg">Audit trail →</a>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   IDENTITY & AUTHORIZATION (matrix)
   ========================================================================= */

function IdentityAuthz() {
  const services = ["auth-api", "billing", "mail", "webhooks", "stripe", "audit"];
  // matrix[from][to] = "allow" | "deny" | "self"
  const matrix: Record<string, Record<string, "allow" | "deny" | "self">> = {
    "auth-api":  { "auth-api": "self", "billing": "allow", "mail": "allow", "webhooks": "deny",  "stripe": "deny",  "audit": "allow" },
    "billing":   { "auth-api": "deny",  "billing": "self", "mail": "allow", "webhooks": "allow", "stripe": "allow", "audit": "allow" },
    "mail":      { "auth-api": "deny",  "billing": "deny",  "mail": "self", "webhooks": "deny",  "stripe": "deny",  "audit": "allow" },
    "webhooks":  { "auth-api": "deny",  "billing": "allow", "mail": "deny",  "webhooks": "self", "stripe": "deny",  "audit": "allow" },
    "stripe":    { "auth-api": "deny",  "billing": "deny",  "mail": "deny",  "webhooks": "deny",  "stripe": "self", "audit": "deny"  },
    "audit":     { "auth-api": "deny",  "billing": "deny",  "mail": "deny",  "webhooks": "deny",  "stripe": "deny",  "audit": "self" },
  };
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Identity & authorization</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 AuthorizationPolicy resources · explicit allow/deny</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">spiffe identity</span>
      </div>
      <div className="px-5 py-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[10.5px]">
            <thead>
              <tr>
                <th className="px-2 py-1.5 text-left text-fg-muted font-medium uppercase tracking-wider">from \ to</th>
                {services.map((s) => (
                  <th key={s} className="px-2 py-1.5 text-center text-fg-muted font-medium uppercase tracking-wider">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((from) => (
                <tr key={from} className="border-t border-line">
                  <td className="px-2 py-1.5 text-fg">{from}</td>
                  {services.map((to) => {
                    const v = matrix[from][to];
                    const cell =
                      v === "self"
                        ? <span className="inline-block size-2 rounded-sm bg-line-strong/50" />
                        : v === "allow"
                        ? <span className="inline-block size-2.5 rounded-sm bg-green/30 ring-1 ring-green/40" />
                        : <span className="inline-block size-2.5 rounded-sm bg-red/30 ring-1 ring-red/40" />;
                    return (
                      <td key={to} className="px-2 py-1.5 text-center">
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-green/30 ring-1 ring-green/40" />allow</span>
          <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-red/30 ring-1 ring-red/40" />deny</span>
          <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-line-strong/50" />self</span>
          <span className="ml-auto text-fg-dim">e.g. billing-worker can call stripe; cannot call auth-api directly</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   OUTLIER DETECTIONS
   ========================================================================= */

type Outlier = {
  ts: string;
  pod: string;
  reason: string;
  duration: string;
  recovered: string;
};

const OUTLIERS: Outlier[] = [
  { ts: "10:38:18", pod: "auth-api-7d8f-Lj81f9", reason: "consecutive 5xx (5 in 12s)", duration: "60s", recovered: "—" },
  { ts: "10:21:42", pod: "mail-service-3b8e-pq2", reason: "latency spike · p99 > 800ms", duration: "30s", recovered: "10:22:18" },
  { ts: "09:52:14", pod: "billing-worker-9f1d-cTk0", reason: "connection-refused · postgres", duration: "30s", recovered: "09:52:48" },
  { ts: "09:14:08", pod: "stripe-client-0a2f-mY12", reason: "consecutive 5xx (5 in 18s)", duration: "60s", recovered: "09:15:14" },
  { ts: "08:42:51", pod: "ai-inference-bd17-xq8s", reason: "latency spike · p99 > 1.2s", duration: "60s", recovered: "08:43:54" },
  { ts: "08:18:22", pod: "webhook-dispatcher-7c92", reason: "connection-refused · resend.com", duration: "30s", recovered: "08:18:58" },
  { ts: "07:54:11", pod: "mail-service-3b8e-Wp8g", reason: "consecutive 5xx (5 in 24s)", duration: "60s", recovered: "07:55:18" },
  { ts: "06:12:02", pod: "audit-service-1a8c-rT3p", reason: "latency spike · p99 > 600ms", duration: "30s", recovered: "06:12:42" },
];

function OutlierDetections() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Outlier detections · 24h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 events · auto-eject · 7 recovered · 1 active</div>
        </div>
        <Link to="/app/incidents" className="text-[11px] text-fg-muted hover:text-fg">Incidents →</Link>
      </div>
      <div className="grid grid-cols-[100px_220px_1fr_80px_100px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>time</span>
        <span>ejected pod</span>
        <span>reason</span>
        <span className="text-right">eject</span>
        <span className="text-right">recovered</span>
      </div>
      {OUTLIERS.map((o, i) => {
        const active = o.recovered === "—";
        return (
          <div key={i} className={`grid grid-cols-[100px_220px_1fr_80px_100px] items-center gap-3 border-t border-line px-5 py-2 font-mono text-[11px] hover:bg-surface-2 ${active ? "bg-amber/[0.03]" : ""}`}>
            <span className="text-fg-dim mono-num">{o.ts}</span>
            <span className="truncate text-fg">{o.pod}</span>
            <span className="truncate text-fg-muted">{o.reason}</span>
            <span className={`mono-num text-right ${active ? "text-amber" : "text-fg-muted"}`}>{o.duration}</span>
            <span className={`mono-num text-right ${active ? "text-amber" : "text-fg-dim"}`}>{active ? "active" : o.recovered}</span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   WASM FILTERS / EXTENSIONS
   ========================================================================= */

type Wasm = {
  name: string;
  lang: "Rust" | "AssemblyScript";
  ver: string;
  pods: number;
  status: "active" | "loading" | "shadow";
  desc: string;
};

const WASM: Wasm[] = [
  { name: "auth-token-decoder", lang: "Rust", ver: "0.4.2", pods: 47, status: "active", desc: "decodes JWT into x-identity-* headers · pre-routing" },
  { name: "request-tagger-billing", lang: "Rust", ver: "0.2.1", pods: 12, status: "active", desc: "tags requests with x-billing-tier from kv-flags lookup" },
  { name: "latency-injection-chaos", lang: "AssemblyScript", ver: "0.1.0", pods: 6, status: "shadow", desc: "5% probability fixed-delay 5s for chaos engineering" },
  { name: "opentelemetry-trace-emit", lang: "Rust", ver: "1.4.0", pods: 47, status: "active", desc: "emits W3C trace-context headers · spans to /app/traces" },
  { name: "request-id-propagator", lang: "Rust", ver: "0.3.4", pods: 47, status: "active", desc: "ensures x-request-id is propagated across hops · uuidv7" },
  { name: "geo-tagger", lang: "AssemblyScript", ver: "0.2.0", pods: 24, status: "loading", desc: "annotates with x-geo-country from edge metadata · rolling out" },
];

function WasmFilters() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Wasm filters & extensions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 custom filters · 4 Rust · 2 AssemblyScript · sandboxed at sidecar</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Upload .wasm</button>
      </div>
      <div className="grid grid-cols-[1fr_120px_70px_70px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>filter · description</span>
        <span>language</span>
        <span className="text-right">version</span>
        <span className="text-right">pods</span>
        <span className="text-right">status</span>
      </div>
      {WASM.map((w) => {
        const cls =
          w.status === "active" ? "text-green" :
          w.status === "loading" ? "text-amber" :
          "text-fg-dim";
        const dot =
          w.status === "active" ? "bg-green" :
          w.status === "loading" ? "bg-amber animate-pulse" :
          "bg-fg-dim";
        return (
          <div key={w.name} className="grid grid-cols-[1fr_120px_70px_70px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="truncate text-[12px] text-fg">{w.name}</span>
              </div>
              <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-dim">{w.desc}</div>
            </div>
            <span className={`font-mono text-[11px] ${w.lang === "Rust" ? "text-amber" : "text-cyan"}`}>{w.lang}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{w.ver}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg">{w.pods}</span>
            <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${cls}`}>{w.status}</span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   RIGHT STACK — observability hooks + sidecar overhead
   ========================================================================= */

function RightStack() {
  return (
    <div className="flex flex-col gap-4">
      <ObservabilityHooks />
      <SidecarOverhead />
    </div>
  );
}

function ObservabilityHooks() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Observability hooks</h3>
        <span className="font-mono text-[10px] text-fg-dim">3 sinks</span>
      </div>
      <ul className="divide-y divide-line">
        <li className="flex items-center gap-3 px-5 py-3">
          <span className="grid size-7 place-items-center rounded-md bg-cyan/[0.12] ring-1 ring-cyan/30 font-mono text-[12px] font-bold text-cyan">T</span>
          <div className="min-w-0 flex-1">
            <div className="text-[12px] text-fg">Traces</div>
            <div className="font-mono text-[10.5px] text-fg-dim">w3c trace-context · 100% sampling for canary · 1% baseline</div>
          </div>
          <Link to="/app/traces" className="font-mono text-[10.5px] text-fg-muted hover:text-fg">/app/traces →</Link>
        </li>
        <li className="flex items-center gap-3 px-5 py-3">
          <span className="grid size-7 place-items-center rounded-md bg-purple/[0.12] ring-1 ring-purple/30 font-mono text-[12px] font-bold text-purple">M</span>
          <div className="min-w-0 flex-1">
            <div className="text-[12px] text-fg">Metrics</div>
            <div className="font-mono text-[10.5px] text-fg-dim">prometheus · scrape 10s · 184 metrics per sidecar</div>
          </div>
          <Link to="/app/metrics" className="font-mono text-[10.5px] text-fg-muted hover:text-fg">/app/metrics →</Link>
        </li>
        <li className="flex items-center gap-3 px-5 py-3">
          <span className="grid size-7 place-items-center rounded-md bg-amber/[0.12] ring-1 ring-amber/30 font-mono text-[12px] font-bold text-amber">L</span>
          <div className="min-w-0 flex-1">
            <div className="text-[12px] text-fg">Access logs</div>
            <div className="font-mono text-[10.5px] text-fg-dim">json structured · sampled 1:100 · drained to /app/logs</div>
          </div>
          <Link to="/app/logs" className="font-mono text-[10.5px] text-fg-muted hover:text-fg">/app/logs →</Link>
        </li>
      </ul>
    </div>
  );
}

function SidecarOverhead() {
  // 24h CPU & memory overhead per pod in millis
  const cpu = [3, 4, 4, 5, 4, 5, 6, 5, 4, 5, 5, 6, 7, 6, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4];
  const mem = [42, 44, 45, 46, 45, 47, 48, 47, 46, 47, 48, 49, 51, 50, 49, 50, 52, 54, 56, 55, 53, 52, 50, 48];
  const cpuMax = Math.max(...cpu);
  const memMax = Math.max(...mem);
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Sidecar overhead · 24h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">CPU & memory per pod · across 142 sidecars</div>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>cpu (millicores)</span>
          <span className="mono-num">avg 5.6m · peak 9m</span>
        </div>
        <div className="flex h-12 items-end gap-px">
          {cpu.map((c, i) => (
            <span key={i} className="flex-1 rounded-sm" style={{ height: `${(c / cpuMax) * 100}%`, background: "var(--color-cyan)", opacity: 0.7 }} />
          ))}
        </div>
        <div className="mt-3 mb-1 flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>memory (MB)</span>
          <span className="mono-num">avg 49 MB · peak 56 MB</span>
        </div>
        <div className="flex h-12 items-end gap-px">
          {mem.map((m, i) => (
            <span key={i} className="flex-1 rounded-sm" style={{ height: `${(m / memMax) * 100}%`, background: "var(--color-purple)", opacity: 0.7 }} />
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] text-fg-dim">
          <span>last 24h · auto-tuned with HBO</span>
          <span>next sample in 2s</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   FOOTER STRIP
   ========================================================================= */

function FooterStrip() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 font-mono text-[10px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-green" />sidecars 142/142 ready</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan" />control-plane 3/3 healthy</span>
        <span>·</span>
        <span>xds push p99 14ms · last sync 2s ago</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        <span>data refreshed 2s ago · auto-refresh on</span>
      </div>
    </div>
  );
}
