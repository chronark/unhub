import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/kms")({
  component: KmsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function KmsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <PostureBanner />
      <KpiStrip />
      <KeysTable />
      <KeyDetail />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <HsmCluster />
        <ExternalKeyStore />
      </div>
      <PolicyTemplates />
      <ComplianceCard />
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
          <span className="text-fg">KMS</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">KMS</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">operational</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Customer-managed encryption keys</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">47</span> keys</span>
          <span className="text-fg-dim">·</span>
          <span className="text-purple"><span className="mono-num">4</span> HSM-backed</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">412k</span> crypto operations / 24h</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↻ Rotate batch</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Import key</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New key</button>
      </div>
    </section>
  );
}

function PostureBanner() {
  return (
    <section className="flex items-center gap-3 rounded-xl border border-green/30 bg-green/[0.04] px-5 py-3">
      <span className="relative flex size-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
        <span className="relative inline-flex size-2.5 rounded-full bg-green" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-medium text-fg">All required keys present</div>
        <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
          FIPS 140-2 Level 3 HSM operational · last attestation <span className="text-fg">14m ago</span> · quorum <span className="mono-num text-fg">3 of 5</span> admins online
        </div>
      </div>
      <Link to="/app/compliance" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↗ compliance</Link>
      <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↗ attestation log</button>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Keys", v: "47", delta: "across 6 services", spark: "M0,12 L20,11 L40,11 L60,10 L80,10" },
    { lbl: "HSM-backed", v: "4", delta: "FIPS 140-2 L3", color: "purple" as const, spark: "M0,14 L20,14 L40,14 L60,14 L80,14" },
    { lbl: "Crypto ops 24h", v: "412k", delta: "412k enc · 412k dec · 4.2k sign", up: true, spark: "M0,18 L20,15 L40,12 L60,10 L80,8" },
    { lbl: "Rotations 30d", v: "12", delta: "↑ 4 vs prev", up: true, spark: "M0,16 L20,14 L40,12 L60,10 L80,8" },
    { lbl: "Rotations overdue", v: "1", delta: "alias/legacy-billing", color: "amber" as const, spark: "M0,16 L20,16 L40,15 L60,13 L80,12" },
    { lbl: "Compromised keys", v: "0", delta: "no anomalies", up: true, spark: "M0,14 L20,14 L40,14 L60,14 L80,14" },
    { lbl: "Region replicas", v: "4", delta: "iad1 · fra1 · sin1 · gru1", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "purple" ? "text-purple" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 truncate text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "purple" ? "text-purple" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "purple" ? "var(--color-purple)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

type KeyOrigin = "HSM-backed" | "Cloud-managed" | "External-imported" | "BYOK";
type KeyType = "Symmetric AES-256" | "Asymmetric RSA-4096" | "EC-P384" | "Sign-only" | "HMAC";
type KeyState = "Enabled" | "Disabled" | "Pending-deletion" | "Disabled-by-policy";

type KmsKey = {
  id: string;
  alias: string;
  type: KeyType;
  origin: KeyOrigin;
  state: KeyState;
  rotation: string;
  rotated: string;
  resources: number;
  grants: number;
  owner: string;
  ownerAv?: string;
  selected?: boolean;
  overdue?: boolean;
};

const KEYS: KmsKey[] = [
  { id: "key_zk4Kx7nQpL2vHrMRb", alias: "alias/prod-postgres-master-key", type: "Symmetric AES-256", origin: "HSM-backed", state: "Enabled", rotation: "Auto-365d", rotated: "318d", resources: 4, grants: 8, owner: "chronark", ownerAv: A.chronark, selected: true },
  { id: "key_8nQrM3pK2vYxL7tBz", alias: "alias/prod-objects-envelope", type: "Symmetric AES-256", origin: "HSM-backed", state: "Enabled", rotation: "Auto-365d", rotated: "184d", resources: 12, grants: 6, owner: "chronark", ownerAv: A.chronark },
  { id: "key_4mZxT9bPqR3kHnLcF", alias: "alias/jwt-signing-prod", type: "Asymmetric RSA-4096", origin: "HSM-backed", state: "Enabled", rotation: "Auto-90d", rotated: "47d", resources: 1, grants: 12, owner: "perkinsjr", ownerAv: A.perkinsjr },
  { id: "key_7vKzY2nHpMxQ8rLdW", alias: "alias/prod-customer-pii", type: "Symmetric AES-256", origin: "HSM-backed", state: "Enabled", rotation: "Auto-90d", rotated: "12d", resources: 8, grants: 14, owner: "chronark", ownerAv: A.chronark },
  { id: "key_3pXmL8nQvR4kBzWtY", alias: "alias/staging-postgres", type: "Symmetric AES-256", origin: "Cloud-managed", state: "Enabled", rotation: "Auto-365d", rotated: "84d", resources: 2, grants: 4, owner: "perkinsjr", ownerAv: A.perkinsjr },
  { id: "key_9bNxK4mPqL2vYrHcZ", alias: "alias/audit-log-integrity", type: "HMAC", origin: "Cloud-managed", state: "Enabled", rotation: "Auto-90d", rotated: "32d", resources: 1, grants: 2, owner: "chronark", ownerAv: A.chronark },
  { id: "key_2nMxQ7pK4vRzL8bWt", alias: "alias/backup-snapshots", type: "Symmetric AES-256", origin: "Cloud-managed", state: "Enabled", rotation: "Auto-365d", rotated: "184d", resources: 4, grants: 3, owner: "perkinsjr", ownerAv: A.perkinsjr },
  { id: "key_6kLzY3nQpM8vRxHcF", alias: "alias/legacy-billing", type: "Asymmetric RSA-4096", origin: "Cloud-managed", state: "Enabled", rotation: "Manual", rotated: "412d", resources: 2, grants: 2, owner: "perkinsjr", ownerAv: A.perkinsjr, overdue: true },
  { id: "key_5pZxT8mNqR3kBcLwY", alias: "alias/customer-byok-acme", type: "Symmetric AES-256", origin: "External-imported", state: "Enabled", rotation: "Manual", rotated: "47d", resources: 4, grants: 1, owner: "chronark", ownerAv: A.chronark },
  { id: "key_1nQxK7mPq8vL4bZtY", alias: "alias/customer-hsm-link-1", type: "Symmetric AES-256", origin: "BYOK", state: "Enabled", rotation: "Manual", rotated: "12d", resources: 4, grants: 1, owner: "chronark", ownerAv: A.chronark },
  { id: "key_4vKzY9nQpM3rBxHcF", alias: "alias/edge-config-encrypt", type: "Symmetric AES-256", origin: "Cloud-managed", state: "Enabled", rotation: "Auto-365d", rotated: "218d", resources: 1, grants: 8, owner: "perkinsjr", ownerAv: A.perkinsjr },
  { id: "key_7mZxL3nKpQ8vRtBcW", alias: "alias/webhook-signing", type: "EC-P384", origin: "Cloud-managed", state: "Enabled", rotation: "Auto-90d", rotated: "8d", resources: 1, grants: 6, owner: "chronark", ownerAv: A.chronark },
  { id: "key_8kQzY2nMpR4vLxBcF", alias: "alias/dev-postgres", type: "Symmetric AES-256", origin: "Cloud-managed", state: "Disabled-by-policy", rotation: "Auto-365d", rotated: "412d", resources: 1, grants: 0, owner: "perkinsjr", ownerAv: A.perkinsjr },
  { id: "key_3nMxK7pQ8vR2LcBzY", alias: "alias/old-test-cache", type: "Symmetric AES-256", origin: "Cloud-managed", state: "Pending-deletion", rotation: "Manual", rotated: "412d", resources: 0, grants: 0, owner: "perkinsjr", ownerAv: A.perkinsjr },
];

function originPill(o: KeyOrigin) {
  if (o === "HSM-backed") return "border-purple/40 bg-purple/[0.06] text-purple";
  if (o === "External-imported") return "border-cyan/30 bg-cyan/[0.06] text-cyan";
  if (o === "BYOK") return "border-cyan/30 bg-cyan/[0.06] text-cyan";
  return "border-line-strong bg-surface-2 text-fg-muted";
}

function statePill(s: KeyState) {
  if (s === "Enabled") return "border-green/30 bg-green/[0.06] text-green";
  if (s === "Disabled") return "border-line-strong bg-surface-2 text-fg-muted";
  if (s === "Pending-deletion") return "border-amber/40 bg-amber/[0.06] text-amber";
  return "border-line-strong bg-surface-2 text-fg-dim";
}

function typePill(t: KeyType) {
  if (t === "Symmetric AES-256") return { i: "S", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" };
  if (t === "Asymmetric RSA-4096") return { i: "A", cls: "border-blue/30 bg-blue/[0.06] text-blue" };
  if (t === "EC-P384") return { i: "EC", cls: "border-purple/30 bg-purple/[0.06] text-purple" };
  if (t === "Sign-only") return { i: "SI", cls: "border-amber/30 bg-amber/[0.06] text-amber" };
  return { i: "H", cls: "border-line-strong bg-surface-2 text-fg-muted" };
}

function KeysTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Keys</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 keys · 4 HSM-backed · click row to inspect · 1 pending deletion (7-day waiting period)</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "47", true], ["Enabled", "44"], ["HSM", "4"], ["Pending del.", "1"]].map(([l, n, a]) => (
              <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </button>
            ))}
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ rotate selected</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_120px_120px_130px_110px_90px_80px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>key · alias</span>
        <span>type</span>
        <span>origin</span>
        <span>rotation</span>
        <span>state</span>
        <span className="text-right">resources</span>
        <span className="text-right">grants</span>
        <span className="text-right">owner</span>
      </div>
      {KEYS.map((k) => <KeyRow key={k.id} k={k} />)}
    </section>
  );
}

