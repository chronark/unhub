import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/network")({
  component: NetworkPage,
});

function NetworkPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <VpcsSection />
        <VpcDiagram />
      </div>
      <PeeringTable />
      <PoliciesTable />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <BandwidthChart />
        <RecentDenials />
      </div>
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Network</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Network</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">healthy</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">3</span> VPCs</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">8</span> peering</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">47</span> network policies</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">1</span> peer pending</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export topology</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">+ New peering</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New policy</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "VPCs", v: "3", delta: "across 5 regions", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Peerings", v: "8", delta: "1 pending · 1 failed", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Egress rules", v: "47", delta: "+3 this week", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Active policies", v: "47", delta: "all evaluating", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Blocked 24h", v: "1,284", delta: "↑ 23% vs prev", color: "amber" as const, spark: "M0,18 L20,15 L40,12 L60,10 L80,7" },
    { lbl: "Bandwidth peak", v: "8.4 Gbps", delta: "iad1 · 14:22 UTC", up: true, spark: "M0,18 L20,14 L40,11 L60,8 L80,5" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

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

function VpcsSection() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">VPCs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Workspace-isolated virtual networks</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ New VPC</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3">
        {VPCS.map((v, i) => <VpcCard key={v.name} v={v} last={i === VPCS.length - 1} />)}
      </div>
    </section>
  );
}

