import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/tunnels")({
  component: TunnelsPage,
});

function TunnelsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <FilterBar />
      <TunnelsTable />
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
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Tunnels</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Tunnels</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">healthy</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">12</span> tunnels</span>
          <span className="text-fg-dim">·</span>
          <span className="text-green"><span className="mono-num">8</span> active</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">4</span> idle</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-dim"><span className="mono-num">0</span> failed</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Connector binary</button>
        <Link to="/app/access" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Access policies</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New tunnel</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Tunnels", v: "12", delta: "across 4 regions", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Active", v: "8", delta: "all connectors green", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Idle", v: "4", delta: "no traffic 1h+", spark: "M0,16 L20,16 L40,16 L60,16 L80,16" },
    { lbl: "Bandwidth · 24h", v: "412", unit: "GB", delta: "↑ 4.2% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,9 L80,6" },
    { lbl: "Active sessions", v: "47", delta: "10 in expanded view", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Failed reconnects · 24h", v: "3", delta: "bom1 · transient", color: "amber" as const, spark: "M0,18 L20,16 L40,17 L60,12 L80,8" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-1 text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">status</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[["all", "12", true], ["active", "8"], ["idle", "4"], ["reconnect", "1"], ["failed", "1"]].map(([l, n, a]) => (
          <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[11px] ${a ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l as string}
            <span className="font-mono text-[10px] text-fg-dim">{n as string}</span>
          </button>
        ))}
      </div>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">region</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 4 ▾</button>

      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">owner</span>
      <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 text-[11px] text-fg-muted hover:text-fg">all 5 ▾</button>

      <div className="ml-auto flex max-w-[260px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        <input placeholder="search hostname, target, id…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
      </div>
    </div>
  );
}

