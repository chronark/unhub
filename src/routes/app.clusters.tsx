import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/clusters")({
  component: ClustersPage,
});

function ClustersPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ClusterList />
      <NodesTable />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Workloads />
        <PodsPanel />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <EventsStream />
        <RightCol />
      </div>
      <ClusterTopologyCard />
      <CostStrip />
      <BottomCards />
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
          <span className="text-fg">Clusters</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Clusters</h1>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            kubernetes · ECS
          </span>
        </div>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">4</strong> clusters ·{" "}
          <strong className="text-fg">142</strong> nodes ·{" "}
          <strong className="text-fg">1,284</strong> pods ·{" "}
          <strong className="text-fg">47</strong> deployments
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ↻ Refresh
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⤓ kubeconfig
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + Add cluster
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; sub: string; tone?: "amber" | "red" | "green" }> = [
    { lbl: "Clusters", v: "4", sub: "3 prod · 1 staging" },
    { lbl: "Nodes", v: "142", sub: "138 ready · 4 cordoned" },
    { lbl: "Pods running", v: "1,284", sub: "11 namespaces" },
    { lbl: "Pods pending", v: "4", sub: "3 unschedulable", tone: "amber" },
    { lbl: "Deployments", v: "47", sub: "12 statefulsets · 8 daemonsets" },
    { lbl: "CPU avg", v: "47%", sub: "peak 78% · iad-c" },
    { lbl: "Memory avg", v: "62%", sub: "peak 84% · bom-b" },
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
   CLUSTER LIST (4 cards)
   ========================================================================= */

type Cluster = {
  id: string;
  name: string;
  region: string;
  k8s: string;
  nodes: number;
  pods: number;
  cpu: number;
  mem: number;
  status: "healthy" | "degraded" | "warning" | "failing";
  note: string;
  selected?: boolean;
  upgrade?: boolean;
};

const CLUSTERS: Cluster[] = [
  {
    id: "prod-iad",
    name: "prod-iad",
    region: "us-east-1 · IAD",
    k8s: "1.31",
    nodes: 47,
    pods: 412,
    cpu: 52,
    mem: 64,
    status: "healthy",
    note: "control-plane + 4 zones · selected",
    selected: true,
  },
  {
    id: "prod-lhr",
    name: "prod-lhr",
    region: "eu-west-2 · LHR",
    k8s: "1.31",
    nodes: 47,
    pods: 408,
    cpu: 44,
    mem: 58,
    status: "healthy",
    note: "control-plane + 4 zones",
  },
  {
    id: "prod-bom",
    name: "prod-bom",
    region: "ap-south-1 · BOM",
    k8s: "1.30",
    nodes: 47,
    pods: 395,
    cpu: 49,
    mem: 71,
    status: "warning",
    note: "k8s 1.30 · upgrade scheduled",
    upgrade: true,
  },
  {
    id: "staging-iad",
    name: "staging-iad",
    region: "us-east-1 · IAD",
    k8s: "1.31",
    nodes: 1,
    pods: 69,
    cpu: 38,
    mem: 51,
    status: "failing",
    note: "node-7x82a NotReady · investigate",
  },
];

function ClusterList() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Clusters</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 clusters · 142 nodes total · click to inspect</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px] text-fg-muted">
          <a href="#" className="hover:text-fg">sort: status</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">group: env</a>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
        {CLUSTERS.map((c) => (
          <ClusterCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}

function ClusterCard({ c }: { c: Cluster }) {
  const dotCls =
    c.status === "healthy"
      ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]"
      : c.status === "warning"
      ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]"
      : c.status === "degraded"
      ? "bg-amber"
      : "bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.6)]";
  const statusCls =
    c.status === "healthy"
      ? "text-green"
      : c.status === "warning"
      ? "text-amber"
      : c.status === "degraded"
      ? "text-amber"
      : "text-red";
  return (
    <div
      className={`relative bg-surface px-5 py-4 transition-colors hover:bg-surface-2 ${
        c.selected ? "ring-1 ring-cyan/40 [box-shadow:inset_0_0_0_1px_rgba(34,211,238,0.18)]" : ""
      }`}
    >
      {c.selected && (
        <span className="absolute right-3 top-3 rounded border border-cyan/40 bg-cyan/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
          selected
        </span>
      )}
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dotCls}`} />
        <span className="text-[14px] font-medium text-fg">{c.name}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">
          k8s {c.k8s}
        </span>
        {c.upgrade && (
          <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
            upgrade
          </span>
        )}
      </div>
      <div className="mt-1 font-mono text-[11px] text-fg-muted">{c.region}</div>
      <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[11px]">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">nodes</div>
          <div className="mono-num text-[15px] font-semibold text-fg">{c.nodes}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">pods</div>
          <div className="mono-num text-[15px] font-semibold text-fg">{c.pods}</div>
        </div>
      </div>
      <div className="mt-3 space-y-1.5">
        <Bar label="cpu" v={c.cpu} />
        <Bar label="mem" v={c.mem} />
      </div>
      <div className={`mt-3 border-t border-line pt-2 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        {c.status} · <span className="text-fg-muted normal-case tracking-normal">{c.note}</span>
      </div>
    </div>
  );
}