function VpcCard({ v, last }: { v: Vpc; last: boolean }) {
  const natColor = v.nat === "active-ha" ? "text-green" : v.nat === "active" ? "text-fg-muted" : "text-fg-dim";
  const natDot = v.nat === "active-ha" ? "bg-green" : v.nat === "active" ? "bg-fg-muted" : "bg-fg-dim";
  return (
    <div className={`p-5 ${!last ? "border-b border-line lg:border-b-0 lg:border-r" : ""}`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[12px] font-semibold text-fg">{v.name}</span>
          {v.primary && <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">primary</span>}
        </div>
        <span className="font-mono text-[10px] text-fg-dim">vpc-{v.name.slice(0, 4)}</span>
      </div>
      <div className="mt-2 font-mono text-[14px] text-fg">{v.cidr}</div>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">/16 · 65,534 hosts</div>

      <div className="mt-4 grid grid-cols-2 gap-y-2 gap-x-3 text-[11px]">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">regions</div>
        <div className="flex flex-wrap justify-end gap-1">
          {v.regions.map((r) => (
            <span key={r} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">{r}</span>
          ))}
        </div>

        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">subnets</div>
        <div className="mono-num text-right text-[12px] text-fg">{v.subnets}</div>

        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">services</div>
        <div className="mono-num text-right text-[12px] text-fg">{v.services}</div>

        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">nat gateway</div>
        <div className={`text-right font-mono text-[10px] uppercase tracking-wider ${natColor}`}>
          <span className={`mr-1 inline-block size-1 rounded-full align-middle ${natDot}`} />
          {v.nat}
        </div>
      </div>

      <div className="mt-4 flex gap-1.5">
        <button className="flex-1 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">subnets</button>
        <button className="flex-1 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">routes</button>
        <button className="flex-1 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">flow logs</button>
      </div>
    </div>
  );
}

function VpcDiagram() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">VPC topology</h4>
        <Link to="/app/topology" className="font-mono text-[10px] text-fg-muted hover:text-fg">↗ full</Link>
      </div>
      <svg viewBox="0 0 280 320" className="w-full">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
          </marker>
          <marker id="arr-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-amber)" />
          </marker>
        </defs>

        {/* production-vpc */}
        <rect x="20" y="20" width="240" height="100" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" strokeWidth="1" />
        <text x="32" y="40" className="font-mono" fontSize="10" fill="var(--color-fg)">production-vpc</text>
        <text x="32" y="54" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">10.0.0.0/16</text>
        <rect x="32" y="64" width="64" height="22" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="40" y="79" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">iad1 /20</text>
        <rect x="104" y="64" width="64" height="22" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="112" y="79" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">fra1 /20</text>
        <rect x="176" y="64" width="64" height="22" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="184" y="79" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">sfo1 /20</text>
        <circle cx="245" cy="32" r="3" fill="var(--color-green)" />
        <text x="180" y="108" className="font-mono" fontSize="8" fill="var(--color-fg-dim)">12 subnets · 38 svc</text>

        {/* staging-vpc */}
        <rect x="20" y="140" width="120" height="76" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="32" y="158" className="font-mono" fontSize="10" fill="var(--color-fg)">staging-vpc</text>
        <text x="32" y="172" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">10.1.0.0/16</text>
        <rect x="32" y="180" width="48" height="20" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="38" y="194" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">iad1</text>
        <rect x="84" y="180" width="48" height="20" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="90" y="194" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">fra1</text>
        <circle cx="125" cy="152" r="3" fill="var(--color-green)" />

        {/* peering-vpc */}
        <rect x="160" y="140" width="100" height="76" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
        <text x="172" y="158" className="font-mono" fontSize="10" fill="var(--color-fg)">peering-vpc</text>
        <text x="172" y="172" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">10.2.0.0/16</text>
        <rect x="172" y="180" width="76" height="20" rx="3" fill="var(--color-surface)" stroke="var(--color-line)" />
        <text x="180" y="194" className="font-mono" fontSize="8" fill="var(--color-fg-muted)">peering only</text>
        <circle cx="245" cy="152" r="3" fill="var(--color-fg-muted)" />

        {/* peering arrows */}
        <line x1="80" y1="120" x2="80" y2="140" stroke="var(--color-fg-dim)" strokeWidth="1" markerEnd="url(#arr)" />
        <line x1="200" y1="120" x2="200" y2="140" stroke="var(--color-fg-dim)" strokeWidth="1" markerEnd="url(#arr)" />
        <line x1="140" y1="178" x2="160" y2="178" stroke="var(--color-fg-dim)" strokeWidth="1" markerEnd="url(#arr)" />

        {/* external peers */}
        <rect x="20" y="240" width="100" height="60" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line)" strokeDasharray="2 2" />
        <text x="32" y="258" className="font-mono" fontSize="9" fill="var(--color-fg-muted)">AWS us-east-1</text>
        <text x="32" y="272" className="font-mono" fontSize="8" fill="var(--color-fg-dim)">fireworks-prod</text>
        <text x="32" y="286" className="font-mono" fontSize="8" fill="var(--color-green)">● active</text>

        <rect x="140" y="240" width="120" height="60" rx="4" fill="var(--color-surface-2)" stroke="var(--color-line)" strokeDasharray="2 2" />
        <text x="152" y="258" className="font-mono" fontSize="9" fill="var(--color-fg-muted)">stripe private link</text>
        <text x="152" y="272" className="font-mono" fontSize="8" fill="var(--color-fg-dim)">100.64.0.0/24</text>
        <text x="152" y="286" className="font-mono" fontSize="8" fill="var(--color-green)">● active</text>

        <line x1="70" y1="216" x2="70" y2="240" stroke="var(--color-fg-dim)" strokeWidth="1" markerEnd="url(#arr)" />
        <line x1="210" y1="216" x2="210" y2="240" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 2" markerEnd="url(#arr-amber)" />
      </svg>
      <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-green" /> active</span>
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-amber" /> pending</span>
        <span className="flex items-center gap-1"><span className="size-1.5 rounded-full bg-fg-muted" /> idle</span>
      </div>
    </aside>
  );
}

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

function PeeringTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Peering connections</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Cross-cloud and on-prem peerings · BGP status live</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "8", true], ["Active", "6"], ["Pending", "1"], ["Failed", "1"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_180px_140px_110px_90px_120px_100px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>peer name</span>
        <span>peer cidr</span>
        <span>cloud · region</span>
        <span>state</span>
        <span className="text-right">routes</span>
        <span className="text-right">last activity</span>
        <span className="text-right">actions</span>
      </div>
      {PEERS.map((p) => <PeerRow key={p.name} p={p} />)}
    </section>
  );
}

