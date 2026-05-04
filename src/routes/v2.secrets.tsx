import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/secrets")({
  component: SecretsPage,
});

function SecretsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Inventory />
      <Detail />
      <Governance />
    </div>
  );
}

/* ---------------- Header ---------------- */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <nav className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Secrets vault</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">
            Secrets vault
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Encrypted credentials, certificates, and dynamic engines for the workspace. Vault is unsealed and accepting reads.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Snapshot
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Rotate batch
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New secret
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------------- Hero: seal status as the lead ---------------- */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="border-b border-line p-8 lg:border-b-0 lg:border-r">
          <Eyebrow>Seal status</Eyebrow>
          <div className="mt-4 flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/50" />
              <span className="relative inline-flex size-3 rounded-full bg-green" />
            </span>
            <span className="text-[32px] font-semibold leading-none tracking-tighter">Unsealed</span>
          </div>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Auto-unsealed via Shamir <span className="mono-num text-fg">3 of 5</span> shards.
            Last unseal <span className="text-fg">12h ago</span> by <span className="text-fg">ops-bot</span>.
            Next reseal in <span className="mono-num text-fg">23h 12m</span>.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-canvas px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
              Unseal log
            </button>
            <button className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-1.5 text-[12px] text-red hover:bg-red/10">
              Seal now
            </button>
          </div>
        </div>

        <HeroStat
          label="Secrets stored"
          value="84"
          sub="across 6 engines"
        />
        <HeroStat
          label="Expiring < 30d"
          value="12"
          sub="1 within 4 days"
          tone="amber"
          divider
        />
      </div>

      <div className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
        <MiniStat label="Reads / 24h" value="412k" trend="+8%" />
        <MiniStat label="Writes / 24h" value="1,284" sub="rotations + new" />
        <MiniStat label="Rotated 30d" value="47" trend="+23%" />
        <MiniStat label="Failed unseals" value="0" sub="no anomalies" tone="green" />
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  tone,
  divider,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "amber" | "red" | "green";
  divider?: boolean;
}) {
  const valueCls =
    tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className={`p-8 ${divider ? "border-t border-line lg:border-l lg:border-t-0" : ""}`}>
      <Eyebrow>{label}</Eyebrow>
      <div className={`mono-num mt-4 text-[32px] font-semibold leading-none tracking-tighter ${valueCls}`}>
        {value}
      </div>
      <div className="mt-3 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  sub,
  trend,
  tone,
}: {
  label: string;
  value: string;
  sub?: string;
  trend?: string;
  tone?: "green" | "amber" | "red";
}) {
  return (
    <div className="border-r border-line p-6 last:border-r-0 even:border-r-0 lg:[&:nth-child(even)]:border-r">
      <Eyebrow>{label}</Eyebrow>
      <div className="mono-num mt-3 text-[22px] font-semibold tracking-tighter text-fg">{value}</div>
      <div className={`mt-1 text-[12px] ${tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted"}`}>
        {trend ?? sub}
      </div>
    </div>
  );
}

/* ---------------- Inventory (filters + table) ---------------- */

function Inventory() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Inventory"
        title="/prod/integrations/"
        sub="14 secrets across KV, transit and dynamic engines"
      />

      <FilterBar />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <Tree />
        <SecretsTable />
      </div>
    </section>
  );
}

