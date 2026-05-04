import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/mesh")({
  component: MeshPage,
});

function MeshPage() {
  return (
    <div className="flex flex-col gap-16">
      <Header />
      <Hero />
      <Topology />
      <SelectedEdge />
      <ServicesSection />
      <PoliciesSection />
      <SecuritySection />
      <OutliersSection />
      <ExtensionsSection />
      <FooterStrip />
    </div>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="mb-6 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h2>
        {sub && <p className="mt-1.5 text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </header>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-4 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Service mesh</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Service mesh
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            47 services routed through sidecars with strict mTLS. East-west traffic is
            encrypted, identity-bound, and observable at every hop.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Reload sidecars
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Export config
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New policy
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — three large stats
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Mesh posture</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">mTLS coverage</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-green">
            100%
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Strict mode across all 47 services. Zero handshake failures in 24h.
          </div>
        </div>
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">East-west traffic</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-fg">
            4.2k<span className="text-[20px] text-fg-muted"> req/s</span>
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            +312/s above baseline. p99 sidecar overhead 0.4ms.
          </div>
        </div>
        <div className="bg-surface px-7 py-8">
          <div className="text-[13px] text-fg-muted">Outliers ejected · 24h</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-amber">
            4
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Auto-recovered. 1 currently active. 12 traffic policies in effect.
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span>
          Sidecar version <span className="text-fg">1.21.4</span> homogeneous
        </span>
        <span className="text-fg-dim">·</span>
        <span>
          <span className="text-fg">12</span> virtual services · 8 active · 4 canary
        </span>
        <span className="text-fg-dim">·</span>
        <span>
          <span className="text-fg">142</span> sidecars across pods
        </span>
      </div>
    </section>
  );
}

/* =========================================================================
   TOPOLOGY — live SVG, hero element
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
  { id: "stripe-client", name: "stripe-client", x: 420, y: 230, size: 20, color: "var(--color-purple)" },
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

function Topology() {
  return (
    <section>
      <SectionHead
        eyebrow="Live topology"
        title="14 services, 16 active edges"
        sub="Click an edge to inspect pair statistics. Refreshed every 2 seconds."
        right={
          <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            <span>live · 4.2k req/s</span>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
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
              const op = e.selected ? 1 : e.mtls ? 0.5 : 0.7;
              const marker = e.selected ? "url(#m-arrow-sel)" : e.mtls ? "url(#m-arrow-mtls)" : "url(#m-arrow-plain)";
              return (
                <g key={i}>
                  <path d={d} fill="none" stroke={stroke} strokeWidth={sw} opacity={op} markerEnd={marker} strokeDasharray={!e.mtls ? "5 4" : undefined} />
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
                  <text x={cx} y={n.y + n.size + 12} textAnchor="middle" fontSize="10" className="font-mono fill-fg" fontWeight="500">
                    {n.name}
                  </text>
                </g>
              );
            })}

            <g transform="translate(360, 100)">
              <rect x={-6} y={-4} width={148} height={28} rx={4} fill="var(--color-surface)" stroke="var(--color-cyan)" strokeOpacity={0.5} />
              <text x={4} y={10} fontSize="8" className="font-mono uppercase tracking-wider fill-cyan">
                selected edge
              </text>
              <text x={4} y={20} fontSize="10" className="font-mono fill-fg">
                auth-api → postgres-primary
              </text>
            </g>
          </svg>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-7 py-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-px w-5" style={{ background: "var(--color-green)" }} />
            mtls verified
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-px w-5" style={{ background: "var(--color-red)" }} />
            plain · alarm
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-px w-5" style={{ background: "var(--color-cyan)" }} />
            selected pair
          </span>
          <span className="ml-auto text-fg-dim">node size · request volume · edge thickness · traffic share</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SELECTED EDGE
   ========================================================================= */

function SelectedEdge() {
  return (
    <section>
      <SectionHead
        eyebrow="Selected edge"
        title="auth-api → postgres-primary"
        sub="Identity-bound pair. mTLS verified. 412 requests/s, p99 12ms."
        right={
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">
            mtls verified
          </span>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3">
          <EdgeStat lbl="req/s" v="412" />
          <EdgeStat lbl="p99 latency" v="12ms" />
          <EdgeStat lbl="error rate" v="0.01%" tone="green" />
          <EdgeStat lbl="p50 latency" v="3.2ms" />
          <EdgeStat lbl="bytes/s" v="184 KB" />
          <EdgeStat lbl="connections" v="38 · h2" />
        </div>
        <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-2">
          <div className="bg-surface px-7 py-6">
            <Eyebrow>TLS</Eyebrow>
            <div className="mt-3 font-mono text-[13px] text-fg">SPIFFE://chronark/sa/auth-api</div>
            <div className="mt-1 font-mono text-[12px] text-fg-dim">→ SPIFFE://chronark/sa/postgres-primary</div>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded border border-green/30 bg-green/[0.05] px-2 py-0.5 text-green">TLS 1.3</span>
              <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-fg-muted">ECDHE-ECDSA</span>
              <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 text-fg-muted">AES-256-GCM</span>
            </div>
          </div>
          <div className="bg-surface px-7 py-6">
            <Eyebrow>Certificate</Eyebrow>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[13px]">
              <span className="text-fg">cert-auth-api-7d8f.pem</span>
              <span className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-0.5 text-[10px] uppercase tracking-wider text-amber">
                expires 14d
              </span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim break-all">
              SHA-256 9f:42:1c:18:8b:74:d2:e0:21:c8:a4:91:f0:b3:d7:55
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Link
                to="/v2/secrets"
                className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
              >
                KMS rotation
              </Link>
              <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/15">
                Rotate now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function EdgeStat({ lbl, v, tone }: { lbl: string; v: string; tone?: "green" | "amber" | "red" }) {
  const cls =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="bg-surface px-6 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{lbl}</div>
      <div className={`mono-num mt-2 text-[24px] font-semibold tracking-tight ${cls}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   SERVICES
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

function ServicesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Services"
        title="14 of 47 services"
        sub="All sidecars on 1.21.4. Scrape interval 2s."
        right={
          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="rounded-full border border-green/30 bg-green/[0.04] px-2.5 py-0.5 text-green">
              strict 13
            </span>
            <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2.5 py-0.5 text-amber">
              permissive 1
            </span>
            <Link to="/v2/deploys" className="ml-1 text-fg-muted hover:text-fg">
              All services →
            </Link>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_90px_100px_90px_70px] gap-4 border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>service</span>
          <span>mtls</span>
          <span className="text-right">inbound</span>
          <span className="text-right">err / p99</span>
          <span className="text-right">updated</span>
        </div>
        {SERVICES.map((s) => (
          <Link
            key={s.name}
            to="/v2/deploy"
            className={`grid grid-cols-[1.4fr_90px_100px_90px_70px] items-center gap-4 border-t border-line px-7 py-4 hover:bg-surface-2 ${
              s.warn ? "bg-amber/[0.03]" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="truncate text-[14px] text-fg">{s.name}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">
                {s.ns} · {s.ver}
              </div>
            </div>
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                s.mode === "PERMISSIVE" ? "text-amber" : "text-green"
              }`}
            >
              {s.mode.toLowerCase()}
            </span>
            <div className="text-right">
              <div className="mono-num font-mono text-[13px] text-fg">{s.inb}</div>
              <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">
                out {s.outb}
              </div>
            </div>
            <div className="text-right">
              <div
                className={`mono-num font-mono text-[13px] ${
                  s.warn || Number.parseFloat(s.err) > 0.1 ? "text-amber" : "text-fg"
                }`}
              >
                {s.err}
              </div>
              <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">{s.p99}</div>
            </div>
            <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{s.updated}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   POLICIES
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

function PoliciesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Traffic policies"
        title="12 policies in effect"
        sub="1 rolling canary, 1 shadow mirror. Sidecar evaluation p99 0.4ms."
        right={
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">
            New policy
          </button>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {POLICIES.map((p) => {
          const stateCls =
            p.state === "rolling"
              ? "text-cyan"
              : p.state === "shadow"
                ? "text-fg-dim"
                : p.state === "disabled"
                  ? "text-fg-dim"
                  : "text-green";
          const stateDot =
            p.state === "rolling"
              ? "bg-cyan ring-3 ring-cyan/15 animate-pulse"
              : p.state === "shadow"
                ? "bg-fg-dim"
                : p.state === "disabled"
                  ? "bg-fg-dim"
                  : "bg-green";
          return (
            <div
              key={p.name}
              className={`grid grid-cols-[1fr_140px_90px] items-center gap-4 border-b border-line px-7 py-4 last:border-b-0 hover:bg-surface-2 ${
                p.cyan ? "bg-cyan/[0.02]" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className={`size-1.5 shrink-0 rounded-full ${stateDot}`} />
                  <span className="truncate text-[14px] text-fg">{p.name}</span>
                </div>
                <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
                  {p.scope} · {p.detail}
                </div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[11px] text-fg-muted">{p.kind}</div>
                <div className={`mt-0.5 font-mono text-[11px] uppercase tracking-wider ${stateCls}`}>
                  {p.state}
                </div>
              </div>
              <div className="mono-num text-right font-mono text-[13px] text-fg">{p.hits}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   SECURITY — CA + Identity matrix
   ========================================================================= */

function SecuritySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Identity & trust"
        title="SPIFFE/SPIRE certificate authority"
        sub="Auto-rotation enabled. Last rotation 28 days ago."
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
        <CertificateAuthority />
        <IdentityAuthz />
      </div>
    </section>
  );
}

function CertificateAuthority() {
  return (
    <div className="flex flex-col bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[14px] font-medium text-fg">Certificate authority</div>
        <Link to="/v2/secrets" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          /app/secrets →
        </Link>
      </div>
      <div className="px-7 py-6">
        <Eyebrow>Root CA fingerprint</Eyebrow>
        <div className="mt-2 font-mono text-[12px] leading-relaxed text-fg break-all">
          spiffe://chronark · SHA-256
          <br />
          7c:42:91:f8:18:b4:21:e0:c8:a4:91:f0:b3:d7:55:8e:91:c2:d4:71:f8:18:b4:21:e0:c8:a4:91:f0:b3:d7:55
        </div>
        <div className="mt-2 font-mono text-[11px] text-fg-muted">
          Valid until 2027-04-15 · 24 months remaining
        </div>

        <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <div className="bg-surface px-4 py-4">
            <Eyebrow>Intermediates</Eyebrow>
            <div className="mono-num mt-2 text-[20px] font-semibold tracking-tight text-fg">4</div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">3 active · 1 standby</div>
          </div>
          <div className="bg-surface px-4 py-4">
            <Eyebrow>Expiring</Eyebrow>
            <div className="mono-num mt-2 text-[20px] font-semibold tracking-tight text-amber">1</div>
            <div className="mt-1 font-mono text-[11px] text-amber">in 14d · auto-renew</div>
          </div>
          <div className="bg-surface px-4 py-4">
            <Eyebrow>Leaf certs</Eyebrow>
            <div className="mono-num mt-2 text-[20px] font-semibold tracking-tight text-fg">142</div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">24h ttl · auto</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-fg-muted">Issuers</span>
          {["int-iad-01", "int-lhr-01", "int-bom-01", "int-standby"].map((i, idx) => (
            <span
              key={i}
              className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                idx === 2
                  ? "border-amber/30 bg-amber/[0.06] text-amber"
                  : "border-line-strong bg-surface-2 text-fg-muted"
              }`}
            >
              {i}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">
            Rotate intermediate
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            View chain
          </button>
          <a href="#" className="ml-auto text-[12px] text-fg-muted hover:text-fg">
            Audit trail →
          </a>
        </div>
      </div>
    </div>
  );
}

function IdentityAuthz() {
  const services = ["auth-api", "billing", "mail", "webhooks", "stripe", "audit"];
  const matrix: Record<string, Record<string, "allow" | "deny" | "self">> = {
    "auth-api": { "auth-api": "self", billing: "allow", mail: "allow", webhooks: "deny", stripe: "deny", audit: "allow" },
    billing: { "auth-api": "deny", billing: "self", mail: "allow", webhooks: "allow", stripe: "allow", audit: "allow" },
    mail: { "auth-api": "deny", billing: "deny", mail: "self", webhooks: "deny", stripe: "deny", audit: "allow" },
    webhooks: { "auth-api": "deny", billing: "allow", mail: "deny", webhooks: "self", stripe: "deny", audit: "allow" },
    stripe: { "auth-api": "deny", billing: "deny", mail: "deny", webhooks: "deny", stripe: "self", audit: "deny" },
    audit: { "auth-api": "deny", billing: "deny", mail: "deny", webhooks: "deny", stripe: "deny", audit: "self" },
  };
  return (
    <div className="flex flex-col bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[14px] font-medium text-fg">Authorization matrix</div>
        <span className="font-mono text-[11px] text-fg-dim">14 policies</span>
      </div>
      <div className="px-7 py-6">
        <p className="mb-4 text-[13px] text-fg-muted">
          Explicit allow/deny per SPIFFE identity. Default-deny across namespaces.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse font-mono text-[11px]">
            <thead>
              <tr>
                <th className="px-2 py-2 text-left text-[10px] font-medium uppercase tracking-[0.14em] text-fg-muted">
                  from / to
                </th>
                {services.map((s) => (
                  <th
                    key={s}
                    className="px-2 py-2 text-center text-[10px] font-medium uppercase tracking-[0.14em] text-fg-muted"
                  >
                    {s}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {services.map((from) => (
                <tr key={from} className="border-t border-line">
                  <td className="px-2 py-3 text-fg">{from}</td>
                  {services.map((to) => {
                    const v = matrix[from][to];
                    const cell =
                      v === "self" ? (
                        <span className="inline-block size-2 rounded-sm bg-line-strong/50" />
                      ) : v === "allow" ? (
                        <span className="inline-block size-2.5 rounded-sm bg-green/30 ring-1 ring-green/40" />
                      ) : (
                        <span className="inline-block size-2.5 rounded-sm bg-red/30 ring-1 ring-red/40" />
                      );
                    return (
                      <td key={to} className="px-2 py-3 text-center">
                        {cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-2 rounded-sm bg-green/30 ring-1 ring-green/40" />
            allow
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-2 rounded-sm bg-red/30 ring-1 ring-red/40" />
            deny
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-2 rounded-sm bg-line-strong/50" />
            self
          </span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   OUTLIERS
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

function OutliersSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Outlier detections · 24h"
        title="8 events, 7 recovered"
        sub="One pod is currently ejected and being retried."
        right={
          <Link to="/v2/incidents" className="text-[12px] text-fg-muted hover:text-fg">
            Incidents →
          </Link>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {OUTLIERS.map((o, i) => {
          const active = o.recovered === "—";
          return (
            <div
              key={i}
              className={`grid grid-cols-[100px_1fr_140px] items-center gap-6 border-b border-line px-7 py-4 last:border-b-0 hover:bg-surface-2 ${
                active ? "bg-amber/[0.03]" : ""
              }`}
            >
              <span className="mono-num font-mono text-[12px] text-fg-dim">{o.ts}</span>
              <div className="min-w-0">
                <div className="truncate font-mono text-[13px] text-fg">{o.pod}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">{o.reason}</div>
              </div>
              <div className="text-right">
                <div className={`mono-num font-mono text-[13px] ${active ? "text-amber" : "text-fg"}`}>
                  {active ? "active" : o.recovered}
                </div>
                <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">eject {o.duration}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   EXTENSIONS — Wasm + Observability + Sidecar overhead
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

function ExtensionsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Extensions & observability"
        title="Wasm filters and signal sinks"
        sub="6 sandboxed filters at the sidecar. Traces, metrics, and logs streamed downstream."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <WasmFilters />
        <div className="flex flex-col gap-6">
          <ObservabilityHooks />
          <SidecarOverhead />
        </div>
      </div>
    </section>
  );
}

function WasmFilters() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">Wasm filters</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
            4 Rust · 2 AssemblyScript · sandboxed
          </div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Upload .wasm
        </button>
      </div>
      {WASM.map((w) => {
        const cls =
          w.status === "active" ? "text-green" : w.status === "loading" ? "text-amber" : "text-fg-dim";
        const dot =
          w.status === "active" ? "bg-green" : w.status === "loading" ? "bg-amber animate-pulse" : "bg-fg-dim";
        return (
          <div
            key={w.name}
            className="grid grid-cols-[1fr_90px_70px] items-center gap-4 border-t border-line px-7 py-4 hover:bg-surface-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
                <span className="truncate text-[13px] text-fg">{w.name}</span>
              </div>
              <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{w.desc}</div>
            </div>
            <div className="text-right">
              <div className={`font-mono text-[12px] ${w.lang === "Rust" ? "text-amber" : "text-cyan"}`}>
                {w.lang}
              </div>
              <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">v{w.ver}</div>
            </div>
            <div className="text-right">
              <div className="mono-num font-mono text-[13px] text-fg">{w.pods}</div>
              <div className={`mt-0.5 font-mono text-[11px] uppercase tracking-wider ${cls}`}>
                {w.status}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ObservabilityHooks() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="text-[14px] font-medium text-fg">Observability sinks</div>
        <span className="font-mono text-[11px] text-fg-dim">3 sinks</span>
      </div>
      <ul className="divide-y divide-line">
        <li className="flex items-center gap-3 px-7 py-4">
          <span className="grid size-8 place-items-center rounded-md bg-cyan/[0.12] ring-1 ring-cyan/30 font-mono text-[13px] font-bold text-cyan">
            T
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] text-fg">Traces</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
              w3c trace-context · 100% canary · 1% baseline
            </div>
          </div>
          <Link to="/v2/traces" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            /app/traces →
          </Link>
        </li>
        <li className="flex items-center gap-3 px-7 py-4">
          <span className="grid size-8 place-items-center rounded-md bg-purple/[0.12] ring-1 ring-purple/30 font-mono text-[13px] font-bold text-purple">
            M
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] text-fg">Metrics</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
              prometheus · 10s scrape · 184/sidecar
            </div>
          </div>
          <Link to="/v2/metrics" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            /app/metrics →
          </Link>
        </li>
        <li className="flex items-center gap-3 px-7 py-4">
          <span className="grid size-8 place-items-center rounded-md bg-amber/[0.12] ring-1 ring-amber/30 font-mono text-[13px] font-bold text-amber">
            L
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] text-fg">Access logs</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
              json structured · 1:100 · /app/logs
            </div>
          </div>
          <Link to="/v2/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            /app/logs →
          </Link>
        </li>
      </ul>
    </div>
  );
}

function SidecarOverhead() {
  const cpu = [3, 4, 4, 5, 4, 5, 6, 5, 4, 5, 5, 6, 7, 6, 5, 6, 7, 8, 9, 8, 7, 6, 5, 4];
  const mem = [42, 44, 45, 46, 45, 47, 48, 47, 46, 47, 48, 49, 51, 50, 49, 50, 52, 54, 56, 55, 53, 52, 50, 48];
  const cpuMax = Math.max(...cpu);
  const memMax = Math.max(...mem);
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">Sidecar overhead · 24h</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-muted">across 142 sidecars</div>
        </div>
      </div>
      <div className="px-7 py-5">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] text-fg-muted">
          <span>cpu (millicores)</span>
          <span className="mono-num text-fg">avg 5.6m · peak 9m</span>
        </div>
        <div className="flex h-14 items-end gap-px">
          {cpu.map((c, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${(c / cpuMax) * 100}%`, background: "var(--color-cyan)", opacity: 0.7 }}
            />
          ))}
        </div>
        <div className="mt-5 mb-2 flex items-center justify-between font-mono text-[11px] text-fg-muted">
          <span>memory (mb)</span>
          <span className="mono-num text-fg">avg 49 · peak 56</span>
        </div>
        <div className="flex h-14 items-end gap-px">
          {mem.map((m, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{ height: `${(m / memMax) * 100}%`, background: "var(--color-purple)", opacity: 0.7 }}
            />
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px] text-fg-dim">
          <span>last 24h · auto-tuned with HBO</span>
          <span>next sample in 2s</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function FooterStrip() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 font-mono text-[11px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green" />
          sidecars 142/142 ready
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan" />
          control-plane 3/3 healthy
        </span>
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