/* =========================================================================
   TUNNELS TABLE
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

function TunnelsTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Tunnels</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Cloudflare-tunnel-style ingress · click a row to expand</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted">12 of 12</span>
      </div>
      <div className="grid grid-cols-[110px_1.4fr_1.4fr_1.4fr_180px_90px_70px_80px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>id</span>
        <span>name</span>
        <span>public hostname</span>
        <span>target</span>
        <span>connectors · regions</span>
        <span className="text-right">bw 24h</span>
        <span className="text-right">sess</span>
        <span className="text-right">last connect</span>
        <span className="text-right">status</span>
      </div>
      {TUNNELS.map((t) => <TunnelRow key={t.id} t={t} />)}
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
  const rowCls =
    t.status === "failed" ? "bg-red/[0.02]" :
    t.status === "reconnecting" ? "bg-amber/[0.02]" :
    t.expanded ? "bg-surface-2 ring-1 ring-fg/15" : "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[110px_1.4fr_1.4fr_1.4fr_180px_90px_70px_80px_90px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs ${rowCls}`}>
      <span className="font-mono text-[10px] text-fg-dim">{t.id}</span>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`relative flex size-1.5 shrink-0`}>
          {t.status === "active" && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />}
          <span className={`relative inline-flex size-1.5 rounded-full ${dotCls}`} />
        </span>
        <span className="truncate text-[12px] text-fg">{t.name}</span>
        {t.expanded && <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">open</span>}
      </span>
      <span className="truncate font-mono text-[11px] text-fg">{t.hostname}</span>
      <span className="truncate font-mono text-[10px] text-fg-muted">{t.target}</span>
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="mono-num font-mono text-[10px] text-fg">{t.connectors}</span>
        <span className="text-fg-dim">·</span>
        <span className="flex min-w-0 flex-wrap gap-0.5">
          {t.regions.map((r) => (
            <span key={r} className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-muted">{r}</span>
          ))}
        </span>
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{t.bw24h}</span>
      <span className={`mono-num text-right font-mono text-[10px] ${t.sessions > 0 ? "text-fg" : "text-fg-dim"}`}>{t.sessions}</span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{t.lastConnect}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${textCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold">prod-postgres-bastion</span>
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">tun_zk4Kx7</span>
              <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">active</span>
            </div>
            <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">
              <span className="text-fg">db-bastion.unkey.app</span> → <span className="text-fg">postgres.internal:5432</span> · 4 connectors · 10 active sessions
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Logs</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/15">Restart all</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⚙ Configure</button>
        </div>
      </div>

      <ConnectorPool />
      <IngressRules />
      <IdentityBinding />
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Connector pool</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 instances · BGP-anycast routing · auto-failover enabled</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted">all healthy · 4/4</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {CONNECTORS.map((c) => (
          <div key={c.id} className="rounded-md border border-line bg-surface-2/60 px-3 py-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-fg">{c.id}</span>
              <span className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg">{c.region}</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-y-1 text-[10px]">
              <span className="font-mono text-fg-dim uppercase tracking-wider">version</span>
              <span className="text-right font-mono text-fg-muted">{c.version}</span>
              <span className="font-mono text-fg-dim uppercase tracking-wider">uptime</span>
              <span className="mono-num text-right font-mono text-fg-muted">{c.uptime}</span>
              <span className="font-mono text-fg-dim uppercase tracking-wider">throughput</span>
              <span className="mono-num text-right font-mono text-green">{c.throughput}</span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-line pt-2">
              <svg className="h-5 w-16" viewBox="0 0 80 22"><path d={c.spark} fill="none" stroke="var(--color-green)" strokeWidth="1.4" /></svg>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">Restart</button>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Ingress rules</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">Evaluated top-down · first match wins · gates enforced before backend</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Add rule</button>
      </div>
      <div className="overflow-hidden rounded-md border border-line">
        <div className="grid grid-cols-[60px_1.2fr_1fr_1.4fr_140px_80px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>prio</span>
          <span>hostname</span>
          <span>path</span>
          <span>target</span>
          <span>gate</span>
          <span className="text-right">reqs 24h</span>
        </div>
        {RULES.map((r, i) => {
          const gateMeta =
            r.gate === "public" ? { cls: "border-green/30 bg-green/[0.05] text-green", lbl: "public" } :
            r.gate === "service-auth" ? { cls: "border-cyan/30 bg-cyan/[0.05] text-cyan", lbl: "service-auth" } :
            r.gate === "identity" ? { cls: "border-purple/30 bg-purple/[0.05] text-purple", lbl: "identity" } :
            { cls: "border-red/30 bg-red/[0.05] text-red", lbl: "block" };
          return (
            <div key={i} className={`grid grid-cols-[60px_1.2fr_1fr_1.4fr_140px_80px] items-center gap-3 border-t border-line px-3 py-2 text-xs hover:bg-surface-2 ${r.gate === "block" ? "bg-red/[0.02]" : ""}`}>
              <span className="mono-num font-mono text-[10px] text-fg-dim">{r.prio}</span>
              <span className="truncate font-mono text-[10.5px] text-fg-muted">{r.hostname}</span>
              <span className="truncate font-mono text-[10.5px] text-fg">{r.path}</span>
              <span className="truncate font-mono text-[10.5px] text-fg">{r.target}</span>
              <span className={`inline-flex w-fit items-center gap-1.5 rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${gateMeta.cls}`}>
                <span className={`size-1 rounded-full ${r.gate === "public" ? "bg-green" : r.gate === "service-auth" ? "bg-cyan" : r.gate === "identity" ? "bg-purple" : "bg-red"}`} />
                {gateMeta.lbl}
              </span>
              <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{r.reqs}</span>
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
    <div className="border-b border-line bg-surface-2/40 px-5 py-3">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid size-7 place-items-center rounded-md bg-purple/15 font-mono text-[10px] font-semibold text-purple">ID</span>
        <div className="min-w-0 flex-1">
          <div className="text-[12px] font-medium text-fg">Identity-aware proxy enabled</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Requires authentication via <Link to="/app/access" className="text-purple hover:underline">access policy "engineering"</Link>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="font-mono text-[10px]">device-trust required</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="font-mono text-[10px]">MFA fresh ≤ 1h</span>
          </div>
        </div>
        <Link to="/app/access" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">View policy →</Link>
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Live connections</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 active sessions · auto-recorded</div>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-green" />
          </span>
          live
        </span>
      </div>
      <div className="overflow-hidden rounded-md border border-line">
        <div className="grid grid-cols-[120px_140px_50px_1fr_70px_70px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>user</span>
          <span>source</span>
          <span>region</span>
          <span>target</span>
          <span className="text-right">dur</span>
          <span className="text-right">bytes</span>
        </div>
        {CONNS.map((c, i) => (
          <div key={i} className={`grid grid-cols-[120px_140px_50px_1fr_70px_70px] items-center gap-2 border-t border-line px-3 py-1.5 text-xs hover:bg-surface-2 ${c.current ? "bg-cyan/[0.03]" : ""}`}>
            <Link to="/app/identity" className="flex min-w-0 items-center gap-1.5">
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[9px] text-fg">{c.initial}</span>
              <span className="truncate font-mono text-[10.5px] text-fg hover:text-cyan">{c.user}</span>
              {c.current && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px font-mono text-[8px] uppercase tracking-wider text-cyan">you</span>}
            </Link>
            <span className="truncate font-mono text-[10px] text-fg-muted">{c.ip}</span>
            <span className="font-mono text-[10px] text-fg-dim uppercase">{c.region}</span>
            <span className="truncate font-mono text-[10px] text-fg-muted">{c.target}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{c.duration}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{c.bytes}</span>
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
  const H = 200;
  const PAD_L = 28;
  const PAD_B = 22;
  const PAD_T = 12;
  const PAD_R = 8;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_B - PAD_T;
  const buckets = 24;
  // Synthetic reconnects per hour: most 0, a couple spikes
  const data = [0, 0, 0, 0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0];
  const maxY = 4;
  const xStep = innerW / buckets;
  return (
    <aside className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Reconnect history</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">Connector reconnects per hour · last 24h</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted"><span className="mono-num text-fg">3</span> total</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((g) => (
          <g key={g}>
            <line x1={PAD_L} x2={W - PAD_R} y1={PAD_T + innerH * g} y2={PAD_T + innerH * g} stroke="var(--color-line)" strokeDasharray="2 3" />
            <text x={PAD_L - 5} y={PAD_T + innerH * g + 3} textAnchor="end" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">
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
          <text key={i} x={PAD_L + i * xStep + xStep / 2} y={H - 6} textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">
            {`${String(i).padStart(2, "0")}:00`}
          </text>
        ))}
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-muted">
        <span>peak <span className="mono-num text-amber">2</span> at 09:00</span>
        <span>median <span className="mono-num text-fg">0</span></span>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">DNS records</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-created · synced from <Link to="/app/dns" className="text-fg-muted hover:text-fg">/app/dns</Link></div>
        </div>
        <Link to="/app/dns" className="font-mono text-[10px] text-fg-muted hover:text-fg">manage →</Link>
      </div>
      <div className="overflow-hidden rounded-md border border-line">
        <div className="grid grid-cols-[1.2fr_70px_2fr_60px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>name</span>
          <span>type</span>
          <span>value</span>
          <span className="text-right">ttl</span>
        </div>
        {records.map((r, i) => (
          <div key={i} className="grid grid-cols-[1.2fr_70px_2fr_60px] items-center gap-3 border-t border-line px-3 py-1.5 text-xs hover:bg-surface-2">
            <span className="truncate font-mono text-[10.5px] text-fg">{r.name}</span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">{r.type}</span>
            <span className="truncate font-mono text-[10.5px] text-fg-muted">{r.value}</span>
            <span className="text-right font-mono text-[10px] text-fg-dim">{r.ttl}</span>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Topology</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">client → tunnel edge → connector → private target</div>
        </div>
        <Link to="/app/topology" className="font-mono text-[10px] text-fg-muted hover:text-fg">↗ full topology</Link>
      </div>
      <div className="rounded-md border border-line bg-surface-2/30 px-4 py-4">
        <svg viewBox="0 0 720 160" className="w-full">
          <defs>
            <marker id="tun-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-muted)" />
            </marker>
            <marker id="tun-arr-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-green)" />
            </marker>
          </defs>

          {/* CLIENT */}
          <rect x="14" y="58" width="120" height="46" rx="6" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          <text x="74" y="80" textAnchor="middle" fontSize="11" className="font-mono" fill="var(--color-fg)">client</text>
          <text x="74" y="94" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">73.42.18.221</text>

          {/* TUNNEL EDGE */}
          <rect x="180" y="20" width="160" height="120" rx="8" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          <text x="260" y="40" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">tunnel edge</text>
          <text x="260" y="54" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">db-bastion.unkey.app</text>
          {/* identity gate */}
          <rect x="196" y="62" width="128" height="20" rx="3" fill="var(--color-purple)" fillOpacity="0.08" stroke="var(--color-purple)" strokeOpacity="0.4" />
          <text x="260" y="76" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-purple)">identity gate · access</text>
          {/* tls termination */}
          <rect x="196" y="88" width="128" height="20" rx="3" fill="var(--color-cyan)" fillOpacity="0.06" stroke="var(--color-cyan)" strokeOpacity="0.3" />
          <text x="260" y="102" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-cyan)">TLS · mTLS</text>
          {/* policy */}
          <rect x="196" y="114" width="128" height="20" rx="3" fill="var(--color-surface-2)" stroke="var(--color-line-strong)" />
          <text x="260" y="128" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-muted)">ingress rules · 5</text>

          {/* CONNECTOR */}
          <rect x="380" y="20" width="160" height="120" rx="8" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          <text x="460" y="40" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">connector pool</text>
          <text x="460" y="54" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">4 instances · region-pinned</text>
          {/* connector pills */}
          {["iad", "lhr", "bom", "gru"].map((r, i) => (
            <g key={r}>
              <rect x={396 + (i % 2) * 64} y={66 + Math.floor(i / 2) * 30} width="56" height="22" rx="3" fill="var(--color-green)" fillOpacity="0.08" stroke="var(--color-green)" strokeOpacity="0.35" />
              <text x={396 + (i % 2) * 64 + 28} y={81 + Math.floor(i / 2) * 30} textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-green)">cn · {r}</text>
            </g>
          ))}

          {/* TARGET */}
          <rect x="582" y="44" width="124" height="74" rx="6" fill="var(--color-surface)" stroke="var(--color-line-strong)" strokeDasharray="2 3" />
          <text x="644" y="64" textAnchor="middle" fontSize="10" className="font-mono" fill="var(--color-fg)">private target</text>
          <text x="644" y="80" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">postgres.internal</text>
          <text x="644" y="94" textAnchor="middle" fontSize="9" className="font-mono" fill="var(--color-fg-dim)">:5432</text>
          <circle cx="694" cy="56" r="3" fill="var(--color-green)" />

          {/* EDGES */}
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
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Tunnel manifest</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">Source-of-truth YAML · synced to all 4 connectors</div>
        </div>
        <div className="flex gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⤓ Download</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⌘ Copy</button>
        </div>
      </div>
      <div className="overflow-hidden rounded-md border border-line bg-surface-2/50">
        <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-1.5 font-mono text-[10px]">
          <span className="rounded border border-fg/40 bg-surface px-1.5 py-px text-fg">tunnel.yaml</span>
          <span className="ml-auto text-fg-dim">22 lines · 612B</span>
        </div>
        <pre className="overflow-x-auto px-4 py-3 font-mono text-[11px] leading-relaxed">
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
    { os: "Linux", icon: "🐧", cmd: "curl -fsSL https://unkey.app/cli/install.sh | sh" },
    { os: "macOS", icon: "🍎", cmd: "brew install unkey/tap/unkey-connector" },
    { os: "Windows", icon: "⊞", cmd: "winget install unkey.connector" },
  ];
  return (
    <section className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Connector binary</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">v2024.10.4 · released 6d ago · sha256 verified · run on any host with outbound https</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
          <Link to="/app/secrets" className="hover:text-fg">↗ Connector tokens</Link>
          <span className="text-fg-dim">·</span>
          <Link to="/app/audit" className="hover:text-fg">audit log</Link>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2 lg:grid-cols-3">
        {installs.map((i) => (
          <div key={i.os} className="rounded-md border border-line bg-surface-2/60 px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-fg">
                <span className="text-[14px]">{i.icon}</span>
                {i.os}
              </span>
              <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⌘ copy</button>
            </div>
            <div className="mt-2 overflow-x-auto rounded border border-line bg-canvas px-2 py-1.5 font-mono text-[10.5px] text-fg-muted">
              <span className="text-fg-dim">$</span> <span className="text-fg">{i.cmd}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
