import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/tunnels")({
  component: TunnelsPage,
});

function TunnelsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
      <Header />
      <Headline />
      <TunnelsSection />
      <ExpandedTunnel />
      <ConnectorBinaryCard />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Tunnels</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Tunnels</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Cloudflare-tunnel-style ingress for private services. Outbound connectors meet identity-aware proxies at the edge.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Connector binary</button>
          <Link to="/v2/access" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Access policies</Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New tunnel</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE — top stats
   ========================================================================= */

function Headline() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">At a glance</span>
        <span className="h-px flex-1 bg-line" />
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-green">
          <span className="size-1.5 rounded-full bg-green ring-4 ring-green/15" />
          fleet healthy
        </span>
      </div>

      <div>
        <p className="max-w-3xl text-[18px] leading-relaxed text-fg">
          <span className="mono-num text-fg">8 of 12</span> tunnels are passing live traffic across <span className="mono-num text-fg">4 regions</span>,
          moving <span className="mono-num text-fg">412&nbsp;GB</span> in the last 24 hours with <span className="mono-num text-fg">3</span> transient
          reconnects in <span className="font-mono text-fg-muted">bom1</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-3">
        <Stat
          label="Active tunnels"
          value="8"
          unit="of 12"
          sub="4 idle · 0 failed · all connectors green"
          tone="green"
        />
        <Stat
          label="Bandwidth · 24h"
          value="412"
          unit="GB"
          sub="up 4.2% vs previous day"
          tone="green"
        />
        <Stat
          label="Failed reconnects · 24h"
          value="3"
          unit=""
          sub="all in bom1 · transient · auto-recovered"
          tone="amber"
        />
      </div>
    </section>
  );
}

function Stat({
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
  tone?: "green" | "amber" | "red";
}) {
  const toneCls =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex flex-col gap-3">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="flex items-baseline gap-2">
        <span className="mono-num text-[34px] font-semibold leading-none tracking-tighter">{value}</span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      <div className={`text-[13px] ${toneCls}`}>{sub}</div>
    </div>
  );
}

/* =========================================================================
   TUNNELS SECTION
   ========================================================================= */

type TunnelStatus = "active" | "idle" | "reconnecting" | "failed";

type Tunnel = {
  id: string;
  name: string;
  hostname: string;
  target: string;
  connectors: number;
  regions: string[];
  bw24h: string;
  sessions: number;
  lastConnect: string;
  status: TunnelStatus;
  expanded?: boolean;
};

const TUNNELS: Tunnel[] = [
  { id: "tun_zk4Kx7", name: "prod-postgres-bastion", hostname: "db-bastion.unkey.app", target: "postgres.internal:5432", connectors: 4, regions: ["iad", "lhr", "bom", "gru"], bw24h: "84.2 GB", sessions: 10, lastConnect: "now", status: "active", expanded: true },
  { id: "tun_8nR2Tq", name: "k8s-prod-control-plane", hostname: "kube.internal.unkey.app", target: "kube-apiserver.internal:6443", connectors: 4, regions: ["iad", "lhr", "bom", "gru"], bw24h: "112 GB", sessions: 6, lastConnect: "now", status: "active" },
  { id: "tun_4mKfJa", name: "internal-grafana", hostname: "grafana.internal.unkey.app", target: "grafana.internal:3000", connectors: 2, regions: ["iad", "lhr"], bw24h: "42 GB", sessions: 8, lastConnect: "12s", status: "active" },
  { id: "tun_2pLwSm", name: "ci-runners-ingress", hostname: "ci-ingress.internal.unkey.app", target: "gh-runners.internal:8443", connectors: 2, regions: ["iad", "fra"], bw24h: "84 GB", sessions: 4, lastConnect: "8s", status: "active" },
  { id: "tun_7zJmRb", name: "vpn-tailscale-bridge", hostname: "ts-exit.internal.unkey.app", target: "tailscale-exit:41641", connectors: 2, regions: ["iad", "fra"], bw24h: "31 GB", sessions: 3, lastConnect: "32s", status: "active" },
  { id: "tun_5xVnPl", name: "internal-jira", hostname: "jira.internal.unkey.app", target: "jira.internal:8080", connectors: 2, regions: ["iad", "fra"], bw24h: "12 GB", sessions: 4, lastConnect: "1m", status: "active" },
  { id: "tun_9wQrKn", name: "wiki-confluence", hostname: "wiki.internal.unkey.app", target: "confluence.internal:8090", connectors: 2, regions: ["iad", "fra"], bw24h: "8.4 GB", sessions: 3, lastConnect: "4m", status: "active" },
  { id: "tun_1aBcDe", name: "vault-internal", hostname: "vault.internal.unkey.app", target: "vault.internal:8200", connectors: 3, regions: ["iad", "lhr", "bom"], bw24h: "412 MB", sessions: 1, lastConnect: "8m", status: "active" },
  { id: "tun_3xQv9L", name: "redis-bastion", hostname: "redis-bastion.internal.unkey.app", target: "redis-cluster.internal:6379", connectors: 1, regions: ["iad"], bw24h: "0 B", sessions: 0, lastConnect: "2h", status: "idle" },
  { id: "tun_6kGhFs", name: "es-debug-tunnel", hostname: "es-debug.internal.unkey.app", target: "elasticsearch.internal:9200", connectors: 1, regions: ["iad"], bw24h: "12 KB", sessions: 0, lastConnect: "1h", status: "idle" },
  { id: "tun_8a9bc1", name: "bom-debug-tunnel", hostname: "bom-debug.internal.unkey.app", target: "kafka-debug.internal:9092", connectors: 1, regions: ["bom"], bw24h: "412 KB", sessions: 0, lastConnect: "12m", status: "reconnecting" },
  { id: "tun_legacy", name: "legacy-mainframe", hostname: "mainframe.internal.unkey.app", target: "as400.legacy:23", connectors: 1, regions: ["sfo"], bw24h: "0 B", sessions: 0, lastConnect: "27h", status: "failed" },
];

function TunnelsSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">All tunnels</span>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[11px] text-fg-muted">12 total</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[
          ["all", "12", true],
          ["active", "8"],
          ["idle", "4"],
          ["reconnecting", "1"],
          ["failed", "1"],
        ].map(([l, n, a]) => (
          <button
            key={l as string}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] ${
              a ? "border-fg bg-fg text-canvas" : "border-line bg-surface text-fg-muted hover:text-fg"
            }`}
          >
            <span className="capitalize">{l as string}</span>
            <span className={`mono-num font-mono text-[11px] ${a ? "text-canvas/70" : "text-fg-dim"}`}>{n as string}</span>
          </button>
        ))}
        <div className="ml-auto flex w-full items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted sm:w-[280px]">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input placeholder="Search hostname, target, id" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
        </div>
      </div>

      <div className="overflow-hidden">
        <div className="grid grid-cols-[1.6fr_1.6fr_140px_120px_110px] gap-6 border-b border-line py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Tunnel</span>
          <span>Public hostname</span>
          <span>Regions</span>
          <span className="text-right">Bandwidth · 24h</span>
          <span className="text-right">Status</span>
        </div>
        {TUNNELS.map((t) => (
          <TunnelRow key={t.id} t={t} />
        ))}
      </div>
    </section>
  );
}

function TunnelRow({ t }: { t: Tunnel }) {
  const dotCls =
    t.status === "active" ? "bg-green" :
    t.status === "idle" ? "bg-fg-muted" :
    t.status === "reconnecting" ? "bg-amber" :
    "bg-red";
  const textCls =
    t.status === "active" ? "text-green" :
    t.status === "idle" ? "text-fg-muted" :
    t.status === "reconnecting" ? "text-amber" :
    "text-red";
  return (
    <div
      className={`grid grid-cols-[1.6fr_1.6fr_140px_120px_110px] items-center gap-6 border-b border-line py-4 text-[13px] ${
        t.expanded ? "bg-surface-2/40" : ""
      }`}
    >
      <span className="flex min-w-0 flex-col gap-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-[14px] font-medium text-fg">{t.name}</span>
          {t.expanded && (
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              open
            </span>
          )}
        </span>
        <span className="font-mono text-[11px] text-fg-dim">{t.id} · {t.sessions} sessions · last {t.lastConnect}</span>
      </span>
      <span className="flex min-w-0 flex-col gap-1">
        <span className="truncate font-mono text-[13px] text-fg">{t.hostname}</span>
        <span className="truncate font-mono text-[11px] text-fg-muted">→ {t.target}</span>
      </span>
      <span className="flex min-w-0 flex-wrap gap-1">
        {t.regions.map((r) => (
          <span key={r} className="rounded border border-line bg-surface px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            {r}
          </span>
        ))}
      </span>
      <span className={`mono-num text-right font-mono text-[12px] ${t.sessions > 0 ? "text-fg" : "text-fg-dim"}`}>{t.bw24h}</span>
      <span className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${textCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {t.status}
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED TUNNEL — prod-postgres-bastion
   ========================================================================= */

function ExpandedTunnel() {
  return (
    <section className="flex flex-col gap-12">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Inspecting tunnel</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green" />
            </span>
            <h2 className="text-[28px] font-semibold leading-tight tracking-tighter">prod-postgres-bastion</h2>
          </div>
          <p className="mt-3 font-mono text-[13px] text-fg-muted">
            <span className="text-fg">db-bastion.unkey.app</span> → <span className="text-fg">postgres.internal:5432</span>
          </p>
          <p className="mt-1 text-[13px] text-fg-muted">
            <span className="font-mono">tun_zk4Kx7</span> · 4 connectors · 10 active sessions · identity-aware
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Logs</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[12px] text-amber hover:bg-amber/15">Restart all</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Configure</button>
        </div>
      </div>

      <ConnectorPool />
      <IngressRules />
      <IdentityBinding />
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <LiveConnections />
        <ReconnectChart />
      </div>
      <DnsRecords />
      <TopologyDiagram />
      <ManifestPreview />
    </section>
  );
}

/* =========================================================================
   SECTION HEADER — shared eyebrow pattern
   ========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</span>
        <span className="h-px flex-1 bg-line" />
        {meta && <div className="font-mono text-[11px] text-fg-muted">{meta}</div>}
      </div>
      <div>
        <h3 className="text-[20px] font-semibold tracking-tight">{title}</h3>
        {description && <p className="mt-1.5 text-[14px] text-fg-muted">{description}</p>}
      </div>
    </div>
  );
}

/* =========================================================================
   CONNECTOR POOL
   ========================================================================= */

type Connector = {
  id: string;
  region: string;
  version: string;
  uptime: string;
  throughput: string;
  spark: string;
};

const CONNECTORS: Connector[] = [
  { id: "cn_iad_a4f", region: "iad", version: "2024.10.4", uptime: "84d 12h", throughput: "412 Mbps", spark: "M0,18 L10,16 L20,14 L30,15 L40,12 L50,11 L60,10 L70,9 L80,8" },
  { id: "cn_lhr_8b2", region: "lhr", version: "2024.10.4", uptime: "84d 12h", throughput: "284 Mbps", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
  { id: "cn_bom_2c9", region: "bom", version: "2024.10.4", uptime: "47d 8h", throughput: "84 Mbps", spark: "M0,17 L20,16 L40,17 L60,15 L80,14" },
  { id: "cn_gru_d1e", region: "gru", version: "2024.10.3", uptime: "12d 4h", throughput: "62 Mbps", spark: "M0,16 L20,16 L40,15 L60,15 L80,14" },
];

function ConnectorPool() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Connector pool"
        title="4 instances, BGP-anycast routed"
        description="Auto-failover across iad, lhr, bom, gru. All connectors healthy."
        meta={<span>4 / 4 healthy</span>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {CONNECTORS.map((c) => (
          <div key={c.id} className="flex flex-col gap-4 bg-surface px-5 py-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] text-fg">{c.id}</span>
              <span className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg">
                {c.region}
              </span>
            </div>
            <div>
              <div className="mono-num text-[22px] font-semibold leading-none tracking-tight text-green">{c.throughput}</div>
              <div className="mt-1.5 text-[11px] text-fg-muted">throughput</div>
            </div>
            <div className="grid grid-cols-2 gap-y-1.5 text-[11px]">
              <span className="text-fg-muted">version</span>
              <span className="text-right font-mono text-fg">{c.version}</span>
              <span className="text-fg-muted">uptime</span>
              <span className="mono-num text-right font-mono text-fg">{c.uptime}</span>
            </div>
            <div className="flex items-center justify-between border-t border-line pt-3">
              <svg className="h-5 w-16" viewBox="0 0 80 22"><path d={c.spark} fill="none" stroke="var(--color-green)" strokeWidth="1.4" /></svg>
              <button className="font-mono text-[11px] text-fg-muted hover:text-fg">Restart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   INGRESS RULES
   ========================================================================= */

type Rule = {
  prio: number;
  hostname: string;
  path: string;
  target: string;
  gate: "public" | "service-auth" | "identity" | "block";
  reqs: string;
};

const RULES: Rule[] = [
  { prio: 10, hostname: "db-bastion.unkey.app", path: "/healthz", target: "postgres.internal:5432/healthz", gate: "public", reqs: "412k" },
  { prio: 20, hostname: "db-bastion.unkey.app", path: "/admin/*", target: "postgres.internal:5432", gate: "identity", reqs: "1,284" },
  { prio: 30, hostname: "db-bastion.unkey.app", path: "/replica/*", target: "postgres-replica.internal:5432", gate: "service-auth", reqs: "8,412" },
  { prio: 40, hostname: "db-bastion.unkey.app", path: "/*", target: "postgres.internal:5432", gate: "identity", reqs: "412" },
  { prio: 99, hostname: "*", path: "/*", target: "—", gate: "block", reqs: "47" },
];

function IngressRules() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Ingress rules"
        title="5 rules, evaluated top-down"
        description="First match wins. Gates run before any traffic reaches the backend."
        meta={
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
            Add rule
          </button>
        }
      />
      <div className="overflow-hidden">
        <div className="grid grid-cols-[60px_1.2fr_1fr_1.4fr_140px_80px] gap-4 border-b border-line py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Prio</span>
          <span>Hostname</span>
          <span>Path</span>
          <span>Target</span>
          <span>Gate</span>
          <span className="text-right">Reqs · 24h</span>
        </div>
        {RULES.map((r, i) => {
          const gateMeta =
            r.gate === "public" ? { cls: "text-green", dot: "bg-green" } :
            r.gate === "service-auth" ? { cls: "text-cyan", dot: "bg-cyan" } :
            r.gate === "identity" ? { cls: "text-purple", dot: "bg-purple" } :
            { cls: "text-red", dot: "bg-red" };
          return (
            <div
              key={i}
              className="grid grid-cols-[60px_1.2fr_1fr_1.4fr_140px_80px] items-center gap-4 border-b border-line py-3 text-[13px]"
            >
              <span className="mono-num font-mono text-[12px] text-fg-dim">{r.prio}</span>
              <span className="truncate font-mono text-[12px] text-fg-muted">{r.hostname}</span>
              <span className="truncate font-mono text-[12px] text-fg">{r.path}</span>
              <span className="truncate font-mono text-[12px] text-fg">{r.target}</span>
              <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${gateMeta.cls}`}>
                <span className={`size-1.5 rounded-full ${gateMeta.dot}`} />
                {r.gate}
              </span>
              <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{r.reqs}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   IDENTITY BINDING
   ========================================================================= */

