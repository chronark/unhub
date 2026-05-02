import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/regions")({
  component: RegionsPage,
});

function RegionsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <WorldTopology />
      <RegionsTable />
      <SelectedRegion />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <DataResidency />
        <FailoverPolicy />
      </div>
      <LatencyMatrix />
      <AddRegionWizard />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Regions</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Active across <strong className="text-fg">12 regions</strong> ·{" "}
          <strong className="text-fg">4 primary</strong> ·{" "}
          <strong className="text-fg">8 read-replicas</strong> ·{" "}
          <strong className="text-amber">2 in maintenance</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/topology" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Topology</Link>
        <Link to="/app/healthchecks" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Health</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Add region</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; color?: "amber" | "red" | "green"; spark: string }> = [
    { lbl: "Regions active", v: "12", delta: "across 6 continents", spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Primaries", v: "4", delta: "iad · lhr · bom · gru", color: "green", spark: "M0,17 L80,17" },
    { lbl: "Read-replicas", v: "8", delta: "pdx · dfw · fra · cdg · sin · nrt · syd · jnb", spark: "M0,18 L80,18" },
    { lbl: "Repl lag p99", v: "412", unit: "ms", delta: "↑ 84 vs 24h · 1 spike", color: "amber", spark: "M0,17 L20,16 L40,17 L60,12 L80,7" },
    { lbl: "Failovers · 30d", v: "2", delta: "fra1→cdg1 · sin1→nrt1", spark: "M0,18 L40,17 L80,16" },
    { lbl: "Data locales", v: "5", delta: "US · EU · IN · BR · global", spark: "M0,18 L20,18 L40,17 L60,17 L80,17" },
    { lbl: "X-region egress 24h", v: "47", unit: "GB", delta: "intra-Unkey free · 0 cost", color: "green", spark: "M0,18 L20,16 L40,15 L60,14 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[10px] ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-6 w-16" viewBox="0 0 80 22">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   WORLD TOPOLOGY
   ========================================================================= */

type RegionDot = {
  code: string;
  x: number;
  y: number;
  role: "primary" | "replica" | "edge";
  label: string;
};

const REGION_DOTS: RegionDot[] = [
  // Primaries
  { code: "iad1", x: 5, y: 2, role: "primary", label: "iad1" },
  { code: "lhr1", x: 9, y: 2, role: "primary", label: "lhr1" },
  { code: "bom1", x: 11, y: 3, role: "primary", label: "bom1" },
  { code: "gru1", x: 5, y: 5, role: "primary", label: "gru1" },
  // Read-replicas
  { code: "pdx1", x: 3, y: 2, role: "replica", label: "pdx" },
  { code: "dfw1", x: 4, y: 3, role: "replica", label: "dfw" },
  { code: "fra1", x: 10, y: 2, role: "replica", label: "fra" },
  { code: "cdg1", x: 9, y: 2, role: "replica", label: "cdg" },
  { code: "sin1", x: 13, y: 3, role: "replica", label: "sin" },
  { code: "nrt1", x: 14, y: 2, role: "replica", label: "nrt" },
  { code: "syd1", x: 16, y: 6, role: "replica", label: "syd" },
  { code: "jnb1", x: 11, y: 5, role: "replica", label: "jnb" },
  // Edge-only
  { code: "mex1", x: 4, y: 3, role: "edge", label: "mex" },
  { code: "ams1", x: 9, y: 1, role: "edge", label: "ams" },
];

function WorldTopology() {
  const cells: Array<{ x: number; y: number; level: number }> = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) ||
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) ||
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) ||
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) ||
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) ||
        (y === 6 && x >= 14 && x <= 15);
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  // Replication arrows: primary → replica
  const arrows: Array<{ from: string; to: string; lag?: "spike" }> = [
    { from: "iad1", to: "pdx1" },
    { from: "iad1", to: "dfw1" },
    { from: "lhr1", to: "fra1", lag: "spike" },
    { from: "lhr1", to: "cdg1" },
    { from: "bom1", to: "sin1" },
    { from: "bom1", to: "nrt1" },
    { from: "bom1", to: "syd1" },
    { from: "gru1", to: "jnb1" },
  ];
  const cx = (d: RegionDot, i: number) => d.x * 20 + 8 + (i % 3) * 3;
  const cy = (d: RegionDot, i: number) => d.y * 20 + 8 + (i % 2) * 3;
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Replication topology</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 primaries · 8 replicas · 2 edge-only · last updated just now</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />primary</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" />replica</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-fg-muted" />edge</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-amber" />lag spike</span>
        </div>
      </div>
      <div className="relative bg-surface-2 p-4">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
          })}
          {/* arrows: dashed */}
          {arrows.map((a, i) => {
            const fromIdx = REGION_DOTS.findIndex((r) => r.code === a.from);
            const toIdx = REGION_DOTS.findIndex((r) => r.code === a.to);
            if (fromIdx < 0 || toIdx < 0) return null;
            const f = REGION_DOTS[fromIdx];
            const t = REGION_DOTS[toIdx];
            const x1 = cx(f, fromIdx);
            const y1 = cy(f, fromIdx);
            const x2 = cx(t, toIdx);
            const y2 = cy(t, toIdx);
            const stroke = a.lag === "spike" ? "var(--color-amber)" : "var(--color-cyan)";
            return (
              <g key={i}>
                <path d={`M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 - 14} ${x2},${y2}`} stroke={stroke} strokeWidth="0.6" strokeDasharray="2 2" fill="none" opacity="0.6" />
                {a.lag === "spike" && (
                  <circle cx={(x1 + x2) / 2} cy={(y1 + y2) / 2 - 7} r="1.6" fill="var(--color-amber)">
                    <animate attributeName="opacity" values="1;0.2;1" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                )}
              </g>
            );
          })}
          {REGION_DOTS.map((d, i) => {
            const color = d.role === "primary" ? "var(--color-green)" : d.role === "replica" ? "var(--color-cyan)" : "var(--color-fg-muted)";
            const r = d.role === "primary" ? 5 : d.role === "replica" ? 3 : 2.4;
            return (
              <g key={d.code}>
                {d.role === "primary" && (
                  <circle cx={cx(d, i)} cy={cy(d, i)} r={r + 4} fill={color} opacity="0.18">
                    <animate attributeName="r" values={`${r + 2};${r + 6};${r + 2}`} dur="2.4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0.05;0.3" dur="2.4s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={cx(d, i)} cy={cy(d, i)} r={r + 1.5} fill={color} opacity="0.25" />
                <circle cx={cx(d, i)} cy={cy(d, i)} r={r * 0.6} fill={color} />
                <text x={cx(d, i) + r + 2} y={cy(d, i) + 3} className="font-mono fill-fg-muted" fontSize="6.5">{d.label}</text>
              </g>
            );
          })}
        </svg>
        <div className="absolute right-4 top-4 rounded-md border border-amber/30 bg-amber/[0.06] px-2.5 py-1.5 text-[11px]">
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber">lag spike</span>
          <div className="mt-0.5 font-mono text-[11px] text-fg">lhr1 → fra1 · <span className="text-amber">4.2s</span></div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REGIONS TABLE
   ========================================================================= */

type RegionRow = {
  code: string;
  city: string;
  role: "Primary" | "Read-replica" | "Edge-only" | "In-maintenance" | "Decommissioning";
  services: number;
  residency: "US-only" | "EU-only" | "Global" | "Customer-restricted";
  uptime: string;
  p99: string;
  customers: number;
  selected?: boolean;
};

const REGIONS: RegionRow[] = [
  { code: "iad1", city: "Ashburn · US", role: "Primary", services: 12, residency: "US-only", uptime: "99.99%", p99: "8ms", customers: 184, selected: true },
  { code: "lhr1", city: "London · GB", role: "Primary", services: 11, residency: "EU-only", uptime: "99.98%", p99: "12ms", customers: 142 },
  { code: "bom1", city: "Mumbai · IN", role: "Primary", services: 9, residency: "Customer-restricted", uptime: "99.97%", p99: "14ms", customers: 47 },
  { code: "gru1", city: "São Paulo · BR", role: "Primary", services: 8, residency: "Customer-restricted", uptime: "99.95%", p99: "18ms", customers: 12 },
  { code: "pdx1", city: "Portland · US", role: "Read-replica", services: 6, residency: "US-only", uptime: "99.99%", p99: "9ms", customers: 84 },
  { code: "dfw1", city: "Dallas · US", role: "Read-replica", services: 6, residency: "US-only", uptime: "99.98%", p99: "10ms", customers: 62 },
  { code: "fra1", city: "Frankfurt · DE", role: "Read-replica", services: 7, residency: "EU-only", uptime: "99.94%", p99: "16ms", customers: 84 },
  { code: "cdg1", city: "Paris · FR", role: "Read-replica", services: 6, residency: "EU-only", uptime: "99.96%", p99: "13ms", customers: 47 },
  { code: "sin1", city: "Singapore · SG", role: "Read-replica", services: 5, residency: "Global", uptime: "99.95%", p99: "17ms", customers: 28 },
  { code: "nrt1", city: "Tokyo · JP", role: "Read-replica", services: 5, residency: "Global", uptime: "99.97%", p99: "15ms", customers: 24 },
  { code: "syd1", city: "Sydney · AU", role: "Read-replica", services: 4, residency: "Global", uptime: "99.96%", p99: "19ms", customers: 14 },
  { code: "jnb1", city: "Johannesburg · ZA", role: "In-maintenance", services: 3, residency: "Global", uptime: "99.12%", p99: "—", customers: 4 },
  { code: "mex1", city: "Mexico City · MX", role: "Edge-only", services: 1, residency: "Global", uptime: "99.99%", p99: "11ms", customers: 0 },
  { code: "ams1", city: "Amsterdam · NL", role: "Decommissioning", services: 2, residency: "EU-only", uptime: "99.94%", p99: "14ms", customers: 8 },
];

function RegionsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Regions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 deployed · 1 in maintenance · 1 decommissioning</div>
        </div>
        <Link to="/app/healthchecks" className="font-mono text-[11px] text-fg-muted hover:text-fg">all health →</Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_140px_70px_140px_70px_70px_80px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>code</span>
        <span>city · country</span>
        <span>role</span>
        <span className="text-right">svcs</span>
        <span>residency</span>
        <span className="text-right">uptime 30d</span>
        <span className="text-right">p99</span>
        <span className="text-right">customers</span>
        <span className="text-right">action</span>
      </div>
      {REGIONS.map((r) => <RegionTableRow key={r.code} r={r} />)}
    </section>
  );
}