function Bar({ label, v, tone }: { label: string; v: number; tone?: "red" | "amber" }) {
  const cls = tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : v > 80 ? "bg-amber" : "bg-fg-muted";
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
      <span className="w-7 uppercase tracking-wider">{label}</span>
      <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${cls}`} style={{ width: `${v}%` }} />
      </span>
      <span className="mono-num w-9 text-right text-fg">{v}%</span>
    </div>
  );
}

/* =========================================================================
   NODES TABLE (~16 rows)
   ========================================================================= */

type NodeStatus = "Ready" | "NotReady" | "Cordoned" | "Draining";
type NodeRow = {
  id: string;
  type: string;
  zone: string;
  role: "control-plane" | "worker" | "spot" | "on-demand";
  cpu: number;
  mem: number;
  pods: number;
  podsMax: number;
  age: string;
  status: NodeStatus;
};

const NODES: NodeRow[] = [
  { id: "node-iad-cp01", type: "m6i.xlarge", zone: "us-east-1a", role: "control-plane", cpu: 28, mem: 41, pods: 18, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-cp02", type: "m6i.xlarge", zone: "us-east-1b", role: "control-plane", cpu: 32, mem: 44, pods: 19, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-cp03", type: "m6i.xlarge", zone: "us-east-1c", role: "control-plane", cpu: 27, mem: 39, pods: 17, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-1a8f", type: "m6i.2xlarge", zone: "us-east-1a", role: "worker", cpu: 64, mem: 71, pods: 32, podsMax: 110, age: "92d", status: "Ready" },
  { id: "node-iad-2c4d", type: "m6i.2xlarge", zone: "us-east-1a", role: "worker", cpu: 58, mem: 62, pods: 28, podsMax: 110, age: "92d", status: "Ready" },
  { id: "node-iad-3e9b", type: "m6i.2xlarge", zone: "us-east-1b", role: "worker", cpu: 41, mem: 54, pods: 22, podsMax: 110, age: "47d", status: "Ready" },
  { id: "node-iad-4f1c", type: "m6i.2xlarge", zone: "us-east-1b", role: "worker", cpu: 44, mem: 58, pods: 24, podsMax: 110, age: "47d", status: "Ready" },
  { id: "node-iad-5d22", type: "c6i.4xlarge", zone: "us-east-1c", role: "worker", cpu: 78, mem: 82, pods: 41, podsMax: 110, age: "31d", status: "Ready" },
  { id: "node-iad-6e83", type: "c6i.4xlarge", zone: "us-east-1c", role: "worker", cpu: 71, mem: 76, pods: 38, podsMax: 110, age: "31d", status: "Cordoned" },
  { id: "node-iad-7x82a", type: "c6i.2xlarge", zone: "us-east-1c", role: "worker", cpu: 0, mem: 0, pods: 0, podsMax: 110, age: "8m", status: "NotReady" },
  { id: "node-iad-8b14", type: "c6i.2xlarge", zone: "us-east-1d", role: "worker", cpu: 38, mem: 47, pods: 21, podsMax: 110, age: "62d", status: "Ready" },
  { id: "node-iad-9c27", type: "c6i.2xlarge", zone: "us-east-1d", role: "worker", cpu: 52, mem: 61, pods: 26, podsMax: 110, age: "62d", status: "Ready" },
  { id: "node-iad-a1f0", type: "r6i.large", zone: "us-east-1a", role: "spot", cpu: 24, mem: 38, pods: 14, podsMax: 64, age: "12h", status: "Ready" },
  { id: "node-iad-b3d1", type: "r6i.large", zone: "us-east-1b", role: "spot", cpu: 18, mem: 31, pods: 11, podsMax: 64, age: "8h", status: "Ready" },
  { id: "node-iad-c4e2", type: "m6i.xlarge", zone: "us-east-1c", role: "on-demand", cpu: 47, mem: 55, pods: 23, podsMax: 110, age: "4d", status: "Draining" },
  { id: "node-iad-d8a3", type: "m6i.xlarge", zone: "us-east-1d", role: "on-demand", cpu: 42, mem: 49, pods: 20, podsMax: 110, age: "4d", status: "Ready" },
];

function NodesTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Nodes · prod-iad</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            16 nodes · 1 NotReady · 1 Cordoned · 1 Draining · 13 Ready
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">ready 13</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">cordoned 1</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">draining 1</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">notready 1</span>
        </div>
      </div>
      <div className="grid grid-cols-[180px_120px_100px_110px_1fr_1fr_70px_60px_80px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span>node</span>
        <span>instance</span>
        <span>zone</span>
        <span>role</span>
        <span>cpu</span>
        <span>memory</span>
        <span className="text-right">pods</span>
        <span className="text-right">age</span>
        <span className="text-right">status</span>
      </div>
      {NODES.map((n) => (
        <NodeRowItem key={n.id} n={n} />
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>16 of 47 nodes shown · <a href="#" className="hover:text-fg">show all</a></span>
        <a href="#" className="hover:text-fg">⤓ Export node list</a>
      </div>
    </section>
  );
}

function NodeRowItem({ n }: { n: NodeRow }) {
  const isDown = n.status === "NotReady";
  const isCordoned = n.status === "Cordoned";
  const isDraining = n.status === "Draining";
  const statusCls =
    n.status === "Ready" ? "text-green"
    : n.status === "NotReady" ? "text-red"
    : "text-amber";
  const roleCls =
    n.role === "control-plane" ? "text-cyan"
    : n.role === "spot" ? "text-amber"
    : n.role === "on-demand" ? "text-fg-muted"
    : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[180px_120px_100px_110px_1fr_1fr_70px_60px_80px] items-center gap-3 border-t border-line px-5 py-2 text-xs hover:bg-surface-2 ${isDown ? "bg-red/[0.03]" : ""}`}>
      <span className={`truncate font-mono text-[11.5px] ${isDown ? "text-red" : "text-fg"}`}>{n.id}</span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{n.type}</span>
      <span className="font-mono text-[11px] text-fg-muted">{n.zone}</span>
      <span className={`font-mono text-[11px] ${roleCls}`}>{n.role}</span>
      <span className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
        <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
          <span
            className={`block h-full ${isDown ? "bg-red/40" : n.cpu > 70 ? "bg-amber" : "bg-fg-muted"}`}
            style={{ width: `${isDown ? 0 : n.cpu}%` }}
          />
        </span>
        <span className={`mono-num w-8 text-right ${isDown ? "text-fg-dim" : "text-fg"}`}>{n.cpu}%</span>
      </span>
      <span className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
        <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
          <span
            className={`block h-full ${isDown ? "bg-red/40" : n.mem > 75 ? "bg-amber" : "bg-fg-muted"}`}
            style={{ width: `${isDown ? 0 : n.mem}%` }}
          />
        </span>
        <span className={`mono-num w-8 text-right ${isDown ? "text-fg-dim" : "text-fg"}`}>{n.mem}%</span>
      </span>
      <span className={`mono-num text-right font-mono text-[11px] ${isDown ? "text-fg-dim" : "text-fg-muted"}`}>
        {n.pods}/{n.podsMax}
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{n.age}</span>
      <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        {isCordoned ? "cordoned" : isDraining ? "draining" : n.status === "NotReady" ? "notready" : "ready"}
      </span>
    </div>
  );
}