function KeyRow({ k }: { k: KmsKey }) {
  const tp = typePill(k.type);
  const isHsm = k.origin === "HSM-backed";
  return (
    <div className={`grid grid-cols-[1fr_120px_120px_130px_110px_90px_80px_60px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${k.selected ? "bg-surface-2" : ""} ${isHsm ? "ring-1 ring-inset ring-purple/20" : ""} ${k.state === "Pending-deletion" ? "bg-amber/[0.03]" : ""} ${k.overdue ? "bg-amber/[0.03]" : ""}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`grid size-5 shrink-0 place-items-center rounded border font-mono text-[10px] uppercase tracking-wider ${tp.cls}`}>{tp.i}</span>
        <span className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-mono text-[11px] text-fg">{k.alias}</span>
            {isHsm && <span className="rounded border border-purple/40 bg-purple/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-purple">HSM</span>}
            {k.state === "Pending-deletion" && <span className="rounded border border-amber/40 bg-amber/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-amber">7d wait</span>}
            {k.overdue && <span className="rounded border border-amber/40 bg-amber/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-amber">overdue</span>}
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{k.id}</div>
        </span>
      </span>
      <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] ${tp.cls}`}>{k.type}</span></span>
      <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] ${originPill(k.origin)}`}>{k.origin}</span></span>
      <span className="font-mono text-[10px] text-fg-muted">
        <div>{k.rotation}</div>
        <div className="text-[9px] text-fg-dim">last {k.rotated} ago</div>
      </span>
      <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] ${statePill(k.state)}`}>{k.state}</span></span>
      <span className="text-right">
        <Link to="/app/explorer" className="mono-num text-[11px] text-fg hover:text-cyan">{k.resources}</Link>
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{k.grants}</span>
      <span className="flex justify-end">
        {k.ownerAv && <img src={k.ownerAv} alt={k.owner} className="!size-5 rounded-full" title={k.owner} />}
      </span>
    </div>
  );
}

