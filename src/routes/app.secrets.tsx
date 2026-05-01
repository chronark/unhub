import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/secrets")({
  component: SecretsPage,
});

function SecretsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <SealBanner />
      <KpiStrip />
      <FilterBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr_360px]">
        <Tree />
        <SecretsTable />
        <SecretDetail />
      </div>
      <AuditRetention />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Secrets vault</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Secrets vault</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">unsealed</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">84</span> secrets</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">12</span> expiring &lt; 30d</span>
          <span className="text-fg-dim">·</span>
          <span className="text-red"><span className="mono-num">1</span> leaked</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">412k</span> reads / 24h</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Snapshot</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↻ Rotate batch</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New secret</button>
      </div>
    </section>
  );
}

function SealBanner() {
  return (
    <section className="flex items-center gap-3 rounded-xl border border-green/30 bg-green/[0.04] px-5 py-3">
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
        <span className="relative inline-flex size-2.5 rounded-full bg-green" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-medium text-fg">Vault unsealed</div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
          auto-unsealed via Shamir <span className="mono-num text-fg">3 of 5</span> · next reseal in <span className="mono-num text-fg">23h 12m</span> · last unseal <span className="text-fg">12h ago</span> by <span className="text-fg">ops-bot</span>
        </div>
      </div>
      <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↗ unseal log</button>
      <button className="rounded-md border border-red/30 bg-red/[0.04] px-2.5 py-1 text-[11px] text-red hover:bg-red/15">seal now</button>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Secrets", v: "84", delta: "across 6 engines", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Expiring < 30d", v: "12", delta: "1 within 4 days", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Rotated last 30d", v: "47", delta: "↑ 23% vs prev", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Reads 24h", v: "412k", delta: "↑ 8% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,10 L80,7" },
    { lbl: "Writes 24h", v: "1,284", delta: "rotations + new", spark: "M0,16 L20,16 L40,15 L60,15 L80,14" },
    { lbl: "Failed unseals", v: "0", delta: "no anomalies", up: true, spark: "M0,18 L20,18 L40,18 L60,18 L80,18" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "84", true], ["Active", "71"], ["Expiring", "12"], ["Expired", "3"], ["Leaked", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by path, type, tag · regex supported
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Type · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Engine · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Tags · 12</a>
    </div>
  );
}

type Node = {
  path: string;
  label: string;
  count?: number;
  open?: boolean;
  selected?: boolean;
  depth: number;
  warn?: boolean;
  leaf?: boolean;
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
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-[12px] font-medium">Vault tree</h3>
        <span className="font-mono text-[10px] text-fg-dim">/</span>
      </div>
      <div className="overflow-y-auto py-1.5" style={{ maxHeight: "640px" }}>
        {TREE.map((n) => {
          const isLeaf = n.depth >= 2;
          return (
            <button
              key={n.path}
              className={`flex w-full items-center gap-1.5 px-3 py-1 text-left font-mono text-[11px] hover:bg-surface-2 ${n.selected ? "bg-surface-2" : ""}`}
              style={{ paddingLeft: `${12 + n.depth * 12}px` }}
            >
              {!isLeaf && <span className="font-mono text-[9px] text-fg-dim">{n.open ? "▾" : "▸"}</span>}
              {isLeaf && <span className="size-1 rounded-full bg-fg-dim" />}
              <span className={`min-w-0 flex-1 truncate ${n.selected ? "text-fg" : "text-fg-muted"}`}>{n.label}</span>
              {n.warn && <span className="size-1.5 rounded-full bg-amber" />}
              {n.count !== undefined && (
                <span className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9px] text-fg-dim">{n.count}</span>
              )}
            </button>
          );
        })}
      </div>
      <div className="border-t border-line px-4 py-2 font-mono text-[10px] text-fg-muted">
        <button className="hover:text-fg">+ namespace</button>
      </div>
    </aside>
  );
}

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

function SecretsTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium font-mono">/prod/integrations/</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 secrets · KV + transit + dynamic engines · click to inspect</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ rotate selected</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ secret</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_90px_70px_90px_100px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>secret</span>
        <span>type</span>
        <span className="text-right">version</span>
        <span className="text-right">rotated</span>
        <span className="text-right">expires</span>
        <span className="text-right">policies</span>
        <span className="text-right">access</span>
      </div>
      {SECRETS.map((s) => <SecretRow key={s.name} s={s} />)}
    </section>
  );
}