/* =========================================================================
   WORKLOADS
   ========================================================================= */

type Kind = "Deployment" | "StatefulSet" | "DaemonSet" | "CronJob" | "Job";
type Workload = {
  kind: Kind;
  name: string;
  ns: string;
  running: number;
  desired: number;
  strategy: string;
  age: string;
  rollout: string;
  selected?: boolean;
  warn?: boolean;
};

const WORKLOADS: Workload[] = [
  { kind: "Deployment", name: "auth-api", ns: "auth", running: 4, desired: 4, strategy: "RollingUpdate", age: "92d", rollout: "14m ago", selected: true },
  { kind: "Deployment", name: "billing-worker", ns: "billing", running: 3, desired: 3, strategy: "RollingUpdate", age: "62d", rollout: "1h ago" },
  { kind: "Deployment", name: "mail-service", ns: "mail", running: 2, desired: 3, strategy: "Canary", age: "47d", rollout: "3h ago", warn: true },
  { kind: "Deployment", name: "webhook-dispatcher", ns: "webhooks", running: 4, desired: 4, strategy: "RollingUpdate", age: "31d", rollout: "yesterday" },
  { kind: "Deployment", name: "analytics-ingestor", ns: "analytics", running: 4, desired: 4, strategy: "RollingUpdate", age: "31d", rollout: "2d ago" },
  { kind: "StatefulSet", name: "postgres-primary", ns: "data", running: 1, desired: 1, strategy: "Recreate", age: "184d", rollout: "—" },
  { kind: "StatefulSet", name: "postgres-replicas", ns: "data", running: 2, desired: 2, strategy: "OrderedReady", age: "184d", rollout: "—" },
  { kind: "StatefulSet", name: "clickhouse", ns: "data", running: 3, desired: 3, strategy: "OrderedReady", age: "120d", rollout: "8d ago" },
  { kind: "DaemonSet", name: "fluentd", ns: "logging", running: 47, desired: 47, strategy: "RollingUpdate", age: "184d", rollout: "12d ago" },
  { kind: "DaemonSet", name: "node-exporter", ns: "monitoring", running: 47, desired: 47, strategy: "RollingUpdate", age: "184d", rollout: "8d ago" },
  { kind: "CronJob", name: "snapshot-cron", ns: "data", running: 1, desired: 1, strategy: "—", age: "184d", rollout: "12m ago" },
  { kind: "Job", name: "audit-export", ns: "audit", running: 1, desired: 1, strategy: "—", age: "4h", rollout: "running" },
];

