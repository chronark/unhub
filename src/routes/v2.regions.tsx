import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/regions")({
  component: RegionsPage,
});

function RegionsPage() {
  return (
    <div className="space-y-12 pb-20">
      <Header />
      <HeroStats />
      <WorldTopology />
      <RegionsTable />
      <SelectedRegion />
      <ResidencyAndFailover />
      <LatencyMatrix />
      <AddRegionWizard />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6 pt-2 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Infrastructure</div>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">Regions</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          Twelve regions across six continents serve every customer from the closest primary or replica.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/v2/topology" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">Topology</Link>
        <Link to="/v2/healthchecks" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">Health</Link>
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Add region</button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO STATS
   ========================================================================= */

function HeroStats() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Fleet at a glance</div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <div className="bg-surface px-7 py-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Active regions</div>
          <div className="mono-num mt-4 text-[36px] font-semibold leading-none tracking-tighter text-fg">12</div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="text-green">4 primaries</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="text-cyan">8 replicas</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="text-amber">2 in maintenance</span>
          </div>
        </div>

        <div className="bg-surface px-7 py-8">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Replication lag p99</div>
            <span className="rounded-full border border-amber/30 bg-amber/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">spike</span>
          </div>
          <div className="mono-num mt-4 flex items-baseline gap-1.5 text-[36px] font-semibold leading-none tracking-tighter text-amber">
            412<span className="text-[16px] font-normal tracking-tight text-fg-muted">ms</span>
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="font-mono text-fg">lhr1 to fra1</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            up 84ms vs 24h
          </div>
        </div>

        <div className="bg-surface px-7 py-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Cross-region egress 24h</div>
          <div className="mono-num mt-4 flex items-baseline gap-1.5 text-[36px] font-semibold leading-none tracking-tighter text-green">
            47<span className="text-[16px] font-normal tracking-tight text-fg-muted">GB</span>
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            Intra-Unkey traffic is free
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="text-fg">$0 billed</span>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        <SubStat label="Failovers (30d)" value="2" foot="fra1 to cdg1, sin1 to nrt1" />
        <SubStat label="Data locales" value="5" foot="US, EU, IN, BR, global" />
        <SubStat label="Continents" value="6" foot="balanced coverage" />
        <SubStat label="Customers served" value="660" foot="across all regions" />
      </div>
    </section>
  );
}