function typeIcon(t: Sec["type"]) {
  const map: Record<Sec["type"], { i: string; cls: string }> = {
    "api-key": { i: "K", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
    "db-cred": { i: "DB", cls: "border-blue/30 bg-blue/[0.06] text-blue" },
    cert: { i: "C", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
    jwt: { i: "J", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    "aws-iam": { i: "I", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    oidc: { i: "O", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
    kv: { i: "•", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  return map[t];
}

function SecretRow({ s }: { s: Sec }) {
  const ti = typeIcon(s.type);
  return (
    <div className={`grid grid-cols-[1fr_90px_70px_90px_100px_70px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${s.selected ? "bg-surface-2" : ""} ${s.leaked ? "bg-red/[0.03]" : ""}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`grid size-5 shrink-0 place-items-center rounded border font-mono text-[10px] uppercase tracking-wider ${ti.cls}`}>{ti.i}</span>
        <span className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-mono text-[11px] text-fg">{s.name}</span>
            {s.sealed && <span className="font-mono text-[10px] text-fg-dim" title="encrypted at rest">🔒</span>}
            {s.dynamic && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-purple">dynamic</span>}
            {s.leaked && <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">leaked</span>}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
            <span>last access</span>
            <span className="text-fg-muted">{s.lastAccess}</span>
          </div>
        </span>
      </span>
      <span>
        <span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] ${ti.cls}`}>{s.type}</span>
      </span>
      <span className="mono-num text-right text-[11px] text-fg">
        v{s.version}
        {s.prevVersion && <span className="ml-1 text-[10px] text-fg-dim">←{s.prevVersion}</span>}
      </span>
      <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{s.rotated}</span>
      <span className={`mono-num text-right font-mono text-[10px] ${s.expiresWarn === "red" ? "text-red" : s.expiresWarn === "amber" ? "text-amber" : "text-fg-muted"}`}>{s.expires}</span>
      <span className="mono-num text-right text-[10px] text-fg-muted">{s.policies}</span>
      <span className="flex items-center justify-end gap-1">
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⧉</button>
        <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">↻</button>
      </span>
    </div>
  );
}

function SecretDetail() {
  const versions = [
    { v: 12, ts: "Apr 17, 2026 · 14d ago", by: "ops-bot", current: true },
    { v: 11, ts: "Mar 04, 2026 · 58d ago", by: "ops-bot" },
    { v: 10, ts: "Jan 12, 2026 · 109d ago", by: "ops-bot" },
    { v: 9, ts: "Nov 24, 2025 · 158d ago", by: "chronark" },
    { v: 8, ts: "Sep 18, 2025 · 225d ago", by: "ops-bot" },
  ];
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
  const policies = [
    { role: "billing-worker", access: "read", scope: "prod" },
    { role: "admin", access: "read+write", scope: "*" },
    { role: "ops-bot", access: "rotate", scope: "prod" },
    { role: "developer", access: "—", scope: "—" },
  ];

  return (
    <aside className="flex flex-col gap-4">
      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">stripe</span>
            <span className="rounded-full border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[10px] text-green">healthy</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded border border-cyan/30 bg-cyan/[0.06] font-mono text-[10px] text-cyan">K</span>
            <h3 className="text-[14px] font-semibold tracking-tight">stripe.live.api_key</h3>
          </div>
          <div className="mt-1 flex min-w-0 items-center gap-1 truncate font-mono text-[10px] text-fg-muted">
            <span className="truncate">/prod/integrations/stripe/live/api_key</span>
            <button className="shrink-0 hover:text-fg">⧉</button>
          </div>
        </div>

        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">value</span>
            <button className="rounded border border-fg/40 bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg hover:bg-surface">click to reveal</button>
          </div>
          <div className="rounded-md border border-line bg-surface-2 p-3 font-mono text-[11px] text-fg-muted">
            sk_live_●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●●
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[10px]">
            <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-fg-muted hover:text-fg">⧉ copy</button>
            <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-fg-muted hover:text-fg">↻ rotate</button>
          </div>
          <div className="mt-2 font-mono text-[9px] text-fg-dim">
            Reveal requires step-up MFA · click is audit-logged · 12 reads in last 24h
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium">Versions</span>
            <span className="font-mono text-[10px] text-fg-dim">last 5</span>
          </div>
        </div>
        <div className="divide-y divide-line">
          {versions.map((v) => (
            <div key={v.v} className="grid grid-cols-[40px_1fr_70px] items-center gap-2 px-4 py-2 text-xs">
              <span className={`mono-num font-mono text-[11px] ${v.current ? "text-fg" : "text-fg-muted"}`}>v{v.v}</span>
              <span className="min-w-0">
                <div className="truncate font-mono text-[10px] text-fg">{v.ts}</div>
                <div className="truncate font-mono text-[10px] text-fg-dim">by {v.by}</div>
              </span>
              <span className="text-right">
                {v.current ? (
                  <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9px] text-green">current</span>
                ) : (
                  <button className="font-mono text-[10px] text-fg-muted hover:text-fg">restore</button>
                )}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-medium">Auto-rotation</span>
        </div>
        <div className="space-y-1.5 p-4 text-[11px]">
          <KV k="schedule" v="every 90 days · cron 0 4 * * 1" mono />
          <KV k="last rotation" v="14d ago · success" mono ok />
          <KV k="next rotation" v="in 76d · 03:14 UTC Mon" mono />
          <KV k="strategy" v="dual-issue · 12h overlap" mono />
          <KV k="on failure" v="page on-call · keep prev" mono />
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-medium">Access policy</span>
        </div>
        <div className="divide-y divide-line">
          {policies.map((p) => (
            <div key={p.role} className="grid grid-cols-[1fr_80px_60px] items-center gap-2 px-4 py-2 text-[11px]">
              <span className="font-mono text-fg">{p.role}</span>
              <span className={`font-mono text-[10px] ${p.access === "—" ? "text-fg-dim" : "text-fg-muted"}`}>{p.access}</span>
              <span className="text-right font-mono text-[10px] text-fg-dim">{p.scope}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-medium">Read audit · last 12</span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-fg-muted">
            <span className="size-1.5 rounded-full bg-green animate-pulse" />
            live
          </span>
        </div>
        <div className="divide-y divide-line">
          {reads.map((r, i) => (
            <div key={i} className="grid grid-cols-[44px_1fr_70px] items-center gap-2 px-4 py-1.5 text-[10px]">
              <span className="mono-num font-mono text-[10px] text-fg-dim">{r.ts}</span>
              <span className="min-w-0">
                <div className="truncate font-mono text-[10px] text-fg">{r.who}</div>
                <div className="truncate font-mono text-[10px] text-fg-dim">{r.ip}</div>
              </span>
              <span className="text-right font-mono text-[9px] text-fg-muted">{r.region}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-2.5">
          <span className="text-[12px] font-medium">Engine · KV (transit)</span>
        </div>
        <div className="p-4">
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">value editor</div>
          <textarea
            className="w-full rounded-md border border-line-strong bg-surface-2 p-2.5 font-mono text-[10px] text-fg-muted placeholder:text-fg-dim"
            rows={3}
            placeholder="enter new value · encrypted with workspace key on save"
            defaultValue=""
          />
          <div className="mt-2 flex gap-1.5">
            <button className="flex-1 rounded-md border border-fg bg-fg px-2 py-1.5 text-[11px] font-semibold text-canvas hover:bg-fg/90">save → v13</button>
            <button className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-[11px] hover:bg-surface-2">cancel</button>
          </div>
        </div>
      </section>
    </aside>
  );
}

function AuditRetention() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Audit &amp; retention</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Workspace-wide log policy · sealed daily backup</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">edit</button>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">access logs retained</div>
          <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tighter">365d</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">every read + write captured · ip + actor + path</div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px]">
            <KV k="entries" v="142.4M" mono />
            <KV k="size" v="84 GB" mono />
            <KV k="reads/sec p95" v="47" mono />
            <KV k="anomaly score" v="0.02" mono ok />
          </div>
        </div>

        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">sealed backup</div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="size-2 rounded-full bg-green" />
            <span className="text-[12px] font-medium">to S3 daily</span>
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">s3://chronark-vault-sealed/backups/</div>
          <div className="mt-3 grid grid-cols-2 gap-1.5 text-[10px]">
            <KV k="last snapshot" v="3h ago" mono ok />
            <KV k="size" v="284 MB" mono />
            <KV k="encryption" v="kms · cmk" mono />
            <KV k="restore tested" v="7d ago" mono ok />
          </div>
        </div>

        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">leak detection</div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="size-2 rounded-full bg-red" />
            <span className="text-[12px] font-medium">1 leaked · auto-revoked</span>
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">via github + npm + pypi public scanner</div>
          <div className="mt-3 space-y-1 text-[10px]">
            <div className="rounded border border-red/30 bg-red/[0.04] px-2 py-1.5 font-mono text-red">
              <div className="font-medium">leaked.old.api_key</div>
              <div className="mt-0.5 text-[9px] text-fg-muted">found in gist 8a9bc12 · 412d ago</div>
              <div className="text-[9px] text-fg-muted">auto-revoked · alert sent to ops</div>
            </div>
          </div>
        </div>

        <div className="p-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">unseal posture</div>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {[true, true, true, false, false].map((on, i) => (
              <span key={i} className={`grid h-6 place-items-center rounded border font-mono text-[9px] ${on ? "border-green/40 bg-green/[0.06] text-green" : "border-line bg-surface-2 text-fg-dim"}`}>
                {i + 1}
              </span>
            ))}
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-muted">3 of 5 shards held · quorum met</div>
          <div className="mt-3 space-y-1 text-[10px]">
            <KV k="auto-reseal at" v="04:00 UTC daily" mono />
            <KV k="failed unseals 24h" v="0" mono ok />
            <KV k="last drill" v="14d ago · pass" mono ok />
            <KV k="seal-wrap" v="aes-256-gcm" mono />
          </div>
        </div>
      </div>
    </section>
  );
}

function KV({ k, v, mono, ok, warn }: { k: string; v: string; mono?: boolean; ok?: boolean; warn?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="font-mono text-[10px] text-fg-muted">{k}</span>
      <span className={`${mono ? "font-mono text-[10px]" : ""} ${ok ? "text-green" : warn ? "text-amber" : "text-fg"}`}>{v}</span>
    </div>
  );
}