function IdentityBinding() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Identity binding</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="flex flex-wrap items-center gap-5 rounded-xl border border-purple/25 bg-purple/[0.04] px-6 py-5">
        <span className="grid size-10 place-items-center rounded-full bg-purple/15 font-mono text-[12px] font-semibold text-purple">ID</span>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-medium text-fg">Identity-aware proxy enabled</div>
          <div className="mt-1 text-[13px] text-fg-muted">
            Authenticates against{" "}
            <Link to="/v2/access" className="text-purple hover:underline">access policy "engineering"</Link>
            {" "}with device-trust and MFA fresh within 1h.
          </div>
        </div>
        <Link to="/v2/access" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          View policy
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   LIVE CONNECTIONS
   ========================================================================= */

type Conn = {
  user: string;
  initial: string;
  ip: string;
  region: string;
  target: string;
  duration: string;
  bytes: string;
  current?: boolean;
};

const CONNS: Conn[] = [
  { user: "chronark", initial: "C", ip: "73.42.18.221", region: "iad", target: "postgres-primary:5432", duration: "12m 04s", bytes: "8.4 MB", current: true },
  { user: "andreas", initial: "A", ip: "73.42.18.221", region: "iad", target: "postgres-primary:5432", duration: "4m 18s", bytes: "412 KB" },
  { user: "perkinsjr", initial: "P", ip: "188.42.18.91", region: "lhr", target: "postgres-replica:5432", duration: "47s", bytes: "12 KB" },
  { user: "ogzhanolguncu", initial: "O", ip: "94.18.42.71", region: "lhr", target: "postgres-replica:5432", duration: "2m 14s", bytes: "84 KB" },
  { user: "Flo4604", initial: "F", ip: "82.18.114.9", region: "lhr", target: "postgres-replica:5432", duration: "8m 22s", bytes: "1.2 MB" },
  { user: "ci-runner", initial: "C", ip: "20.232.18.114", region: "iad", target: "postgres-primary:5432", duration: "32s", bytes: "412 KB" },
  { user: "review-bot", initial: "R", ip: "20.232.18.115", region: "iad", target: "postgres-replica:5432", duration: "12s", bytes: "4 KB" },
  { user: "max", initial: "M", ip: "82.18.114.10", region: "lhr", target: "postgres-replica:5432", duration: "1m 04s", bytes: "32 KB" },
  { user: "ops-bot", initial: "O", ip: "10.0.99.4", region: "iad", target: "postgres-primary:5432", duration: "8s", bytes: "1 KB" },
  { user: "imeyer", initial: "I", ip: "104.28.42.91", region: "iad", target: "postgres-primary:5432", duration: "44s", bytes: "8 KB" },
];