function SubStat({ label, value, foot }: { label: string; value: string; foot: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface px-5 py-4">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mono-num mt-2 text-[20px] font-semibold leading-none tracking-tight text-fg">{value}</div>
      <div className="mt-2 text-[12px] text-fg-muted">{foot}</div>
    </div>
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
  { code: "iad1", x: 5, y: 2, role: "primary", label: "iad1" },
  { code: "lhr1", x: 9, y: 2, role: "primary", label: "lhr1" },
  { code: "bom1", x: 11, y: 3, role: "primary", label: "bom1" },
  { code: "gru1", x: 5, y: 5, role: "primary", label: "gru1" },
  { code: "pdx1", x: 3, y: 2, role: "replica", label: "pdx" },
  { code: "dfw1", x: 4, y: 3, role: "replica", label: "dfw" },
  { code: "fra1", x: 10, y: 2, role: "replica", label: "fra" },
  { code: "cdg1", x: 9, y: 2, role: "replica", label: "cdg" },
  { code: "sin1", x: 13, y: 3, role: "replica", label: "sin" },
  { code: "nrt1", x: 14, y: 2, role: "replica", label: "nrt" },
  { code: "syd1", x: 16, y: 6, role: "replica", label: "syd" },
  { code: "jnb1", x: 11, y: 5, role: "replica", label: "jnb" },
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
    <section>
      <SectionHeading
        eyebrow="Topology"
        title="Replication map"
        description="4 primaries radiating to 8 replicas. One link is currently slow."
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-end gap-5 border-b border-line px-7 py-3 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green ring-2 ring-green/15" />primary</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" />replica</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-fg-muted" />edge</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-amber" />lag spike</span>
        </div>
        <div className="relative bg-surface-2 px-6 py-8">
          <svg viewBox="0 0 360 180" className="w-full">
            {cells.map((c, i) => {
              const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
              return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
            })}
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
          <div className="absolute right-6 top-6 rounded-md border border-amber/30 bg-canvas/80 px-3 py-2 backdrop-blur">
            <div className="font-mono text-[10px] uppercase tracking-wider text-amber">Lag spike</div>
            <div className="mt-1 font-mono text-[12px] text-fg">lhr1 to fra1 · <span className="text-amber">4.2s</span></div>
          </div>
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
    <section>
      <SectionHeading
        eyebrow="Inventory"
        title="All regions"
        description="14 deployed, 1 in maintenance, 1 decommissioning."
        action={<Link to="/v2/healthchecks" className="font-mono text-[12px] text-fg-muted hover:text-fg">All health →</Link>}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[90px_1fr_140px_90px_120px_80px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Code</span>
          <span>Location</span>
          <span>Role</span>
          <span className="text-right">Uptime</span>
          <span className="text-right">p99 / svcs</span>
          <span className="text-right">Customers</span>
        </div>
        {REGIONS.map((r) => <RegionTableRow key={r.code} r={r} />)}
      </div>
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
  const rowCls = r.selected ? "bg-cyan/[0.04]" : "";
  return (
    <div className={`grid grid-cols-[90px_1fr_140px_90px_120px_80px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${rowCls}`}>
      <span className="flex items-center gap-2 font-mono text-[13px] text-fg">
        {r.selected && <span className="size-1.5 rounded-full bg-cyan" />}
        {r.code}
      </span>
      <div>
        <div className="text-[13px] text-fg">{r.city}</div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{r.residency}</div>
      </div>
      <span className={`font-mono text-[12px] ${roleCls}`}>{r.role}</span>
      <span className={`mono-num text-right text-[13px] ${parseFloat(r.uptime) < 99.9 ? "text-amber" : "text-fg"}`}>{r.uptime}</span>
      <div className="text-right">
        <div className={`mono-num text-[13px] ${r.p99 === "—" ? "text-fg-dim" : "text-fg"}`}>{r.p99}</div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{r.services} svcs</div>
      </div>
      <span className="mono-num text-right text-[13px] text-fg-muted">{r.customers}</span>
    </div>
  );
}

/* =========================================================================
   SELECTED REGION (iad1)
   ========================================================================= */

function SelectedRegion() {
  return (
    <section>
      <SectionHeading
        eyebrow="Selected region"
        title={<span><span className="font-mono text-cyan">iad1</span> · Ashburn, US</span>}
        description="Primary region serving 184 customers in the chronark workspace."
        action={
          <div className="flex gap-2">
            <Link to="/v2/healthchecks" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">Health</Link>
            <Link to="/v2/audit" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">Audit</Link>
          </div>
        }
      />

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <DeployedHere />
        <RegionMiniDiagram />
        <CustomerPinning />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ReplicationLagChart />
        <EgressChart />
      </div>

      <div className="mt-8">
        <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Migration tools</div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Move services to another region</button>
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Pin customer data</button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-4 py-2 text-[13px] text-cyan hover:bg-cyan/[0.12]">Add read-replica</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.04] px-4 py-2 text-[13px] text-amber hover:bg-amber/[0.1]">Decommission region</button>
        </div>
      </div>
    </section>
  );
}

function DeployedHere() {
  const items = [
    { kind: "Services", count: 12, link: "/v2/topology" as const, sample: "auth-api · gateway · web · workers" },
    { kind: "Databases", count: 4, link: "/v2/databases" as const, sample: "1 primary, 3 replicas of others" },
    { kind: "Buckets", count: 4, link: "/v2/buckets" as const, sample: "logs · uploads · backups · static" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Deployed here</div>
      </div>
      <div>
        {items.map((i, idx) => (
          <Link key={i.kind} to={i.link} className={`block px-6 py-4 hover:bg-surface-2 ${idx > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-baseline justify-between">
              <span className="text-[14px] font-medium text-fg">{i.kind}</span>
              <span className="mono-num text-[18px] font-semibold text-fg">{i.count}</span>
            </div>
            <div className="mt-1.5 truncate font-mono text-[11px] text-fg-dim">{i.sample}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function RegionMiniDiagram() {
  const replicas = ["pdx1", "dfw1"];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">iad1-centric topology</div>
      </div>
      <div className="px-6 py-5">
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
        <div className="mt-3 text-[12px] text-fg-muted">
          2 hot replicas, 3 distant read endpoints, WAL streaming protocol.
        </div>
      </div>
    </div>
  );
}

function CustomerPinning() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Customer data pinning</div>
      </div>
      <div className="px-6 py-5">
        <div className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">84</div>
        <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
          customers have data pinned to <code className="font-mono text-fg">iad1</code> only under US-only residency.
        </p>
        <div className="mt-5 space-y-3 border-t border-line pt-4">
          {[
            { c: "fireworks-ai", reason: "US-only" },
            { c: "midday", reason: "US-only" },
            { c: "internal-eng", reason: "DEV pinned" },
          ].map((c) => (
            <div key={c.c} className="flex items-center justify-between font-mono text-[12px]">
              <span className="text-fg">{c.c}</span>
              <span className="text-fg-dim">{c.reason}</span>
            </div>
          ))}
        </div>
        <Link to="/v2/customer" className="mt-5 inline-block font-mono text-[12px] text-fg-muted hover:text-fg">View 84 customers →</Link>
      </div>
    </div>
  );
}

function ReplicationLagChart() {
  const lags = [12, 14, 11, 13, 18, 22, 38, 84, 412, 184, 47, 22, 14, 18, 16, 19, 24, 38, 22, 18, 16, 14, 18, 22];
  const w = 600, h = 120;
  const max = Math.max(...lags);
  const path = lags.map((v, i) => `${(i / (lags.length - 1)) * w},${h - (v / max) * h * 0.85 - 8}`).join(" L");
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Replication lag · 24h</div>
          <div className="mt-1 text-[14px] font-medium text-fg">By target region (ms)</div>
        </div>
        <span className="font-mono text-[12px] text-amber">peak 412ms · 09:18 UTC</span>
      </div>
      <div className="px-6 py-5">
        <svg className="h-[120px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(56,189,248,0.08)" />
          <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" />
        </svg>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>24h ago</span><span>12h ago</span><span>now</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
          <Stat lbl="pdx1" v="12ms" />
          <Stat lbl="dfw1" v="14ms" />
          <Stat lbl="fra1" v="412ms" red />
        </div>
      </div>
    </div>
  );
}

function EgressChart() {
  const dest = [
    { name: "pdx1", bytes: "12.4 GB", pct: 100, intra: true },
    { name: "dfw1", bytes: "8.4 GB", pct: 68, intra: true },
    { name: "fra1", bytes: "4.2 GB", pct: 34, intra: true },
    { name: "Stripe API", bytes: "1.8 GB", pct: 14, intra: false },
    { name: "Sentry", bytes: "412 MB", pct: 4, intra: false },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Egress · iad1 24h</div>
          <div className="mt-1 text-[14px] font-medium text-fg">Top 5 destinations</div>
        </div>
        <span className="font-mono text-[12px] text-green">free 25GB · billed 2.2GB</span>
      </div>
      <div className="px-6 py-5">
        <div className="space-y-4">
          {dest.map((d) => (
            <div key={d.name} className="grid grid-cols-[1fr_120px_80px] items-center gap-4">
              <span className="font-mono text-[12px] text-fg">{d.name}</span>
              <span className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                <span className={`block h-full rounded-full ${d.intra ? "bg-green" : "bg-amber"}`} style={{ width: `${d.pct}%` }} />
              </span>
              <span className={`mono-num text-right text-[12px] ${d.intra ? "text-green" : "text-amber"}`}>{d.bytes}</span>
            </div>
          ))}
        </div>
        <Link to="/v2/cost" className="mt-5 inline-block font-mono text-[12px] text-fg-muted hover:text-fg">Cost breakdown →</Link>
      </div>
    </div>
  );
}

function Stat({ lbl, v, red }: { lbl: string; v: string; red?: boolean }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{lbl}</div>
      <div className={`mono-num mt-1.5 text-[16px] font-semibold ${red ? "text-amber" : "text-fg"}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   DATA RESIDENCY + FAILOVER POLICY
   ========================================================================= */

function ResidencyAndFailover() {
  return (
    <section>
      <SectionHeading
        eyebrow="Governance"
        title="Residency & failover"
        description="Where data may live, and where it goes when a primary fails."
      />
      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DataResidency />
        <FailoverPolicy />
      </div>
    </section>
  );
}

function DataResidency() {
  const policies = [
    { name: "US-only", customers: 412, regions: "iad1, pdx1, dfw1", reg: "—", warn: false },
    { name: "EU-only", customers: 412, regions: "lhr1, fra1, cdg1, ams1", reg: "GDPR", warn: false },
    { name: "India-pin", customers: 47, regions: "bom1", reg: "DPDP Act", warn: true },
    { name: "Brazil-pin", customers: 12, regions: "gru1", reg: "LGPD", warn: true },
    { name: "Global", customers: 184, regions: "all 12 regions", reg: "—", warn: false },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Data residency</div>
          <div className="mt-1 text-[14px] font-medium text-fg">5 policies, all auditable</div>
        </div>
        <Link to="/v2/audit" className="font-mono text-[12px] text-fg-muted hover:text-fg">Trail →</Link>
      </div>
      <div>
        {policies.map((p, idx) => (
          <div key={p.name} className={`px-6 py-4 hover:bg-surface-2 ${idx > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[14px] font-medium ${p.warn ? "text-amber" : "text-fg"}`}>{p.name}</span>
              <span className="mono-num font-mono text-[12px] text-fg-muted">{p.customers} customers</span>
            </div>
            <div className="mt-2 font-mono text-[11px] text-fg-dim">
              <span>{p.regions}</span>
              {p.reg !== "—" && <><span className="mx-1.5">·</span><span className={p.warn ? "text-amber" : "text-fg-muted"}>{p.reg}</span></>}
            </div>
          </div>
        ))}
      </div>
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
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Failover policy</div>
          <div className="mt-1 text-[14px] font-medium text-fg">Per-primary failover map</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:bg-surface-2 hover:text-fg">Run drill</button>
      </div>
      <div className="px-6 py-4">
        {links.map((l, idx) => (
          <div key={l.from} className={`grid grid-cols-[1fr_70px_1fr] items-center gap-4 py-3 ${idx > 0 ? "border-t border-line" : ""}`}>
            <div className="flex items-center gap-2 font-mono text-[13px]">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="text-fg">{l.from}</span>
              <span className="text-fg-dim">→</span>
              <span className="text-cyan">{l.to}</span>
            </div>
            <span className="mono-num text-right font-mono text-[12px] text-fg-muted">RTO {l.rto}</span>
            <span className={`text-right font-mono text-[12px] ${l.ok ? "text-fg-muted" : "text-amber"}`}>
              tested {l.tested}{!l.ok && " · stale"}
            </span>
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
    if (v < 60) return "bg-green/25";
    if (v < 120) return "bg-cyan/20";
    if (v < 180) return "bg-amber/20";
    return "bg-red/20";
  }
  function txt(v: number) {
    if (v === 0) return "text-fg-dim";
    if (v < 60) return "text-green";
    if (v < 120) return "text-cyan";
    if (v < 180) return "text-amber";
    return "text-red";
  }
  return (
    <section>
      <SectionHeading
        eyebrow="Latency"
        title="Inter-region p99 round-trip"
        description="12 by 12 grid of regional ping times in milliseconds."
        action={
          <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-green" />&lt;60</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan" />&lt;120</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-amber" />&lt;180</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-red" />180+</span>
          </div>
        }
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="overflow-x-auto px-6 py-6">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="px-2 py-2" />
                {LATENCY_REGIONS.map((r) => (
                  <th key={r} className="px-1 py-2 font-mono text-[10px] font-normal uppercase tracking-wider text-fg-dim">{r}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LATENCY_REGIONS.map((from, i) => (
                <tr key={from}>
                  <td className="px-2 py-1 text-right font-mono text-[11px] text-fg-muted">{from}</td>
                  {LATENCY_REGIONS.map((_to, j) => {
                    const v = val(i, j);
                    return (
                      <td key={j} className="p-px">
                        <div className={`grid h-8 w-12 place-items-center rounded ${color(v)}`}>
                          <span className={`mono-num font-mono text-[11px] ${txt(v)}`}>{v === 0 ? "—" : v}</span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ADD REGION WIZARD
   ========================================================================= */

function AddRegionWizard() {
  const steps = [
    { n: 1, name: "Region picker", desc: "Pick from 38 candidate regions", state: "active" },
    { n: 2, name: "Services", desc: "Select services to deploy", state: "next" },
    { n: 3, name: "Replication", desc: "Primary or replica role", state: "next" },
    { n: 4, name: "Compliance", desc: "Data residency policies", state: "next" },
    { n: 5, name: "Cost", desc: "Monthly run-rate estimate", state: "next" },
  ];
  return (
    <section>
      <SectionHeading
        eyebrow="Expand"
        title="Add a new region"
        description="A 5-step wizard takes about 4 minutes and links to capacity planning."
        action={<button className="rounded-md border border-cyan/40 bg-cyan/[0.1] px-4 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.18]">Start wizard</button>}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-5">
          {steps.map((s) => (
            <div key={s.n} className={`bg-surface px-5 py-6 ${s.state === "active" ? "ring-1 ring-inset ring-cyan/40" : ""}`}>
              <div className="flex items-center gap-3">
                <span className={`grid size-6 place-items-center rounded-full font-mono text-[11px] font-semibold ${s.state === "active" ? "bg-cyan text-canvas" : "bg-surface-2 text-fg-muted"}`}>{s.n}</span>
                <span className="text-[13px] font-medium text-fg">{s.name}</span>
              </div>
              <div className="mt-3 text-[12px] leading-relaxed text-fg-muted">{s.desc}</div>
            </div>
          ))}
        </div>
        <div className="border-t border-line bg-surface-2 px-6 py-3 text-[12px] text-fg-muted">
          Linked to <Link to="/v2/capacity" className="text-cyan hover:underline">capacity</Link> for run-rate forecasting.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{eyebrow}</div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        <p className="mt-2 max-w-xl text-[14px] text-fg-muted">{description}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
