import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/network")({
  component: NetworkPage,
});

function NetworkPage() {
  return (
    <div className="flex min-w-0 flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Topology />
      <Peerings />
      <Policies />
      <Bandwidth />
      <Denials />
    </div>
  );
}

/* ───────────────────────── Header ───────────────────────── */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Network</span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
              Network
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-green">
                healthy
              </span>
            </span>
          </div>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Three VPCs, eight peerings, and forty-seven policies routing traffic across five
            regions. One peer is pending review.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export topology
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            New peering
          </button>
          <button className="rounded-md bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New policy
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Bandwidth, last 24h
        </div>
        <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter text-fg">
          8.4
          <span className="ml-1.5 text-[16px] font-normal text-fg-muted">Gbps peak</span>
        </div>
        <div className="mt-3 text-[14px] text-fg-muted">
          Peaked in <span className="font-mono text-fg">iad1</span> at 14:22 UTC. 95th
          percentile <span className="mono-num text-fg">7.21 Gbps</span>.
        </div>
      </div>

      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Blocked traffic, last 24h
        </div>
        <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter text-amber">
          1,284
          <span className="ml-1.5 text-[16px] font-normal text-fg-muted">drops</span>
        </div>
        <div className="mt-3 text-[14px] text-fg-muted">
          <span className="text-amber">Up 23%</span> versus the previous day, driven by SSH
          probes and IMDS attempts.
        </div>
      </div>

      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Peer connections
        </div>
        <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter text-fg">
          6
          <span className="ml-1.5 text-[16px] font-normal text-fg-muted">/ 8 active</span>
        </div>
        <div className="mt-3 text-[14px] text-fg-muted">
          <span className="text-amber">1 pending</span>,{" "}
          <span className="text-red">1 failed</span>. All other peers are healthy.
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Topology ───────────────────────── */

type Vpc = {
  name: string;
  cidr: string;
  regions: string[];
  subnets: number;
  services: number;
  nat: "active" | "active-ha" | "disabled";
  primary?: boolean;
};

const VPCS: Vpc[] = [
  { name: "production-vpc", cidr: "10.0.0.0/16", regions: ["iad1", "fra1", "sfo1"], subnets: 12, services: 38, nat: "active-ha", primary: true },
  { name: "staging-vpc", cidr: "10.1.0.0/16", regions: ["iad1", "fra1"], subnets: 6, services: 14, nat: "active" },
  { name: "peering-vpc", cidr: "10.2.0.0/16", regions: ["iad1"], subnets: 3, services: 4, nat: "disabled" },
];

function Topology() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Topology"
        title="Virtual networks"
        sub="Workspace-isolated VPCs and their reach across regions."
        action={{ label: "New VPC" }}
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {VPCS.map((v) => (
          <VpcCard key={v.name} v={v} />
        ))}
      </div>

      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2/topology" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
          View full topology diagram
        </Link>
      </div>
    </section>
  );
}

function VpcCard({ v }: { v: Vpc }) {
  const natColor =
    v.nat === "active-ha" ? "text-green" : v.nat === "active" ? "text-fg-muted" : "text-fg-dim";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[14px] font-semibold text-fg">{v.name}</span>
        {v.primary && (
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            primary
          </span>
        )}
      </div>

      <div className="mono-num mt-5 text-[24px] font-semibold tracking-tighter text-fg">
        {v.cidr}
      </div>
      <div className="mt-1 font-mono text-[11px] text-fg-dim">/16 · 65,534 hosts</div>

      <dl className="mt-7 flex flex-col gap-3 text-[13px]">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Regions</dt>
          <dd className="flex flex-wrap justify-end gap-1">
            {v.regions.map((r) => (
              <span
                key={r}
                className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg"
              >
                {r}
              </span>
            ))}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Subnets</dt>
          <dd className="mono-num text-[14px] text-fg">{v.subnets}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Services</dt>
          <dd className="mono-num text-[14px] text-fg">{v.services}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">NAT gateway</dt>
          <dd className={`font-mono text-[11px] uppercase tracking-wider ${natColor}`}>{v.nat}</dd>
        </div>
      </dl>

      <div className="mt-7 flex gap-4 border-t border-line pt-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <button className="hover:text-fg">Subnets</button>
        <button className="hover:text-fg">Routes</button>
        <button className="hover:text-fg">Flow logs</button>
      </div>
    </div>
  );
}