function PeerRow({ p }: { p: Peer }) {
  const stateCls =
    p.state === "active" ? "text-green" :
    p.state === "pending" ? "text-amber" :
    p.state === "failed" ? "text-red" : "text-fg-dim";
  const dotCls =
    p.state === "active" ? "bg-green" :
    p.state === "pending" ? "bg-amber" :
    p.state === "failed" ? "bg-red" : "bg-fg-dim";
  const cloudColor: Record<Peer["cloud"], string> = {
    AWS: "#FF9900",
    GCP: "#4285F4",
    Azure: "#0078D4",
    Cloudflare: "#F38020",
    "On-prem": "#a1a1aa",
  };
  return (
    <div className={`grid grid-cols-[1fr_180px_140px_110px_90px_120px_100px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${p.state === "failed" ? "bg-red/[0.02]" : ""}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        <span className="truncate font-mono text-[11px] text-fg">{p.name}</span>
      </span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{p.cidr}</span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="size-2 rounded-sm" style={{ background: cloudColor[p.cloud] }} />
        <span className="truncate font-mono text-[10px] text-fg-muted"><span className="text-fg">{p.cloud}</span> · {p.region}</span>
      </span>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${stateCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {p.state}
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{p.routes}</span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{p.last}</span>
      <span className="flex items-center justify-end gap-1">
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">routes</button>
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⚙</button>
      </span>
    </div>
  );
}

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

function PoliciesTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Network policies / egress firewall</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Evaluated top-to-bottom · first-match wins · all denies are logged</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "47", true], ["Egress", "32"], ["Ingress", "15"], ["Deny", "8"]].map(([l, n, a]) => (
              <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </a>
            ))}
          </div>
          <div className="flex max-w-[260px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            Filter by name, CIDR, port
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_2fr_90px_70px_70px_90px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>policy</span>
        <span>direction</span>
        <span>from → to</span>
        <span>ports</span>
        <span>proto</span>
        <span className="text-right">action</span>
        <span className="text-right">hits 24h</span>
        <span className="text-right">last hit</span>
      </div>
      {POLICIES.map((p, i) => <PolicyRow key={i} p={p} />)}
    </section>
  );
}

function PolicyRow({ p }: { p: Policy }) {
  const isDeny = p.action === "deny";
  const isLargeHits = p.hits.includes("k") || p.hits.includes("M");
  return (
    <div className={`grid grid-cols-[1fr_70px_2fr_90px_70px_70px_90px_90px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${p.warn ? "bg-amber/[0.02]" : ""}`}>
      <span className="truncate font-mono text-[11px] text-fg">{p.name}</span>
      <span className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${p.dir === "egress" ? "text-cyan" : "text-purple"}`}>
        {p.dir === "egress" ? "↗" : "↙"} {p.dir === "egress" ? "out" : "in"}
      </span>
      <span className="flex min-w-0 items-center gap-2 font-mono text-[10px]">
        <span className="truncate rounded border border-line bg-surface-2 px-1.5 py-px text-fg">{p.from}</span>
        <span className="text-fg-dim">→</span>
        <span className="min-w-0 truncate rounded border border-line bg-surface-2 px-1.5 py-px text-fg">{p.to}</span>
      </span>
      <span className="mono-num truncate font-mono text-[10px] text-fg-muted">{p.ports}</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{p.proto}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${isDeny ? "text-red" : "text-green"}`}>
        <span className={`size-1 rounded-full ${isDeny ? "bg-red" : "bg-green"}`} />
        {p.action}
      </span>
      <span className={`mono-num text-right text-[11px] ${isDeny && p.hits !== "0" ? "text-amber" : isLargeHits ? "text-fg" : "text-fg-muted"}`}>{p.hits}</span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{p.lastHit}</span>
    </div>
  );
}

function BandwidthChart() {
  // Build a stacked area chart from synthetic 24h data: in vs out per region
  const W = 700;
  const H = 200;
  const PAD_L = 40;
  const PAD_B = 24;
  const PAD_T = 12;
  const PAD_R = 10;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_B - PAD_T;
  const points = 24;
  // Synth
  const seed = (i: number, off: number) =>
    Math.abs(Math.sin(i * 0.4 + off) * 0.5 + Math.sin(i * 0.13 + off * 1.3) * 0.3 + 0.5);
  const series = [
    { name: "iad1 in", color: "var(--color-cyan)", values: Array.from({ length: points }, (_, i) => 1.2 + seed(i, 0.2) * 2.4) },
    { name: "iad1 out", color: "var(--color-blue)", values: Array.from({ length: points }, (_, i) => 0.8 + seed(i, 1.1) * 1.6) },
    { name: "fra1 in", color: "var(--color-green)", values: Array.from({ length: points }, (_, i) => 0.9 + seed(i, 2.4) * 1.8) },
    { name: "fra1 out", color: "var(--color-purple)", values: Array.from({ length: points }, (_, i) => 0.6 + seed(i, 3.7) * 1.2) },
  ];

  // stack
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

  // Build paths per band
  const bands = series.map((s, idx) => {
    const top = stacked.map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p[idx])}`).join(" ");
    const bottomVals = idx === 0 ? new Array(points).fill(0) : stacked.map((p) => p[idx - 1]);
    const bottom = bottomVals
      .map((v, i) => `L${x(points - 1 - i)},${y(bottomVals[points - 1 - i])}`)
      .join(" ");
    return { d: `${top} ${bottom} Z`, color: s.color, name: s.name, last: s.values[points - 1] };
  });

  const totalLast = series.reduce((acc, s) => acc + s.values[points - 1], 0);
  const peak = Math.max(...stacked.map((p) => p[p.length - 1]));

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Bandwidth utilization</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Stacked by region · in (cyan/green) · out (blue/purple) · last 24h</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["1h"], ["6h"], ["24h", "1"], ["7d"]].map(([l, a]) => (
            <a key={l} href="#" className={`rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
          ))}
        </div>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-baseline gap-4">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">current</div>
            <div className="mono-num mt-0.5 text-[20px] font-semibold tracking-tighter">{totalLast.toFixed(2)} <span className="text-[11px] font-normal text-fg-muted">Gbps</span></div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">24h peak</div>
            <div className="mono-num mt-0.5 text-[20px] font-semibold tracking-tighter">{peak.toFixed(2)} <span className="text-[11px] font-normal text-fg-muted">Gbps</span></div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">95th</div>
            <div className="mono-num mt-0.5 text-[20px] font-semibold tracking-tighter">7.21 <span className="text-[11px] font-normal text-fg-muted">Gbps</span></div>
          </div>
          <div className="ml-auto flex flex-wrap gap-2.5 self-end">
            {series.map((s) => (
              <span key={s.name} className="flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
                <span className="size-2 rounded-sm" style={{ background: s.color }} />
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 w-full">
          {/* gridlines */}
          {[0, 0.25, 0.5, 0.75, 1].map((g) => (
            <g key={g}>
              <line x1={PAD_L} x2={W - PAD_R} y1={PAD_T + innerH * g} y2={PAD_T + innerH * g} stroke="var(--color-line)" strokeDasharray="2 3" />
              <text x={PAD_L - 6} y={PAD_T + innerH * g + 3} textAnchor="end" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">
                {(maxY * (1 - g)).toFixed(1)}
              </text>
            </g>
          ))}
          {/* x labels */}
          {[0, 6, 12, 18, 23].map((i) => (
            <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">
              {`${String(i).padStart(2, "0")}:00`}
            </text>
          ))}
          {/* bands */}
          {bands.map((b) => (
            <path key={b.name} d={b.d} fill={b.color} opacity="0.35" stroke={b.color} strokeWidth="1" />
          ))}
        </svg>
      </div>
    </section>
  );
}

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

function RecentDenials() {
  return (
    <aside className="flex flex-col rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent denials</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 50 dropped packets · live</div>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
          </span>
          live
        </span>
      </div>
      <div className="divide-y divide-line overflow-y-auto" style={{ maxHeight: "520px" }}>
        {DENIALS.map((d, i) => (
          <div key={i} className="grid grid-cols-[44px_1fr_50px] items-start gap-2 px-4 py-2.5 hover:bg-surface-2">
            <span className="mono-num font-mono text-[10px] text-fg-dim">{d.ts}</span>
            <div className="min-w-0">
              <div className="flex min-w-0 items-center gap-1.5 font-mono text-[10px]">
                <span className="truncate text-fg">{d.src}</span>
                <span className="text-red">→</span>
                <span className="truncate text-fg">{d.dst}</span>
                <span className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9px] text-fg-muted">:{d.port}</span>
              </div>
              <div className="mt-0.5 truncate text-[10px] text-red/80">{d.reason}</div>
            </div>
            <span className="mono-num text-right font-mono text-[10px] text-fg-muted">×{d.count}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-center font-mono text-[10px] text-fg-muted">
        <Link to="/app/audit" className="hover:text-fg">view full audit log →</Link>
      </div>
    </aside>
  );
}
