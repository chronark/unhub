import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/clusters")({
  component: ClustersPage,
});

function ClustersPage() {
  return (
    <div className="mx-auto max-w-[1180px]">
      <Header />
      <Hero />
      <Section eyebrow="Fleet" title="Clusters" sub="Four regions, one selected for inspection.">
        <ClusterList />
      </Section>
      <Section eyebrow="Nodes" title="prod-iad nodes" sub="16 of 47 shown — anomalies surfaced first.">
        <NodesTable />
      </Section>
      <Section eyebrow="Workloads" title="Running on prod-iad" sub="Deployments, statefulsets and jobs scheduled in this cluster.">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <Workloads />
          <PodsPanel />
        </div>
      </Section>
      <Section eyebrow="Activity" title="Cluster events" sub="Recent kubelet, scheduler and controller signals.">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          <EventsStream />
          <RightCol />
        </div>
      </Section>
      <Section eyebrow="Topology" title="Zonal layout" sub="Three control-plane nodes across four worker zones.">
        <ClusterTopologyCard />
      </Section>
      <Section eyebrow="Spend" title="Monthly cluster cost" sub="Compute and idle waste across the fleet, last 30 days.">
        <CostStrip />
      </Section>
      <Section eyebrow="Operations" title="Upgrades & impact" sub="Pending changes and the active incident touching this fleet.">
        <BottomCards />
      </Section>
      <FooterStrip />
    </div>
  );
}

/* =========================================================================
   LAYOUT PRIMITIVES
   ========================================================================= */

function Section({
  eyebrow,
  title,
  sub,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="mt-1.5 text-[20px] font-semibold tracking-tight text-fg">{title}</h2>
        {sub && <p className="mt-1 text-[13px] text-fg-muted">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Clusters</span>
      </div>
      <div className="mt-6 flex items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">Clusters</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Four Kubernetes clusters across three regions, serving production traffic and one staging environment.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Refresh
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            kubeconfig
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Add cluster
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — leading insight: active incident on prod-iad
   ========================================================================= */

function Hero() {
  return (
    <section className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.6fr_1fr_1fr]">
      {/* primary insight: active incident */}
      <div className="bg-surface px-7 py-7">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-red">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          Active incident
        </div>
        <div className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-fg">
          1 node down on prod-iad
        </div>
        <p className="mt-2 max-w-md text-[14px] leading-relaxed text-fg-muted">
          <span className="font-mono text-fg">node-iad-7x82a</span> stopped reporting kubelet status 8 minutes ago.
          One auth-api pod is crash-looping; traffic is failing over to three healthy replicas.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 text-[13px]">
          <Link
            to="/v2/incident"
            className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 font-medium text-red hover:bg-red/15"
          >
            Open incident INC-2841
          </Link>
          <span className="font-mono text-[12px] text-fg-dim">SEV-2 · on-call chronark · 8m</span>
        </div>
      </div>

      {/* secondary: fleet health */}
      <div className="bg-surface px-7 py-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Fleet health</div>
        <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tight text-fg">
          138<span className="text-[18px] text-fg-dim"> / 142</span>
        </div>
        <div className="mt-2 text-[13px] text-fg-muted">nodes ready</div>
        <div className="mt-5 space-y-1.5 font-mono text-[12px] text-fg-muted">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-amber" />4 cordoned or draining
          </div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-red" />1 NotReady
          </div>
        </div>
      </div>

      {/* secondary: scale */}
      <div className="bg-surface px-7 py-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Scale</div>
        <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tight text-fg">1,284</div>
        <div className="mt-2 text-[13px] text-fg-muted">pods running</div>
        <div className="mt-5 space-y-1.5 font-mono text-[12px] text-fg-muted">
          <div>47 deployments · 11 namespaces</div>
          <div className="text-amber">4 pods pending · 3 unschedulable</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CLUSTER LIST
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
    status: "failing",
    note: "1 node NotReady · investigate",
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
    note: "k8s 1.30 · upgrade scheduled Sat 02:00 UTC",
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
    status: "healthy",
    note: "single-zone staging",
  },
];

function ClusterList() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {CLUSTERS.map((c) => (
        <ClusterCard key={c.id} c={c} />
      ))}
    </div>
  );
}