/* ───────────────────────── Peerings ───────────────────────── */

type Peer = {
  name: string;
  cidr: string;
  cloud: "AWS" | "GCP" | "Azure" | "Cloudflare" | "On-prem";
  region: string;
  state: "active" | "pending" | "failed" | "disabled";
  routes: number;
  last: string;
};

const PEERS: Peer[] = [
  { name: "fireworks-prod", cidr: "172.16.0.0/16", cloud: "AWS", region: "us-east-1", state: "active", routes: 4, last: "now" },
  { name: "stripe-private-link", cidr: "100.64.0.0/24", cloud: "AWS", region: "us-west-2", state: "active", routes: 1, last: "12s" },
  { name: "datadog-vpc", cidr: "10.50.0.0/20", cloud: "AWS", region: "us-east-1", state: "pending", routes: 0, last: "—" },
  { name: "internal-vpn", cidr: "10.99.0.0/16", cloud: "On-prem", region: "office-fra", state: "active", routes: 12, last: "1m" },
  { name: "gcp-bigquery-export", cidr: "10.142.0.0/20", cloud: "GCP", region: "us-central1", state: "active", routes: 2, last: "4m" },
  { name: "azure-cosmos-private", cidr: "10.200.0.0/24", cloud: "Azure", region: "eastus", state: "active", routes: 1, last: "32m" },
  { name: "cloudflare-warp", cidr: "100.96.0.0/12", cloud: "Cloudflare", region: "anycast", state: "active", routes: 8, last: "now" },
  { name: "legacy-corp-net", cidr: "192.168.0.0/16", cloud: "On-prem", region: "office-sfo", state: "failed", routes: 0, last: "2h" },
];