function KeyDetail() {
  return (
    <section className="overflow-hidden rounded-2xl border border-purple/30 bg-gradient-to-b from-purple/[0.03] to-surface">
      <DetailHeader />
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-px bg-line">
          <div className="bg-surface"><Versions /></div>
          <div className="bg-surface"><KeyPolicy /></div>
          <div className="bg-surface"><Grants /></div>
          <div className="bg-surface"><CryptoOpsChart /></div>
          <div className="bg-surface"><AuditMini /></div>
        </div>
        <div className="flex flex-col gap-px bg-line">
          <div className="bg-surface"><HeroMetadata /></div>
          <div className="bg-surface"><UsedBy /></div>
          <div className="bg-surface"><RotationSchedule /></div>
          <div className="bg-surface"><HsmAttestation /></div>
          <div className="bg-surface"><MultiRegion /></div>
        </div>
      </div>
    </section>
  );
}

function DetailHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface-2/40 px-6 py-5">
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-full border border-purple/30 bg-purple/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple">HSM-backed</span>
          <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] text-green">enabled</span>
          <span className="font-mono text-[10px] text-fg-dim">v3 current</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded border border-cyan/40 bg-cyan/[0.06] font-mono text-[12px] text-cyan">S</span>
          <h2 className="font-mono text-[20px] font-semibold tracking-tight text-fg">alias/prod-postgres-master-key</h2>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">arn:fwks:kms:iad1:ws_chronark:key/key_zk4Kx7nQpL2vHrMRb</code>
          <button className="text-fg-muted hover:text-fg">⧉</button>
          <span className="text-fg-dim">·</span>
          <span>created Mar 14, 2024</span>
          <span className="text-fg-dim">·</span>
          <span>purpose <span className="text-fg">encrypt-decrypt</span></span>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↻ Rotate now</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Schedule deletion</button>
        <button className="rounded-md border border-red/40 bg-red/[0.04] px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/10">⚠ Disable</button>
      </div>
    </div>
  );
}

function HeroMetadata() {
  return (
    <div className="p-5">
      <SectionTitle>Key metadata</SectionTitle>
      <div className="space-y-1.5 text-[11px]">
        <KV k="key id" v="key_zk4Kx7nQpL2vHrMRb" mono />
        <KV k="alias" v="alias/prod-postgres-master-key" mono />
        <KV k="origin" v="HSM nCipher nShield 5c" mono />
        <KV k="key spec" v="SYMMETRIC_DEFAULT (AES-256-GCM)" mono />
        <KV k="usage" v="ENCRYPT_DECRYPT · GenerateDataKey" mono />
        <KV k="created" v="Mar 14, 2024 · 783d ago" mono />
        <KV k="current version" v="v3" mono ok />
        <KV k="region" v="iad1 (primary) + 3 replicas" mono />
        <KV k="deletion protection" v="enabled · owner-only override" mono ok />
      </div>
    </div>
  );
}