function LiveConnections() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Live connections"
        title="10 active sessions"
        description="Auto-recorded · streamed in real-time."
        meta={
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            live
          </span>
        }
      />
      <div className="overflow-hidden">
        <div className="grid grid-cols-[140px_1fr_70px_70px] gap-3 border-b border-line py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>User</span>
          <span>Source / target</span>
          <span className="text-right">Dur</span>
          <span className="text-right">Bytes</span>
        </div>
        {CONNS.map((c, i) => (
          <div
            key={i}
            className={`grid grid-cols-[140px_1fr_70px_70px] items-center gap-3 border-b border-line py-3 text-[13px] ${
              c.current ? "bg-cyan/[0.03]" : ""
            }`}
          >
            <Link to="/v2/identity" className="flex min-w-0 items-center gap-2">
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[10px] text-fg">{c.initial}</span>
              <span className="truncate font-mono text-[12px] text-fg hover:text-cyan">{c.user}</span>
              {c.current && (
                <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">you</span>
              )}
            </Link>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate font-mono text-[11px] text-fg-muted">{c.ip} · {c.region}</span>
              <span className="truncate font-mono text-[11px] text-fg-dim">→ {c.target}</span>
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{c.duration}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{c.bytes}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   RECONNECT HISTORY CHART
   ========================================================================= */

function ReconnectChart() {
  const W = 480;
  const H = 220;
  const PAD_L = 28;
  const PAD_B = 22;
  const PAD_T = 12;
  const PAD_R = 8;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_B - PAD_T;
  const buckets = 24;
  const data = [0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0];
  const maxY = 4;
  const xStep = innerW / buckets;
  return (
    <aside className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Reconnect history"
        title="3 reconnects · last 24h"
        description="Connector reconnects bucketed per hour."
      />
      <div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
          {[0, 0.25, 0.5, 0.75, 1].map((g) => (
            <g key={g}>
              <line x1={PAD_L} x2={W - PAD_R} y1={PAD_T + innerH * g} y2={PAD_T + innerH * g} stroke="var(--color-line)" />
              <text x={PAD_L - 5} y={PAD_T + innerH * g + 3} textAnchor="end" fontSize="10" className="font-mono" fill="var(--color-fg-dim)">
                {Math.round(maxY * (1 - g))}
              </text>
            </g>
          ))}
          {data.map((v, i) => {
            const h = (v / maxY) * innerH;
            const x = PAD_L + i * xStep + 2;
            const y = PAD_T + innerH - h;
            const w = xStep - 4;
            const color = v >= 2 ? "var(--color-amber)" : v >= 1 ? "var(--color-fg-muted)" : "var(--color-line-strong)";
            return <rect key={i} x={x} y={y} width={w} height={Math.max(h, 1)} fill={color} rx="1" />;
          })}
          {[0, 6, 12, 18, 23].map((i) => (
            <text key={i} x={PAD_L + i * xStep + xStep / 2} y={H - 6} textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg-dim)">
              {`${String(i).padStart(2, "0")}:00`}
            </text>
          ))}
        </svg>
        <div className="mt-3 flex justify-between text-[12px] text-fg-muted">
          <span>peak <span className="mono-num font-mono text-amber">2</span> at 09:00</span>
          <span>median <span className="mono-num font-mono text-fg">0</span></span>
        </div>
      </div>
    </aside>
  );
}

/* =========================================================================
   DNS RECORDS
   ========================================================================= */

function DnsRecords() {
  const records = [
    { name: "db-bastion.unkey.app", type: "CNAME", value: "tun-zk4Kx7.cfargotunnel.com", ttl: "auto" },
    { name: "db-bastion-iad.unkey.app", type: "CNAME", value: "cn-iad-a4f.cfargotunnel.com", ttl: "auto" },
    { name: "db-bastion-lhr.unkey.app", type: "CNAME", value: "cn-lhr-8b2.cfargotunnel.com", ttl: "auto" },
    { name: "db-bastion-bom.unkey.app", type: "CNAME", value: "cn-bom-2c9.cfargotunnel.com", ttl: "auto" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="DNS records"
        title="4 auto-managed CNAMEs"
        description="Synced from /v2/dns. Edits there propagate here."
        meta={
          <Link to="/v2/dns" className="hover:text-fg">
            Manage in DNS
          </Link>
        }
      />
      <div className="overflow-hidden">
        <div className="grid grid-cols-[1.2fr_70px_2fr_60px] gap-4 border-b border-line py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Name</span>
          <span>Type</span>
          <span>Value</span>
          <span className="text-right">TTL</span>
        </div>
        {records.map((r, i) => (
          <div key={i} className="grid grid-cols-[1.2fr_70px_2fr_60px] items-center gap-4 border-b border-line py-3 text-[13px]">
            <span className="truncate font-mono text-[12px] text-fg">{r.name}</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">{r.type}</span>
            <span className="truncate font-mono text-[12px] text-fg-muted">{r.value}</span>
            <span className="text-right font-mono text-[11px] text-fg-dim">{r.ttl}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   TOPOLOGY DIAGRAM
   ========================================================================= */

function TopologyDiagram() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Topology"
        title="Request path"
        description="Client traverses the tunnel edge, gets gated, then meets a region-pinned connector before reaching the private target."
        meta={
          <Link to="/v2/topology" className="hover:text-fg">
            Full topology
          </Link>
        }
      />
      <div className="rounded-xl border border-line bg-surface px-6 py-6">
        <svg viewBox="0 0 720 160" className="w-full">
          <defs>
            <marker id="tun-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-muted)" />
            </marker>
            <marker id="tun-arr-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-green)" />
            </marker>
          </defs>

          <rect x="14" y="58" width="120" height="46" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="74" y="80" textAnchor="middle" fontSize="11" className="font-mono" fill="var(--color-fg)">client</text>
          <text x="74" y="94" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">73.42.18.221</text>

          <rect x="180" y="20" width="160" height="120" rx="8" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="260" y="40" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">tunnel edge</text>
          <text x="260" y="54" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">db-bastion.unkey.app</text>
          <rect x="196" y="62" width="128" height="20" rx="3" fill="var(--color-purple)" fillOpacity="0.08" stroke="var(--color-purple)" strokeOpacity="0.4" />
          <text x="260" y="76" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-purple)">identity gate · access</text>
          <rect x="196" y="88" width="128" height="20" rx="3" fill="var(--color-cyan)" fillOpacity="0.06" stroke="var(--color-cyan)" strokeOpacity="0.3" />
          <text x="260" y="102" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-cyan)">TLS · mTLS</text>
          <rect x="196" y="114" width="128" height="20" rx="3" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          <text x="260" y="128" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-muted)">ingress rules · 5</text>

          <rect x="380" y="20" width="160" height="120" rx="8" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="460" y="40" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">connector pool</text>
          <text x="460" y="54" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">4 instances · region-pinned</text>
          {["iad", "lhr", "bom", "gru"].map((r, i) => (
            <g key={r}>
              <rect x={396 + (i % 2) * 64} y={66 + Math.floor(i / 2) * 30} width="56" height="22" rx="3" fill="var(--color-green)" fillOpacity="0.08" stroke="var(--color-green)" strokeOpacity="0.35" />
              <text x={396 + (i % 2) * 64 + 28} y={81 + Math.floor(i / 2) * 30} textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-green)">cn · {r}</text>
            </g>
          ))}

          <rect x="582" y="44" width="124" height="74" rx="6" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" strokeDasharray="2 3" />
          <text x="644" y="64" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">private target</text>
          <text x="644" y="80" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">postgres.internal</text>
          <text x="644" y="94" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">:5432</text>
          <circle cx="694" cy="56" r="3" fill="var(--color-green)" />

          <line x1="134" y1="80" x2="180" y2="80" stroke="var(--color-fg-muted)" strokeWidth="1.4" markerEnd="url(#tun-arr)" />
          <text x="157" y="74" textAnchor="middle" fontSize="8" className="font-mono" fill="var(--color-fg-dim)">https</text>

          <line x1="340" y1="80" x2="380" y2="80" stroke="var(--color-green)" strokeWidth="1.4" markerEnd="url(#tun-arr-green)" />
          <text x="360" y="74" textAnchor="middle" fontSize="8" className="font-mono" fill="var(--color-green)">qUIC mtls</text>

          <line x1="540" y1="80" x2="582" y2="80" stroke="var(--color-green)" strokeWidth="1.4" markerEnd="url(#tun-arr-green)" />
          <text x="561" y="74" textAnchor="middle" fontSize="8" className="font-mono" fill="var(--color-green)">tcp</text>
        </svg>
      </div>
    </div>
  );
}

/* =========================================================================
   MANIFEST PREVIEW
   ========================================================================= */

function ManifestPreview() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Manifest"
        title="tunnel.yaml"
        description="Source-of-truth definition · synced to all 4 connectors."
        meta={
          <div className="flex gap-3">
            <button className="hover:text-fg">Download</button>
            <button className="hover:text-fg">Copy</button>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-2 border-b border-line px-5 py-3 font-mono text-[11px]">
          <span className="rounded border border-fg/40 bg-surface-2 px-1.5 py-px text-fg">tunnel.yaml</span>
          <span className="ml-auto text-fg-dim">22 lines · 612B</span>
        </div>
        <pre className="overflow-x-auto px-6 py-5 font-mono text-[12px] leading-[1.7]">
{`id: tun_zk4Kx7
name: prod-postgres-bastion
hostname: db-bastion.unkey.app

`}<span className="text-cyan">ingress</span>{`:
  - hostname: db-bastion.unkey.app
    path: /healthz
    target: postgres.internal:5432
    gate: `}<span className="text-green">public</span>{`
  - hostname: db-bastion.unkey.app
    path: /admin/*
    target: postgres.internal:5432
    gate: `}<span className="text-purple">identity</span>{`
    policy: `}<span className="text-fg">access/engineering</span>{`
  - hostname: "*"
    target: http_status:404
    gate: `}<span className="text-red">block</span>{`

`}<span className="text-cyan">connectors</span>{`:
  pool_size: 4
  regions: [iad, lhr, bom, gru]
  reconnect: { backoff: 2s, max: 30s }
`}
        </pre>
      </div>
    </div>
  );
}

/* =========================================================================
   CONNECTOR BINARY DOWNLOAD CARD
   ========================================================================= */

function ConnectorBinaryCard() {
  const installs = [
    { os: "Linux", cmd: "curl -fsSL https://unkey.app/cli/install.sh | sh" },
    { os: "macOS", cmd: "brew install unkey/tap/unkey-connector" },
    { os: "Windows", cmd: "winget install unkey.connector" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Install"
        title="Connector binary"
        description="v2024.10.4 · released 6d ago · sha256 verified · runs on any host with outbound HTTPS."
        meta={
          <div className="flex gap-3">
            <Link to="/v2/secrets" className="hover:text-fg">Connector tokens</Link>
            <Link to="/v2/audit" className="hover:text-fg">Audit log</Link>
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        {installs.map((i) => (
          <div key={i.os} className="flex flex-col gap-3 bg-surface px-5 py-5">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-fg">{i.os}</span>
              <button className="font-mono text-[11px] text-fg-muted hover:text-fg">Copy</button>
            </div>
            <div className="overflow-x-auto rounded-md border border-line bg-canvas px-3 py-2 font-mono text-[11px] text-fg-muted">
              <span className="text-fg-dim">$</span> <span className="text-fg">{i.cmd}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