function Peerings() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Peerings"
        title="Peer connections"
        sub="Cross-cloud and on-prem peerings with live BGP status."
        tabs={[
          ["All", "8", true],
          ["Active", "6"],
          ["Pending", "1"],
          ["Failed", "1"],
        ]}
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1fr_140px_120px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Peer</span>
          <span>Cloud · region</span>
          <span>State</span>
          <span className="text-right">Routes</span>
          <span className="text-right">Last</span>
        </div>
        {PEERS.map((p) => (
          <PeerRow key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}

function PeerRow({ p }: { p: Peer }) {
  const stateCls =
    p.state === "active"
      ? "text-green"
      : p.state === "pending"
        ? "text-amber"
        : p.state === "failed"
          ? "text-red"
          : "text-fg-dim";
  const dotCls =
    p.state === "active"
      ? "bg-green"
      : p.state === "pending"
        ? "bg-amber"
        : p.state === "failed"
          ? "bg-red"
          : "bg-fg-dim";
  return (
    <div className="grid grid-cols-[1.4fr_1fr_140px_120px_90px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2">
      <div className="min-w-0">
        <div className="truncate font-mono text-[14px] text-fg">{p.name}</div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{p.cidr}</div>
      </div>
      <div className="min-w-0">
        <div className="truncate font-mono text-[13px] text-fg">{p.cloud}</div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{p.region}</div>
      </div>
      <div className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${stateCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {p.state}
      </div>
      <div className="mono-num text-right text-[13px] text-fg">{p.routes}</div>
      <div className="mono-num text-right font-mono text-[11px] text-fg-dim">{p.last}</div>
    </div>
  );
}

/* ───────────────────────── Policies ───────────────────────── */

type Policy = {
  name: string;
  dir: "ingress" | "egress";
  from: string;
  to: string;
  ports: string;
  proto: "tcp" | "udp" | "any";
  action: "allow" | "deny";
  hits: string;
  lastHit: string;
  warn?: boolean;
};

const POLICIES: Policy[] = [
  { name: "allow auth-api → postgres", dir: "egress", from: "auth-api", to: "10.0.4.0/24:5432", ports: "5432", proto: "tcp", action: "allow", hits: "412k", lastHit: "now" },
  { name: "allow billing-worker → stripe", dir: "egress", from: "billing-worker", to: "stripe.com:443", ports: "443", proto: "tcp", action: "allow", hits: "8,412", lastHit: "12s" },
  { name: "allow * → 1.1.1.1:53", dir: "egress", from: "*", to: "1.1.1.1/32:53", ports: "53", proto: "udp", action: "allow", hits: "2.4M", lastHit: "now" },
  { name: "deny prod → external internet", dir: "egress", from: "prod/*", to: "0.0.0.0/0", ports: "*", proto: "any", action: "deny", hits: "87", lastHit: "4m", warn: true },
  { name: "deny * → 169.254.169.254", dir: "egress", from: "*", to: "169.254.169.254/32", ports: "*", proto: "any", action: "deny", hits: "412", lastHit: "1h" },
  { name: "allow ingress https → edge", dir: "ingress", from: "0.0.0.0/0", to: "edge-gateway:443", ports: "443", proto: "tcp", action: "allow", hits: "12.4M", lastHit: "now" },
  { name: "allow mail-worker → resend", dir: "egress", from: "mail-worker", to: "api.resend.com:443", ports: "443", proto: "tcp", action: "allow", hits: "1,284", lastHit: "32s" },
  { name: "allow gateway → clickhouse", dir: "egress", from: "edge-gateway", to: "10.0.5.0/24:8123", ports: "8123,9440", proto: "tcp", action: "allow", hits: "284k", lastHit: "now" },
  { name: "deny * → 10.0.0.0/8 (cross-region)", dir: "egress", from: "iad1/*", to: "10.0.0.0/8 (fra1)", ports: "*", proto: "any", action: "deny", hits: "52", lastHit: "8m", warn: true },
  { name: "allow gh-actions runner → registry", dir: "egress", from: "ci-runner", to: "ghcr.io:443", ports: "443", proto: "tcp", action: "allow", hits: "412", lastHit: "12m" },
  { name: "allow webhook-svc → customer.com", dir: "egress", from: "webhook-svc", to: "*.customer.com:443", ports: "443", proto: "tcp", action: "allow", hits: "12.4k", lastHit: "1m" },
  { name: "deny dev → prod-vpc", dir: "egress", from: "staging-vpc", to: "10.0.0.0/16", ports: "*", proto: "any", action: "deny", hits: "0", lastHit: "—" },
  { name: "allow ssh from bastion", dir: "ingress", from: "10.0.99.0/24", to: "*:22", ports: "22", proto: "tcp", action: "allow", hits: "284", lastHit: "14m" },
  { name: "deny ssh from internet", dir: "ingress", from: "0.0.0.0/0", to: "*:22", ports: "22", proto: "tcp", action: "deny", hits: "1,247", lastHit: "now", warn: true },
];

function Policies() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Firewall"
        title="Network policies"
        sub="Evaluated top-to-bottom, first match wins. All denies are logged."
        tabs={[
          ["All", "47", true],
          ["Egress", "32"],
          ["Ingress", "15"],
          ["Deny", "8"],
        ]}
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_2fr_90px_100px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Policy</span>
          <span>From → To</span>
          <span>Ports</span>
          <span className="text-right">Action</span>
          <span className="text-right">Hits 24h</span>
        </div>
        {POLICIES.map((p, i) => (
          <PolicyRow key={i} p={p} />
        ))}
      </div>
    </section>
  );
}

function PolicyRow({ p }: { p: Policy }) {
  const isDeny = p.action === "deny";
  return (
    <div
      className={`grid grid-cols-[1.6fr_2fr_90px_100px_110px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${
        p.warn ? "bg-amber/[0.03]" : ""
      }`}
    >
      <div className="min-w-0">
        <div className="truncate font-mono text-[13px] text-fg">{p.name}</div>
        <div
          className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${
            p.dir === "egress" ? "text-cyan" : "text-purple"
          }`}
        >
          {p.dir}
        </div>
      </div>
      <div className="flex min-w-0 items-center gap-2 font-mono text-[11px]">
        <span className="truncate text-fg">{p.from}</span>
        <span className="text-fg-dim">→</span>
        <span className="min-w-0 truncate text-fg">{p.to}</span>
      </div>
      <div className="font-mono text-[11px] text-fg-muted">
        <span className="mono-num text-fg">{p.ports}</span>
        <span className="ml-1 text-fg-dim">{p.proto}</span>
      </div>
      <div
        className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${
          isDeny ? "text-red" : "text-green"
        }`}
      >
        <span className={`size-1.5 rounded-full ${isDeny ? "bg-red" : "bg-green"}`} />
        {p.action}
      </div>
      <div
        className={`mono-num text-right text-[13px] ${
          isDeny && p.hits !== "0" ? "text-amber" : "text-fg"
        }`}
      >
        <div>{p.hits}</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">{p.lastHit}</div>
      </div>
    </div>
  );
}