function RegionTableRow({ r }: { r: RegionRow }) {
  const roleCls =
    r.role === "Primary" ? "text-green" :
    r.role === "Read-replica" ? "text-cyan" :
    r.role === "Edge-only" ? "text-fg-muted" :
    r.role === "In-maintenance" ? "text-purple" :
    "text-amber";
  const rowCls =
    r.role === "In-maintenance" ? "bg-purple/[0.03]" :
    r.role === "Decommissioning" ? "bg-amber/[0.03]" :
    r.selected ? "bg-cyan/[0.04]" : "";
  return (
    <div className={`grid grid-cols-[80px_1fr_140px_70px_140px_70px_70px_80px_60px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${rowCls}`}>
      <span className="font-mono text-[12px] text-fg flex items-center gap-1.5">
        {r.selected && <span className="size-1 rounded-full bg-cyan" />}
        {r.code}
      </span>
      <span className="truncate text-fg-muted">{r.city}</span>
      <span className={`font-mono text-[11px] ${roleCls}`}>{r.role}</span>
      <span className="mono-num text-right text-fg">{r.services}</span>
      <span className="font-mono text-[10px] text-fg-muted">{r.residency}</span>
      <span className={`mono-num text-right text-[11px] ${parseFloat(r.uptime) < 99.9 ? "text-amber" : "text-fg"}`}>{r.uptime}</span>
      <span className={`mono-num text-right text-[11px] ${r.p99 === "—" ? "text-fg-dim" : "text-fg-muted"}`}>{r.p99}</span>
      <span className="mono-num text-right text-fg-muted">{r.customers}</span>
      <span className="text-right font-mono text-[10px] text-fg-dim hover:text-fg">edit</span>
    </div>
  );
}