function Workloads() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Workloads · prod-iad</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            12 of 47 · 5 deployments · 3 statefulsets · 2 daemonsets · 1 cronjob · 1 job
          </div>
        </div>
        <Link to="/app/deploys" className="text-[11px] text-fg-muted hover:text-fg">All deployments →</Link>
      </div>
      <div className="grid grid-cols-[110px_1fr_110px_80px_120px_60px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>kind</span>
        <span>name · ns</span>
        <span>strategy</span>
        <span className="text-right">replicas</span>
        <span className="text-right">last rollout</span>
        <span className="text-right">age</span>
        <span className="text-right">link</span>
      </div>
      {WORKLOADS.map((w) => {
        const ratioBad = w.running !== w.desired;
        const sel = w.selected;
        return (
          <Link
            key={`${w.kind}-${w.name}`}
            to="/app/deploy"
            className={`grid grid-cols-[110px_1fr_110px_80px_120px_60px_90px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${sel ? "bg-cyan/[0.04]" : ""}`}
          >
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{w.kind}</span>
            <span className="min-w-0 truncate">
              <span className={`text-[12px] ${sel ? "text-fg" : "text-fg"}`}>{w.name}</span>
              <span className="ml-2 font-mono text-[10px] text-fg-dim">{w.ns}</span>
              {sel && (
                <span className="ml-2 rounded border border-cyan/40 bg-cyan/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                  selected
                </span>
              )}
            </span>
            <span className="font-mono text-[11px] text-fg-muted">{w.strategy}</span>
            <span className={`mono-num text-right font-mono text-[11px] ${ratioBad ? "text-red" : "text-fg"}`}>
              {w.running}/{w.desired}
            </span>
            <span className="text-right font-mono text-[11px] text-fg-muted">{w.rollout}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{w.age}</span>
            <span className="text-right font-mono text-[11px] text-fg-muted">open →</span>
          </Link>
        );
      })}
    </section>
  );
}

/* =========================================================================
   PODS PANEL (selected: auth-api · 4 pods)
   ========================================================================= */

type Pod = {
  name: string;
  node: string;
  status: "Running" | "Pending" | "CrashLoopBackOff" | "Terminating";
  restarts: number;
  age: string;
  cpu: number;
  mem: number;
  ready: string;
  err?: string;
};

const PODS: Pod[] = [
  { name: "auth-api-7d8f-zk4Kx7", node: "node-iad-1a8f", status: "Running", restarts: 0, age: "14m", cpu: 38, mem: 47, ready: "1/1" },
  { name: "auth-api-7d8f-m2pQa1", node: "node-iad-3e9b", status: "Running", restarts: 0, age: "14m", cpu: 41, mem: 52, ready: "1/1" },
  { name: "auth-api-7d8f-Lj81f9", node: "node-iad-5d22", status: "CrashLoopBackOff", restarts: 7, age: "8m", cpu: 0, mem: 0, ready: "0/1", err: "Error: ECONNREFUSED kv-sessions:6379 · readiness probe failed (8/10)" },
  { name: "auth-api-7d8f-9PoXc4", node: "node-iad-2c4d", status: "Running", restarts: 1, age: "14m", cpu: 36, mem: 44, ready: "1/1" },
];