function ClusterCard({ c }: { c: Cluster }) {
  const dotCls =
    c.status === "healthy"
      ? "bg-green"
      : c.status === "warning"
      ? "bg-amber"
      : c.status === "degraded"
      ? "bg-amber"
      : "bg-red";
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
      className={`rounded-xl border bg-surface px-6 py-5 transition-colors hover:bg-surface-2 ${
        c.selected ? "border-cyan/40" : "border-line"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className={`size-2 rounded-full ${dotCls}`} />
            <span className="text-[16px] font-semibold tracking-tight text-fg">{c.name}</span>
          </div>
          <div className="mt-1 font-mono text-[12px] text-fg-muted">{c.region}</div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {c.selected && (
            <span className="rounded border border-cyan/40 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              selected
            </span>
          )}
          {c.upgrade && (
            <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
              upgrade
            </span>
          )}
          <span className="font-mono text-[11px] text-fg-dim">k8s {c.k8s}</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">nodes</div>
          <div className="mono-num mt-1 text-[24px] font-semibold tracking-tight text-fg">{c.nodes}</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">pods</div>
          <div className="mono-num mt-1 text-[24px] font-semibold tracking-tight text-fg">{c.pods}</div>
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Bar label="cpu" v={c.cpu} />
        <Bar label="mem" v={c.mem} />
      </div>

      <div className="mt-5 border-t border-line pt-3">
        <span className={`font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>{c.status}</span>
        <span className="ml-2 text-[12px] text-fg-muted">{c.note}</span>
      </div>
    </div>
  );
}