/* =========================================================================
   SELECTED REGION (iad1)
   ========================================================================= */

function SelectedRegion() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-cyan/[0.04] px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">
            <span className="font-mono text-cyan">iad1</span> · Ashburn, US — Primary
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Workspace <code className="font-mono text-[11px] text-fg">chronark</code> · 184 customers served · selected from table above
          </div>
        </div>
        <div className="flex gap-2">
          <Link to="/app/healthchecks" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Health</Link>
          <Link to="/app/audit" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Audit</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1fr_1fr]">
        <DeployedHere />
        <RegionMiniDiagram />
        <CustomerPinning />
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-2">
        <ReplicationLagChart />
        <EgressChart />
      </div>

      <div className="border-t border-line px-5 py-4">
        <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Migration tools</div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] hover:bg-surface-2">Move services to another region</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] hover:bg-surface-2">Pin customer data</button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[11px] text-cyan hover:bg-cyan/[0.1]">+ Add read-replica</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.04] px-3 py-1.5 text-[11px] text-amber hover:bg-amber/[0.1]">Decommission region</button>
        </div>
      </div>
    </section>
  );
}

function DeployedHere() {
  const items = [
    { kind: "services", count: 12, link: "/app/topology" as const, sample: "auth-api · gateway · web · workers · …" },
    { kind: "databases", count: 4, link: "/app/databases" as const, sample: "1 primary + 3 replicas of others" },
    { kind: "buckets", count: 4, link: "/app/buckets" as const, sample: "logs · uploads · backups · static" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">What's deployed here</div>
      {items.map((i) => (
        <Link key={i.kind} to={i.link} className="block border-t border-line py-2 first:border-t-0 hover:bg-surface-2">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-medium text-fg">{i.kind}</span>
            <span className="mono-num font-mono text-[12px] text-fg">{i.count}</span>
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{i.sample}</div>
        </Link>
      ))}
    </div>
  );
}

function RegionMiniDiagram() {
  const replicas = ["pdx1", "dfw1"];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Replication topology · iad1 centric</div>
      <svg viewBox="0 0 200 120" className="w-full">
        <circle cx="100" cy="60" r="14" fill="var(--color-green)" opacity="0.16" />
        <circle cx="100" cy="60" r="6" fill="var(--color-green)" />
        <text x="100" y="63" textAnchor="middle" fontSize="6" className="fill-canvas font-mono">iad1</text>
        {replicas.map((r, i) => {
          const angle = (i / replicas.length) * Math.PI * 2 - Math.PI / 2;
          const tx = 100 + Math.cos(angle) * 56;
          const ty = 60 + Math.sin(angle) * 38;
          return (
            <g key={r}>
              <path d={`M100,60 L${tx},${ty}`} stroke="var(--color-cyan)" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.6" />
              <circle cx={tx} cy={ty} r="3.5" fill="var(--color-cyan)" opacity="0.3" />
              <circle cx={tx} cy={ty} r="2" fill="var(--color-cyan)" />
              <text x={tx} y={ty - 6} textAnchor="middle" fontSize="5.5" className="fill-fg-muted font-mono">{r}</text>
            </g>
          );
        })}
        {/* additional cross-region replicas read FROM iad */}
        {["fra1", "sin1", "syd1"].map((r, i) => {
          const angle = ((i + 2) / 6) * Math.PI * 2 - Math.PI / 2;
          const tx = 100 + Math.cos(angle) * 56;
          const ty = 60 + Math.sin(angle) * 38;
          return (
            <g key={r}>
              <path d={`M100,60 L${tx},${ty}`} stroke="var(--color-fg-dim)" strokeWidth="0.5" strokeDasharray="1 2" opacity="0.4" />
              <circle cx={tx} cy={ty} r="1.6" fill="var(--color-fg-muted)" />
              <text x={tx} y={ty - 4} textAnchor="middle" fontSize="5" className="fill-fg-dim font-mono">{r}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 font-mono text-[10px] text-fg-dim">
        2 hot replicas · 3 distant read endpoints · WAL streaming protocol
      </div>
    </div>
  );
}

function CustomerPinning() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Customer data pinning</div>
      <div className="text-[24px] font-semibold mono-num tracking-tighter text-fg">84</div>
      <p className="mt-0.5 text-[11px] text-fg-muted">customers have data pinned to <code className="font-mono text-fg">iad1</code> only — US-only residency policy.</p>
      <div className="mt-3 space-y-1.5 font-mono text-[10px]">
        {[
          { c: "fireworks-ai", reason: "US-only" },
          { c: "midday", reason: "US-only" },
          { c: "internal-eng", reason: "DEV pinned" },
        ].map((c) => (
          <div key={c.c} className="flex items-center justify-between border-t border-line pt-1.5 first:border-t-0 first:pt-0">
            <span className="text-fg">{c.c}</span>
            <span className="text-fg-dim">{c.reason}</span>
          </div>
        ))}
      </div>
      <Link to="/app/customer" className="mt-3 inline-block font-mono text-[11px] text-fg-muted hover:text-fg">view 84 customers →</Link>
    </div>
  );
}

function ReplicationLagChart() {
  const lags = [12, 14, 11, 13, 18, 22, 38, 84, 412, 184, 47, 22, 14, 18, 16, 19, 24, 38, 22, 18, 16, 14, 18, 22];
  const w = 600, h = 120;
  const max = Math.max(...lags);
  const path = lags.map((v, i) => `${(i / (lags.length - 1)) * w},${h - (v / max) * h * 0.85 - 8}`).join(" L");
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-medium">Replication lag · 24h</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">By target region · ms</div>
        </div>
        <span className="font-mono text-[11px] text-amber">peak 412ms · 09:18 UTC</span>
      </div>
      <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
        <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(56,189,248,0.08)" />
        <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>24h ago</span><span>12h ago</span><span>now</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2 font-mono text-[10px]">
        <Stat lbl="pdx1" v="12ms" />
        <Stat lbl="dfw1" v="14ms" />
        <Stat lbl="fra1" v="412ms" red />
      </div>
    </div>
  );
}

function EgressChart() {
  const dest = [
    { name: "→ pdx1", bytes: "12.4 GB", pct: 100, intra: true },
    { name: "→ dfw1", bytes: "8.4 GB", pct: 68, intra: true },
    { name: "→ fra1", bytes: "4.2 GB", pct: 34, intra: true },
    { name: "→ Stripe API", bytes: "1.8 GB", pct: 14, billed: true },
    { name: "→ Sentry", bytes: "412 MB", pct: 4, billed: true },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-medium">Egress · iad1 24h</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 5 destinations · intra-Unkey is free</div>
        </div>
        <span className="font-mono text-[11px] text-green">free 25 GB · billed 2.2 GB</span>
      </div>
      <div className="space-y-2 font-mono text-[10px]">
        {dest.map((d) => (
          <div key={d.name} className="grid grid-cols-[1fr_70px_50px] items-center gap-2">
            <span className="truncate text-fg">{d.name}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${d.intra ? "bg-green" : "bg-amber"}`} style={{ width: `${d.pct}%` }} />
            </span>
            <span className={`text-right mono-num ${d.intra ? "text-green" : "text-amber"}`}>{d.bytes}</span>
          </div>
        ))}
      </div>
      <Link to="/app/cost" className="mt-3 inline-block font-mono text-[11px] text-fg-muted hover:text-fg">cost breakdown →</Link>
    </div>
  );
}

function Stat({ lbl, v, red }: { lbl: string; v: string; red?: boolean }) {
  return (
    <div>
      <div className="text-fg-dim uppercase tracking-wider">{lbl}</div>
      <div className={`text-base font-semibold mono-num ${red ? "text-amber" : "text-fg"}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   DATA RESIDENCY + FAILOVER POLICY (two-up)
   ========================================================================= */

function DataResidency() {
  const policies = [
    { name: "US-only", customers: 412, regions: "iad1, pdx1, dfw1", reg: "—", color: "fg" },
    { name: "EU-only", customers: 412, regions: "lhr1, fra1, cdg1, ams1", reg: "GDPR", color: "fg" },
    { name: "India-pin", customers: 47, regions: "bom1", reg: "DPDP Act", color: "amber" },
    { name: "Brazil-pin", customers: 12, regions: "gru1", reg: "LGPD", color: "amber" },
    { name: "Global", customers: 184, regions: "all 12 regions", reg: "—", color: "fg-muted" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Data residency policies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5 policies · auditable</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">trail →</Link>
      </div>
      {policies.map((p) => (
        <div key={p.name} className="border-t border-line px-5 py-3 hover:bg-surface-2">
          <div className="flex items-center gap-2">
            <span className={`text-[12px] font-medium ${p.color === "amber" ? "text-amber" : "text-fg"}`}>{p.name}</span>
            <span className="ml-auto mono-num font-mono text-[11px] text-fg-muted">{p.customers} customers</span>
          </div>
          <div className="mt-1 grid grid-cols-2 gap-2 font-mono text-[10px]">
            <div>
              <span className="text-fg-dim">regions</span>
              <div className="truncate text-fg-muted">{p.regions}</div>
            </div>
            <div>
              <span className="text-fg-dim">regulation</span>
              <div className="text-fg-muted">{p.reg}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function FailoverPolicy() {
  const links = [
    { from: "iad1", to: "pdx1", rto: "30s", tested: "3 days ago", ok: true },
    { from: "lhr1", to: "fra1", rto: "60s", tested: "1 week ago", ok: true },
    { from: "bom1", to: "sin1", rto: "90s", tested: "2 weeks ago", ok: true },
    { from: "gru1", to: "iad1", rto: "180s", tested: "47 days ago", ok: false },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Failover policy</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-primary failover map · last test status</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Run drill</button>
      </div>
      <svg viewBox="0 0 360 140" className="w-full px-5 py-4">
        {links.map((l, i) => {
          const x1 = 60 + (i % 2) * 220;
          const y1 = 30 + Math.floor(i / 2) * 60;
          const x2 = x1 + 100;
          const y2 = y1;
          return (
            <g key={i}>
              <circle cx={x1} cy={y1} r="6" fill="var(--color-green)" opacity="0.2" />
              <circle cx={x1} cy={y1} r="3" fill="var(--color-green)" />
              <text x={x1} y={y1 + 16} textAnchor="middle" fontSize="7" className="fill-fg font-mono">{l.from}</text>
              <path d={`M${x1 + 6},${y1} L${x2 - 6},${y2}`} stroke={l.ok ? "var(--color-cyan)" : "var(--color-amber)"} strokeWidth="0.8" strokeDasharray="2 2" />
              <text x={(x1 + x2) / 2} y={y1 - 4} textAnchor="middle" fontSize="6" className="fill-fg-muted font-mono">{l.rto}</text>
              <circle cx={x2} cy={y2} r="3" fill="var(--color-cyan)" />
              <text x={x2} y={y2 + 16} textAnchor="middle" fontSize="7" className="fill-fg font-mono">{l.to}</text>
            </g>
          );
        })}
      </svg>
      <div className="border-t border-line px-5 py-3">
        {links.map((l) => (
          <div key={l.from} className="flex items-center justify-between border-t border-line py-1.5 font-mono text-[11px] first:border-t-0">
            <span className="text-fg">{l.from} → {l.to}</span>
            <span className="text-fg-muted">RTO {l.rto}</span>
            <span className={l.ok ? "text-fg-muted" : "text-amber"}>tested {l.tested}{!l.ok && " · stale"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   LATENCY MATRIX
   ========================================================================= */

const LATENCY_REGIONS = ["iad1", "lhr1", "bom1", "gru1", "pdx1", "dfw1", "fra1", "cdg1", "sin1", "nrt1", "syd1", "jnb1"];

function LatencyMatrix() {
  function val(i: number, j: number) {
    if (i === j) return 0;
    const r = Math.abs(Math.sin(i * 12.9 + j * 78.2) * 43758.5) % 1;
    return Math.round(20 + r * 240);
  }
  function color(v: number) {
    if (v === 0) return "bg-surface-2";
    if (v < 60) return "bg-green/30";
    if (v < 120) return "bg-cyan/25";
    if (v < 180) return "bg-amber/25";
    return "bg-red/25";
  }
  function txt(v: number) {
    if (v === 0) return "text-fg-dim";
    if (v < 60) return "text-green";
    if (v < 120) return "text-cyan";
    if (v < 180) return "text-amber";
    return "text-red";
  }
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Inter-region latency matrix</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">p99 round-trip · ms · 12×12</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-green" />&lt;60</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-cyan" />&lt;120</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-amber" />&lt;180</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-red" />180+</span>
        </div>
      </div>
      <div className="overflow-x-auto px-5 py-4">
        <table className="border-collapse">
          <thead>
            <tr>
              <th className="px-1 py-1" />
              {LATENCY_REGIONS.map((r) => (
                <th key={r} className="px-1 py-1 font-mono text-[9px] font-normal uppercase tracking-wider text-fg-dim">{r}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LATENCY_REGIONS.map((from, i) => (
              <tr key={from}>
                <td className="px-1 py-1 text-right font-mono text-[10px] text-fg-muted">{from}</td>
                {LATENCY_REGIONS.map((_to, j) => {
                  const v = val(i, j);
                  return (
                    <td key={j} className="p-px">
                      <div className={`grid h-7 w-12 place-items-center rounded ${color(v)}`}>
                        <span className={`mono-num font-mono text-[10px] ${txt(v)}`}>{v === 0 ? "—" : v}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* =========================================================================
   ADD REGION WIZARD
   ========================================================================= */

function AddRegionWizard() {
  const steps = [
    { n: 1, name: "Region picker", desc: "pick from 38 candidate regions", state: "active" },
    { n: 2, name: "Services", desc: "select which services to deploy", state: "next" },
    { n: 3, name: "Replication", desc: "pick primary or replica role", state: "next" },
    { n: 4, name: "Compliance", desc: "data residency policies", state: "next" },
    { n: 5, name: "Cost", desc: "monthly run-rate estimate", state: "next" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-cyan/[0.03]">
      <div className="border-b border-cyan/20 bg-cyan/[0.04] px-5 py-3.5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium text-fg">+ Add new region</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">5-step wizard · estimated time 4 min · linked to <Link to="/app/capacity" className="text-cyan hover:underline">capacity</Link></div>
          </div>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.1] px-3 py-1.5 text-[11px] font-semibold text-cyan hover:bg-cyan/[0.18]">Start wizard</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-5">
        {steps.map((s) => (
          <div key={s.n} className={`bg-surface px-5 py-4 ${s.state === "active" ? "ring-1 ring-inset ring-cyan/30" : ""}`}>
            <div className="flex items-center gap-2">
              <span className={`grid size-5 place-items-center rounded-full font-mono text-[10px] font-semibold ${s.state === "active" ? "bg-cyan text-canvas" : "bg-surface-2 text-fg-muted"}`}>{s.n}</span>
              <span className="text-[12px] font-medium text-fg">{s.name}</span>
            </div>
            <div className="mt-2 text-[11px] text-fg-muted">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
