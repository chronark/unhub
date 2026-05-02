import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/threats")({
  component: ThreatsPage,
});

function ThreatsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <Globe />
      <ActiveCampaigns />
      <AttackFeed />
      <MitreMatrix />
      <CveTracker />
      <ThreatIntelSources />
      <Honeypots />
      <PredictiveRisk />
      <ThreatHunting />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Threats</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Threat atlas</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span>Global attack patterns observed across Unkey · updated continuously</span>
        </div>
        <div className="mt-2.5 inline-flex rounded-md border border-line-strong bg-surface text-[11px] font-mono">
          {["1h", "6h", "24h", "7d", "30d"].map((t) => (
            <button
              key={t}
              className={`px-2.5 py-1 ${t === "24h" ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Subscribe to feed
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Open in Grafana ↗
        </button>
        <Link to="/app/gateway" className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Block IoCs in gateway
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active campaigns", v: "4", color: "red" as const, delta: "1 targeting you", spark: "M0,17 L20,16 L40,15 L60,14 L80,13" },
    { lbl: "Attempts · 24h", v: "412k", delta: "platform-wide", spark: "M0,18 L20,15 L40,12 L60,9 L80,5" },
    { lbl: "Blocked at edge", v: "94", unit: "%", color: "green" as const, delta: "387k blocked", spark: "M0,17 L20,17 L40,16 L60,16 L80,15" },
    { lbl: "Targeting you", v: "47", color: "amber" as const, delta: "1 active campaign", spark: "M0,18 L20,17 L40,16 L60,12 L80,8" },
    { lbl: "Novel patterns", v: "2", color: "cyan" as const, delta: "7d · investigating", spark: "M0,18 L20,18 L40,17 L60,15 L80,12" },
    { lbl: "CVEs in deps", v: "3", color: "amber" as const, delta: "1 critical", spark: "M0,17 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "ATT&CK techniques", v: "24", delta: "observed against you", spark: "M0,18 L20,17 L40,17 L60,15 L80,14" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
              x.color === "red" ? "text-red" :
              x.color === "amber" ? "text-amber" :
              x.color === "green" ? "text-green" :
              x.color === "cyan" ? "text-cyan" :
              "text-fg"
            }`}
          >
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-16" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "red" ? "var(--color-red)"
                : x.color === "amber" ? "var(--color-amber)"
                : x.color === "green" ? "var(--color-green)"
                : x.color === "cyan" ? "var(--color-cyan)"
                : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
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
  // build dot grid for landmasses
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

  // arcs: ~24 origin -> target arcs
  const arcs: Array<{ from: { x: number; y: number }; to: { x: number; y: number }; isYou: boolean }> = [];
  for (let i = 0; i < 24; i++) {
    const o = ORIGINS[i % ORIGINS.length];
    const t = TARGETS[i % TARGETS.length];
    arcs.push({ from: o, to: t, isYou: i % 7 === 0 });
  }

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Live attack origins</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Origin → target arcs · last hour · ~24 active flows</div>
        </div>
        <div className="flex gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />active attack</span>
          <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan" />unkey edge</span>
          <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-muted" />landmass</span>
        </div>
      </div>

      <div className="relative bg-surface-2 px-5 py-6">
        <svg viewBox="0 0 360 200" className="w-full">
          {/* dot grid */}
          {cells.map((c, i) => {
            const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.4" className={cls} />;
          })}

          {/* arcs */}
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

          {/* origin pulses */}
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

          {/* unkey edges (targets) */}
          {TARGETS.map((t, i) => (
            <g key={`t-${i}`}>
              <circle cx={t.x * 20 + 8} cy={t.y * 20 + 8} r="3" fill="var(--color-cyan)" opacity="0.85" />
              <circle cx={t.x * 20 + 8} cy={t.y * 20 + 8} r="6" fill="none" stroke="var(--color-cyan)" strokeOpacity="0.4" />
              <text x={t.x * 20 + 12} y={t.y * 20 + 4} className="font-mono fill-cyan" fontSize="6.5">{t.label}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-line bg-line lg:grid-cols-5">
        {[
          { city: "Amsterdam", country: "🇳🇱 NL", asn: "AS49981 OVH", count: 84321, color: "red" as const },
          { city: "Singapore", country: "🇸🇬 SG", asn: "AS14061 DigitalOcean", count: 68410, color: "red" as const },
          { city: "São Paulo", country: "🇧🇷 BR", asn: "AS28573 Claro", count: 47218, color: "red" as const },
          { city: "Frankfurt", country: "🇩🇪 DE", asn: "AS24940 Hetzner", count: 38942, color: "amber" as const },
          { city: "Mumbai", country: "🇮🇳 IN", asn: "AS9498 Bharti Airtel", count: 21084 },
        ].map((c) => (
          <div key={c.city} className="bg-surface px-4 py-3">
            <div className="flex items-center gap-1.5 text-[12px]">
              <span className={`size-1.5 rounded-full ${c.color === "red" ? "bg-red" : c.color === "amber" ? "bg-amber" : "bg-fg-muted"}`} />
              <span className="font-medium text-fg">{c.city}</span>
              <span className="ml-auto text-fg-muted">{c.country}</span>
            </div>
            <div className="mt-1 truncate font-mono text-[10px] text-fg-dim">{c.asn}</div>
            <div className={`mt-1 mono-num text-[15px] font-semibold ${c.color === "red" ? "text-red" : c.color === "amber" ? "text-amber" : "text-fg"}`}>{c.count.toLocaleString()}</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">attempts · 24h</div>
          </div>
        ))}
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
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">01</span>
        <span>Active campaigns</span>
        <span className="rule" />
        <span className="text-fg-dim">4 in flight</span>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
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
    "border-green/30 bg-green/[0.06] text-green";
  const ringCls = exp === "ACTIVELY ATTEMPTED" ? "border-red/30 [box-shadow:0_0_24px_rgba(248,113,113,0.10)]" : "border-line";
  return (
    <div className={`relative overflow-hidden rounded-xl border ${ringCls} bg-surface`}>
      {exp === "ACTIVELY ATTEMPTED" && (
        <span className="pointer-events-none absolute right-3 top-3 flex size-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
          <span className="relative inline-flex size-2.5 rounded-full bg-red" />
        </span>
      )}
      <div className="border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[14px] font-bold tracking-wider text-fg">{c.codename}</span>
          <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] font-medium uppercase tracking-wider ${expCls}`}>{exp.toLowerCase()}</span>
        </div>
        <div className="mt-0.5 text-[12px] text-fg-muted">{c.type}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>first seen <span className="text-fg-muted">{c.firstSeen}</span></span>
          <span>·</span>
          <span>observed across <span className="text-fg">{c.customers}</span> customers</span>
          <span>·</span>
          <span>{c.rate}</span>
        </div>
      </div>

      <div className="px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">TTPs · MITRE ATT&CK</div>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {c.ttps.map((t) => (
            <span key={t} className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">{t}</span>
          ))}
        </div>
      </div>

      <div className="border-t border-line px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Indicators of compromise</div>
        <div className="mt-1.5 grid grid-cols-1 gap-1.5 lg:grid-cols-3">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">ips · 4</div>
            <div className="mt-0.5 space-y-0.5">
              {c.iocs.ips.map((ip) => (
                <div key={ip} className="truncate font-mono text-[10px] text-fg">{ip}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">user-agents · 2</div>
            <div className="mt-0.5 space-y-0.5">
              {c.iocs.uas.map((u) => (
                <div key={u} className="truncate font-mono text-[10px] text-fg-muted">{u}</div>
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">file hashes · 3</div>
            <div className="mt-0.5 space-y-0.5">
              {c.iocs.hashes.map((h) => (
                <div key={h} className="truncate font-mono text-[10px] text-fg-muted">{h}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5">
        <div className="text-[11px] text-fg-muted">
          {c.mitigations > 0 ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span><span className="text-cyan">{c.mitigations}</span> gateway rules engaged</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-fg-dim" />
              <span>no mitigations applied</span>
            </span>
          )}
        </div>
        <Link to="/app/gateway" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">
          Block all IoCs →
        </Link>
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
  { ts: "10:42:18.421", ip: "147.182.231.4", flag: "🇺🇸", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (key=k_2pLwSm…)", outcome: "BLOCKED", attackingYou: true },
  { ts: "10:42:17.918", ip: "147.182.231.7", flag: "🇺🇸", workspace: "workspace_a8f2", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:16.488", ip: "203.0.113.42",  flag: "🇩🇪", workspace: "chronark", ttp: "T1110.001", payload: "auth-fail · single-key brute", outcome: "CHALLENGED", attackingYou: true },
  { ts: "10:42:15.012", ip: "172.105.88.12", flag: "🇯🇵", workspace: "workspace_d18e", ttp: "T1190",    payload: "GET /v1/keys/../etc/passwd", outcome: "BLOCKED" },
  { ts: "10:42:14.207", ip: "194.32.99.41",  flag: "🇷🇺", workspace: "workspace_44b2", ttp: "T1190",    payload: "GET /v1/keys.verify?id=1' OR 1=1", outcome: "BLOCKED" },
  { ts: "10:42:13.661", ip: "84.21.18.99",   flag: "🇬🇧", workspace: "workspace_8217", ttp: "T1078",    payload: "ua=empty · /v1/api.list", outcome: "CHALLENGED" },
  { ts: "10:42:12.420", ip: "147.182.231.9", flag: "🇺🇸", workspace: "workspace_61f7", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:11.774", ip: "104.27.182.4",  flag: "🇺🇸", workspace: "workspace_b0a9", ttp: "T1528",    payload: "oauth_callback · forged origin", outcome: "BLOCKED" },
  { ts: "10:42:10.118", ip: "13.107.42.14",  flag: "🇺🇸", workspace: "workspace_28e1", ttp: "T1078",    payload: "ua=bot-good · /v1/api.list", outcome: "ALLOWED" },
  { ts: "10:42:09.502", ip: "52.84.150.48",  flag: "🇺🇸", workspace: "workspace_72c3", ttp: "T1059.011", payload: "POST /v1/llm · prompt-injection", outcome: "BLOCKED" },
  { ts: "10:42:08.331", ip: "147.182.231.4", flag: "🇺🇸", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED", attackingYou: true },
  { ts: "10:42:07.812", ip: "203.0.113.91",  flag: "🇺🇸", workspace: "workspace_44a1", ttp: "T1606",    payload: "GET /v1/identity.list (token replay)", outcome: "BLOCKED" },
  { ts: "10:42:06.245", ip: "162.159.130.11", flag: "🇺🇸", workspace: "workspace_38b4", ttp: "T1552.001", payload: "GET /.env-leak", outcome: "BLOCKED" },
  { ts: "10:42:05.103", ip: "203.0.113.42",  flag: "🇩🇪", workspace: "chronark", ttp: "T1110.001", payload: "auth-fail · 12 IPs · single key", outcome: "CHALLENGED", attackingYou: true },
  { ts: "10:42:04.422", ip: "8.8.4.4",       flag: "🇺🇸", workspace: "workspace_1284", ttp: "T1190",    payload: "x-forwarded-for=10.* · spoof", outcome: "BLOCKED" },
  { ts: "10:42:03.998", ip: "151.101.193.7", flag: "🇺🇸", workspace: "workspace_91a2", ttp: "T1567",    payload: "POST /v1/upload · DLP signature", outcome: "BLOCKED" },
  { ts: "10:42:02.811", ip: "104.21.55.41",  flag: "🇺🇸", workspace: "workspace_aa11", ttp: "T1132",    payload: "encoded payload · base64×3", outcome: "BLOCKED" },
  { ts: "10:42:01.227", ip: "147.182.231.5", flag: "🇺🇸", workspace: "workspace_61f7", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED" },
  { ts: "10:42:00.412", ip: "172.105.88.12", flag: "🇯🇵", workspace: "workspace_d18e", ttp: "T1190",    payload: "path · /v1/keys/..", outcome: "BLOCKED" },
  { ts: "10:41:59.804", ip: "194.32.99.41",  flag: "🇷🇺", workspace: "workspace_44b2", ttp: "T1190",    payload: "sqli · UNION SELECT", outcome: "BLOCKED" },
  { ts: "10:41:59.119", ip: "13.225.142.3",  flag: "🇺🇸", workspace: "workspace_72c3", ttp: "T1059.011", payload: "POST /v1/llm · jailbreak attempt", outcome: "ALLOWED" },
  { ts: "10:41:58.214", ip: "147.182.231.4", flag: "🇺🇸", workspace: "chronark", ttp: "T1110.003", payload: "POST /v1/keys.verify (burst)", outcome: "BLOCKED", attackingYou: true },
];

function AttackFeed() {
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">02</span>
        <span>Attack feed</span>
        <span className="rule" />
        <span className="text-fg-dim">platform-wide</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="font-mono text-xs"><strong className="font-medium text-fg">live attacks</strong> · all customers · 412k attempts/24h · 94% blocked</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: severity ≥ medium</span>
        </div>
        <div className="grid grid-cols-[100px_140px_42px_140px_84px_1fr_92px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>time</span>
          <span>source</span>
          <span>geo</span>
          <span>workspace</span>
          <span>ttp</span>
          <span>payload</span>
          <span className="text-right">outcome</span>
        </div>
        <div className="max-h-[480px] overflow-y-auto">
          {ATTACKS.map((r, i) => <AttackRowView key={i} r={r} />)}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
          <span>showing 22 of <strong className="text-fg">412,318</strong> events · last 24h</span>
          <span className="font-mono text-[11px]">tail follow ON · pause</span>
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
    <div className={`grid grid-cols-[100px_140px_42px_140px_84px_1fr_92px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${r.attackingYou ? "ring-1 ring-inset ring-red/20 bg-red/[0.02]" : ""}`}>
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className="truncate text-fg">{r.ip}</span>
      <span className="text-fg-dim">{r.flag}</span>
      <span className={`truncate ${isYou ? "text-cyan font-semibold" : "text-fg-muted"}`}>{r.workspace}</span>
      <span className="text-purple">{r.ttp}</span>
      <span className="truncate text-fg-muted">
        {r.payload}
        {r.attackingYou && (
          <span className="ml-2 rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">attacking you</span>
        )}
      </span>
      <span className={`flex items-center justify-end gap-1 ${outCls}`}>
        <span className={`size-1 rounded-full ${outDot}`} />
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

// Each tactic: 7 techniques. Hand-tuned with intensities.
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">MITRE ATT&amp;CK matrix</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 tactics × 84 techniques · intensity by observed-against-platform · cyan ring = observed against you</div>
        </div>
        <div className="flex gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><span className="mr-1.5 inline-block size-2 rounded bg-red" />high</span>
          <span><span className="mr-1.5 inline-block size-2 rounded bg-amber" />med</span>
          <span><span className="mr-1.5 inline-block size-2 rounded bg-fg-muted/60" />low</span>
          <span><span className="mr-1.5 inline-block size-2 rounded ring-1 ring-cyan" />against you</span>
        </div>
      </div>

      <div className="overflow-x-auto px-3 py-3">
        <div className="grid min-w-[920px] grid-cols-12 gap-1.5">
          {matrix.map((tac) => (
            <div key={tac.code} className="flex flex-col gap-1">
              <div className="border-b border-line pb-1">
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{tac.code}</div>
                <div className="truncate text-[10px] font-medium text-fg">{tac.name}</div>
              </div>
              {tac.techs.map((t, i) => {
                const cls =
                  t.intensity === 4 ? "bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.4)]" :
                  t.intensity === 3 ? "bg-red/60" :
                  t.intensity === 2 ? "bg-amber/60" :
                  t.intensity === 1 ? "bg-fg-muted/40" :
                  "bg-surface-2";
                return (
                  <div
                    key={i}
                    className={`group/cell relative flex items-center justify-between rounded-sm border px-1.5 py-1.5 ${cls} ${t.you ? "ring-1 ring-cyan border-cyan/40" : "border-line"}`}
                  >
                    <span className={`font-mono text-[8px] ${t.intensity >= 3 ? "text-fg" : "text-fg-muted"}`}>{t.id.slice(0, 6)}</span>
                    {t.you && (
                      <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.6)]" />
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-line bg-surface-2 px-5 py-2.5 font-mono text-[10.5px] text-fg-muted">
        <span className="text-fg">T1110.003</span> — Credential Stuffing — observed <span className="text-cyan">412×</span> against you · <span className="text-fg">T1190</span> — Exploit Public-Facing App — <span className="text-cyan">87×</span> · <span className="text-fg">T1552.001</span> — Creds in Files — <span className="text-cyan">23×</span>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">CVE tracker</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Dependencies in your workspace · 1 critical · 3 high · 4 medium</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Export SBOM</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Run scan now</button>
        </div>
      </div>
      <div className="grid grid-cols-[180px_70px_160px_84px_70px_72px_140px_80px_90px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>cve id</span>
        <span>severity</span>
        <span>package</span>
        <span>range</span>
        <span className="text-right">in deps</span>
        <span>fix</span>
        <span>disclosed</span>
        <span>exploit</span>
        <span className="text-right">action</span>
      </div>
      {CVES.map((c) => {
        const sevTone =
          c.sev === "Critical" ? "red" :
          c.sev === "High" ? "amber" :
          c.sev === "Medium" ? "fg" : "fg-muted";
        return (
          <div key={c.id} className="grid grid-cols-[180px_70px_160px_84px_70px_72px_140px_80px_90px] items-center gap-3 border-t border-line px-5 py-2 text-xs hover:bg-surface-2">
            <span className="truncate font-mono text-[11px] text-fg">{c.id}</span>
            <span className={`font-mono text-[10px] uppercase tracking-wider text-${sevTone}`}>{c.sev}</span>
            <span className="truncate font-mono text-[11px] text-fg-muted">{c.pkg}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{c.range}</span>
            <span className={`mono-num text-right text-[11px] ${c.affected ? "text-fg" : "text-fg-dim"}`}>{c.used}</span>
            <span className="font-mono text-[10px] text-green">{c.fix}</span>
            <span className="font-mono text-[10px] text-fg-dim mono-num">{c.disclosed}</span>
            <span className="flex items-center gap-1 font-mono text-[10px]">
              {c.exploitWild ? (
                <span className="inline-flex items-center gap-1 rounded border border-red/40 bg-red/[0.06] px-1.5 py-px text-red">
                  <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0c1 5 4 4 4 8a4 4 0 1 1-8 0c0-2 1-3 1-5C8 5 8 3 8 0Z" /></svg>
                  in wild
                </span>
              ) : (
                <span className="text-fg-dim">—</span>
              )}
            </span>
            <span className="flex justify-end gap-1">
              {c.affected ? (
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">Open PR</button>
              ) : (
                <span className="font-mono text-[10px] text-fg-dim">accepted</span>
              )}
            </span>
          </div>
        );
      })}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        Patched in last 30d: <strong className="text-fg">14</strong> · auto-merge enabled for non-major bumps · <a href="#" className="text-fg-muted hover:text-fg">policy →</a>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Threat intel sources</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Continuously ingesting IoCs from 8 feeds · de-duped and scored</div>
        </div>
        <div className="font-mono text-[11px] text-fg-muted">
          <strong className="mono-num text-fg">29.4k</strong> IoCs ingested · <strong className="mono-num text-cyan">last hour</strong>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {sources.map((s) => (
          <div key={s.name} className="bg-surface px-4 py-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-fg">{s.name}</span>
              {s.status === "live" ? (
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
                  <span className="relative inline-flex size-2 rounded-full bg-cyan" />
                </span>
              ) : (
                <span className="size-2 rounded-full bg-green" />
              )}
            </div>
            <div className="mt-0.5 text-[10.5px] leading-snug text-fg-muted">{s.desc}</div>
            <div className="mt-2 flex items-baseline gap-2 font-mono text-[10px] text-fg-dim">
              <span>last sync</span>
              <span className="text-fg-muted">{s.lastSync}</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="mono-num text-[15px] font-semibold text-fg">{s.count}</span>
              <span className="font-mono text-[10px] text-fg-dim">iocs · 24h</span>
            </div>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Honeypot results</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Internal Unkey decoys · scrapers and crawlers attempt to attack them · we learn</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          <strong className="mono-num text-fg">45,068</strong> attempts captured · 24h · <strong className="text-cyan mono-num">6</strong> novel TTPs this week
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {pots.map((p) => (
          <div key={p.region} className="bg-surface px-4 py-4">
            <div className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded border border-amber/30 bg-amber/[0.06] text-amber">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-1 4v5a1 1 0 1 0 2 0V4a1 1 0 1 0-2 0Z" /></svg>
              </span>
              <span className="font-mono text-[12px] font-medium text-fg">honey/{p.region}</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[20px] font-semibold text-fg">{p.attempts.toLocaleString()}</span>
              <span className="font-mono text-[10px] text-fg-dim">attempts · 24h</span>
            </div>
            <div className="mt-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim">top patterns</div>
            <ul className="mt-1 space-y-0.5 text-[10.5px] text-fg-muted">
              {p.patterns.map((s) => <li key={s} className="truncate font-mono">· {s}</li>)}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-2 text-[10.5px]">
              <span className="text-fg-muted">novel TTPs this week</span>
              <span className={`mono-num font-semibold ${p.novel > 0 ? "text-cyan" : "text-fg-muted"}`}>{p.novel}</span>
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
  // Generate forecast points · 14 historical, 7 forecast
  const past = [42, 44, 41, 47, 52, 48, 51, 55, 53, 58, 62, 60, 64, 67];
  const fut = [72, 78, 84, 92, 88, 84, 80];
  const all = [...past, ...fut];
  const max = Math.max(...all) * 1.2;
  const min = Math.min(...all) * 0.6;
  const span = max - min;
  const W = 720;
  const H = 140;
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
    { title: "Add IP-rate limit on /v1/keys.verify", why: "FORTRESS-7 expected to surge ~2.3× this Tue", icon: "shield" },
    { title: "Pre-warm gateway-fra1 capacity", why: "predicted 62k peak attempts · 1.4× current", icon: "scaler" },
    { title: "Rotate keys disclosed in past 30d", why: "OAuth rotation deadline Wed · forces reverification", icon: "key" },
    { title: "Enable challenge for empty UA", why: "VOLT-AGENT pivoting to header omission", icon: "bot" },
  ];

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            <span className="grid size-5 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a2 2 0 0 1 2 2v1a6 6 0 0 1 4 5.66V12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.66A6 6 0 0 1 6 3V2a2 2 0 0 1 2-2Z" /></svg>
            </span>
            Predictive risk · next 7 days
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Forecast attack volume against your workspace · annotated with calendar events</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          model · <span className="text-fg">unkey-threat-forecast-v3</span> · 87% accuracy on hold-out
        </span>
      </div>

      <div className="px-5 py-5">
        <svg viewBox={`0 0 ${W} ${H + 30}`} className="w-full">
          {/* gridlines */}
          {[0.25, 0.5, 0.75].map((p) => (
            <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 3" />
          ))}
          {/* divider between past and forecast */}
          <line x1={stepX * (past.length - 1)} y1="0" x2={stepX * (past.length - 1)} y2={H} stroke="var(--color-fg-dim)" strokeDasharray="3 4" />
          <text x={stepX * (past.length - 1) + 4} y={12} className="font-mono fill-fg-dim" fontSize="9">forecast →</text>

          {/* confidence band */}
          <path d={band} fill="var(--color-cyan)" opacity="0.12" />

          {/* historical line */}
          <path d={linePast} fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
          {/* forecast dashed line */}
          <path d={lineFut} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* event markers */}
          {events.map((e, i) => (
            <g key={i}>
              <line x1={e.x} y1="0" x2={e.x} y2={H} stroke="var(--color-amber)" strokeOpacity="0.5" strokeDasharray="2 2" />
              <circle cx={e.x} cy={H + 14} r="3" fill="var(--color-amber)" />
              <text x={e.x + 6} y={H + 18} className="font-mono fill-amber" fontSize="9">{e.label}</text>
            </g>
          ))}

          {/* y-axis label */}
          <text x="0" y={10} className="font-mono fill-fg-dim" fontSize="9">attacks/h (k)</text>
        </svg>

        <div className="mt-4 grid grid-cols-1 gap-2 lg:grid-cols-4">
          {advice.map((a) => (
            <div key={a.title} className="rounded-lg border border-line bg-surface-2 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded border border-cyan/30 bg-cyan/[0.06] text-cyan">
                  <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" /></svg>
                </span>
                <span className="text-[12px] font-medium text-fg">{a.title}</span>
              </div>
              <div className="mt-1.5 text-[10.5px] leading-snug text-fg-muted">{a.why}</div>
              <button className="mt-2 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">apply →</button>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Threat hunting playground</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Saved queries · run against /app/logs · click to execute</div>
        </div>
        <Link to="/app/logs" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">
          Open logs explorer →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {queries.map((q) => (
          <div key={q.name} className="bg-surface px-4 py-4">
            <div className="flex items-center gap-2">
              <span className="grid size-5 place-items-center rounded border border-cyan/30 bg-cyan/[0.06] text-cyan">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06l-3.04-3.04Z" /></svg>
              </span>
              <span className="text-[12px] font-medium text-fg">{q.name}</span>
              <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">{q.hits} hits</span>
            </div>
            <pre className="mt-2.5 overflow-x-auto rounded-md border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10.5px] leading-relaxed text-fg-muted">{q.query}</pre>
            <div className="mt-2.5 flex items-center justify-between text-[10.5px] text-fg-dim">
              <span>last run · {q.lastRun}</span>
              <button className="rounded border border-fg bg-fg px-2 py-0.5 font-mono text-[10px] font-semibold text-canvas hover:bg-fg/90">run →</button>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        New query? <a href="#" className="text-fg-muted hover:text-fg">Open editor →</a>
        <span className="mx-2 text-fg-dim">·</span>
        Share with team · save to library · schedule recurring run
      </div>
    </section>
  );
}