function PodsPanel() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Pods · auth-api</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            4 pods · 3 Running · 1 CrashLoopBackOff
          </div>
        </div>
        <Link to="/app/deploy" className="text-[11px] text-fg-muted hover:text-fg">Service →</Link>
      </div>
      <div className="space-y-px bg-line">
        {PODS.map((p) => (
          <PodCard key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}

function PodCard({ p }: { p: Pod }) {
  const isDown = p.status === "CrashLoopBackOff";
  const isPending = p.status === "Pending";
  const isTerm = p.status === "Terminating";
  const dot =
    p.status === "Running" ? "bg-green ring-3 ring-green/15 animate-pulse" :
    isDown ? "bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.6)]" :
    isPending ? "bg-amber" :
    "bg-amber";
  const tone =
    p.status === "Running" ? "text-green" :
    isDown ? "text-red" :
    "text-amber";
  return (
    <div className={`bg-surface px-5 py-3 hover:bg-surface-2 ${isDown ? "bg-red/[0.03]" : ""}`}>
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dot}`} />
        <span className="font-mono text-[12px] text-fg">{p.name}</span>
        <span className={`font-mono text-[10px] uppercase tracking-wider ${tone}`}>
          {isDown ? "crashloopbackoff" : isPending ? "pending" : isTerm ? "terminating" : "running"}
        </span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">on {p.node}</span>
      </div>
      <div className="mt-2 grid grid-cols-[110px_110px_70px_70px_1fr_1fr] gap-3 font-mono text-[10px]">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">restarts</div>
          <div className={`mono-num text-[12px] ${p.restarts > 3 ? "text-red" : "text-fg"}`}>{p.restarts}</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">age</div>
          <div className="mono-num text-[12px] text-fg">{p.age}</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">ready</div>
          <div className={`mono-num text-[12px] ${p.ready === "0/1" ? "text-red" : "text-green"}`}>{p.ready}</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">probe</div>
          <div className={`text-[11px] ${isDown ? "text-red" : "text-green"}`}>{isDown ? "✕ fail" : "✓ ok"}</div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">cpu</div>
          <div className="flex items-center gap-1.5">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${isDown ? "bg-red/40" : "bg-fg-muted"}`} style={{ width: `${p.cpu}%` }} />
            </span>
            <span className={`mono-num w-7 text-right ${isDown ? "text-fg-dim" : "text-fg"}`}>{p.cpu}%</span>
          </div>
        </div>
        <div>
          <div className="text-[9px] uppercase tracking-wider text-fg-dim">mem</div>
          <div className="flex items-center gap-1.5">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${isDown ? "bg-red/40" : "bg-fg-muted"}`} style={{ width: `${p.mem}%` }} />
            </span>
            <span className={`mono-num w-7 text-right ${isDown ? "text-fg-dim" : "text-fg"}`}>{p.mem}%</span>
          </div>
        </div>
      </div>
      {p.err && (
        <div className="mt-2 rounded-md border border-red/30 bg-red/[0.04] px-2.5 py-1.5 font-mono text-[10.5px] text-red">
          last error · {p.err}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   EVENTS STREAM
   ========================================================================= */

type EvKind = "Normal" | "Warning" | "Error";
type Ev = {
  ts: string;
  kind: EvKind;
  reason: string;
  obj: string;
  msg: string;
};

const EVENTS: Ev[] = [
  { ts: "10:42:18", kind: "Error", reason: "NodeNotReady", obj: "node/node-iad-7x82a", msg: "kubelet stopped posting node status" },
  { ts: "10:41:52", kind: "Warning", reason: "BackOff", obj: "pod/auth-api-7d8f-Lj81f9", msg: "Back-off restarting failed container · 7 restarts" },
  { ts: "10:41:48", kind: "Warning", reason: "Unhealthy", obj: "pod/auth-api-7d8f-Lj81f9", msg: "Readiness probe failed: HTTP 503 from /healthz" },
  { ts: "10:40:14", kind: "Normal", reason: "Scaled", obj: "deploy/auth-api", msg: "Scaled up replica set auth-api-7d8f to 4" },
  { ts: "10:39:08", kind: "Warning", reason: "FailedScheduling", obj: "pod/billing-worker-9f1d-cTk0", msg: "0/47 nodes available · insufficient cpu (3) · taints not tolerated (44)" },
  { ts: "10:32:44", kind: "Warning", reason: "OOMKilled", obj: "pod/clickhouse-2", msg: "Memory cgroup out of memory: killed process 1842 (clickhouse-server)" },
  { ts: "10:28:11", kind: "Warning", reason: "PullImageBackOff", obj: "pod/mail-service-3b8e-pq2", msg: "Back-off pulling image registry.unkey.app/mail-service:v2.1.0-rc.4" },
  { ts: "10:14:02", kind: "Normal", reason: "Scheduled", obj: "pod/snapshot-cron-28412881", msg: "Successfully assigned data/snapshot-cron-28412881 to node-iad-9c27" },
  { ts: "09:58:38", kind: "Normal", reason: "Pulled", obj: "pod/audit-export-1a2c", msg: "Successfully pulled image registry.unkey.app/audit-export:v0.4.1 in 412ms" },
  { ts: "09:42:21", kind: "Normal", reason: "ScalingReplicaSet", obj: "deploy/analytics-ingestor", msg: "Scaled up replica set analytics-ingestor-bd17 to 4" },
  { ts: "09:31:09", kind: "Warning", reason: "FailedMount", obj: "pod/postgres-replicas-1", msg: "Unable to attach volume pvc-0a8f: timeout expired" },
  { ts: "09:14:55", kind: "Normal", reason: "Started", obj: "pod/fluentd-x9p2", msg: "Started container fluentd · DaemonSet rolled to 47/47" },
];

function EventsStream() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent events</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 events · last 1h · namespace=all</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-fg-dim/30 bg-surface-2 px-2 py-px text-fg-muted">normal 5</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">warning 6</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">error 1</span>
        </div>
      </div>
      <div className="grid grid-cols-[80px_80px_140px_1fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>time</span>
        <span>kind</span>
        <span>reason · object</span>
        <span>message</span>
      </div>
      {EVENTS.map((e, i) => {
        const cls = e.kind === "Error" ? "text-red" : e.kind === "Warning" ? "text-amber" : "text-fg-muted";
        const dot = e.kind === "Error" ? "bg-red" : e.kind === "Warning" ? "bg-amber" : "bg-fg-muted";
        return (
          <div key={i} className="grid grid-cols-[80px_80px_140px_1fr] items-start gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim mono-num">{e.ts}</span>
            <span className={`inline-flex items-center gap-1.5 ${cls}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {e.kind.toLowerCase()}
            </span>
            <span className="min-w-0 truncate">
              <span className={cls}>{e.reason}</span>
              <span className="ml-1 text-fg-dim">· {e.obj}</span>
            </span>
            <span className="truncate text-fg-muted">{e.msg}</span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2 text-[11px] text-fg-muted">
        <span>tail follow ON · auto-scroll</span>
        <Link to="/app/audit" className="hover:text-fg">audit log →</Link>
      </div>
    </section>
  );
}

