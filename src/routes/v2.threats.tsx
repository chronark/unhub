import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/threats")({
  component: ThreatsPage,
});

function ThreatsPage() {
  return (
    <div className="space-y-16 pb-24">
      <Header />
      <LeadInsight />
      <Globe />
      <ActiveCampaigns />
      <AttackFeed />
      <MitreMatrix />
      <CveTracker />
      <ThreatIntelSources />
      <Honeypots />
      <PredictiveRisk />
      <ThreatHunting />
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ num, label, hint }: { num: string; label: string; hint?: string }) {
  return (
    <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
      <span className="mono-num text-fg-dim">{num}</span>
      <span className="text-fg">{label}</span>
      <span className="h-px flex-1 bg-line" />
      {hint && <span className="text-fg-dim normal-case tracking-normal">{hint}</span>}
    </div>
  );
}

function SectionHead({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
      {sub && <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-fg-muted">{sub}</p>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Threats</span>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Threat atlas</h1>
          <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">
            Global attack patterns observed across Unkey, refreshed continuously and scored against your workspace.
          </p>

          <div className="mt-6 inline-flex rounded-md border border-line bg-surface font-mono text-[11px]">
            {["1h", "6h", "24h", "7d", "30d"].map((t) => (
              <button
                key={t}
                className={`px-3 py-1.5 ${t === "24h" ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
            Subscribe to feed
          </button>
          <button className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
            Open in Grafana
          </button>
          <Link to="/v2/gateway" className="rounded-md bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Block IoCs in gateway
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LEAD INSIGHT  (replaces dense KPI strip)
   ========================================================================= */

function LeadInsight() {
  return (
    <section>
      <Eyebrow num="00" label="Right now" hint="last 24h" />

      <div className="rounded-2xl border border-line bg-surface p-8 lg:p-10">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-red">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          1 active campaign targeting your workspace
        </div>

        <p className="mt-5 max-w-3xl text-[28px] font-medium leading-[1.25] tracking-tight text-fg">
          <span className="text-red">FORTRESS-7</span> is currently brute-forcing your keys at <span className="mono-num">412</span>/sec peak.
          Across all of Unkey, <span className="mono-num">94%</span> of <span className="mono-num">412k</span> attempts were blocked at the edge today.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 border-t border-line pt-8 lg:grid-cols-3">
          <Stat
            value="412k"
            unit="attempts"
            label="platform-wide · 24h"
            tone="fg"
          />
          <Stat
            value="94"
            unit="% blocked"
            label="387k stopped at the edge"
            tone="green"
          />
          <Stat
            value="47"
            unit="targeting you"
            label="across 1 active campaign"
            tone="amber"
          />
        </div>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-[12px] text-fg-muted">
          <span><span className="mono-num text-fg">4</span> active campaigns</span>
          <span><span className="mono-num text-fg">2</span> novel patterns this week</span>
          <span><span className="mono-num text-fg">3</span> CVEs in your dependencies <span className="text-amber">(1 critical)</span></span>
          <span><span className="mono-num text-fg">24</span> ATT&amp;CK techniques observed against you</span>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, unit, label, tone }: { value: string; unit?: string; label: string; tone: "fg" | "green" | "amber" | "red" | "cyan" }) {
  const toneCls =
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    tone === "green" ? "text-green" :
    tone === "cyan" ? "text-cyan" :
    "text-fg";
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className={`mono-num text-[32px] font-semibold leading-none tracking-tight ${toneCls}`}>{value}</span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">{label}</div>
    </div>
  );
}

/* =========================================================================
   GLOBE
   ========================================================================= */

const ORIGINS: Array<{ x: number; y: number; label: string; size: number }> = [
  { x: 9, y: 2, label: "ams", size: 6 },
  { x: 14, y: 3, label: "sin", size: 5 },
  { x: 6, y: 5, label: "gru", size: 5 },
  { x: 9, y: 2, label: "fra", size: 4 },
  { x: 12, y: 3, label: "bom", size: 4 },
  { x: 5, y: 2, label: "iad", size: 5 },
  { x: 4, y: 2, label: "sjc", size: 3 },
  { x: 16, y: 2, label: "tyo", size: 3 },
];

const TARGETS: Array<{ x: number; y: number; label: string }> = [
  { x: 5, y: 2, label: "iad" },
  { x: 9, y: 2, label: "lhr" },
  { x: 11, y: 3, label: "bom" },
  { x: 16, y: 6, label: "syd" },
  { x: 8, y: 2, label: "cdg" },
];

function Globe() {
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

  const arcs: Array<{ from: { x: number; y: number }; to: { x: number; y: number }; isYou: boolean }> = [];
  for (let i = 0; i < 24; i++) {
    const o = ORIGINS[i % ORIGINS.length];
    const t = TARGETS[i % TARGETS.length];
    arcs.push({ from: o, to: t, isYou: i % 7 === 0 });
  }

  return (
    <section>
      <Eyebrow num="01" label="Live origins" hint="last hour" />
      <SectionHead
        title="Where attacks come from"
        sub="Origin and target arcs across all Unkey edges. Red rings are attack origins, cyan rings are our edge POPs."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="px-6 pt-6 pb-2">
          <div className="flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            <span><span className="mr-2 inline-block size-1.5 rounded-full bg-red align-middle" />active attack</span>
            <span><span className="mr-2 inline-block size-1.5 rounded-full bg-cyan align-middle" />unkey edge</span>
            <span><span className="mr-2 inline-block size-1.5 rounded-full bg-fg-dim align-middle" />landmass</span>
          </div>
        </div>

        <div className="px-6 py-8">
          <svg viewBox="0 0 360 200" className="w-full">
            {cells.map((c, i) => {
              const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
              return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.4" className={cls} />;
            })}

            {arcs.map((a, i) => {
              const fx = a.from.x * 20 + 8;
              const fy = a.from.y * 20 + 8;
              const tx = a.to.x * 20 + 8;
              const ty = a.to.y * 20 + 8;
              const cx = (fx + tx) / 2;
              const cy = Math.min(fy, ty) - 30 - (i % 4) * 8;
              const stroke = a.isYou ? "var(--color-cyan)" : "var(--color-red)";
              const op = a.isYou ? 0.55 : 0.32;
              return (
                <g key={i} className="animate-pulse" style={{ animationDuration: `${2 + (i % 3)}s` }}>
                  <path
                    d={`M${fx},${fy} Q ${cx},${cy} ${tx},${ty}`}
                    stroke={stroke}
                    strokeWidth="0.6"
                    fill="none"
                    opacity={op}
                  />
                </g>
              );
            })}

            {ORIGINS.map((o, i) => (
              <g key={`o-${i}`}>
                <circle cx={o.x * 20 + 8} cy={o.y * 20 + 8} r={o.size + 4} fill="var(--color-red)" opacity="0.10">
                  <animate attributeName="r" values={`${o.size + 4};${o.size + 8};${o.size + 4}`} dur={`${2 + (i % 3)}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.18;0.04;0.18" dur={`${2 + (i % 3)}s`} repeatCount="indefinite" />
                </circle>
                <circle cx={o.x * 20 + 8} cy={o.y * 20 + 8} r={o.size} fill="var(--color-red)" opacity="0.45" />
                <circle cx={o.x * 20 + 8} cy={o.y * 20 + 8} r="1.4" fill="var(--color-red)" />
                <text x={o.x * 20 + o.size + 6} y={o.y * 20 + 11} className="font-mono fill-red" fontSize="6.5">{o.label}</text>
              </g>
            ))}

            {TARGETS.map((t, i) => (
              <g key={`t-${i}`}>
                <circle cx={t.x * 20 + 8} cy={t.y * 20 + 8} r="3" fill="var(--color-cyan)" opacity="0.85" />
                <circle cx={t.x * 20 + 8} cy={t.y * 20 + 8} r="6" fill="none" stroke="var(--color-cyan)" strokeOpacity="0.4" />
                <text x={t.x * 20 + 12} y={t.y * 20 + 4} className="font-mono fill-cyan" fontSize="6.5">{t.label}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="border-t border-line">
          <div className="px-6 pt-5 pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            Top origin cities
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { city: "Amsterdam", country: "NL", asn: "AS49981 OVH", count: 84321, color: "red" as const },
              { city: "Singapore", country: "SG", asn: "AS14061 DigitalOcean", count: 68410, color: "red" as const },
              { city: "São Paulo", country: "BR", asn: "AS28573 Claro", count: 47218, color: "red" as const },
              { city: "Frankfurt", country: "DE", asn: "AS24940 Hetzner", count: 38942, color: "amber" as const },
              { city: "Mumbai", country: "IN", asn: "AS9498 Bharti Airtel", count: 21084 },
            ].map((c) => (
              <div key={c.city} className="px-6 py-5 [&:not(:last-child)]:border-b sm:[&:not(:last-child)]:border-r border-line">
                <div className="flex items-center gap-2 text-[13px]">
                  <span className={`size-1.5 rounded-full ${c.color === "red" ? "bg-red" : c.color === "amber" ? "bg-amber" : "bg-fg-dim"}`} />
                  <span className="font-medium text-fg">{c.city}</span>
                  <span className="ml-auto font-mono text-[11px] text-fg-dim">{c.country}</span>
                </div>
                <div className={`mt-3 mono-num text-[20px] font-semibold leading-none ${c.color === "red" ? "text-red" : c.color === "amber" ? "text-amber" : "text-fg"}`}>
                  {c.count.toLocaleString()}
                </div>
                <div className="mt-1.5 font-mono text-[11px] text-fg-dim">attempts · 24h</div>
                <div className="mt-3 truncate font-mono text-[11px] text-fg-muted">{c.asn}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ACTIVE CAMPAIGNS
   ========================================================================= */

type Campaign = {
  codename: string;
  type: string;
  firstSeen: string;
  customers: number;
  rate: string;
  ttps: string[];
  iocs: { ips: string[]; uas: string[]; hashes: string[] };
  exposure: "NOT TARGETED" | "TARGETED" | "ACTIVELY ATTEMPTED";
  mitigations: number;
};

const CAMPAIGNS: Campaign[] = [
  {
    codename: "FORTRESS-7",
    type: "credential stuffing wave",
    firstSeen: "4d 14h ago",
    customers: 84,
    rate: "412/sec peak · 184/sec sustained",
    ttps: ["T1110.003", "T1078", "T1190", "T1056"],
    iocs: {
      ips: ["147.182.231.4", "147.182.231.7", "147.182.231.9", "203.0.113.42"],
      uas: ["python-requests/2.31.0", "Mozilla/5.0 (compatible; ScanEngine/1.7)"],
      hashes: ["a3f2c9...", "8e1d44...", "b7c20a..."],
    },
    exposure: "ACTIVELY ATTEMPTED",
    mitigations: 3,
  },
  {
    codename: "VOLT-AGENT",
    type: "token-scraping bot",
    firstSeen: "11d ago",
    customers: 142,
    rate: "84/sec",
    ttps: ["T1078.004", "T1552.001", "T1567"],
    iocs: {
      ips: ["172.105.88.12", "194.32.99.41", "84.21.18.99", "13.107.42.14"],
      uas: ["Go-http-client/1.1", "node-fetch/2.6.7"],
      hashes: ["c1b8a7...", "f4d220...", "e89321..."],
    },
    exposure: "TARGETED",
    mitigations: 2,
  },
  {
    codename: "SHADE-CLOUD",
    type: "oauth-token theft via fake cloud-IDE",
    firstSeen: "22d ago",
    customers: 47,
    rate: "8/sec",
    ttps: ["T1528", "T1550.001", "T1606"],
    iocs: {
      ips: ["203.0.113.91", "104.27.182.4", "162.159.130.11", "8.8.4.4"],
      uas: ["VSCode/1.84.2 (X11; Linux)", "JetBrains-IDE-License-Server/3.1"],
      hashes: ["d92f10...", "a0b144...", "97c382..."],
    },
    exposure: "NOT TARGETED",
    mitigations: 1,
  },
  {
    codename: "PALE-MIRROR",
    type: "LLM prompt-injection · key exfiltration",
    firstSeen: "6d ago",
    customers: 28,
    rate: "novel · 0.4/sec",
    ttps: ["T1059.011", "T1041", "T1132"],
    iocs: {
      ips: ["52.84.150.48", "13.225.142.3", "151.101.193.7", "104.21.55.41"],
      uas: ["GPTBot/1.0 (impersonator)", "claude-cli/0.4.1 (forged)"],
      hashes: ["ee4781...", "1187cd...", "fa9b03..."],
    },
    exposure: "NOT TARGETED",
    mitigations: 0,
  },
];

function ActiveCampaigns() {
  return (
    <section>
      <Eyebrow num="02" label="Active campaigns" hint="4 in flight" />
      <SectionHead
        title="Campaigns in flight"
        sub="Coordinated attack waves we're tracking globally. One is currently aimed at your workspace."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {CAMPAIGNS.map((c) => <CampaignCard key={c.codename} c={c} />)}
      </div>
    </section>
  );
}

function CampaignCard({ c }: { c: Campaign }) {
  const exp = c.exposure;
  const expCls =
    exp === "ACTIVELY ATTEMPTED" ? "border-red/40 bg-red/[0.06] text-red" :
    exp === "TARGETED" ? "border-amber/40 bg-amber/[0.06] text-amber" :
    "border-line bg-surface-2 text-fg-muted";
  const ringCls = exp === "ACTIVELY ATTEMPTED" ? "border-red/30" : "border-line";

  return (
    <div className={`relative overflow-hidden rounded-2xl border ${ringCls} bg-surface`}>
      <div className="px-7 pt-7 pb-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[18px] font-semibold tracking-wider text-fg">{c.codename}</span>
          <span className={`rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-[0.15em] ${expCls}`}>
            {exp.toLowerCase()}
          </span>
          {exp === "ACTIVELY ATTEMPTED" && (
            <span className="ml-auto flex size-2.5">
              <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-red" />
            </span>
          )}
        </div>
        <div className="mt-2 text-[15px] text-fg">{c.type}</div>

        <div className="mt-5 grid grid-cols-3 gap-6 border-t border-line pt-5">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">First seen</div>
            <div className="mt-1.5 text-[13px] text-fg">{c.firstSeen}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">Customers</div>
            <div className="mt-1.5 mono-num text-[13px] text-fg">{c.customers}</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">Rate</div>
            <div className="mt-1.5 truncate text-[13px] text-fg">{c.rate}</div>
          </div>
        </div>
      </div>

      <div className="border-t border-line px-7 py-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">ATT&amp;CK techniques</div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {c.ttps.map((t) => (
            <span key={t} className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">{t}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-line px-7 py-5">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">Indicators of compromise</div>
        <div className="mt-3 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <IocList label="IPs" count={c.iocs.ips.length} items={c.iocs.ips} tone="fg" />
          <IocList label="User-agents" count={c.iocs.uas.length} items={c.iocs.uas} tone="muted" />
          <IocList label="File hashes" count={c.iocs.hashes.length} items={c.iocs.hashes} tone="muted" />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line px-7 py-4">
        <div className="text-[12px] text-fg-muted">
          {c.mitigations > 0 ? (
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span><span className="text-cyan mono-num">{c.mitigations}</span> gateway rules engaged</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-fg-dim" />
              <span>no mitigations applied</span>
            </span>
          )}
        </div>
        <Link to="/v2/gateway" className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:text-fg">
          Block all IoCs
        </Link>
      </div>
    </div>
  );
}

function IocList({ label, count, items, tone }: { label: string; count: number; items: string[]; tone: "fg" | "muted" }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-fg-dim">
        {label} <span className="mono-num">· {count}</span>
      </div>
      <div className="mt-2 space-y-1">
        {items.map((it) => (
          <div key={it} className={`truncate font-mono text-[11px] ${tone === "fg" ? "text-fg" : "text-fg-muted"}`}>{it}</div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   ATTACK FEED
   ========================================================================= */

type AttackRow = {
  ts: string;
  ip: string;
  flag: string;
  workspace: string;
  ttp: string;
  payload: string;
  outcome: "BLOCKED" | "CHALLENGED" | "ALLOWED";
  attackingYou?: boolean;
};

const ATTACKS: AttackRow[] = [
  { ts: "10:42:18", ip: "147.182.231.4", flag: "US", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (key=k_2pLwSm…)", outcome: "BLOCKED", attackingYou: true },
  { ts: "10:42:17", ip: "147.182.231.7", flag: "US", workspace: "workspace_a8f2", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:16", ip: "203.0.113.42",  flag: "DE", workspace: "chronark", ttp: "T1110.001", payload: "auth-fail · single-key brute", outcome: "CHALLENGED", attackingYou: true },
  { ts: "10:42:15", ip: "172.105.88.12", flag: "JP", workspace: "workspace_d18e", ttp: "T1190",    payload: "GET /v1/keys/../etc/passwd", outcome: "BLOCKED" },
  { ts: "10:42:14", ip: "194.32.99.41",  flag: "RU", workspace: "workspace_44b2", ttp: "T1190",    payload: "GET /v1/keys.verify?id=1' OR 1=1", outcome: "BLOCKED" },
  { ts: "10:42:13", ip: "84.21.18.99",   flag: "GB", workspace: "workspace_8217", ttp: "T1078",    payload: "ua=empty · /v1/api.list", outcome: "CHALLENGED" },
  { ts: "10:42:12", ip: "147.182.231.9", flag: "US", workspace: "workspace_61f7", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:11", ip: "104.27.182.4",  flag: "US", workspace: "workspace_b0a9", ttp: "T1528",    payload: "oauth_callback · forged origin", outcome: "BLOCKED" },
  { ts: "10:42:10", ip: "13.107.42.14",  flag: "US", workspace: "workspace_28e1", ttp: "T1078",    payload: "ua=bot-good · /v1/api.list", outcome: "ALLOWED" },
  { ts: "10:42:09", ip: "52.84.150.48",  flag: "US", workspace: "workspace_72c3", ttp: "T1059.011", payload: "POST /v1/llm · prompt-injection", outcome: "BLOCKED" },
  { ts: "10:42:08", ip: "147.182.231.4", flag: "US", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED", attackingYou: true },
  { ts: "10:42:07", ip: "203.0.113.91",  flag: "US", workspace: "workspace_44a1", ttp: "T1606",    payload: "GET /v1/identity.list (token replay)", outcome: "BLOCKED" },
  { ts: "10:42:06", ip: "162.159.130.11", flag: "US", workspace: "workspace_38b4", ttp: "T1552.001", payload: "GET /.env-leak", outcome: "BLOCKED" },
  { ts: "10:42:05", ip: "203.0.113.42",  flag: "DE", workspace: "chronark", ttp: "T1110.001", payload: "auth-fail · 12 IPs · single key", outcome: "CHALLENGED", attackingYou: true },
  { ts: "10:42:04", ip: "8.8.4.4",       flag: "US", workspace: "workspace_1284", ttp: "T1190",    payload: "x-forwarded-for=10.* · spoof", outcome: "BLOCKED" },
  { ts: "10:42:03", ip: "151.101.193.7", flag: "US", workspace: "workspace_91a2", ttp: "T1567",    payload: "POST /v1/upload · DLP signature", outcome: "BLOCKED" },
  { ts: "10:42:02", ip: "104.21.55.41",  flag: "US", workspace: "workspace_aa11", ttp: "T1132",    payload: "encoded payload · base64×3", outcome: "BLOCKED" },
  { ts: "10:42:01", ip: "147.182.231.5", flag: "US", workspace: "workspace_61f7", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:00", ip: "172.105.88.12", flag: "JP", workspace: "workspace_d18e", ttp: "T1190",    payload: "path · /v1/keys/..", outcome: "BLOCKED" },
  { ts: "10:41:59", ip: "194.32.99.41",  flag: "RU", workspace: "workspace_44b2", ttp: "T1190",    payload: "sqli · UNION SELECT", outcome: "BLOCKED" },
  { ts: "10:41:58", ip: "13.225.142.3",  flag: "US", workspace: "workspace_72c3", ttp: "T1059.011", payload: "POST /v1/llm · jailbreak attempt", outcome: "ALLOWED" },
  { ts: "10:41:57", ip: "147.182.231.4", flag: "US", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED", attackingYou: true },
];

function AttackFeed() {
  return (
    <section>
      <Eyebrow num="03" label="Attack feed" hint="platform-wide" />
      <SectionHead
        title="Live attempts"
        sub="Every blocked, challenged, or allowed request scored as a threat. Rows highlighted in red are aimed at you."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-6 py-5">
          <span className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            <span className="text-[13px] font-medium text-fg">Live · all customers</span>
          </span>
          <span className="font-mono text-[12px] text-fg-muted">412k attempts/24h · 94% blocked</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: severity ≥ medium · tail follow ON</span>
        </div>

        <div className="grid grid-cols-[88px_140px_1fr_140px_84px] gap-4 border-t border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
          <span>time</span>
          <span>source</span>
          <span>payload</span>
          <span>workspace</span>
          <span className="text-right">outcome</span>
        </div>

        <div className="max-h-[520px] overflow-y-auto">
          {ATTACKS.map((r, i) => <AttackRowView key={i} r={r} />)}
        </div>

        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>showing 22 of <span className="mono-num font-medium text-fg">412,318</span> events · last 24h</span>
          <button className="font-mono text-[11px] text-fg-muted hover:text-fg">pause</button>
        </div>
      </div>
    </section>
  );
}

function AttackRowView({ r }: { r: AttackRow }) {
  const outCls =
    r.outcome === "BLOCKED" ? "text-green" :
    r.outcome === "CHALLENGED" ? "text-amber" :
    "text-red";
  const outDot =
    r.outcome === "BLOCKED" ? "bg-green" :
    r.outcome === "CHALLENGED" ? "bg-amber" :
    "bg-red";
  const isYou = r.workspace === "chronark";
  return (
    <div className={`grid grid-cols-[88px_140px_1fr_140px_84px] items-center gap-4 border-t border-line px-6 py-3 font-mono text-[12px] ${r.attackingYou ? "bg-red/[0.03]" : ""}`}>
      <span className="mono-num text-fg-dim">{r.ts}</span>
      <div className="min-w-0">
        <div className="truncate text-fg">{r.ip}</div>
        <div className="text-[10px] text-fg-dim">{r.flag} · <span className="text-purple">{r.ttp}</span></div>
      </div>
      <div className="min-w-0">
        <div className="truncate text-fg-muted">{r.payload}</div>
        {r.attackingYou && (
          <div className="mt-0.5 inline-block rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-[9px] uppercase tracking-[0.15em] text-red">attacking you</div>
        )}
      </div>
      <span className={`truncate ${isYou ? "text-cyan font-semibold" : "text-fg-muted"}`}>{r.workspace}</span>
      <span className={`flex items-center justify-end gap-1.5 text-[11px] ${outCls}`}>
        <span className={`size-1.5 rounded-full ${outDot}`} />
        {r.outcome}
      </span>
    </div>
  );
}

/* =========================================================================
   MITRE ATT&CK MATRIX
   ========================================================================= */

const TACTICS = [
  { code: "TA0043", name: "Recon" },
  { code: "TA0042", name: "Resource" },
  { code: "TA0001", name: "Init access" },
  { code: "TA0002", name: "Execution" },
  { code: "TA0003", name: "Persistence" },
  { code: "TA0004", name: "Priv. esc." },
  { code: "TA0005", name: "Def. evasion" },
  { code: "TA0006", name: "Cred. access" },
  { code: "TA0007", name: "Discovery" },
  { code: "TA0009", name: "Collection" },
  { code: "TA0010", name: "Exfiltration" },
  { code: "TA0040", name: "Impact" },
];

function mkTechniques(seed: number, againstYou: number[]): Array<{ id: string; intensity: number; you: boolean }> {
  return Array.from({ length: 7 }, (_, i) => {
    const r = Math.abs(Math.sin(seed * 17 + i * 41) * 91.7) % 1;
    const intensity = r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : r > 0.15 ? 1 : 0;
    return {
      id: `T${1000 + seed * 12 + i * 3}.${(i + 1).toString().padStart(3, "0")}`,
      intensity,
      you: againstYou.includes(i),
    };
  });
}

function MitreMatrix() {
  const matrix = TACTICS.map((t, i) => ({
    ...t,
    techs: mkTechniques(i, i === 7 ? [0, 2] : i === 2 ? [4] : i === 6 ? [1] : []),
  }));
  return (
    <section>
      <Eyebrow num="04" label="ATT&CK matrix" hint="12 tactics × 84 techniques" />
      <SectionHead
        title="What attackers are trying"
        sub="MITRE ATT&CK heatmap of techniques observed across the platform. Cyan rings mark techniques aimed at you."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap gap-5 px-6 py-5 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          <span><span className="mr-2 inline-block size-2 rounded-sm bg-red align-middle" />high</span>
          <span><span className="mr-2 inline-block size-2 rounded-sm bg-amber align-middle" />medium</span>
          <span><span className="mr-2 inline-block size-2 rounded-sm bg-fg-muted/60 align-middle" />low</span>
          <span><span className="mr-2 inline-block size-2 rounded-sm ring-1 ring-cyan align-middle" />against you</span>
        </div>

        <div className="overflow-x-auto border-t border-line px-6 py-6">
          <div className="grid min-w-[920px] grid-cols-12 gap-2">
            {matrix.map((tac) => (
              <div key={tac.code} className="flex flex-col gap-1.5">
                <div className="pb-2">
                  <div className="font-mono text-[9px] uppercase tracking-[0.15em] text-fg-dim">{tac.code}</div>
                  <div className="mt-1 truncate text-[11px] font-medium text-fg">{tac.name}</div>
                </div>
                {tac.techs.map((t, i) => {
                  const cls =
                    t.intensity === 4 ? "bg-red" :
                    t.intensity === 3 ? "bg-red/60" :
                    t.intensity === 2 ? "bg-amber/60" :
                    t.intensity === 1 ? "bg-fg-muted/40" :
                    "bg-surface-2";
                  return (
                    <div
                      key={i}
                      className={`flex items-center justify-between rounded-sm px-2 py-2 ${cls} ${t.you ? "ring-1 ring-cyan" : ""}`}
                    >
                      <span className={`font-mono text-[9px] ${t.intensity >= 3 ? "text-fg" : "text-fg-muted"}`}>{t.id.slice(0, 6)}</span>
                      {t.you && (
                        <span className="size-1 rounded-full bg-cyan" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-line px-6 py-5 text-[12px] leading-relaxed text-fg-muted">
          Most-seen against you: <span className="font-mono text-fg">T1110.003</span> Credential Stuffing <span className="text-cyan mono-num">412×</span>,
          <span className="font-mono text-fg"> T1190</span> Exploit Public-Facing App <span className="text-cyan mono-num">87×</span>,
          <span className="font-mono text-fg"> T1552.001</span> Creds in Files <span className="text-cyan mono-num">23×</span>.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CVE TRACKER
   ========================================================================= */

type Cve = {
  id: string;
  sev: "Critical" | "High" | "Medium" | "Low";
  pkg: string;
  range: string;
  used: number;
  fix: string;
  affected: boolean;
  exploitWild: boolean;
  disclosed: string;
};

const CVES: Cve[] = [
  { id: "CVE-2026-21142", sev: "Critical", pkg: "openssl", range: "< 3.2.4", used: 14, fix: "3.2.4", affected: true, exploitWild: true, disclosed: "2026-04-29" },
  { id: "CVE-2026-21088", sev: "High", pkg: "h2 (rust)", range: "< 0.4.7", used: 4, fix: "0.4.7", affected: true, exploitWild: true, disclosed: "2026-04-26" },
  { id: "CVE-2026-20844", sev: "High", pkg: "go-jose", range: "< v4.0.5", used: 2, fix: "v4.0.5", affected: true, exploitWild: false, disclosed: "2026-04-21" },
  { id: "CVE-2026-20712", sev: "High", pkg: "@opentelemetry/sdk-node", range: "< 0.55.2", used: 8, fix: "0.55.2", affected: true, exploitWild: false, disclosed: "2026-04-18" },
  { id: "CVE-2026-19918", sev: "Medium", pkg: "lodash", range: "< 4.17.22", used: 41, fix: "4.17.22", affected: true, exploitWild: false, disclosed: "2026-04-12" },
  { id: "CVE-2026-19488", sev: "Medium", pkg: "axios", range: "< 1.7.5", used: 18, fix: "1.7.5", affected: false, exploitWild: false, disclosed: "2026-04-07" },
  { id: "CVE-2026-18871", sev: "Medium", pkg: "node-forge", range: "< 1.4.0", used: 3, fix: "1.4.0", affected: false, exploitWild: false, disclosed: "2026-04-02" },
  { id: "CVE-2026-18204", sev: "Low", pkg: "tar", range: "< 6.2.1", used: 7, fix: "6.2.1", affected: false, exploitWild: false, disclosed: "2026-03-29" },
  { id: "CVE-2026-17911", sev: "Low", pkg: "minimatch", range: "< 9.0.5", used: 22, fix: "9.0.5", affected: false, exploitWild: false, disclosed: "2026-03-22" },
  { id: "CVE-2026-17422", sev: "Medium", pkg: "next", range: "< 15.3.4", used: 1, fix: "15.3.4", affected: true, exploitWild: false, disclosed: "2026-03-18" },
  { id: "CVE-2026-16981", sev: "Low", pkg: "zod", range: "< 3.23.8", used: 28, fix: "3.23.8", affected: true, exploitWild: false, disclosed: "2026-03-12" },
  { id: "CVE-2026-16412", sev: "Medium", pkg: "esbuild", range: "< 0.24.0", used: 5, fix: "0.24.0", affected: false, exploitWild: false, disclosed: "2026-03-08" },
];

function CveTracker() {
  return (
    <section>
      <Eyebrow num="05" label="CVE tracker" hint="your dependencies" />
      <SectionHead
        title="Known vulnerabilities in your code"
        sub="1 critical · 3 high · 4 medium. Auto-merge enabled for non-major patch bumps."
      />

      <div className="mb-6 flex flex-wrap gap-2">
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Export SBOM</button>
        <button className="rounded-md bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Run scan now</button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_72px_180px_88px_72px_120px_84px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
          <span>cve · package</span>
          <span>severity</span>
          <span>fix · range</span>
          <span className="text-right">in deps</span>
          <span>exploit</span>
          <span>disclosed</span>
          <span className="text-right">action</span>
        </div>
        {CVES.map((c) => {
          const sevTone =
            c.sev === "Critical" ? "text-red" :
            c.sev === "High" ? "text-amber" :
            c.sev === "Medium" ? "text-fg" : "text-fg-muted";
          return (
            <div key={c.id} className="grid grid-cols-[1fr_72px_180px_88px_72px_120px_84px] items-center gap-4 border-t border-line px-6 py-4 text-[12px]">
              <div className="min-w-0">
                <div className="truncate font-mono text-[12px] text-fg">{c.id}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">{c.pkg}</div>
              </div>
              <span className={`font-mono text-[11px] uppercase tracking-[0.15em] ${sevTone}`}>{c.sev}</span>
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] text-green">→ {c.fix}</div>
                <div className="truncate font-mono text-[10px] text-fg-dim">{c.range}</div>
              </div>
              <span className={`mono-num text-right text-[12px] ${c.affected ? "text-fg" : "text-fg-dim"}`}>{c.used}</span>
              <span className="font-mono text-[11px]">
                {c.exploitWild ? (
                  <span className="rounded border border-red/40 bg-red/[0.06] px-2 py-0.5 text-red">in wild</span>
                ) : (
                  <span className="text-fg-dim">—</span>
                )}
              </span>
              <span className="font-mono text-[11px] text-fg-dim mono-num">{c.disclosed}</span>
              <span className="flex justify-end">
                {c.affected ? (
                  <button className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">Open PR</button>
                ) : (
                  <span className="font-mono text-[10px] text-fg-dim">accepted</span>
                )}
              </span>
            </div>
          );
        })}
        <div className="border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          Patched in last 30d <span className="mono-num font-medium text-fg">14</span> · auto-merge enabled for non-major bumps · <a href="#" className="hover:text-fg">policy</a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   THREAT INTEL SOURCES
   ========================================================================= */

function ThreatIntelSources() {
  const sources = [
    { name: "Shodan", desc: "Internet-wide service scanner", lastSync: "47s ago", count: "12.4k", status: "live" as const },
    { name: "GreyNoise", desc: "Internet background noise classifier", lastSync: "1m ago", count: "8.7k", status: "live" as const },
    { name: "AlienVault OTX", desc: "Community threat intel", lastSync: "3m ago", count: "4.2k", status: "live" as const },
    { name: "Abuse.ch", desc: "URLhaus, MalwareBazaar, ThreatFox", lastSync: "2m ago", count: "2.8k", status: "live" as const },
    { name: "MISP", desc: "Malware Information Sharing Platform", lastSync: "8m ago", count: "1.4k", status: "ok" as const },
    { name: "NVD", desc: "National Vulnerability Database", lastSync: "1h ago", count: "84", status: "ok" as const },
    { name: "GitHub Advisory DB", desc: "Open source security advisories", lastSync: "12m ago", count: "47", status: "ok" as const },
    { name: "Unkey honeypots", desc: "Internal honey-API decoys", lastSync: "12s ago", count: "847", status: "live" as const },
  ];
  return (
    <section>
      <Eyebrow num="06" label="Intel sources" hint="8 feeds" />
      <SectionHead
        title="Where our IoCs come from"
        sub="Continuously ingesting indicators of compromise from public and internal feeds. De-duped and scored."
      />

      <div className="mb-6 font-mono text-[13px] text-fg-muted">
        <span className="mono-num text-[20px] font-semibold text-fg">29.4k</span>
        <span className="ml-2">IoCs ingested in the last hour</span>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {sources.map((s) => (
          <div key={s.name} className="bg-surface px-6 py-6">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-fg">{s.name}</span>
              {s.status === "live" ? (
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-cyan" />
                </span>
              ) : (
                <span className="size-2 rounded-full bg-green" />
              )}
            </div>
            <div className="mt-2 text-[12px] leading-relaxed text-fg-muted">{s.desc}</div>
            <div className="mt-6 mono-num text-[22px] font-semibold leading-none text-fg">{s.count}</div>
            <div className="mt-1.5 font-mono text-[11px] text-fg-dim">iocs · 24h · synced {s.lastSync}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   HONEYPOTS
   ========================================================================= */

function Honeypots() {
  const pots = [
    {
      region: "us-east",
      attempts: 18420,
      patterns: ["scrape /v1/keys.*", "auth-fail brute", "path traversal"],
      novel: 2,
    },
    {
      region: "eu-west",
      attempts: 14012,
      patterns: ["sqli probe", "x-forwarded-for spoof", "ua=empty"],
      novel: 1,
    },
    {
      region: "asia-pacific",
      attempts: 8418,
      patterns: ["scrape /v1/keys.*", "geo-impossible", "TLS weak cipher"],
      novel: 0,
    },
    {
      region: "fake-customer-API",
      attempts: 4218,
      patterns: ["LLM prompt-injection (PALE-MIRROR)", "oauth_callback forgery", "key exfil"],
      novel: 3,
    },
  ];
  return (
    <section>
      <Eyebrow num="07" label="Honeypots" hint="internal decoys" />
      <SectionHead
        title="What we caught in our traps"
        sub="Internal Unkey decoys. Scrapers and crawlers attack them; we learn how attackers behave before they touch your endpoints."
      />

      <div className="mb-6 font-mono text-[13px] text-fg-muted">
        <span className="mono-num text-[20px] font-semibold text-fg">45,068</span>
        <span className="ml-2">attempts captured in 24h ·</span>
        <span className="ml-1 mono-num text-cyan">6 novel TTPs</span>
        <span className="ml-1">this week</span>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {pots.map((p) => (
          <div key={p.region} className="bg-surface px-6 py-6">
            <div className="font-mono text-[12px] text-fg">honey/{p.region}</div>
            <div className="mt-4 mono-num text-[28px] font-semibold leading-none text-fg">{p.attempts.toLocaleString()}</div>
            <div className="mt-1.5 font-mono text-[11px] text-fg-dim">attempts · 24h</div>

            <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">Top patterns</div>
            <ul className="mt-2 space-y-1 text-[12px] text-fg-muted">
              {p.patterns.map((s) => <li key={s} className="truncate font-mono">{s}</li>)}
            </ul>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-[12px]">
              <span className="text-fg-muted">Novel TTPs this week</span>
              <span className={`mono-num font-semibold ${p.novel > 0 ? "text-cyan" : "text-fg-dim"}`}>{p.novel}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PREDICTIVE RISK
   ========================================================================= */

function PredictiveRisk() {
  const past = [42, 44, 41, 47, 52, 48, 51, 55, 53, 58, 62, 60, 64, 67];
  const fut = [72, 78, 84, 92, 88, 84, 80];
  const all = [...past, ...fut];
  const max = Math.max(...all) * 1.2;
  const min = Math.min(...all) * 0.6;
  const span = max - min;
  const W = 720;
  const H = 160;
  const stepX = W / (all.length - 1);
  const toY = (v: number) => H - ((v - min) / span) * H;
  const linePast = past.map((v, i) => `${i === 0 ? "M" : "L"}${i * stepX},${toY(v)}`).join(" ");
  const lineFut = fut.map((v, i) => `${i === 0 ? "M" : "L"}${(i + past.length - 1) * stepX},${toY(v + 0)}`).join(" ");
  const bandUpper = fut.map((v, i) => `${i === 0 ? "M" : "L"}${(i + past.length - 1) * stepX},${toY(v + 14)}`).join(" ");
  const bandLower = fut.slice().reverse().map((v, i) => {
    const idx = fut.length - 1 - i;
    return `L${(idx + past.length - 1) * stepX},${toY(v - 12)}`;
  }).join(" ");
  const band = `${bandUpper} ${bandLower} Z`;

  const events = [
    { day: "Mon", x: stepX * (past.length - 1 + 1), label: "Black Friday" },
    { day: "Wed", x: stepX * (past.length - 1 + 3), label: "OAuth rotation" },
  ];

  const advice = [
    { title: "Add IP-rate limit on /v1/keys.verify", why: "FORTRESS-7 expected to surge ~2.3× this Tue" },
    { title: "Pre-warm gateway-fra1 capacity", why: "predicted 62k peak attempts · 1.4× current" },
    { title: "Rotate keys disclosed in past 30d", why: "OAuth rotation deadline Wed · forces reverification" },
    { title: "Enable challenge for empty UA", why: "VOLT-AGENT pivoting to header omission" },
  ];

  return (
    <section>
      <Eyebrow num="08" label="Predictive risk" hint="next 7 days" />
      <SectionHead
        title="What's coming for you"
        sub="Forecast attack volume against your workspace, annotated with calendar events. Model unkey-threat-forecast-v3 · 87% accuracy on hold-out."
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="px-6 pt-8 pb-6">
          <svg viewBox={`0 0 ${W} ${H + 36}`} className="w-full">
            {[0.25, 0.5, 0.75].map((p) => (
              <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 3" />
            ))}
            <line x1={stepX * (past.length - 1)} y1="0" x2={stepX * (past.length - 1)} y2={H} stroke="var(--color-fg-dim)" strokeDasharray="3 4" />
            <text x={stepX * (past.length - 1) + 4} y={12} className="font-mono fill-fg-dim" fontSize="9">forecast →</text>

            <path d={band} fill="var(--color-cyan)" opacity="0.12" />

            <path d={linePast} fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
            <path d={lineFut} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeDasharray="4 3" />

            {events.map((e, i) => (
              <g key={i}>
                <line x1={e.x} y1="0" x2={e.x} y2={H} stroke="var(--color-amber)" strokeOpacity="0.5" strokeDasharray="2 2" />
                <circle cx={e.x} cy={H + 16} r="3" fill="var(--color-amber)" />
                <text x={e.x + 6} y={H + 20} className="font-mono fill-amber" fontSize="9">{e.label}</text>
              </g>
            ))}

            <text x="0" y={10} className="font-mono fill-fg-dim" fontSize="9">attacks/h (k)</text>
          </svg>
        </div>

        <div className="border-t border-line px-6 pt-6 pb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Recommended actions
        </div>
        <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {advice.map((a) => (
            <div key={a.title} className="bg-surface px-6 py-5">
              <div className="text-[13px] font-medium leading-snug text-fg">{a.title}</div>
              <div className="mt-2 text-[12px] leading-relaxed text-fg-muted">{a.why}</div>
              <button className="mt-4 rounded border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">apply</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   THREAT HUNTING PLAYGROUND
   ========================================================================= */

function ThreatHunting() {
  const queries = [
    {
      name: "Anomalous JA3 fingerprints",
      query: "logs | where ja3 not in known_set | summarize count() by ja3, ip | order by count_ desc",
      lastRun: "12m ago",
      hits: 47,
    },
    {
      name: "Burst on /v1/keys.* by single ASN",
      query: "logs | where path startswith '/v1/keys' | summarize rate=count()/60 by asn | where rate > 200",
      lastRun: "47s ago",
      hits: 3,
    },
    {
      name: "Geo-impossible logins",
      query: "auth_events | timewindow 4m | join self on key | where geo_distance > 2000km",
      lastRun: "1h ago",
      hits: 12,
    },
  ];
  return (
    <section>
      <Eyebrow num="09" label="Hunting" hint="saved queries" />
      <SectionHead
        title="Threat hunting playground"
        sub="Run saved queries against /app/logs to chase anomalies. Click run, or open the editor for a new one."
      />

      <div className="mb-6 flex justify-end">
        <Link to="/v2/logs" className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:text-fg">
          Open logs explorer
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {queries.map((q) => (
          <div key={q.name} className="bg-surface px-6 py-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{q.name}</span>
              <span className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">{q.hits} hits</span>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-surface-2 px-3.5 py-3 font-mono text-[11px] leading-relaxed text-fg-muted">{q.query}</pre>
            <div className="mt-4 flex items-center justify-between text-[11px] text-fg-dim">
              <span className="font-mono">last run {q.lastRun}</span>
              <button className="rounded bg-fg px-2.5 py-1 font-mono text-[11px] font-semibold text-canvas hover:bg-fg/90">run</button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 text-[12px] text-fg-muted">
        New query? <a href="#" className="hover:text-fg">Open editor</a>
        <span className="mx-2 text-fg-dim">·</span>
        Share with team · save to library · schedule recurring run.
      </div>
    </section>
  );
}