function Versions() {
  const versions = [
    { v: "v3", ts: "Apr 17, 2026 · 14d ago", by: "ops-bot", status: "current", reads: "412k", current: true },
    { v: "v2", ts: "Apr 17, 2025 · 1y ago", by: "ops-bot", status: "decrypt-only", reads: "1.2k" },
    { v: "v1", ts: "Apr 17, 2024 · 2y ago", by: "ops-bot", status: "deprecated", reads: "47" },
    { v: "v0", ts: "Mar 14, 2024 · 783d ago", by: "chronark", status: "deleted", reads: "0" },
    { v: "pre-v0", ts: "Feb 18, 2024 · 807d ago", by: "chronark", status: "legacy migrated", reads: "0" },
  ];
  return (
    <div className="p-5">
      <SectionTitle>Versions</SectionTitle>
      <div className="overflow-hidden rounded border border-line">
        {versions.map((v) => (
          <div key={v.v} className={`grid grid-cols-[60px_1fr_120px_70px] items-center gap-3 border-b border-line px-3 py-2 text-[11px] last:border-b-0 ${v.current ? "bg-cyan/[0.04]" : ""}`}>
            <span className={`mono-num font-mono text-[12px] ${v.current ? "text-cyan" : "text-fg-muted"}`}>{v.v}</span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[10px] text-fg">{v.ts}</div>
              <div className="truncate font-mono text-[10px] text-fg-dim">by {v.by}</div>
            </span>
            <span>
              {v.current ? (
                <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">{v.status}</span>
              ) : v.status === "deleted" ? (
                <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">{v.status}</span>
              ) : (
                <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{v.status}</span>
              )}
            </span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{v.reads}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 font-mono text-[9px] text-fg-dim">v2 retained for decrypt of legacy ciphertext · 1.2k reads in last 30d</div>
    </div>
  );
}

function KeyPolicy() {
  return (
    <div className="p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>Key policy</SectionTitle>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">edit JSON</button>
      </div>
      <div className="overflow-hidden rounded border border-line bg-surface-2/60 font-mono text-[10.5px] leading-relaxed">
        <pre className="overflow-x-auto p-3">
{`{
  `}<span className="text-cyan">"Version"</span>{`: `}<span className="text-green">"2024-10-17"</span>{`,
  `}<span className="text-cyan">"Statement"</span>{`: [
    {
      `}<span className="text-cyan">"Sid"</span>{`: `}<span className="text-green">"AllowAdminsFullControl"</span>{`,
      `}<span className="text-cyan">"Effect"</span>{`: `}<span className="text-green">"Allow"</span>{`,
      `}<span className="text-cyan">"Principal"</span>{`: { `}<span className="text-cyan">"Role"</span>{`: `}<span className="text-green">"role/kms-admin"</span>{` },
      `}<span className="text-cyan">"Action"</span>{`: `}<span className="text-green">"kms:*"</span>{`,
      `}<span className="text-cyan">"Resource"</span>{`: `}<span className="text-green">"*"</span>{`,
      `}<span className="text-cyan">"Condition"</span>{`: {
        `}<span className="text-cyan">"BoolIfExists"</span>{`: { `}<span className="text-green">"aws:MultiFactorAuthPresent"</span>{`: `}<span className="text-amber">true</span>{` }
      }
    },
    {
      `}<span className="text-cyan">"Sid"</span>{`: `}<span className="text-green">"AllowPostgresEncrypt"</span>{`,
      `}<span className="text-cyan">"Effect"</span>{`: `}<span className="text-green">"Allow"</span>{`,
      `}<span className="text-cyan">"Principal"</span>{`: { `}<span className="text-cyan">"Service"</span>{`: `}<span className="text-green">"postgres.fwks.amazonaws.com"</span>{` },
      `}<span className="text-cyan">"Action"</span>{`: [`}<span className="text-green">"kms:Encrypt"</span>{`, `}<span className="text-green">"kms:Decrypt"</span>{`, `}<span className="text-green">"kms:GenerateDataKey"</span>{`],
      `}<span className="text-cyan">"Resource"</span>{`: `}<span className="text-green">"*"</span>{`,
      `}<span className="text-cyan">"Condition"</span>{`: {
        `}<span className="text-cyan">"StringEquals"</span>{`: { `}<span className="text-green">"aws:SourceVpce"</span>{`: `}<span className="text-green">"vpce-0a4b8c"</span>{` },
        `}<span className="text-cyan">"IpAddress"</span>{`: { `}<span className="text-green">"aws:SourceIp"</span>{`: [`}<span className="text-green">"10.0.0.0/16"</span>{`] }
      }
    }
  ]
}`}
        </pre>
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>24 lines · 2 statements · MFA required for admin · IP-restricted to VPC</span>
        <Link to="/app/audit" className="hover:text-fg">↗ policy change history</Link>
      </div>
    </div>
  );
}

type Grant = {
  to: string;
  ops: string;
  cond: string;
  exp: string;
  retire: string;
};
const GRANTS: Grant[] = [
  { to: "service/postgres-primary-iad1", ops: "Encrypt+Decrypt+GenerateDataKey", cond: "vpce-0a4b8c", exp: "never", retire: "—" },
  { to: "service/postgres-replica-fra1", ops: "Decrypt+GenerateDataKey", cond: "vpce-0e1f2a", exp: "never", retire: "—" },
  { to: "service/backup-snapshot-worker", ops: "GenerateDataKey", cond: "tag:backup=true", exp: "in 47d", retire: "Apr 30, 2026" },
  { to: "principal/ops-bot", ops: "Encrypt+Decrypt", cond: "MFA required", exp: "never", retire: "—" },
  { to: "principal/perkinsjr", ops: "Decrypt", cond: "MFA + IP-allowlist", exp: "in 14d", retire: "—" },
  { to: "service/billing-worker", ops: "Decrypt", cond: "tag:env=prod", exp: "never", retire: "—" },
  { to: "service/audit-pipeline", ops: "Decrypt", cond: "—", exp: "never", retire: "—" },
  { to: "principal/ci-rotator", ops: "GenerateDataKey", cond: "scheduled-only", exp: "in 318d", retire: "yearly" },
];
function Grants() {
  return (
    <div className="p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>Grants</SectionTitle>
        <span className="font-mono text-[10px] text-fg-dim">8 active · 0 expired</span>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[1.6fr_1.2fr_1fr_70px_90px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted">
          <span>granted-to</span>
          <span>operations</span>
          <span>conditions</span>
          <span className="text-right">expires</span>
          <span className="text-right">retire-on</span>
        </div>
        {GRANTS.map((g) => (
          <div key={g.to} className="grid grid-cols-[1.6fr_1.2fr_1fr_70px_90px] gap-2 border-b border-line px-3 py-1.5 text-[10.5px] last:border-b-0">
            <span className="truncate font-mono text-fg">{g.to}</span>
            <span className="truncate font-mono text-[10px] text-fg-muted">{g.ops}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{g.cond}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{g.exp}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{g.retire}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CryptoOpsChart() {
  // Build a 24h chart with three series
  const points = 24;
  const enc: number[] = [];
  const dec: number[] = [];
  const gdk: number[] = [];
  for (let i = 0; i < points; i++) {
    const base = 30 + Math.sin(i / 3) * 10 + (i > 14 && i < 20 ? 18 : 0);
    enc.push(base + 8);
    dec.push(base + 4);
    gdk.push(8 + (i % 5 === 0 ? 6 : 2));
  }
  const toPath = (vals: number[], maxY: number) => {
    return vals.map((v, i) => {
      const x = (i / (points - 1)) * 280;
      const y = 60 - (v / maxY) * 56;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(" ");
  };
  const maxY = 70;
  return (
    <div className="p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>Crypto operations · last 24h</SectionTitle>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="inline-flex items-center gap-1 text-cyan"><span className="size-1.5 rounded-full bg-cyan" />encrypt</span>
          <span className="inline-flex items-center gap-1 text-green"><span className="size-1.5 rounded-full bg-green" />decrypt</span>
          <span className="inline-flex items-center gap-1 text-purple"><span className="size-1.5 rounded-full bg-purple" />gen-data-key</span>
        </div>
      </div>
      <div className="overflow-hidden rounded border border-line bg-surface-2/40 p-3">
        <svg viewBox="0 0 280 64" className="w-full" preserveAspectRatio="none" style={{ height: 120 }}>
          <path d={toPath(enc, maxY)} fill="none" stroke="var(--color-cyan)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={toPath(dec, maxY)} fill="none" stroke="var(--color-green)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={toPath(gdk, maxY)} fill="none" stroke="var(--color-purple)" strokeWidth="1.4" strokeDasharray="2 2" />
        </svg>
        <div className="mt-1 flex items-center justify-between font-mono text-[9px] text-fg-dim">
          <span>24h ago</span>
          <span>now</span>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded border border-line bg-surface-2/40 p-2">
          <div className="mono-num text-[16px] font-semibold text-cyan">412k</div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">encrypt</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 p-2">
          <div className="mono-num text-[16px] font-semibold text-green">412k</div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">decrypt</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 p-2">
          <div className="mono-num text-[16px] font-semibold text-purple">4.2k</div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">gen-data-key</div>
        </div>
      </div>
    </div>
  );
}

function AuditMini() {
  const events = [
    { ts: "12s", op: "Decrypt", who: "service/postgres-primary-iad1", ip: "10.0.4.18", res: "ok" },
    { ts: "32s", op: "GenerateDataKey", who: "service/postgres-primary-iad1", ip: "10.0.4.18", res: "ok" },
    { ts: "1m", op: "Decrypt", who: "service/postgres-replica-fra1", ip: "10.0.6.4", res: "ok" },
    { ts: "4m", op: "Decrypt", who: "service/billing-worker", ip: "10.0.4.71", res: "ok" },
    { ts: "8m", op: "Encrypt", who: "service/postgres-primary-iad1", ip: "10.0.4.18", res: "ok" },
    { ts: "14m", op: "DescribeKey", who: "principal/chronark", ip: "92.116.4.18", res: "ok" },
    { ts: "32m", op: "Decrypt", who: "service/audit-pipeline", ip: "10.0.4.91", res: "ok" },
    { ts: "47m", op: "Decrypt", who: "service/postgres-replica-fra1", ip: "10.0.6.4", res: "ok" },
    { ts: "1h", op: "GenerateDataKey", who: "service/backup-snapshot-worker", ip: "10.0.4.32", res: "ok" },
    { ts: "2h", op: "Decrypt", who: "principal/perkinsjr", ip: "188.42.18.91", res: "denied", warn: true as const },
    { ts: "4h", op: "ScheduleKeyRotation", who: "principal/ops-bot", ip: "—", res: "ok" },
    { ts: "8h", op: "PutKeyPolicy", who: "principal/chronark", ip: "92.116.4.18", res: "ok" },
  ];
  return (
    <div className="p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>Audit log · last 12 events</SectionTitle>
        <Link to="/app/audit" className="font-mono text-[10px] text-fg-muted hover:text-fg">↗ open in audit</Link>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[44px_120px_1fr_100px_60px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted">
          <span>ts</span>
          <span>operation</span>
          <span>principal</span>
          <span>ip</span>
          <span className="text-right">result</span>
        </div>
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-[44px_120px_1fr_100px_60px] gap-2 border-b border-line px-3 py-1 text-[10.5px] last:border-b-0">
            <span className="mono-num font-mono text-[10px] text-fg-dim">{e.ts}</span>
            <span className="truncate font-mono text-[10px] text-fg">{e.op}</span>
            <span className="truncate font-mono text-[10px] text-fg-muted">{e.who}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{e.ip}</span>
            <span className={`text-right font-mono text-[10px] ${e.res === "denied" ? "text-red" : "text-green"}`}>{e.res}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsedBy() {
  return (
    <div className="p-5">
      <SectionTitle>Used by</SectionTitle>
      <div className="space-y-2 text-[11px]">
        <Link to="/app/databases" className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-2 hover:bg-surface-2">
          <span className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded border border-blue/30 bg-blue/[0.06] font-mono text-[9px] text-blue">DB</span>
            <span>databases</span>
          </span>
          <span className="font-mono text-[10px]">
            <span className="mono-num text-fg">4</span><span className="ml-1 text-fg-dim">↗</span>
          </span>
        </Link>
        <Link to="/app/buckets" className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-2 hover:bg-surface-2">
          <span className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded border border-cyan/30 bg-cyan/[0.06] font-mono text-[9px] text-cyan">B</span>
            <span>object storage buckets</span>
          </span>
          <span className="font-mono text-[10px]">
            <span className="mono-num text-fg">12</span><span className="ml-1 text-fg-dim">↗</span>
          </span>
        </Link>
        <Link to="/app/backups" className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-2 hover:bg-surface-2">
          <span className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded border border-purple/30 bg-purple/[0.06] font-mono text-[9px] text-purple">S</span>
            <span>backup snapshots</span>
          </span>
          <span className="font-mono text-[10px]">
            <span className="mono-num text-fg">4</span><span className="ml-1 text-fg-dim">↗</span>
          </span>
        </Link>
        <Link to="/app/secrets" className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-2 hover:bg-surface-2">
          <span className="flex items-center gap-2">
            <span className="grid size-5 place-items-center rounded border border-amber/30 bg-amber/[0.06] font-mono text-[9px] text-amber">V</span>
            <span>secrets vault entries</span>
          </span>
          <span className="font-mono text-[10px]">
            <span className="mono-num text-fg">8</span><span className="ml-1 text-fg-dim">↗</span>
          </span>
        </Link>
        <Link to="/app/explorer" className="flex items-center justify-between rounded border border-dashed border-line-strong px-3 py-1.5 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span>↗ view all 28 dependent resources in explorer</span>
        </Link>
      </div>
    </div>
  );
}

function RotationSchedule() {
  return (
    <div className="p-5">
      <SectionTitle>Rotation schedule</SectionTitle>
      <div className="rounded border border-line bg-surface-2/40 p-3">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">next auto-rotation</span>
          <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] text-green">on track</span>
        </div>
        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="mono-num text-[24px] font-semibold tracking-tighter text-fg">47d</span>
          <span className="font-mono text-[10px] text-fg-muted">Jun 17, 2026 · 03:14 UTC Mon</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded bg-line">
          <div className="h-full bg-cyan" style={{ width: "87%" }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>last rotation 14d ago</span>
          <span>cycle 365d · 87% elapsed</span>
        </div>
      </div>
      <div className="mt-2 space-y-1 text-[11px]">
        <KV k="strategy" v="dual-issue · 14d overlap" mono />
        <KV k="on failure" v="page on-call · keep prev" mono />
        <KV k="re-encrypt envelope" v="lazy on next read" mono />
      </div>
      <button className="mt-3 w-full rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[12px] font-semibold text-red hover:bg-red/10">↻ Rotate now</button>
      <div className="mt-1 text-center font-mono text-[9px] text-fg-dim">requires 2-of-5 admin quorum confirmation</div>
    </div>
  );
}

function HsmAttestation() {
  return (
    <div className="bg-purple/[0.03] p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>HSM attestation</SectionTitle>
        <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] text-purple">FIPS 140-2 L3</span>
      </div>
      <div className="rounded border border-purple/20 bg-surface-2/40 p-3">
        <div className="flex items-start gap-3">
          <svg width="44" height="44" viewBox="0 0 44 44" className="shrink-0">
            <rect x="4" y="6" width="36" height="32" rx="2" fill="none" stroke="var(--color-purple)" strokeWidth="1.4" />
            <rect x="8" y="10" width="28" height="6" rx="1" fill="var(--color-purple)" fillOpacity="0.15" />
            <rect x="8" y="18" width="28" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
            <rect x="8" y="22" width="20" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
            <rect x="8" y="26" width="24" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
            <circle cx="34" cy="33" r="2.5" fill="var(--color-green)" />
          </svg>
          <div className="min-w-0 flex-1 space-y-1 text-[11px]">
            <KV k="device" v="nCipher nShield 5c" mono />
            <KV k="serial" v="NCS-5C-08AF-22B1-77D3" mono />
            <KV k="firmware" v="13.4.5 (signed)" mono />
            <KV k="cert" v="FIPS 140-2 Level 3 · #4218" mono ok />
            <KV k="last attest" v="14m ago · ok" mono ok />
          </div>
        </div>
        <button className="mt-3 w-full rounded-md border border-purple/30 bg-surface px-3 py-1.5 font-mono text-[11px] text-purple hover:bg-purple/[0.08]">⤓ Download attestation report (signed PDF)</button>
      </div>
    </div>
  );
}

function MultiRegion() {
  const regions = [
    { code: "iad1", role: "primary", lat: "0ms", state: "synced" },
    { code: "fra1", role: "replica", lat: "84ms", state: "synced" },
    { code: "sin1", role: "replica", lat: "184ms", state: "synced" },
    { code: "gru1", role: "replica", lat: "112ms", state: "lagging" },
  ];
  return (
    <div className="p-5">
      <div className="mb-2 flex items-center justify-between">
        <SectionTitle>Multi-region replication</SectionTitle>
        <span className="font-mono text-[10px] text-fg-dim">4 regions · 1 lagging</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
        {regions.map((r) => (
          <div key={r.code} className={`rounded border px-3 py-2 ${r.state === "lagging" ? "border-amber/30 bg-amber/[0.04]" : "border-line bg-surface-2/40"}`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[12px] font-semibold text-fg">{r.code}</span>
              <span className={`size-1.5 rounded-full ${r.state === "lagging" ? "bg-amber" : "bg-green"}`} />
            </div>
            <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-fg-muted">{r.role}</div>
            <div className="mt-1 flex items-center justify-between font-mono text-[10px]">
              <span className="text-fg-dim">replica lag</span>
              <span className={r.state === "lagging" ? "text-amber" : "text-fg-muted"}>{r.lat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HsmCluster() {
  const devices = [
    { rack: "iad1-rack-3 · U14", serial: "NCS-5C-08AF-22B1-77D3", firmware: "13.4.5", load: 42, online: true },
    { rack: "iad1-rack-3 · U16", serial: "NCS-5C-08AF-22B2-77D4", firmware: "13.4.5", load: 38, online: true },
    { rack: "fra1-rack-1 · U22", serial: "NCS-5C-08AF-44C7-12FA", firmware: "13.4.4", load: 21, online: true },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-purple/30 bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">HSM cluster</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 nShield 5c devices · FIPS 140-2 Level 3 · 4 keys backed</div>
        </div>
        <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-2 py-0.5 font-mono text-[10px] text-purple">healthy</span>
      </div>
      <div className="divide-y divide-line">
        {devices.map((d) => (
          <div key={d.serial} className="flex items-center gap-4 px-5 py-3">
            <svg width="56" height="32" viewBox="0 0 56 32" className="shrink-0">
              <rect x="2" y="4" width="52" height="24" rx="2" fill="var(--color-surface-2)" stroke="var(--color-purple)" strokeWidth="1.2" />
              <circle cx="8" cy="16" r="2" fill="var(--color-green)" />
              <rect x="14" y="11" width="36" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
              <rect x="14" y="15" width="28" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
              <rect x="14" y="19" width="32" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
            </svg>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 font-mono text-[11px] text-fg">
                {d.serial}
                <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-muted">fw {d.firmware}</span>
              </div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{d.rack}</div>
            </div>
            <div className="w-32 shrink-0">
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="text-fg-dim">load</span>
                <span className="text-fg">{d.load}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded bg-line">
                <div className="h-full bg-purple" style={{ width: `${d.load}%` }} />
              </div>
            </div>
            <span className="size-2 shrink-0 rounded-full bg-green ring-2 ring-green/20" />
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-3 text-[11px]">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">administrator quorum</div>
        <div className="mt-1.5 flex items-center gap-2">
          <span className="font-mono text-[14px] font-semibold tracking-tight text-fg">3-of-5</span>
          <span className="font-mono text-[10px] text-fg-muted">admins required for sensitive operations (rotate, delete, policy edit)</span>
        </div>
        <div className="mt-2 flex gap-1">
          {[true, true, true, false, false].map((on, i) => (
            <span key={i} className={`grid h-6 flex-1 place-items-center rounded border font-mono text-[9px] ${on ? "border-green/40 bg-green/[0.06] text-green" : "border-line bg-surface-2 text-fg-dim"}`}>{i + 1}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExternalKeyStore() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">External Key Store · BYOK</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Customer-managed external HSM bridged via XKS proxy</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] text-green">linked</span>
      </div>
      <div className="px-5 py-4">
        <div className="rounded border border-line bg-surface-2/40 p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-fg-muted">endpoint</span>
            <span className="text-fg">customer.hsm.fwks.com</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg-muted">protocol</span>
            <span className="text-fg">XKS v2 over mTLS</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg-muted">last health</span>
            <span className="text-green">ok · 32s ago · 14ms latency</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-fg">8</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">keys imported</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-fg">4.2k</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">ops 24h</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-green">100%</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">success</div>
          </div>
        </div>
        <div className="mt-3 space-y-1 text-[11px]">
          <KV k="trust anchor" v="customer-root-ca-2026" mono />
          <KV k="rotated by" v="customer (out-of-band)" mono />
          <KV k="audit forwarded to" v="splunk-customer-acme" mono />
        </div>
        <div className="mt-3 flex gap-2">
          <Link to="/app/customer" className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-center text-[11px] hover:bg-surface-2">↗ customer portal</Link>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] hover:bg-surface-2">⤓ test connection</button>
        </div>
      </div>
    </section>
  );
}

function PolicyTemplates() {
  const templates = [
    { name: "Database master key", desc: "AES-256 · auto-365d · service-only encrypt/decrypt", tag: "DB", cls: "border-blue/30 bg-blue/[0.06] text-blue" },
    { name: "Object-storage envelope key", desc: "AES-256 · GenerateDataKey only · per-object DEK", tag: "S3", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
    { name: "JWT signing key", desc: "RSA-4096 · auto-90d · sign-only · public verify exposed", tag: "JWT", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    { name: "Customer-data PII key", desc: "AES-256 · auto-90d · MFA + IP-restricted", tag: "PII", cls: "border-red/30 bg-red/[0.06] text-red" },
    { name: "Audit-log integrity key", desc: "HMAC-SHA-256 · append-only · system principals", tag: "LOG", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    { name: "Backup encryption key", desc: "AES-256 · auto-365d · cross-region replicated", tag: "BAK", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Policy templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Starter policies · click to instantiate as a new key</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ custom template</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <button key={t.name} className="group flex items-start gap-3 bg-surface px-5 py-4 text-left hover:bg-surface-2">
            <span className={`grid size-8 shrink-0 place-items-center rounded border font-mono text-[10px] uppercase tracking-wider ${t.cls}`}>{t.tag}</span>
            <span className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-fg">{t.name}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{t.desc}</div>
            </span>
            <span className="font-mono text-[12px] text-fg-dim group-hover:text-fg">→</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ComplianceCard() {
  const controls = [
    { fw: "FIPS 140-2", level: "Level 3", state: "certified", cls: "text-green" },
    { fw: "SOC 2 Type II", level: "CC6.1 · CC6.7", state: "mapped", cls: "text-cyan" },
    { fw: "FedRAMP", level: "Moderate · SC-12 · SC-13", state: "in scope", cls: "text-amber" },
    { fw: "PCI-DSS", level: "3.5 · 3.6", state: "mapped", cls: "text-cyan" },
    { fw: "ISO 27001", level: "A.10.1", state: "mapped", cls: "text-cyan" },
    { fw: "HIPAA", level: "§ 164.312(a)(2)(iv)", state: "mapped", cls: "text-cyan" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Compliance · KMS controls</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Encryption-key controls mapped to your active frameworks</div>
        </div>
        <Link to="/app/compliance" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ open compliance</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-6">
        {controls.map((c) => (
          <div key={c.fw} className="bg-surface px-4 py-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.fw}</div>
            <div className="mt-1.5 truncate font-mono text-[11px] text-fg">{c.level}</div>
            <div className={`mt-1 font-mono text-[10px] ${c.cls}`}>{c.state}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}>{children}</div>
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