/* =========================================================================
   RIGHT COL CARDS (resource quotas, network policies, autoscaling)
   ========================================================================= */

function RightCol() {
  return (
    <div className="flex flex-col gap-4">
      <ResourceQuotas />
      <NetworkPolicies />
      <Autoscaling />
    </div>
  );
}

function ResourceQuotas() {
  const ns = [
    { name: "auth", cpu: 78, mem: 64, pods: 38, podsMax: 60 },
    { name: "billing", cpu: 47, mem: 58, pods: 24, podsMax: 40 },
    { name: "data", cpu: 81, mem: 84, pods: 28, podsMax: 30, warn: true },
    { name: "logging", cpu: 32, mem: 41, pods: 47, podsMax: 50 },
    { name: "monitoring", cpu: 24, mem: 38, pods: 18, podsMax: 20 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-[12.5px] font-medium">Resource quotas</h3>
        <span className="font-mono text-[10px] text-fg-dim">5 namespaces</span>
      </div>
      <div className="divide-y divide-line">
        {ns.map((n) => (
          <div key={n.name} className="px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] text-fg">{n.name}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">
                {n.pods}/{n.podsMax} pods
              </span>
            </div>
            <div className="mt-1.5 grid grid-cols-2 gap-2 font-mono text-[10px] text-fg-dim">
              <div className="flex items-center gap-1.5">
                <span className="w-6 uppercase tracking-wider">cpu</span>
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${n.cpu > 75 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${n.cpu}%` }} />
                </span>
                <span className={`mono-num w-7 text-right ${n.cpu > 75 ? "text-amber" : "text-fg"}`}>{n.cpu}%</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-6 uppercase tracking-wider">mem</span>
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${n.warn ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${n.mem}%` }} />
                </span>
                <span className={`mono-num w-7 text-right ${n.warn ? "text-amber" : "text-fg"}`}>{n.mem}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkPolicies() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-[12.5px] font-medium">Network policies</h3>
        <Link to="/app/network" className="font-mono text-[10px] text-fg-muted hover:text-fg">/app/network →</Link>
      </div>
      <div className="px-4 py-3 text-[11px] text-fg-muted">
        <span className="mono-num text-[20px] font-semibold text-fg">8</span>{" "}
        <span>active NetworkPolicy resources</span>
      </div>
      <ul className="divide-y divide-line text-[11px]">
        {[
          ["allow-auth-from-gateway", "auth", "ingress"],
          ["deny-egress-default", "*", "egress"],
          ["allow-billing-to-stripe", "billing", "egress"],
          ["allow-mail-to-resend", "mail", "egress"],
          ["allow-data-pg-replication", "data", "ingress"],
          ["allow-monitoring-scrape", "monitoring", "ingress"],
          ["deny-cross-namespace", "*", "ingress"],
          ["allow-webhook-egress", "webhooks", "egress"],
        ].map(([n, ns, dir]) => (
          <li key={n} className="flex items-center gap-2 px-4 py-1.5">
            <span className="font-mono text-[10.5px] text-fg">{n}</span>
            <span className="font-mono text-[9px] text-fg-dim">ns={ns}</span>
            <span className={`ml-auto font-mono text-[9px] uppercase tracking-wider ${dir === "egress" ? "text-amber" : "text-cyan"}`}>{dir}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Autoscaling() {
  const hpas = [
    { name: "auth-api", cur: 4, min: 2, max: 12, metric: "cpu 38%", target: "50%" },
    { name: "billing-worker", cur: 3, min: 2, max: 8, metric: "queue 42", target: "100" },
    { name: "mail-service", cur: 2, min: 2, max: 6, metric: "rps 184", target: "300" },
    { name: "webhook-dispatcher", cur: 4, min: 4, max: 16, metric: "lag 84ms", target: "200ms" },
    { name: "analytics-ingestor", cur: 4, min: 2, max: 10, metric: "cpu 62%", target: "70%" },
    { name: "ai-inference", cur: 6, min: 2, max: 12, metric: "cpu 71%", target: "65%", hot: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-[12.5px] font-medium">Auto-scaling · HPA</h3>
        <span className="font-mono text-[10px] text-fg-dim">6 configs</span>
      </div>
      <ul className="divide-y divide-line text-[11px]">
        {hpas.map((h) => (
          <li key={h.name} className="px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11.5px] text-fg">{h.name}</span>
              {h.hot && <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">scaling</span>}
              <span className="ml-auto mono-num font-mono text-[10.5px] text-fg-muted">
                {h.cur} / {h.min}-{h.max}
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
              <span>{h.metric}</span> <span className="text-fg-dim">→</span> <span className="text-fg-muted">target {h.target}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================================
   CLUSTER TOPOLOGY (small SVG)
   ========================================================================= */

function ClusterTopologyCard() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Cluster topology · prod-iad</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 control-plane · 4 zones × 12 worker nodes · 1 zone-c node down</div>
        </div>
        <Link to="/app/topology" className="text-[11px] text-fg-muted hover:text-fg">Service graph →</Link>
      </div>
      <div className="relative bg-surface-2/30">
        <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
        <svg viewBox="0 0 1040 320" className="relative w-full">
          <defs>
            <marker id="cl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-line-strong)" />
            </marker>
          </defs>

          {/* control plane group */}
          <g>
            <rect x={40} y={20} width={220} height={70} rx={8} fill="var(--color-surface)" stroke="var(--color-line-strong)" />
            <text x={56} y={38} fontSize="9" className="font-mono uppercase tracking-wider fill-fg-muted">control-plane · etcd quorum</text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${56 + i * 64}, 50)`}>
                <rect width={50} height={28} rx={4} fill="var(--color-cyan)" opacity={0.16} />
                <rect width={50} height={28} rx={4} fill="none" stroke="var(--color-cyan)" strokeWidth={1} opacity={0.5} />
                <text x={25} y={18} textAnchor="middle" fontSize="10" className="font-mono fill-cyan" fontWeight="700">cp-0{i + 1}</text>
              </g>
            ))}
          </g>

          {/* zone columns */}
          {["zone-a", "zone-b", "zone-c", "zone-d"].map((z, zi) => {
            const x = 320 + zi * 180;
            const isFailing = zi === 2;
            return (
              <g key={z}>
                <rect x={x} y={20} width={160} height={280} rx={8} fill="var(--color-surface)" stroke={isFailing ? "var(--color-amber)" : "var(--color-line-strong)"} strokeDasharray={isFailing ? "4 3" : undefined} />
                <text x={x + 12} y={38} fontSize="9" className="font-mono uppercase tracking-wider" fill={isFailing ? "var(--color-amber)" : "var(--color-fg-muted)"}>{z} {isFailing ? "· 1 down" : ""}</text>
                {Array.from({ length: 12 }).map((_, ni) => {
                  const col = ni % 3;
                  const row = Math.floor(ni / 3);
                  const nx = x + 12 + col * 46;
                  const ny = 50 + row * 60;
                  // make zone-c first node failing
                  const failing = isFailing && ni === 0;
                  const draining = isFailing && ni === 1;
                  const fill = failing ? "var(--color-red)" : draining ? "var(--color-amber)" : "var(--color-fg-muted)";
                  const opacity = failing || draining ? 0.85 : 0.18;
                  return (
                    <g key={ni}>
                      <rect x={nx} y={ny} width={42} height={48} rx={4} fill={fill} opacity={opacity} />
                      <rect x={nx} y={ny} width={42} height={48} rx={4} fill="none" stroke={failing ? "var(--color-red)" : draining ? "var(--color-amber)" : "var(--color-line-strong)"} strokeWidth={failing ? 1.5 : 1} />
                      <text x={nx + 21} y={ny + 16} textAnchor="middle" fontSize="9" className="font-mono fill-fg" fontWeight="600">w-{zi}{ni}</text>
                      <rect x={nx + 5} y={ny + 22} width={32} height={3} rx={1.5} fill="var(--color-surface-2)" />
                      <rect x={nx + 5} y={ny + 22} width={failing ? 0 : 16 + ni * 1.4} height={3} rx={1.5} fill={failing ? "var(--color-red)" : "var(--color-cyan)"} opacity={0.6} />
                      <rect x={nx + 5} y={ny + 30} width={32} height={3} rx={1.5} fill="var(--color-surface-2)" />
                      <rect x={nx + 5} y={ny + 30} width={failing ? 0 : 12 + ni * 1.6} height={3} rx={1.5} fill={failing ? "var(--color-red)" : "var(--color-purple)"} opacity={0.5} />
                      {failing && <circle cx={nx + 38} cy={ny + 6} r={3} fill="var(--color-red)" />}
                      {draining && <circle cx={nx + 38} cy={ny + 6} r={3} fill="var(--color-amber)" />}
                    </g>
                  );
                })}
                {/* connection from cp to zone */}
                <path d={`M 260 55 C ${x - 30} 55, ${x - 30} 60, ${x} 60`} fill="none" stroke="var(--color-line-strong)" strokeWidth={1} opacity={0.5} markerEnd="url(#cl-arrow)" />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-cyan" />control-plane</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-fg-muted opacity-40" />worker</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-amber" />draining</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-red" />notready</span>
        <span className="ml-auto text-fg-dim">zone-c failure indicator · 1 node ejected</span>
      </div>
    </section>
  );
}

/* =========================================================================
   COST STRIP
   ========================================================================= */

function CostStrip() {
  const cost = [
    { name: "prod-iad", v: "$1,182", waste: "$84" },
    { name: "prod-lhr", v: "$1,418", waste: "$112" },
    { name: "prod-bom", v: "$1,094", waste: "$92" },
    { name: "staging-iad", v: "$84", waste: "$22" },
  ];
  return (
    <section className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
      <div className="bg-surface px-5 py-4">
        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Monthly cost</div>
        <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tighter text-fg">$3,778</div>
        <div className="mono-num mt-0.5 text-[11px] text-fg-muted">across 4 clusters · last 30d</div>
      </div>
      {cost.map((c) => (
        <div key={c.name} className="bg-surface px-5 py-4 hover:bg-surface-2">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{c.name}</div>
          <div className="mono-num mt-1.5 text-[18px] font-semibold tracking-tighter text-fg">{c.v}</div>
          <div className="mono-num mt-0.5 text-[10.5px] text-amber">idle waste {c.waste}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   BOTTOM CARDS — upgrades + incident impact
   ========================================================================= */

function BottomCards() {
  return (
    <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
      <UpgradesCard />
      <IncidentImpactCard />
    </section>
  );
}

function UpgradesCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="border-b border-amber/30 bg-amber/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--color-amber)">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
          </svg>
          <span className="text-[13px] font-medium text-amber">Pending upgrade</span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-amber">scheduled</span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="font-mono text-[12px] text-fg">prod-bom · k8s 1.30 → 1.31</div>
        <div className="mt-1.5 text-[11.5px] text-fg-muted">
          Rolling node upgrade across 4 zones with surge=1 · estimated duration 42 min · workloads will be drained sequentially.
        </div>
        <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line">
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">window</div>
            <div className="mono-num text-[12px] font-semibold text-fg">Sat 02:00 UTC</div>
          </div>
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">surge</div>
            <div className="mono-num text-[12px] font-semibold text-fg">1 node</div>
          </div>
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">eta</div>
            <div className="mono-num text-[12px] font-semibold text-amber">~42 min</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">
            Run pre-flight checks
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
            Reschedule
          </button>
          <a href="#" className="ml-auto self-center text-[11px] text-fg-muted hover:text-fg">Release notes →</a>
        </div>
      </div>
    </div>
  );
}

function IncidentImpactCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-red/30 bg-gradient-to-b from-red/[0.04] to-surface">
      <div className="border-b border-red/30 bg-red/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="text-[13px] font-medium text-red">Active incident · INC-2841</span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-red">SEV-2</span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="font-mono text-[12px] text-fg">node-iad-7x82a · NotReady · auth-api degraded</div>
        <div className="mt-1.5 text-[11.5px] text-fg-muted">
          kubelet stopped reporting node status 8 min ago. 1 of 4 auth-api pods evicted, in CrashLoopBackOff while reconnecting to kv-sessions.
          Traffic is automatically failing over to the 3 healthy pods; p99 elevated to 64ms.
        </div>
        <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line">
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">cluster</div>
            <div className="mono-num text-[12px] font-semibold text-fg">prod-iad</div>
          </div>
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">started</div>
            <div className="mono-num text-[12px] font-semibold text-fg">8m ago</div>
          </div>
          <div className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">on-call</div>
            <div className="mono-num text-[12px] font-semibold text-fg">chronark</div>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Link to="/app/incident" className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 text-[11px] font-medium text-red hover:bg-red/15">
            Open incident →
          </Link>
          <Link to="/app/load-balancers" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
            Load balancers
          </Link>
          <Link to="/app/incidents" className="ml-auto self-center text-[11px] text-fg-muted hover:text-fg">All incidents →</Link>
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
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-green" />ready 138</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-amber" />cordoned 4</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />notready 1</span>
        <span>·</span>
        <span>scrape 5s · kube-apiserver healthy · etcd quorum 3/3</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        <span>data refreshed 4s ago · auto-refresh on</span>
      </div>
    </div>
  );
}