function FilterBar() {
  const tabs: Array<[string, string, boolean?]> = [
    ["All", "84", true],
    ["Active", "71"],
    ["Expiring", "12"],
    ["Expired", "3"],
    ["Leaked", "1"],
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line bg-surface p-1">
        {tabs.map(([l, n, a]) => (
          <a
            key={l}
            href="#"
            className={`inline-flex items-center gap-2 rounded px-3 py-1.5 text-[13px] ${
              a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>

      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-fg-dim"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search by path, type, tag
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-dim">/</kbd>
      </div>

      <a href="#" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
        Type
      </a>
      <a href="#" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
        Engine
      </a>
      <a href="#" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
        Tags · 12
      </a>
    </div>
  );
}

/* ---------------- Tree ---------------- */

type Node = {
  path: string;
  label: string;
  count?: number;
  open?: boolean;
  selected?: boolean;
  depth: number;
  warn?: boolean;
};

const TREE: Node[] = [
  { path: "/prod", label: "prod", count: 47, open: true, depth: 0 },
  { path: "/prod/db", label: "db", count: 12, open: true, depth: 1 },
  { path: "/prod/db/postgres", label: "postgres", count: 4, depth: 2 },
  { path: "/prod/db/clickhouse", label: "clickhouse", count: 3, depth: 2 },
  { path: "/prod/db/redis", label: "redis", count: 5, depth: 2 },
  { path: "/prod/aws", label: "aws", count: 8, open: true, depth: 1 },
  { path: "/prod/aws/iam-roles", label: "iam-roles", count: 6, depth: 2 },
  { path: "/prod/aws/kms", label: "kms", count: 2, depth: 2 },
  { path: "/prod/integrations", label: "integrations", count: 14, open: true, depth: 1, selected: true },
  { path: "/prod/integrations/stripe", label: "stripe", count: 4, depth: 2 },
  { path: "/prod/integrations/sentry", label: "sentry", count: 2, depth: 2 },
  { path: "/prod/integrations/openai", label: "openai", count: 1, depth: 2, warn: true },
  { path: "/prod/integrations/resend", label: "resend", count: 1, depth: 2 },
  { path: "/prod/integrations/sendgrid", label: "sendgrid", count: 1, depth: 2, warn: true },
  { path: "/prod/integrations/posthog", label: "posthog", count: 1, depth: 2 },
  { path: "/prod/jwt", label: "jwt", count: 4, depth: 1 },
  { path: "/prod/mtls", label: "mtls", count: 5, depth: 1, warn: true },
  { path: "/prod/vault", label: "vault", count: 4, depth: 1 },
  { path: "/staging", label: "staging", count: 21, open: true, depth: 0 },
  { path: "/staging/db", label: "db", count: 6, depth: 1 },
  { path: "/staging/integrations", label: "integrations", count: 9, depth: 1 },
  { path: "/dev", label: "dev", count: 12, depth: 0 },
  { path: "/shared", label: "shared", count: 4, depth: 0 },
];

function Tree() {
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-4">
        <Eyebrow>Vault tree</Eyebrow>
      </div>
      <div className="overflow-y-auto py-2" style={{ maxHeight: "560px" }}>
        {TREE.map((n) => {
          const isLeaf = n.depth >= 2;
          return (
            <button
              key={n.path}
              className={`flex w-full items-center gap-2 px-4 py-1.5 text-left font-mono text-[12px] hover:bg-surface-2 ${
                n.selected ? "bg-surface-2" : ""
              }`}
              style={{ paddingLeft: `${16 + n.depth * 14}px` }}
            >
              {!isLeaf && <span className="text-[10px] text-fg-dim">{n.open ? "▾" : "▸"}</span>}
              {isLeaf && <span className="size-1 rounded-full bg-fg-dim" />}
              <span className={`min-w-0 flex-1 truncate ${n.selected ? "text-fg" : "text-fg-muted"}`}>
                {n.label}
              </span>
              {n.warn && <span className="size-1.5 rounded-full bg-amber" />}
              {n.count !== undefined && (
                <span className="font-mono text-[11px] text-fg-dim">{n.count}</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="border-t border-line px-5 py-3">
        <button className="font-mono text-[11px] text-fg-muted hover:text-fg">+ namespace</button>
      </div>
    </aside>
  );
}

/* ---------------- Secrets table ---------------- */

type Sec = {
  name: string;
  type: "api-key" | "db-cred" | "cert" | "jwt" | "aws-iam" | "oidc" | "kv";
  version: number;
  prevVersion?: number;
  rotated: string;
  expires: string;
  expiresWarn?: "amber" | "red";
  sealed?: boolean;
  lastAccess: string;
  policies: number;
  selected?: boolean;
  leaked?: boolean;
  dynamic?: boolean;
};

const SECRETS: Sec[] = [
  { name: "stripe.live.api_key", type: "api-key", version: 12, prevVersion: 11, rotated: "14d", expires: "never", lastAccess: "now", policies: 3, selected: true },
  { name: "stripe.live.webhook_secret", type: "api-key", version: 8, rotated: "14d", expires: "never", lastAccess: "12s", policies: 3 },
  { name: "stripe.test.api_key", type: "api-key", version: 4, rotated: "32d", expires: "never", lastAccess: "1h", policies: 2 },
  { name: "stripe.connect.client_secret", type: "oidc", version: 2, rotated: "84d", expires: "in 218d", lastAccess: "47m", policies: 2 },
  { name: "sendgrid.api_key", type: "api-key", version: 3, rotated: "184d", expires: "in 8 days", expiresWarn: "amber", lastAccess: "1m", policies: 2 },
  { name: "vault.unseal-key-shard-1", type: "kv", version: 1, rotated: "365d", expires: "never", sealed: true, lastAccess: "12h", policies: 1 },
  { name: "jwt.signing-key", type: "jwt", version: 18, prevVersion: 17, rotated: "1d", expires: "in 13d", lastAccess: "now", policies: 4 },
  { name: "mtls-client.cert", type: "cert", version: 6, rotated: "86d", expires: "in 4 days", expiresWarn: "amber", lastAccess: "32s", policies: 3 },
  { name: "aws.iam-role-billing-writer", type: "aws-iam", version: 412, rotated: "12m", expires: "in 12h", lastAccess: "12m", policies: 1, dynamic: true },
  { name: "openai.api_key", type: "api-key", version: 4, rotated: "47d", expires: "never", lastAccess: "now", policies: 5 },
  { name: "resend.api_key", type: "api-key", version: 2, rotated: "12d", expires: "never", lastAccess: "12m", policies: 2 },
  { name: "leaked.old.api_key", type: "api-key", version: 1, rotated: "412d", expires: "revoked", expiresWarn: "red", lastAccess: "412d", policies: 0, leaked: true },
  { name: "posthog.write_key", type: "api-key", version: 2, rotated: "32d", expires: "never", lastAccess: "8m", policies: 2 },
  { name: "sentry.dsn", type: "kv", version: 1, rotated: "184d", expires: "never", lastAccess: "1h", policies: 4 },
];

function typeIcon(t: Sec["type"]) {
  const map: Record<Sec["type"], { i: string; cls: string }> = {
    "api-key": { i: "K", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
    "db-cred": { i: "DB", cls: "border-blue/30 bg-blue/[0.06] text-blue" },
    cert: { i: "C", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
    jwt: { i: "J", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    "aws-iam": { i: "I", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    oidc: { i: "O", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
    kv: { i: "·", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  return map[t];
}

function SecretsTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between px-6 py-4">
        <Eyebrow>Secrets · 14</Eyebrow>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
            Rotate selected
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
            Add secret
          </button>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_120px_120px_80px] gap-4 border-y border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Secret</span>
        <span className="text-right">Rotated</span>
        <span className="text-right">Expires</span>
        <span className="text-right">Version</span>
      </div>

      <div>
        {SECRETS.map((s) => (
          <SecretRow key={s.name} s={s} />
        ))}
      </div>
    </section>
  );
}

function SecretRow({ s }: { s: Sec }) {
  const ti = typeIcon(s.type);
  return (
    <div
      className={`grid grid-cols-[1fr_120px_120px_80px] items-center gap-4 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2 ${
        s.selected ? "bg-surface-2" : ""
      } ${s.leaked ? "bg-red/[0.03]" : ""}`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`grid size-7 shrink-0 place-items-center rounded-md border font-mono text-[11px] uppercase ${ti.cls}`}
        >
          {ti.i}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] text-fg">{s.name}</span>
            {s.dynamic && (
              <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">
                dynamic
              </span>
            )}
            {s.leaked && (
              <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">
                leaked
              </span>
            )}
            {s.sealed && <span className="font-mono text-[10px] text-fg-dim">sealed</span>}
          </span>
          <span className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
            <span className="uppercase tracking-wider">{s.type}</span>
            <span className="text-fg-dim">·</span>
            <span>access {s.lastAccess}</span>
            <span className="text-fg-dim">·</span>
            <span>{s.policies} policies</span>
          </span>
        </span>
      </span>

      <span className="mono-num text-right font-mono text-[13px] text-fg-muted">{s.rotated}</span>
      <span
        className={`mono-num text-right font-mono text-[13px] ${
          s.expiresWarn === "red" ? "text-red" : s.expiresWarn === "amber" ? "text-amber" : "text-fg-muted"
        }`}
      >
        {s.expires}
      </span>
      <span className="mono-num text-right text-[13px] text-fg">
        v{s.version}
        {s.prevVersion && <span className="ml-1 text-[11px] text-fg-dim">←{s.prevVersion}</span>}
      </span>
    </div>
  );
}

/* ---------------- Detail ---------------- */

function Detail() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Selected"
        title="stripe.live.api_key"
        sub="Inspect the current value, rotation history, and access policy"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <SecretValue />
        <RotationCard />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Versions />
        <Policies />
      </div>

      <ReadAudit />

      <ValueEditor />
    </section>
  );
}

function SecretValue() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md border border-cyan/30 bg-cyan/[0.06] font-mono text-[11px] text-cyan">
            K
          </span>
          <div>
            <div className="font-mono text-[14px] text-fg">stripe.live.api_key</div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
              /prod/integrations/stripe/live/api_key
            </div>
          </div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.05] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-green">
          healthy
        </span>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <Eyebrow>Value</Eyebrow>
          <button className="rounded-md border border-line-strong bg-surface-2 px-3 py-1 font-mono text-[11px] text-fg hover:bg-canvas">
            Click to reveal
          </button>
        </div>
        <div className="mt-3 rounded-md border border-line bg-surface-2 p-4 font-mono text-[13px] text-fg-muted">
          sk_live_●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●
        </div>
        <div className="mt-3 flex gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
            Copy
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
            Rotate
          </button>
        </div>
        <p className="mt-4 text-[12px] leading-relaxed text-fg-dim">
          Reveal requires step-up MFA. Each click is audit-logged. <span className="mono-num text-fg-muted">12</span> reads in last 24h.
        </p>
      </div>
    </div>
  );
}

function RotationCard() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Auto-rotation</Eyebrow>
      <div className="mono-num mt-4 text-[28px] font-semibold leading-none tracking-tighter text-fg">
        in 76d
      </div>
      <div className="mt-2 text-[14px] text-fg-muted">Next rotation · 03:14 UTC Mon</div>

      <div className="mt-6 flex flex-col gap-3 text-[13px]">
        <Row k="Schedule" v="every 90 days" />
        <Row k="Last rotation" v="14d ago · success" tone="green" />
        <Row k="Strategy" v="dual-issue · 12h overlap" />
        <Row k="On failure" v="page on-call · keep prev" />
      </div>
    </div>
  );
}

function Versions() {
  const versions = [
    { v: 12, ts: "Apr 17, 2026 · 14d ago", by: "ops-bot", current: true },
    { v: 11, ts: "Mar 04, 2026 · 58d ago", by: "ops-bot" },
    { v: 10, ts: "Jan 12, 2026 · 109d ago", by: "ops-bot" },
    { v: 9, ts: "Nov 24, 2025 · 158d ago", by: "chronark" },
    { v: 8, ts: "Sep 18, 2025 · 225d ago", by: "ops-bot" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <Eyebrow>Version history</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">last 5</span>
      </div>
      <div>
        {versions.map((v) => (
          <div
            key={v.v}
            className="grid grid-cols-[60px_1fr_auto] items-center gap-4 border-b border-line px-6 py-3.5 last:border-b-0"
          >
            <span className={`mono-num font-mono text-[14px] ${v.current ? "text-fg" : "text-fg-muted"}`}>
              v{v.v}
            </span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[12px] text-fg">{v.ts}</div>
              <div className="truncate font-mono text-[11px] text-fg-dim">by {v.by}</div>
            </span>
            <span>
              {v.current ? (
                <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
                  current
                </span>
              ) : (
                <button className="font-mono text-[12px] text-fg-muted hover:text-fg">restore</button>
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Policies() {
  const policies = [
    { role: "billing-worker", access: "read", scope: "prod" },
    { role: "admin", access: "read+write", scope: "*" },
    { role: "ops-bot", access: "rotate", scope: "prod" },
    { role: "developer", access: "—", scope: "—" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <Eyebrow>Access policy</Eyebrow>
      </div>
      <div>
        {policies.map((p) => (
          <div
            key={p.role}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-6 border-b border-line px-6 py-3.5 last:border-b-0"
          >
            <span className="font-mono text-[13px] text-fg">{p.role}</span>
            <span
              className={`font-mono text-[12px] ${p.access === "—" ? "text-fg-dim" : "text-fg-muted"}`}
            >
              {p.access}
            </span>
            <span className="font-mono text-[11px] text-fg-dim">{p.scope}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReadAudit() {
  const reads = [
    { ts: "now", who: "billing-worker @ iad1", ip: "10.0.4.18", region: "iad1" },
    { ts: "12s", who: "billing-worker @ iad1", ip: "10.0.4.19", region: "iad1" },
    { ts: "32s", who: "billing-worker @ fra1", ip: "10.0.6.4", region: "fra1" },
    { ts: "1m", who: "ci-runner gh-actions", ip: "20.232.45.17", region: "—" },
    { ts: "4m", who: "billing-worker @ iad1", ip: "10.0.4.18", region: "iad1" },
    { ts: "8m", who: "billing-worker @ fra1", ip: "10.0.6.4", region: "fra1" },
    { ts: "12m", who: "andreas (mfa)", ip: "92.116.4.18", region: "office-fra" },
    { ts: "32m", who: "billing-worker @ iad1", ip: "10.0.4.19", region: "iad1" },
    { ts: "47m", who: "billing-worker @ fra1", ip: "10.0.6.4", region: "fra1" },
    { ts: "1h", who: "billing-worker @ iad1", ip: "10.0.4.18", region: "iad1" },
    { ts: "1h", who: "billing-worker @ iad1", ip: "10.0.4.18", region: "iad1" },
    { ts: "2h", who: "chronark (cli)", ip: "84.116.92.4", region: "office-fra" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <Eyebrow>Read audit · last 12</Eyebrow>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
          live
        </span>
      </div>
      <div>
        {reads.map((r, i) => (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_120px] items-center gap-4 border-b border-line px-6 py-3 last:border-b-0"
          >
            <span className="mono-num font-mono text-[12px] text-fg-dim">{r.ts}</span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[12px] text-fg">{r.who}</div>
              <div className="truncate font-mono text-[11px] text-fg-dim">{r.ip}</div>
            </span>
            <span className="text-right font-mono text-[11px] text-fg-muted">{r.region}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ValueEditor() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Value editor · KV (transit)</Eyebrow>
      <textarea
        className="mt-4 w-full rounded-md border border-line bg-surface-2 p-4 font-mono text-[12px] text-fg-muted placeholder:text-fg-dim"
        rows={4}
        placeholder="enter new value · encrypted with workspace key on save"
        defaultValue=""
      />
      <div className="mt-4 flex items-center gap-2">
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Save → v13
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] text-fg-muted hover:text-fg">
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ---------------- Governance ---------------- */

function Governance() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Governance"
        title="Audit & retention"
        sub="Workspace-wide log policy, sealed daily backup, and leak detection"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <GovCard
          eyebrow="Access logs retained"
          hero="365d"
          sub="Every read and write captured with ip + actor + path"
          rows={[
            ["Entries", "142.4M"],
            ["Size", "84 GB"],
            ["Reads/sec p95", "47"],
            ["Anomaly score", "0.02", "green"],
          ]}
        />

        <GovCard
          eyebrow="Sealed backup"
          hero="3h ago"
          sub="Daily snapshot to s3://chronark-vault-sealed/backups/"
          tone="green"
          rows={[
            ["Size", "284 MB"],
            ["Encryption", "kms · cmk"],
            ["Restore tested", "7d ago", "green"],
            ["Cadence", "daily 02:00 UTC"],
          ]}
        />

        <GovCard
          eyebrow="Leak detection"
          hero="1 leaked"
          sub="Auto-revoked via github + npm + pypi public scanner"
          tone="red"
          rows={[
            ["Secret", "leaked.old.api_key"],
            ["Source", "gist 8a9bc12"],
            ["Detected", "412d ago"],
            ["Action", "auto-revoked", "green"],
          ]}
        />

        <UnsealPosture />
      </div>
    </section>
  );
}

function GovCard({
  eyebrow,
  hero,
  sub,
  rows,
  tone,
}: {
  eyebrow: string;
  hero: string;
  sub: string;
  rows: Array<[string, string, string?]>;
  tone?: "green" | "amber" | "red";
}) {
  const heroCls =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>{eyebrow}</Eyebrow>
      <div className={`mono-num mt-4 text-[28px] font-semibold leading-none tracking-tighter ${heroCls}`}>
        {hero}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{sub}</p>
      <div className="mt-6 flex flex-col gap-3">
        {rows.map(([k, v, t]) => (
          <Row key={k} k={k} v={v} tone={t as "green" | "amber" | "red" | undefined} />
        ))}
      </div>
    </div>
  );
}

function UnsealPosture() {
  const shards = [true, true, true, false, false];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Unseal posture</Eyebrow>
      <div className="mono-num mt-4 text-[28px] font-semibold leading-none tracking-tighter text-fg">
        3 of 5
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
        Shards held · quorum met. Auto-reseal at 04:00 UTC daily.
      </p>
      <div className="mt-6 flex gap-1.5">
        {shards.map((on, i) => (
          <span
            key={i}
            className={`grid h-9 flex-1 place-items-center rounded-md border font-mono text-[12px] ${
              on ? "border-green/40 bg-green/[0.06] text-green" : "border-line bg-surface-2 text-fg-dim"
            }`}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-3">
        <Row k="Failed unseals 24h" v="0" tone="green" />
        <Row k="Last drill" v="14d ago · pass" tone="green" />
        <Row k="Seal-wrap" v="aes-256-gcm" />
      </div>
    </div>
  );
}

/* ---------------- Primitives ---------------- */

function SectionHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  const isPath = title.startsWith("/");
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        className={`text-[24px] font-semibold leading-tight tracking-tighter text-fg ${
          isPath ? "font-mono" : ""
        }`}
      >
        {title}
      </h2>
      {sub && <p className="max-w-2xl text-[14px] text-fg-muted">{sub}</p>}
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{children}</span>
  );
}

function Row({
  k,
  v,
  tone,
}: {
  k: string;
  v: string;
  tone?: "green" | "amber" | "red";
}) {
  const cls =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3 last:border-b-0 last:pb-0">
      <span className="font-mono text-[12px] text-fg-muted">{k}</span>
      <span className={`mono-num font-mono text-[12px] ${cls}`}>{v}</span>
    </div>
  );
}