function Bar({ label, v }: { label: string; v: number }) {
  const cls = v > 80 ? "bg-amber" : "bg-fg-muted";
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] text-fg-dim">
      <span className="w-8 uppercase tracking-wider">{label}</span>
      <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${cls}`} style={{ width: `${v}%` }} />
      </span>
      <span className="mono-num w-10 text-right text-fg">{v}%</span>
    </div>
  );
}

/* =========================================================================
   NODES TABLE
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
  { id: "node-iad-7x82a", type: "c6i.2xlarge", zone: "us-east-1c", role: "worker", cpu: 0, mem: 0, pods: 0, podsMax: 110, age: "8m", status: "NotReady" },
  { id: "node-iad-c4e2", type: "m6i.xlarge", zone: "us-east-1d", role: "on-demand", cpu: 47, mem: 55, pods: 23, podsMax: 110, age: "4d", status: "Draining" },
  { id: "node-iad-6e83", type: "c6i.4xlarge", zone: "us-east-1c", role: "worker", cpu: 71, mem: 76, pods: 38, podsMax: 110, age: "31d", status: "Cordoned" },
  { id: "node-iad-5d22", type: "c6i.4xlarge", zone: "us-east-1c", role: "worker", cpu: 78, mem: 82, pods: 41, podsMax: 110, age: "31d", status: "Ready" },
  { id: "node-iad-1a8f", type: "m6i.2xlarge", zone: "us-east-1a", role: "worker", cpu: 64, mem: 71, pods: 32, podsMax: 110, age: "92d", status: "Ready" },
  { id: "node-iad-2c4d", type: "m6i.2xlarge", zone: "us-east-1a", role: "worker", cpu: 58, mem: 62, pods: 28, podsMax: 110, age: "92d", status: "Ready" },
  { id: "node-iad-9c27", type: "c6i.2xlarge", zone: "us-east-1d", role: "worker", cpu: 52, mem: 61, pods: 26, podsMax: 110, age: "62d", status: "Ready" },
  { id: "node-iad-d8a3", type: "m6i.xlarge", zone: "us-east-1d", role: "on-demand", cpu: 42, mem: 49, pods: 20, podsMax: 110, age: "4d", status: "Ready" },
  { id: "node-iad-4f1c", type: "m6i.2xlarge", zone: "us-east-1b", role: "worker", cpu: 44, mem: 58, pods: 24, podsMax: 110, age: "47d", status: "Ready" },
  { id: "node-iad-3e9b", type: "m6i.2xlarge", zone: "us-east-1b", role: "worker", cpu: 41, mem: 54, pods: 22, podsMax: 110, age: "47d", status: "Ready" },
  { id: "node-iad-8b14", type: "c6i.2xlarge", zone: "us-east-1d", role: "worker", cpu: 38, mem: 47, pods: 21, podsMax: 110, age: "62d", status: "Ready" },
  { id: "node-iad-cp02", type: "m6i.xlarge", zone: "us-east-1b", role: "control-plane", cpu: 32, mem: 44, pods: 19, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-cp01", type: "m6i.xlarge", zone: "us-east-1a", role: "control-plane", cpu: 28, mem: 41, pods: 18, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-cp03", type: "m6i.xlarge", zone: "us-east-1c", role: "control-plane", cpu: 27, mem: 39, pods: 17, podsMax: 110, age: "184d", status: "Ready" },
  { id: "node-iad-a1f0", type: "r6i.large", zone: "us-east-1a", role: "spot", cpu: 24, mem: 38, pods: 14, podsMax: 64, age: "12h", status: "Ready" },
  { id: "node-iad-b3d1", type: "r6i.large", zone: "us-east-1b", role: "spot", cpu: 18, mem: 31, pods: 11, podsMax: 64, age: "8h", status: "Ready" },
];

function NodesTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[minmax(180px,1.4fr)_minmax(120px,1fr)_minmax(100px,0.8fr)_minmax(140px,1.2fr)_90px_90px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>node</span>
        <span>instance · zone</span>
        <span>role</span>
        <span>cpu / memory</span>
        <span className="text-right">pods</span>
        <span className="text-right">status</span>
      </div>
      <div>
        {NODES.map((n) => (
          <NodeRowItem key={n.id} n={n} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>16 of 47 nodes · sorted by status</span>
        <a href="#" className="hover:text-fg">
          Show all 47 →
        </a>
      </div>
    </div>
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
  const roleCls = n.role === "control-plane" ? "text-cyan" : "text-fg-muted";
  return (
    <div
      className={`grid grid-cols-[minmax(180px,1.4fr)_minmax(120px,1fr)_minmax(100px,0.8fr)_minmax(140px,1.2fr)_90px_90px] items-center gap-4 border-t border-line px-6 py-3.5 text-[13px] hover:bg-surface-2 ${
        isDown ? "bg-red/[0.03]" : ""
      }`}
    >
      <span className={`truncate font-mono text-[12.5px] ${isDown ? "text-red" : "text-fg"}`}>{n.id}</span>
      <span className="min-w-0 truncate font-mono text-[12px] text-fg-muted">
        {n.type}
        <span className="ml-2 text-fg-dim">{n.zone}</span>
      </span>
      <span className={`font-mono text-[12px] ${roleCls}`}>{n.role}</span>
      <span className="flex items-center gap-2 font-mono text-[11px]">
        <span className={`mono-num w-9 ${isDown ? "text-fg-dim" : "text-fg"}`}>{n.cpu}%</span>
        <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
          <span
            className={`block h-full ${isDown ? "bg-red/40" : n.cpu > 70 ? "bg-amber" : "bg-fg-muted"}`}
            style={{ width: `${isDown ? 0 : n.cpu}%` }}
          />
        </span>
        <span className={`mono-num w-9 text-right ${isDown ? "text-fg-dim" : "text-fg"}`}>{n.mem}%</span>
      </span>
      <span className={`mono-num text-right font-mono text-[12px] ${isDown ? "text-fg-dim" : "text-fg-muted"}`}>
        {n.pods}/{n.podsMax}
      </span>
      <span className={`text-right font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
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
  { kind: "Deployment", name: "mail-service", ns: "mail", running: 2, desired: 3, strategy: "Canary", age: "47d", rollout: "3h ago", warn: true },
  { kind: "Deployment", name: "billing-worker", ns: "billing", running: 3, desired: 3, strategy: "RollingUpdate", age: "62d", rollout: "1h ago" },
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">12 workloads</div>
          <div className="mt-0.5 text-[12px] text-fg-muted">5 deployments · 3 statefulsets · 2 daemonsets · 2 jobs</div>
        </div>
        <Link to="/v2/deploys" className="text-[12px] text-fg-muted hover:text-fg">
          All deployments →
        </Link>
      </div>
      <div>
        {WORKLOADS.map((w) => {
          const ratioBad = w.running !== w.desired;
          const sel = w.selected;
          return (
            <Link
              key={`${w.kind}-${w.name}`}
              to="/v2/deploy"
              className={`grid grid-cols-[1fr_auto_70px] items-center gap-4 border-t border-line px-6 py-3 text-[13px] hover:bg-surface-2 ${
                sel ? "bg-cyan/[0.04]" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-fg">{w.name}</span>
                  <span className="font-mono text-[11px] text-fg-dim">{w.ns}</span>
                  {sel && (
                    <span className="rounded border border-cyan/40 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                      selected
                    </span>
                  )}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
                  {w.kind} · {w.strategy} · rolled {w.rollout}
                </div>
              </div>
              <div className={`mono-num font-mono text-[13px] ${ratioBad ? "text-red" : "text-fg"}`}>
                {w.running}/{w.desired}
              </div>
              <div className="text-right font-mono text-[11px] text-fg-dim">{w.age}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   PODS PANEL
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
  { name: "auth-api-7d8f-Lj81f9", node: "node-iad-5d22", status: "CrashLoopBackOff", restarts: 7, age: "8m", cpu: 0, mem: 0, ready: "0/1", err: "Error: ECONNREFUSED kv-sessions:6379 · readiness probe failed (8/10)" },
  { name: "auth-api-7d8f-zk4Kx7", node: "node-iad-1a8f", status: "Running", restarts: 0, age: "14m", cpu: 38, mem: 47, ready: "1/1" },
  { name: "auth-api-7d8f-m2pQa1", node: "node-iad-3e9b", status: "Running", restarts: 0, age: "14m", cpu: 41, mem: 52, ready: "1/1" },
  { name: "auth-api-7d8f-9PoXc4", node: "node-iad-2c4d", status: "Running", restarts: 1, age: "14m", cpu: 36, mem: 44, ready: "1/1" },
];

function PodsPanel() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">auth-api · 4 pods</div>
          <div className="mt-0.5 text-[12px] text-fg-muted">3 running · 1 crash-looping</div>
        </div>
        <Link to="/v2/deploy" className="text-[12px] text-fg-muted hover:text-fg">
          Service →
        </Link>
      </div>
      <div>
        {PODS.map((p) => (
          <PodCard key={p.name} p={p} />
        ))}
      </div>
    </div>
  );
}

function PodCard({ p }: { p: Pod }) {
  const isDown = p.status === "CrashLoopBackOff";
  const isPending = p.status === "Pending";
  const dot =
    p.status === "Running"
      ? "bg-green"
      : isDown
      ? "bg-red"
      : isPending
      ? "bg-amber"
      : "bg-amber";
  const tone = p.status === "Running" ? "text-green" : isDown ? "text-red" : "text-amber";
  return (
    <div className={`border-t border-line px-6 py-4 ${isDown ? "bg-red/[0.03]" : ""}`}>
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dot}`} />
        <span className="font-mono text-[12.5px] text-fg">{p.name}</span>
        <span className={`ml-auto font-mono text-[11px] uppercase tracking-wider ${tone}`}>
          {isDown ? "crashloop" : p.status.toLowerCase()}
        </span>
      </div>
      <div className="mt-1 font-mono text-[11px] text-fg-dim">
        on {p.node} · {p.age} · {p.ready} ready · {p.restarts} restarts
      </div>
      {!isDown && (
        <div className="mt-3 grid grid-cols-2 gap-3 font-mono text-[11px] text-fg-dim">
          <div className="flex items-center gap-2">
            <span className="w-7 uppercase tracking-wider">cpu</span>
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${p.cpu}%` }} />
            </span>
            <span className="mono-num w-9 text-right text-fg">{p.cpu}%</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-7 uppercase tracking-wider">mem</span>
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${p.mem}%` }} />
            </span>
            <span className="mono-num w-9 text-right text-fg">{p.mem}%</span>
          </div>
        </div>
      )}
      {p.err && (
        <div className="mt-3 rounded-md border border-red/30 bg-red/[0.04] px-3 py-2 font-mono text-[11px] leading-relaxed text-red">
          {p.err}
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
  { ts: "10:32:44", kind: "Warning", reason: "OOMKilled", obj: "pod/clickhouse-2", msg: "Memory cgroup out of memory: killed process 1842" },
  { ts: "10:28:11", kind: "Warning", reason: "PullImageBackOff", obj: "pod/mail-service-3b8e-pq2", msg: "Back-off pulling image registry.unkey.app/mail-service:v2.1.0-rc.4" },
  { ts: "10:14:02", kind: "Normal", reason: "Scheduled", obj: "pod/snapshot-cron-28412881", msg: "Successfully assigned data/snapshot-cron-28412881 to node-iad-9c27" },
  { ts: "09:58:38", kind: "Normal", reason: "Pulled", obj: "pod/audit-export-1a2c", msg: "Successfully pulled image registry.unkey.app/audit-export:v0.4.1 in 412ms" },
  { ts: "09:42:21", kind: "Normal", reason: "ScalingReplicaSet", obj: "deploy/analytics-ingestor", msg: "Scaled up replica set analytics-ingestor-bd17 to 4" },
  { ts: "09:31:09", kind: "Warning", reason: "FailedMount", obj: "pod/postgres-replicas-1", msg: "Unable to attach volume pvc-0a8f: timeout expired" },
  { ts: "09:14:55", kind: "Normal", reason: "Started", obj: "pod/fluentd-x9p2", msg: "Started container fluentd · DaemonSet rolled to 47/47" },
];

function EventsStream() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">12 events</div>
          <div className="mt-0.5 text-[12px] text-fg-muted">last hour · all namespaces</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-red">1 error</span>
          <span className="text-amber">6 warnings</span>
          <span className="text-fg-dim">5 normal</span>
        </div>
      </div>
      <div>
        {EVENTS.map((e, i) => {
          const cls = e.kind === "Error" ? "text-red" : e.kind === "Warning" ? "text-amber" : "text-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[70px_1fr] items-start gap-4 border-t border-line px-6 py-3 text-[12.5px]">
              <span className="mono-num font-mono text-[11px] text-fg-dim">{e.ts}</span>
              <div className="min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className={`font-mono text-[11px] uppercase tracking-wider ${cls}`}>{e.reason}</span>
                  <span className="font-mono text-[11px] text-fg-dim">{e.obj}</span>
                </div>
                <div className="mt-0.5 text-[12.5px] leading-relaxed text-fg-muted">{e.msg}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
        <span>tail follow on · auto-scroll</span>
        <Link to="/v2/audit" className="hover:text-fg">
          Audit log →
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT COL — quotas, network, autoscaling
   ========================================================================= */

function RightCol() {
  return (
    <div className="flex flex-col gap-6">
      <ResourceQuotas />
      <Autoscaling />
      <NetworkPolicies />
    </div>
  );
}

function ResourceQuotas() {
  const ns = [
    { name: "data", cpu: 81, mem: 84, pods: 28, podsMax: 30, warn: true },
    { name: "auth", cpu: 78, mem: 64, pods: 38, podsMax: 60 },
    { name: "billing", cpu: 47, mem: 58, pods: 24, podsMax: 40 },
    { name: "logging", cpu: 32, mem: 41, pods: 47, podsMax: 50 },
    { name: "monitoring", cpu: 24, mem: 38, pods: 18, podsMax: 20 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <div className="text-[13px] font-medium text-fg">Resource quotas</div>
        <div className="mt-0.5 text-[12px] text-fg-muted">5 namespaces · data is hot</div>
      </div>
      <div>
        {ns.map((n) => (
          <div key={n.name} className="border-t border-line px-5 py-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-fg">{n.name}</span>
              <span className="font-mono text-[11px] text-fg-dim">
                {n.pods}/{n.podsMax} pods
              </span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-3 font-mono text-[11px] text-fg-dim">
              <div className="flex items-center gap-2">
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${n.cpu > 75 ? "bg-amber" : "bg-fg-muted"}`}
                    style={{ width: `${n.cpu}%` }}
                  />
                </span>
                <span className={`mono-num w-9 text-right ${n.cpu > 75 ? "text-amber" : "text-fg"}`}>{n.cpu}%</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${n.warn ? "bg-amber" : "bg-fg-muted"}`}
                    style={{ width: `${n.mem}%` }}
                  />
                </span>
                <span className={`mono-num w-9 text-right ${n.warn ? "text-amber" : "text-fg"}`}>{n.mem}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkPolicies() {
  const policies: Array<[string, string, string]> = [
    ["allow-auth-from-gateway", "auth", "ingress"],
    ["deny-egress-default", "*", "egress"],
    ["allow-billing-to-stripe", "billing", "egress"],
    ["allow-mail-to-resend", "mail", "egress"],
    ["allow-data-pg-replication", "data", "ingress"],
    ["allow-monitoring-scrape", "monitoring", "ingress"],
    ["deny-cross-namespace", "*", "ingress"],
    ["allow-webhook-egress", "webhooks", "egress"],
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <div className="text-[13px] font-medium text-fg">Network policies</div>
          <div className="mt-0.5 text-[12px] text-fg-muted">8 active</div>
        </div>
        <Link to="/v2/network" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          Manage →
        </Link>
      </div>
      <ul>
        {policies.map(([n, ns, dir]) => (
          <li key={n} className="flex items-center gap-2 border-t border-line px-5 py-2.5">
            <span className="font-mono text-[12px] text-fg">{n}</span>
            <span className="font-mono text-[11px] text-fg-dim">ns={ns}</span>
            <span
              className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${
                dir === "egress" ? "text-amber" : "text-cyan"
              }`}
            >
              {dir}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Autoscaling() {
  const hpas = [
    { name: "ai-inference", cur: 6, min: 2, max: 12, metric: "cpu 71%", target: "65%", hot: true },
    { name: "auth-api", cur: 4, min: 2, max: 12, metric: "cpu 38%", target: "50%" },
    { name: "billing-worker", cur: 3, min: 2, max: 8, metric: "queue 42", target: "100" },
    { name: "mail-service", cur: 2, min: 2, max: 6, metric: "rps 184", target: "300" },
    { name: "webhook-dispatcher", cur: 4, min: 4, max: 16, metric: "lag 84ms", target: "200ms" },
    { name: "analytics-ingestor", cur: 4, min: 2, max: 10, metric: "cpu 62%", target: "70%" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <div className="text-[13px] font-medium text-fg">Auto-scaling</div>
        <div className="mt-0.5 text-[12px] text-fg-muted">6 horizontal pod autoscalers</div>
      </div>
      <ul>
        {hpas.map((h) => (
          <li key={h.name} className="border-t border-line px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] text-fg">{h.name}</span>
              {h.hot && (
                <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                  scaling
                </span>
              )}
              <span className="ml-auto mono-num font-mono text-[11px] text-fg-muted">
                {h.cur} / {h.min}–{h.max}
              </span>
            </div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">
              {h.metric} → target {h.target}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================================
   CLUSTER TOPOLOGY
   ========================================================================= */

function ClusterTopologyCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="text-[14px] font-medium text-fg">prod-iad layout</div>
          <div className="mt-0.5 text-[12px] text-fg-muted">3 control-plane · 4 zones × 12 workers · 1 node down in zone-c</div>
        </div>
        <Link to="/v2/topology" className="text-[12px] text-fg-muted hover:text-fg">
          Service graph →
        </Link>
      </div>
      <div className="relative bg-surface-2/30 px-2 py-4">
        <svg viewBox="0 0 1040 320" className="relative w-full">
          <defs>
            <marker id="cl-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-line-strong)" />
            </marker>
          </defs>

          <g>
            <rect x={40} y={20} width={220} height={70} rx={8} fill="var(--color-surface)" stroke="var(--color-line-strong)" />
            <text x={56} y={38} fontSize="9" className="font-mono uppercase tracking-wider fill-fg-dim">
              control-plane · etcd quorum
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${56 + i * 64}, 50)`}>
                <rect width={50} height={28} rx={4} fill="var(--color-cyan)" opacity={0.16} />
                <rect width={50} height={28} rx={4} fill="none" stroke="var(--color-cyan)" strokeWidth={1} opacity={0.5} />
                <text x={25} y={18} textAnchor="middle" fontSize="10" className="font-mono fill-cyan" fontWeight="700">
                  cp-0{i + 1}
                </text>
              </g>
            ))}
          </g>

          {["zone-a", "zone-b", "zone-c", "zone-d"].map((z, zi) => {
            const x = 320 + zi * 180;
            const isFailing = zi === 2;
            return (
              <g key={z}>
                <rect
                  x={x}
                  y={20}
                  width={160}
                  height={280}
                  rx={8}
                  fill="var(--color-surface)"
                  stroke={isFailing ? "var(--color-amber)" : "var(--color-line-strong)"}
                  strokeDasharray={isFailing ? "4 3" : undefined}
                />
                <text
                  x={x + 12}
                  y={38}
                  fontSize="9"
                  className="font-mono uppercase tracking-wider"
                  fill={isFailing ? "var(--color-amber)" : "var(--color-fg-dim)"}
                >
                  {z} {isFailing ? "· 1 down" : ""}
                </text>
                {Array.from({ length: 12 }).map((_, ni) => {
                  const col = ni % 3;
                  const row = Math.floor(ni / 3);
                  const nx = x + 12 + col * 46;
                  const ny = 50 + row * 60;
                  const failing = isFailing && ni === 0;
                  const draining = isFailing && ni === 1;
                  const fill = failing
                    ? "var(--color-red)"
                    : draining
                    ? "var(--color-amber)"
                    : "var(--color-fg-muted)";
                  const opacity = failing || draining ? 0.85 : 0.18;
                  return (
                    <g key={ni}>
                      <rect x={nx} y={ny} width={42} height={48} rx={4} fill={fill} opacity={opacity} />
                      <rect
                        x={nx}
                        y={ny}
                        width={42}
                        height={48}
                        rx={4}
                        fill="none"
                        stroke={
                          failing ? "var(--color-red)" : draining ? "var(--color-amber)" : "var(--color-line-strong)"
                        }
                        strokeWidth={failing ? 1.5 : 1}
                      />
                      <text
                        x={nx + 21}
                        y={ny + 16}
                        textAnchor="middle"
                        fontSize="9"
                        className="font-mono fill-fg"
                        fontWeight="600"
                      >
                        w-{zi}
                        {ni}
                      </text>
                      <rect x={nx + 5} y={ny + 22} width={32} height={3} rx={1.5} fill="var(--color-surface-2)" />
                      <rect
                        x={nx + 5}
                        y={ny + 22}
                        width={failing ? 0 : 16 + ni * 1.4}
                        height={3}
                        rx={1.5}
                        fill={failing ? "var(--color-red)" : "var(--color-cyan)"}
                        opacity={0.6}
                      />
                      <rect x={nx + 5} y={ny + 30} width={32} height={3} rx={1.5} fill="var(--color-surface-2)" />
                      <rect
                        x={nx + 5}
                        y={ny + 30}
                        width={failing ? 0 : 12 + ni * 1.6}
                        height={3}
                        rx={1.5}
                        fill={failing ? "var(--color-red)" : "var(--color-purple)"}
                        opacity={0.5}
                      />
                    </g>
                  );
                })}
                <path
                  d={`M 260 55 C ${x - 30} 55, ${x - 30} 60, ${x} 60`}
                  fill="none"
                  stroke="var(--color-line-strong)"
                  strokeWidth={1}
                  opacity={0.5}
                  markerEnd="url(#cl-arrow)"
                />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-6 py-3 font-mono text-[11px] text-fg-dim">
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-cyan" />
          control-plane
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-fg-muted opacity-40" />
          worker
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-amber" />
          draining
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2 rounded-sm bg-red" />
          notready
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   COST STRIP
   ========================================================================= */

function CostStrip() {
  const cost = [
    { name: "prod-lhr", v: "$1,418", waste: "$112" },
    { name: "prod-iad", v: "$1,182", waste: "$84" },
    { name: "prod-bom", v: "$1,094", waste: "$92" },
    { name: "staging-iad", v: "$84", waste: "$22" },
  ];
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
      <div className="bg-surface px-7 py-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Total · last 30d</div>
        <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tight text-fg">$3,778</div>
        <div className="mt-2 text-[13px] text-amber">$310 idle waste detected</div>
      </div>
      {cost.map((c) => (
        <div key={c.name} className="bg-surface px-6 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{c.name}</div>
          <div className="mono-num mt-3 text-[20px] font-semibold tracking-tight text-fg">{c.v}</div>
          <div className="mt-1 font-mono text-[11px] text-amber">waste {c.waste}</div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   BOTTOM CARDS
   ========================================================================= */

function BottomCards() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <UpgradesCard />
      <IncidentImpactCard />
    </div>
  );
}

function UpgradesCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">Pending upgrade</div>
        <div className="mt-1.5 text-[16px] font-semibold tracking-tight text-fg">prod-bom · k8s 1.30 → 1.31</div>
      </div>
      <div className="px-6 py-5">
        <p className="text-[13px] leading-relaxed text-fg-muted">
          Rolling node upgrade across 4 zones with surge=1. Workloads will be drained sequentially over an estimated
          42 minutes.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">window</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-fg">Sat 02:00 UTC</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">surge</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-fg">1 node</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">eta</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-amber">~42 min</div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 text-[13px] font-medium text-amber hover:bg-amber/15">
            Run pre-flight checks
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
            Reschedule
          </button>
          <a href="#" className="ml-auto self-center text-[12px] text-fg-muted hover:text-fg">
            Release notes →
          </a>
        </div>
      </div>
    </div>
  );
}

function IncidentImpactCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-red/30 bg-surface">
      <div className="border-b border-red/30 px-6 py-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-red">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          INC-2841 · SEV-2
        </div>
        <div className="mt-1.5 text-[16px] font-semibold tracking-tight text-fg">node-iad-7x82a NotReady</div>
      </div>
      <div className="px-6 py-5">
        <p className="text-[13px] leading-relaxed text-fg-muted">
          kubelet stopped reporting node status 8 minutes ago. One of four auth-api pods was evicted and is in
          CrashLoopBackOff while reconnecting to kv-sessions. Traffic is failing over; p99 elevated to 64ms.
        </p>
        <div className="mt-5 grid grid-cols-3 gap-6">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">cluster</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-fg">prod-iad</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">started</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-fg">8m ago</div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">on-call</div>
            <div className="mono-num mt-1 text-[14px] font-medium text-fg">chronark</div>
          </div>
        </div>
        <div className="mt-6 flex items-center gap-2">
          <Link
            to="/v2/incident"
            className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[13px] font-medium text-red hover:bg-red/15"
          >
            Open incident
          </Link>
          <Link
            to="/v2/load-balancers"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2"
          >
            Load balancers
          </Link>
          <Link to="/v2/incidents" className="ml-auto self-center text-[12px] text-fg-muted hover:text-fg">
            All incidents →
          </Link>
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
    <div className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line py-5 font-mono text-[11px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-green" />
          ready 138
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-amber" />
          cordoned 4
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red" />
          notready 1
        </span>
        <span>scrape 5s · kube-apiserver healthy · etcd quorum 3/3</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        <span>refreshed 4s ago</span>
      </div>
    </div>
  );
}
