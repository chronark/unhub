import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/environments")({
  component: EnvironmentsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function EnvironmentsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <EnvironmentCards />
      <PromotionFlow />
      <RecentPromotions />
      <PoliciesGrid />
      <CustomEnvs />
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
          <span className="text-fg">Environments</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Environments</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">3</strong> protected envs ·{" "}
          <strong className="text-fg">47</strong> preview envs active ·{" "}
          <strong className="text-amber">14</strong> stale
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Promotion log</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New environment</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total envs", v: "50", delta: "3 protected · 47 preview", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Production", v: "healthy", color: "green" as const, delta: "5 / 5 regions · 2,184 req/s", spark: "M0,16 L20,16 L40,15 L60,15 L80,15" },
    { lbl: "Staging", v: "healthy", color: "green" as const, delta: "v2.0.132-rc1 · soaking 4m", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Active previews", v: "47", color: "cyan" as const, delta: "↑ 6 this week", up: true, spark: "M0,18 L20,16 L40,15 L60,12 L80,9" },
    { lbl: "Stale previews", v: "14", color: "amber" as const, delta: "≥30d · auto-clean queued", spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Cost MTD", v: "$1,847", delta: "prod $1,412 · prev $312", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[22px] font-semibold leading-none tracking-tighter ${
              x.color === "green" ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg"
            }`}
          >
            {x.v}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-16" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "green" ? "var(--color-green)"
                  : x.color === "amber" ? "var(--color-amber)"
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
   ENVIRONMENT CARDS
   ========================================================================= */

type EnvCard = {
  id: "production" | "staging" | "canary";
  badgeText: string;
  badgeTone: "green" | "amber" | "purple";
  version: string;
  versionDim?: boolean;
  deployedAt: string;
  deployer: keyof typeof AV;
  rps: string;
  p99: string;
  errPct: string;
  errTone: "green" | "amber" | "red";
  instances: string;
  regions: { code: string; ok: "ok" | "amber" | "red" }[];
  promotionRule: string;
  autoPromote: "enabled" | "disabled";
  protections: string[];
  secrets: number;
  envVars: number;
  primary: string;
  primaryTone?: "fg" | "cyan" | "amber";
  ringTone?: "green" | "cyan" | "amber" | "purple";
  pulseReady?: boolean;
};

const ENVS: EnvCard[] = [
  {
    id: "production",
    badgeText: "PRODUCTION",
    badgeTone: "green",
    version: "v2.0.131",
    deployedAt: "promoted 4h 12m ago",
    deployer: "chronark",
    rps: "2,184",
    p99: "42ms",
    errPct: "0.012%",
    errTone: "green",
    instances: "24",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "ok" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "ok" },
    ],
    promotionRule: "manual approval · 2 reviewers · runs in deploy window",
    autoPromote: "disabled",
    protections: ["Required reviewers: 2", "Locked during freeze window", "Requires status checks"],
    secrets: 47,
    envVars: 84,
    primary: "Open in deploys",
    primaryTone: "fg",
    ringTone: "green",
  },
  {
    id: "staging",
    badgeText: "STAGING",
    badgeTone: "amber",
    version: "v2.0.132-rc1",
    versionDim: true,
    deployedAt: "deployed 4m 32s ago · soaking",
    deployer: "ga",
    rps: "184",
    p99: "38ms",
    errPct: "0.000%",
    errTone: "green",
    instances: "6",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "ok" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "amber" },
    ],
    promotionRule: "auto-promote staging → canary after 5min soak + 0 errors",
    autoPromote: "enabled",
    protections: ["Auto-promote on green soak", "Synthetic must pass"],
    secrets: 47,
    envVars: 82,
    primary: "Promote → canary",
    primaryTone: "cyan",
    ringTone: "cyan",
    pulseReady: true,
  },
  {
    id: "canary",
    badgeText: "CANARY",
    badgeTone: "purple",
    version: "v2.0.131",
    deployedAt: "promoted 4h 06m ago · 10% slice",
    deployer: "perkinsjr",
    rps: "242",
    p99: "44ms",
    errPct: "0.018%",
    errTone: "amber",
    instances: "4",
    regions: [
      { code: "iad1", ok: "ok" },
      { code: "lhr1", ok: "ok" },
      { code: "bom1", ok: "amber" },
      { code: "gru1", ok: "ok" },
      { code: "sin1", ok: "ok" },
    ],
    promotionRule: "auto-promote canary 10% → 50% after 30min · zero error budget",
    autoPromote: "enabled",
    protections: ["On-call approval >10%", "Block during incident"],
    secrets: 47,
    envVars: 84,
    primary: "Rollback",
    primaryTone: "amber",
    ringTone: "purple",
  },
];

function EnvironmentCards() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
      {ENVS.map((e) => (
        <EnvironmentCardEl key={e.id} e={e} />
      ))}
    </section>
  );
}

function badgeCls(tone: "green" | "amber" | "purple") {
  if (tone === "green") return "border-green/30 bg-green/[0.08] text-green";
  if (tone === "amber") return "border-amber/30 bg-amber/[0.08] text-amber";
  return "border-purple/30 bg-purple/[0.08] text-purple";
}

function ringCls(tone?: "green" | "cyan" | "amber" | "purple") {
  if (tone === "cyan") return "ring-1 ring-cyan/25";
  if (tone === "amber") return "ring-1 ring-amber/25";
  if (tone === "purple") return "ring-1 ring-purple/25";
  if (tone === "green") return "ring-1 ring-green/15";
  return "";
}

function EnvironmentCardEl({ e }: { e: EnvCard }) {
  const errCls = e.errTone === "green" ? "text-green" : e.errTone === "amber" ? "text-amber" : "text-red";
  const primaryCls =
    e.primaryTone === "cyan" ? "border-cyan bg-cyan/[0.1] text-cyan hover:bg-cyan/15"
      : e.primaryTone === "amber" ? "border-amber/40 bg-amber/[0.08] text-amber hover:bg-amber/15"
      : "border-fg bg-fg text-canvas hover:bg-fg/90";
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface ${ringCls(e.ringTone)}`}>
      {e.pulseReady && (
        <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.08] px-2 py-0.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-cyan">ready to promote</span>
        </div>
      )}
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4">
        <div className="flex items-center gap-2">
          <span className={`rounded border px-2 py-px font-mono text-[10px] font-semibold uppercase tracking-wider ${badgeCls(e.badgeTone)}`}>
            {e.badgeText}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{e.id}</span>
        </div>
        <div>
          <div className={`font-mono text-[26px] font-semibold tracking-tighter ${e.versionDim ? "text-fg-muted" : "text-fg"}`}>{e.version}</div>
          <div className="mt-1 flex items-center gap-1.5 text-[11px] text-fg-muted">
            <img src={AV[e.deployer]} alt="" className="size-4 rounded-full border border-white/10" />
            <span className="font-mono text-fg-muted">{e.deployer}</span>
            <span className="text-fg-dim">·</span>
            <span>{e.deployedAt}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-px bg-line">
        <KpiCell label="req/s" value={e.rps} />
        <KpiCell label="p99" value={e.p99} />
        <KpiCell label="errors" value={e.errPct} valueCls={errCls} />
        <KpiCell label="instances" value={e.instances} />
      </div>

      <div className="border-t border-line px-5 py-3.5">
        <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">regions</div>
        <div className="flex flex-wrap gap-1.5">
          {e.regions.map((r) => (
            <span key={r.code} className="inline-flex items-center gap-1.5 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted">
              <span className={`size-1.5 rounded-full ${r.ok === "ok" ? "bg-green" : r.ok === "amber" ? "bg-amber" : "bg-red"}`} />
              {r.code}
            </span>
          ))}
        </div>
      </div>

      <div className="border-t border-line px-5 py-3.5">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-dim">promotion rule</div>
        <div className="text-[11.5px] text-fg-muted">{e.promotionRule}</div>
        <div className="mt-2.5 flex items-center justify-between rounded border border-line bg-surface-2/60 px-2.5 py-1.5">
          <span className="font-mono text-[10px] text-fg-muted">auto-promote</span>
          <span className={`inline-flex items-center gap-2 ${e.autoPromote === "enabled" ? "text-green" : "text-fg-muted"}`}>
            <span className={`relative inline-block h-3 w-6 rounded-full ${e.autoPromote === "enabled" ? "bg-green/60" : "bg-line-strong"}`}>
              <span className={`absolute top-[1px] size-2.5 rounded-full bg-fg transition-all ${e.autoPromote === "enabled" ? "left-[13px]" : "left-[1px]"}`} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider">{e.autoPromote}</span>
          </span>
        </div>
      </div>

      <div className="border-t border-line px-5 py-3.5">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">protections</div>
        <div className="flex flex-wrap gap-1.5">
          {e.protections.map((p) => (
            <span key={p} className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">{p}</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-t border-line bg-line">
        <Link to="/app/secrets" className="bg-surface px-5 py-3 hover:bg-surface-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">linked secrets</div>
          <div className="mt-0.5 mono-num text-[15px] font-semibold text-fg">{e.secrets}</div>
        </Link>
        <Link to="/app/settings/env-vars" className="bg-surface px-5 py-3 hover:bg-surface-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">env vars</div>
          <div className="mt-0.5 mono-num text-[15px] font-semibold text-fg">{e.envVars}</div>
        </Link>
      </div>

      <div className="mt-auto flex items-center gap-2 border-t border-line bg-surface-2/40 px-4 py-3">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">↶ Rollback</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">🔒 Lock</button>
        <Link to="/app/deploys" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">↗ Open</Link>
        <button className={`ml-auto rounded-md border px-3 py-1.5 text-[11px] font-semibold ${primaryCls}`}>{e.primary}</button>
      </div>
    </div>
  );
}

function KpiCell({ label, value, valueCls = "text-fg" }: { label: string; value: string; valueCls?: string }) {
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-0.5 text-[15px] font-semibold ${valueCls}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   PROMOTION FLOW
   ========================================================================= */

function PromotionFlow() {
  const stages = [
    { id: "develop", label: "develop", x: 60 },
    { id: "staging", label: "staging", x: 260 },
    { id: "canary10", label: "canary 10%", x: 500 },
    { id: "canary50", label: "canary 50%", x: 740 },
    { id: "production", label: "production", x: 980 },
  ];
  const W = 1100;
  const H = 200;
  const Y = 110;
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Promotion flow</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">v2.0.132-rc1 · soaking at staging · ready to promote to canary</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Configure</button>
          <button className="rounded-md border border-cyan bg-cyan/[0.1] px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/15">Promote now →</button>
        </div>
      </div>

      <div className="relative overflow-x-auto bg-surface-2/30">
        <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
        <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full" style={{ minWidth: 900 }}>
          <defs>
            <marker id="env-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
            </marker>
            <marker id="env-arrow-cyan" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
            </marker>
            <filter id="env-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* edges */}
          {stages.slice(0, -1).map((s, i) => {
            const next = stages[i + 1];
            const ax = s.x + 80;
            const bx = next.x - 80;
            const isActive = i === 1; // staging → canary
            return (
              <g key={s.id}>
                <line
                  x1={ax}
                  y1={Y}
                  x2={bx}
                  y2={Y}
                  stroke={isActive ? "var(--color-cyan)" : "var(--color-line-strong)"}
                  strokeWidth={isActive ? 2 : 1.4}
                  strokeDasharray={isActive ? "5 4" : undefined}
                  markerEnd={isActive ? "url(#env-arrow-cyan)" : "url(#env-arrow)"}
                />
                {isActive && (
                  <g>
                    <circle cx={(ax + bx) / 2} cy={Y} r={6} fill="var(--color-cyan)" filter="url(#env-glow)">
                      <animate attributeName="r" values="6;9;6" dur="1.6s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="1;0.4;1" dur="1.6s" repeatCount="indefinite" />
                    </circle>
                    <rect x={(ax + bx) / 2 - 50} y={Y - 38} width={100} height={20} rx={3} fill="var(--color-cyan)" opacity={0.12} stroke="var(--color-cyan)" strokeWidth="1" />
                    <text x={(ax + bx) / 2} y={Y - 24} textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono uppercase tracking-wider">
                      ready to promote
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* nodes */}
          {stages.map((s, i) => {
            const isCurrent = i === 1; // staging
            const isProd = i === stages.length - 1;
            const isCanary = i === 2 || i === 3;
            const fill =
              isCurrent ? "color-mix(in srgb, var(--color-cyan) 12%, var(--color-surface))"
                : isProd ? "color-mix(in srgb, var(--color-green) 10%, var(--color-surface))"
                : isCanary ? "color-mix(in srgb, var(--color-purple) 8%, var(--color-surface))"
                : "var(--color-surface)";
            const stroke =
              isCurrent ? "var(--color-cyan)"
                : isProd ? "var(--color-green)"
                : isCanary ? "var(--color-purple)"
                : "var(--color-line-strong)";
            const labelColor =
              isCurrent ? "var(--color-cyan)"
                : isProd ? "var(--color-green)"
                : isCanary ? "var(--color-purple)"
                : "var(--color-fg)";
            return (
              <g key={s.id}>
                <rect x={s.x - 80} y={Y - 26} width={160} height={52} rx={26} fill={fill} stroke={stroke} strokeWidth={isCurrent ? 1.8 : 1.2} filter={isCurrent ? "url(#env-glow)" : undefined} />
                <text x={s.x} y={Y - 4} textAnchor="middle" fontSize="13" fill={labelColor} fontWeight="600" className="font-mono">
                  {s.label}
                </text>
                <text x={s.x} y={Y + 12} textAnchor="middle" fontSize="9" fill="var(--color-fg-muted)" className="font-mono">
                  {isCurrent ? "v2.0.132-rc1 · soaking 4m" : isProd ? "v2.0.131" : isCanary ? "v2.0.131" : "main · 8c1f2"}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line sm:grid-cols-3">
        {[
          { label: "median promote latency", value: "5m 42s", sub: "p99 14m" },
          { label: "today's promotions", value: "12", sub: "1 rolled back" },
          { label: "soak success rate", value: "98.4%", sub: "last 30 days" },
        ].map((s) => (
          <div key={s.label} className="bg-surface px-5 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{s.label}</div>
            <div className="mt-0.5 mono-num text-[18px] font-semibold tracking-tight">{s.value}</div>
            <div className="font-mono text-[10px] text-fg-muted">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT PROMOTIONS
   ========================================================================= */

type Promotion = {
  ts: string;
  from: string;
  to: string;
  toneFrom: "muted" | "amber" | "purple" | "green";
  toneTo: "muted" | "amber" | "purple" | "green";
  version: string;
  who: keyof typeof AV;
  soak: string;
  regions: string;
  status: "succeeded" | "rolled-back" | "aborted";
  reason: string;
};

const PROMOTIONS: Promotion[] = [
  { ts: "12s ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.132-rc1", who: "ga", soak: "—", regions: "5/5", status: "succeeded", reason: "auto · merge to main" },
  { ts: "4h 06m ago", from: "canary 10%", to: "canary 50%", toneFrom: "purple", toneTo: "purple", version: "v2.0.131", who: "perkinsjr", soak: "32m 04s", regions: "5/5", status: "succeeded", reason: "auto · soak passed" },
  { ts: "4h 12m ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.131", who: "ga", soak: "8m 12s", regions: "5/5", status: "succeeded", reason: "auto · soak passed" },
  { ts: "4h 38m ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.131", who: "ga", soak: "—", regions: "5/5", status: "succeeded", reason: "auto · merge #5798" },
  { ts: "yesterday", from: "canary 50%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.130", who: "chronark", soak: "1h 12m", regions: "5/5", status: "succeeded", reason: "manual · approved by perkinsjr" },
  { ts: "yesterday", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.130-rc4", who: "ga", soak: "12m 18s", regions: "5/5", status: "succeeded", reason: "auto · soak passed" },
  { ts: "2d ago", from: "canary 10%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.129-hotfix", who: "ogzhan", soak: "—", regions: "5/5", status: "succeeded", reason: "manual · hotfix · CVE-2026-0142" },
  { ts: "2d ago", from: "canary 10%", to: "(rollback)", toneFrom: "purple", toneTo: "amber", version: "v2.0.129", who: "ga", soak: "4m 42s", regions: "2/5", status: "rolled-back", reason: "auto · err rate 1.4% > 0.1%" },
  { ts: "3d ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.129", who: "ga", soak: "5m 18s", regions: "5/5", status: "succeeded", reason: "auto · soak passed" },
  { ts: "3d ago", from: "develop", to: "staging", toneFrom: "muted", toneTo: "amber", version: "v2.0.129-rc2", who: "ga", soak: "—", regions: "5/5", status: "aborted", reason: "build failed · test step 4" },
  { ts: "4d ago", from: "canary 50%", to: "production", toneFrom: "purple", toneTo: "green", version: "v2.0.128", who: "chronark", soak: "1h 04m", regions: "5/5", status: "succeeded", reason: "manual · weekly cut" },
  { ts: "4d ago", from: "staging", to: "canary 10%", toneFrom: "amber", toneTo: "purple", version: "v2.0.128", who: "ga", soak: "5m 02s", regions: "5/5", status: "succeeded", reason: "auto · soak passed" },
];

const TONE_PILL: Record<"muted" | "amber" | "purple" | "green", string> = {
  muted: "border-line-strong bg-surface-2 text-fg-muted",
  amber: "border-amber/30 bg-amber/[0.06] text-amber",
  purple: "border-purple/30 bg-purple/[0.06] text-purple",
  green: "border-green/30 bg-green/[0.06] text-green",
};

function RecentPromotions() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent promotions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 of 412 · across all environments · last 7 days</div>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Filter</a>
          <a href="#" className="text-xs text-fg-muted hover:text-fg">View all →</a>
        </div>
      </div>
      <div className="grid grid-cols-[80px_180px_140px_110px_80px_70px_100px_1fr] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>when</span>
        <span>flow</span>
        <span>version</span>
        <span>who</span>
        <span className="text-right">soak</span>
        <span className="text-right">regions</span>
        <span>status</span>
        <span>reason</span>
      </div>
      {PROMOTIONS.map((p, i) => (
        <PromotionRow key={i} p={p} />
      ))}
    </section>
  );
}

function PromotionRow({ p }: { p: Promotion }) {
  const statusCls =
    p.status === "succeeded" ? "text-green"
      : p.status === "rolled-back" ? "text-amber"
      : "text-red";
  const dotCls =
    p.status === "succeeded" ? "bg-green"
      : p.status === "rolled-back" ? "bg-amber"
      : "bg-red";
  return (
    <div className="grid grid-cols-[80px_180px_140px_110px_80px_70px_100px_1fr] items-center gap-3 border-t border-line px-5 py-2.5 text-[11.5px] hover:bg-surface-2">
      <span className="font-mono text-[10px] text-fg-dim">{p.ts}</span>
      <span className="flex items-center gap-1.5 truncate">
        <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${TONE_PILL[p.toneFrom]}`}>{p.from}</span>
        <span className="text-fg-dim">→</span>
        <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${TONE_PILL[p.toneTo]}`}>{p.to}</span>
      </span>
      <span className="truncate font-mono text-[11px] text-fg">{p.version}</span>
      <span className="inline-flex items-center gap-1.5 truncate">
        <img src={AV[p.who]} alt="" className="size-4 rounded-full border border-white/10" />
        <span className="truncate text-fg-muted">{p.who}</span>
      </span>
      <span className="mono-num text-right text-[11px] text-fg-dim">{p.soak}</span>
      <span className="text-right font-mono text-[11px] text-fg-muted">{p.regions}</span>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {p.status}
      </span>
      <span className="truncate text-[11px] text-fg-muted">{p.reason}</span>
    </div>
  );
}

/* =========================================================================
   POLICIES GRID
   ========================================================================= */

type Policy = {
  title: string;
  rule: string;
  state: "active" | "triggered";
};

const POLICIES: Policy[] = [
  { title: "Friday deploy freeze", rule: "No deploys after 18:00 UTC Friday → Monday 09:00 UTC. Exemption requires VP approval.", state: "active" },
  { title: "Synthetic green required", rule: "Require synthetic check green for 5min before promote to canary or production.", state: "active" },
  { title: "On-call approval >10%", rule: "Require explicit approval from on-call engineer before exceeding canary 10%.", state: "active" },
  { title: "Block prod deploy during incident", rule: "Block any deploy to production while a SEV-1 or SEV-2 incident is open.", state: "triggered" },
];

function PoliciesGrid() {
  return (
    <section className="mb-4">
      <div className="mb-2.5 flex items-end justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Environment policies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 active · enforced by promotion controller</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Edit policies →</a>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {POLICIES.map((p) => (
          <div
            key={p.title}
            className={`rounded-xl border bg-surface px-4 py-3.5 ${
              p.state === "triggered" ? "border-red/35 ring-1 ring-red/20" : "border-line"
            }`}
          >
            <div className="mb-1.5 flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${p.state === "triggered" ? "bg-red" : "bg-green"}`} />
              <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${p.state === "triggered" ? "text-red" : "text-green"}`}>
                {p.state === "triggered" ? "active · triggered" : "active"}
              </span>
            </div>
            <div className="text-[12.5px] font-medium text-fg">{p.title}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-fg-muted">{p.rule}</p>
            {p.state === "triggered" && (
              <div className="mt-2.5 rounded border border-red/30 bg-red/[0.05] px-2 py-1 font-mono text-[10px] text-red">
                blocking auto-promote · SEV-2 INC-2026-0408 open
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CUSTOM ENVS
   ========================================================================= */

type Custom = { name: string; tone: "cyan" | "amber" | "purple" | "muted"; desc: string; ver: string; rps: string };

const CUSTOMS: Custom[] = [
  { name: "preview-base", tone: "muted", desc: "Baseline preview env · branched from main hourly", ver: "main · 4f12c", rps: "8" },
  { name: "demo", tone: "cyan", desc: "Sales demos · seeded data · resets at 00:00 UTC", ver: "v2.0.131", rps: "32" },
  { name: "sandbox", tone: "purple", desc: "Customer sandbox · per-tenant isolation", ver: "v2.0.131", rps: "412" },
  { name: "e2e-runner", tone: "amber", desc: "Always-live · runs e2e suite every 5min", ver: "main · 4f12c", rps: "—" },
];

function CUSTOM_TONE(t: Custom["tone"]) {
  if (t === "cyan") return "border-cyan/30 bg-cyan/[0.04] text-cyan";
  if (t === "amber") return "border-amber/30 bg-amber/[0.04] text-amber";
  if (t === "purple") return "border-purple/30 bg-purple/[0.04] text-purple";
  return "border-line bg-surface-2/40 text-fg-muted";
}

function CustomEnvs() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Custom environments</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 named envs outside the standard promote flow</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Add custom</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {CUSTOMS.map((c) => (
          <div key={c.name} className="bg-surface px-5 py-4">
            <div className={`inline-flex items-center gap-1.5 rounded border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${CUSTOM_TONE(c.tone)}`}>
              <span className={`size-1 rounded-full ${c.tone === "cyan" ? "bg-cyan" : c.tone === "amber" ? "bg-amber" : c.tone === "purple" ? "bg-purple" : "bg-fg-muted"}`} />
              {c.name}
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-fg-muted">{c.desc}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px] text-fg-dim">
              <div>
                <div>version</div>
                <div className="mono-num text-fg">{c.ver}</div>
              </div>
              <div>
                <div>req/s</div>
                <div className="mono-num text-fg">{c.rps}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Link to="/app/deploys" className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">Open</Link>
              <a href="#" className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">Configure</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