/* ───────────────────────── Bandwidth ───────────────────────── */

function Bandwidth() {
  const W = 700;
  const H = 220;
  const PAD_L = 44;
  const PAD_B = 28;
  const PAD_T = 12;
  const PAD_R = 12;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_B - PAD_T;
  const points = 24;
  const seed = (i: number, off: number) =>
    Math.abs(Math.sin(i * 0.4 + off) * 0.5 + Math.sin(i * 0.13 + off * 1.3) * 0.3 + 0.5);
  const series = [
    { name: "iad1 in", color: "var(--color-cyan)", values: Array.from({ length: points }, (_, i) => 1.2 + seed(i, 0.2) * 2.4) },
    { name: "iad1 out", color: "var(--color-blue)", values: Array.from({ length: points }, (_, i) => 0.8 + seed(i, 1.1) * 1.6) },
    { name: "fra1 in", color: "var(--color-green)", values: Array.from({ length: points }, (_, i) => 0.9 + seed(i, 2.4) * 1.8) },
    { name: "fra1 out", color: "var(--color-purple)", values: Array.from({ length: points }, (_, i) => 0.6 + seed(i, 3.7) * 1.2) },
  ];

  const stacked: number[][] = Array.from({ length: points }, () => []);
  for (let i = 0; i < points; i++) {
    let acc = 0;
    for (const s of series) {
      acc += s.values[i];
      stacked[i].push(acc);
    }
  }
  const maxY = Math.max(...stacked.map((p) => p[p.length - 1])) * 1.1;
  const x = (i: number) => PAD_L + (i / (points - 1)) * innerW;
  const y = (v: number) => PAD_T + innerH - (v / maxY) * innerH;

  const bands = series.map((s, idx) => {
    const top = stacked.map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p[idx])}`).join(" ");
    const bottomVals = idx === 0 ? new Array(points).fill(0) : stacked.map((p) => p[idx - 1]);
    const bottom = bottomVals
      .map((_, i) => `L${x(points - 1 - i)},${y(bottomVals[points - 1 - i])}`)
      .join(" ");
    return { d: `${top} ${bottom} Z`, color: s.color, name: s.name };
  });

  const totalLast = series.reduce((acc, s) => acc + s.values[points - 1], 0);
  const peak = Math.max(...stacked.map((p) => p[p.length - 1]));

  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Throughput"
        title="Bandwidth utilization"
        sub="Stacked by region and direction over the last 24 hours."
        tabs={[
          ["1h"],
          ["6h"],
          ["24h", "", true],
          ["7d"],
        ]}
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-3 gap-px bg-line">
          <div className="bg-surface px-7 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Current</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg">
              {totalLast.toFixed(2)}
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">Gbps</span>
            </div>
          </div>
          <div className="bg-surface px-7 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">24h peak</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg">
              {peak.toFixed(2)}
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">Gbps</span>
            </div>
          </div>
          <div className="bg-surface px-7 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">95th percentile</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-fg">
              7.21
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">Gbps</span>
            </div>
          </div>
        </div>

        <div className="border-t border-line px-7 py-6">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
            {[0, 0.25, 0.5, 0.75, 1].map((g) => (
              <g key={g}>
                <line
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={PAD_T + innerH * g}
                  y2={PAD_T + innerH * g}
                  stroke="var(--color-line)"
                  strokeDasharray="2 4"
                />
                <text
                  x={PAD_L - 8}
                  y={PAD_T + innerH * g + 3}
                  textAnchor="end"
                  fontSize="10"
                  className="font-mono"
                  fill="var(--color-fg-dim)"
                >
                  {(maxY * (1 - g)).toFixed(1)}
                </text>
              </g>
            ))}
            {[0, 6, 12, 18, 23].map((i) => (
              <text
                key={i}
                x={x(i)}
                y={H - 8}
                textAnchor="middle"
                fontSize="10"
                className="font-mono"
                fill="var(--color-fg-dim)"
              >
                {`${String(i).padStart(2, "0")}:00`}
              </text>
            ))}
            {bands.map((b) => (
              <path
                key={b.name}
                d={b.d}
                fill={b.color}
                opacity="0.32"
                stroke={b.color}
                strokeWidth="1"
              />
            ))}
          </svg>

          <div className="mt-5 flex flex-wrap gap-5 border-t border-line pt-4">
            {series.map((s) => (
              <span
                key={s.name}
                className="flex items-center gap-2 font-mono text-[11px] text-fg-muted"
              >
                <span className="size-2 rounded-sm" style={{ background: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Denials ───────────────────────── */

type Denial = {
  ts: string;
  src: string;
  dst: string;
  port: number;
  reason: string;
  count: number;
};

const DENIALS: Denial[] = [
  { ts: "12s", src: "10.0.4.18", dst: "169.254.169.254", port: 80, reason: "imds metadata blocked", count: 4 },
  { ts: "32s", src: "203.0.113.42", dst: "10.0.99.4", port: 22, reason: "ssh from internet", count: 12 },
  { ts: "1m", src: "10.0.6.32", dst: "0.0.0.0/0", port: 25, reason: "smtp egress", count: 1 },
  { ts: "2m", src: "10.0.5.91", dst: "10.1.4.18", port: 5432, reason: "cross-vpc deny", count: 1 },
  { ts: "4m", src: "10.0.4.7", dst: "evil-c2.example", port: 443, reason: "blocklist match", count: 8 },
  { ts: "5m", src: "203.0.113.18", dst: "10.0.99.4", port: 23, reason: "telnet blocked", count: 1 },
  { ts: "7m", src: "10.0.4.91", dst: "1.0.0.1", port: 53, reason: "alt resolver", count: 2 },
  { ts: "8m", src: "10.0.7.4", dst: "raw.githubusercontent.com", port: 443, reason: "exfil pattern", count: 1 },
  { ts: "12m", src: "10.0.4.91", dst: "0.0.0.0/0", port: 6667, reason: "irc blocked", count: 1 },
  { ts: "18m", src: "10.0.5.42", dst: "10.0.5.42", port: 4444, reason: "loopback nonstd", count: 3 },
  { ts: "32m", src: "10.0.4.18", dst: "169.254.169.254", port: 80, reason: "imds metadata blocked", count: 2 },
  { ts: "47m", src: "203.0.113.71", dst: "10.0.99.4", port: 22, reason: "ssh from internet", count: 4 },
];

function Denials() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div className="max-w-xl">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Activity
          </div>
          <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tighter text-fg">
            Recent denials
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            The last 50 dropped packets, streaming live from the firewall.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          live
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {DENIALS.map((d, i) => (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_60px] items-center gap-4 border-t border-line px-6 py-4 first:border-t-0 hover:bg-surface-2"
          >
            <span className="mono-num font-mono text-[11px] text-fg-dim">{d.ts}</span>
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-2 font-mono text-[12px]">
                <span className="truncate text-fg">{d.src}</span>
                <span className="text-red">→</span>
                <span className="truncate text-fg">{d.dst}</span>
                <span className="font-mono text-[11px] text-fg-dim">:{d.port}</span>
              </div>
              <div className="mt-1.5 truncate text-[12px] text-red/80">{d.reason}</div>
            </div>
            <span className="mono-num text-right font-mono text-[12px] text-fg-muted">
              ×{d.count}
            </span>
          </div>
        ))}
        <div className="border-t border-line px-6 py-3 text-center">
          <Link
            to="/v2/audit"
            className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg"
          >
            View full audit log
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Section head ───────────────────────── */

function SectionHead({
  eyebrow,
  title,
  sub,
  tabs,
  action,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  tabs?: Array<[string, string?] | [string, string, boolean]>;
  action?: { label: string };
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-xl">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tighter text-fg">
          {title}
        </h2>
        {sub && <p className="mt-2 text-[14px] text-fg-muted">{sub}</p>}
      </div>

      <div className="flex items-center gap-3">
        {tabs && (
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {tabs.map((t) => {
              const [l, n, a] = t;
              return (
                <a
                  key={l}
                  href="#"
                  className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${
                    a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {l}
                  {n && (
                    <span className="font-mono text-[11px] text-fg-dim">{n}</span>
                  )}
                </a>
              );
            })}
          </div>
        )}
        {action && (
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
