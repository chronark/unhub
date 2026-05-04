import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/kms")({
  component: KmsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function KmsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-12">
      <Header />
      <Hero />
      <SupportingStats />
      <KeysSection />
      <KeyDetailSection />
      <InfraSection />
      <TemplatesSection />
      <ComplianceSection />
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Header
 * -------------------------------------------------------------------------- */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">KMS</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">Key Management</h1>
            <span className="size-2.5 rounded-full bg-green ring-4 ring-green/15" />
          </div>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Customer-managed encryption keys backed by FIPS 140-2 Level 3 hardware, replicated across four regions.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">Rotate batch</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">Import key</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New key</button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Hero — single most important insight
 * -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="rounded-2xl border border-green/30 bg-gradient-to-br from-green/[0.04] to-surface px-8 py-10">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="min-w-0 max-w-3xl">
          <Eyebrow>Posture</Eyebrow>
          <div className="mt-3 flex items-center gap-3">
            <span className="relative flex size-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
              <span className="relative inline-flex size-3 rounded-full bg-green" />
            </span>
            <h2 className="text-[32px] font-semibold leading-[1.1] tracking-tighter text-fg">All required keys present and healthy</h2>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">
            HSM cluster operational, last attestation <span className="text-fg">14 minutes ago</span>. Quorum of <span className="mono-num text-fg">3 of 5</span> admins online. No anomalies detected in the last 24 hours.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/v2/compliance" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Compliance</Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Attestation log</button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Supporting stats — three large numbers
 * -------------------------------------------------------------------------- */

function SupportingStats() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          value="47"
          label="Active keys"
          detail="Across 6 services"
          accent={
            <span className="font-mono text-[13px] text-purple">4 HSM-backed</span>
          }
        />
        <BigStat
          value="412k"
          label="Crypto operations / 24h"
          detail="412k encrypt · 412k decrypt · 4.2k sign"
          accent={
            <span className="font-mono text-[13px] text-green">Healthy throughput</span>
          }
        />
        <BigStat
          value="1"
          label="Rotation overdue"
          detail="alias/legacy-billing · 412 days"
          accent={
            <span className="font-mono text-[13px] text-amber">Action recommended</span>
          }
          tone="amber"
        />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] text-fg-dim">
        <span><span className="mono-num text-fg-muted">12</span> rotations in last 30d</span>
        <span><span className="mono-num text-fg-muted">0</span> compromised keys</span>
        <span><span className="mono-num text-fg-muted">4</span> region replicas — iad1, fra1, sin1, gru1</span>
      </div>
    </section>
  );
}

function BigStat({
  value,
  label,
  detail,
  accent,
  tone = "neutral",
}: {
  value: string;
  label: string;
  detail: string;
  accent?: React.ReactNode;
  tone?: "neutral" | "amber";
}) {
  const valueColor = tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="bg-surface px-7 py-8">
      <div className={`mono-num text-[44px] font-semibold leading-none tracking-tighter ${valueColor}`}>{value}</div>
      <div className="mt-3 text-[16px] font-medium text-fg">{label}</div>
      <div className="mt-1 text-[13px] text-fg-muted">{detail}</div>
      {accent && <div className="mt-4">{accent}</div>}
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Keys table
 * -------------------------------------------------------------------------- */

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

function originColor(o: KeyOrigin) {
  if (o === "HSM-backed") return "text-purple";
  if (o === "External-imported" || o === "BYOK") return "text-cyan";
  return "text-fg-muted";
}

function stateColor(s: KeyState) {
  if (s === "Enabled") return "text-green";
  if (s === "Pending-deletion") return "text-amber";
  return "text-fg-dim";
}

function KeysSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Keys"
        title="14 keys"
        description="Click a row to inspect versions, policy, grants and audit history."
      >
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["All", "47", true], ["Enabled", "44"], ["HSM", "4"], ["Pending del.", "1"]].map(([l, n, a]) => (
            <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[11px] text-fg-dim">{n}</span>
            </button>
          ))}
        </div>
      </SectionHeader>

      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_140px_140px_120px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Key · alias</span>
          <span>Origin</span>
          <span>Rotation</span>
          <span className="text-right">Resources</span>
          <span className="text-right">Owner</span>
        </div>
        {KEYS.map((k) => <KeyRow key={k.id} k={k} />)}
      </div>
    </section>
  );
}

function KeyRow({ k }: { k: KmsKey }) {
  const isHsm = k.origin === "HSM-backed";
  const stateLabel = k.state === "Enabled" ? null : k.state;
  return (
    <div className={`grid grid-cols-[1.6fr_140px_140px_120px_70px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${k.selected ? "bg-surface-2" : ""}`}>
      <span className="flex min-w-0 items-center gap-3">
        <span className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] text-fg">{k.alias}</span>
            {isHsm && <span className="rounded border border-purple/40 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">HSM</span>}
            {k.overdue && <span className="rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">overdue</span>}
            {k.state === "Pending-deletion" && <span className="rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">7d wait</span>}
            {stateLabel && k.state !== "Pending-deletion" && (
              <span className={`font-mono text-[10px] uppercase tracking-wider ${stateColor(k.state)}`}>{stateLabel}</span>
            )}
          </div>
          <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
            <span className="truncate">{k.id}</span>
            <span>·</span>
            <span>{k.type}</span>
          </div>
        </span>
      </span>
      <span className={`font-mono text-[12px] ${originColor(k.origin)}`}>{k.origin}</span>
      <span className="font-mono text-[12px] text-fg-muted">
        <div>{k.rotation}</div>
        <div className="text-[11px] text-fg-dim">last {k.rotated} ago</div>
      </span>
      <span className="text-right">
        <Link to="/v2/explorer" className="mono-num text-[14px] text-fg hover:text-cyan">{k.resources}</Link>
        <div className="mono-num text-[11px] text-fg-dim">{k.grants} grants</div>
      </span>
      <span className="flex justify-end">
        {k.ownerAv && <img src={k.ownerAv} alt={k.owner} className="!size-6 rounded-full" title={k.owner} />}
      </span>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Selected key detail
 * -------------------------------------------------------------------------- */

function KeyDetailSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Inspecting"
        title="alias/prod-postgres-master-key"
        description="HSM-backed AES-256 master key encrypting the production Postgres cluster."
      />

      <DetailHero />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-6">
          <Versions />
          <KeyPolicy />
          <CryptoOpsChart />
          <Grants />
          <AuditMini />
        </div>
        <div className="flex flex-col gap-6">
          <RotationSchedule />
          <HsmAttestation />
          <UsedBy />
          <MultiRegion />
          <HeroMetadata />
        </div>
      </div>
    </section>
  );
}

function DetailHero() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-8 py-7">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-purple">HSM-backed</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-green">Enabled</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">v3 current</span>
          </div>
          <h3 className="mt-3 font-mono text-[24px] font-semibold leading-tight tracking-tight text-fg">alias/prod-postgres-master-key</h3>
          <code className="mt-4 block truncate rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[12px] text-fg-muted">
            arn:fwks:kms:iad1:ws_chronark:key/key_zk4Kx7nQpL2vHrMRb
          </code>
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-fg-muted">
            <span>Created Mar 14, 2024</span>
            <span className="text-fg-dim">·</span>
            <span>Purpose <span className="text-fg">encrypt-decrypt</span></span>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg hover:bg-surface-2">Rotate now</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg hover:bg-surface-2">Schedule deletion</button>
          <button className="rounded-md border border-red/40 bg-red/[0.04] px-3 py-1.5 text-[13px] font-semibold text-red hover:bg-red/10">Disable</button>
        </div>
      </div>
    </div>
  );
}

function HeroMetadata() {
  return (
    <Card>
      <Eyebrow>Key metadata</Eyebrow>
      <div className="mt-5 space-y-2.5">
        <KV k="key id" v="key_zk4Kx7nQpL2vHrMRb" mono />
        <KV k="origin" v="HSM nCipher nShield 5c" mono />
        <KV k="key spec" v="SYMMETRIC_DEFAULT (AES-256-GCM)" mono />
        <KV k="usage" v="ENCRYPT_DECRYPT · GenerateDataKey" mono />
        <KV k="created" v="Mar 14, 2024 · 783d ago" mono />
        <KV k="current version" v="v3" mono ok />
        <KV k="region" v="iad1 + 3 replicas" mono />
        <KV k="deletion protection" v="enabled" mono ok />
      </div>
    </Card>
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
    <Card>
      <Eyebrow>Versions</Eyebrow>
      <div className="mt-5 overflow-hidden rounded-lg border border-line">
        {versions.map((v) => (
          <div key={v.v} className={`grid grid-cols-[60px_1fr_140px_70px] items-center gap-4 border-b border-line px-4 py-3 text-[13px] last:border-b-0 ${v.current ? "bg-cyan/[0.04]" : ""}`}>
            <span className={`mono-num font-mono text-[14px] ${v.current ? "text-cyan" : "text-fg-muted"}`}>{v.v}</span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[12px] text-fg">{v.ts}</div>
              <div className="truncate font-mono text-[11px] text-fg-dim">by {v.by}</div>
            </span>
            <span className={`font-mono text-[11px] uppercase tracking-wider ${v.current ? "text-cyan" : v.status === "deleted" ? "text-fg-dim" : "text-fg-muted"}`}>{v.status}</span>
            <span className="mono-num text-right font-mono text-[12px] text-fg-dim">{v.reads}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[12px] text-fg-dim">v2 retained for decrypt of legacy ciphertext — 1.2k reads in last 30d.</p>
    </Card>
  );
}

function KeyPolicy() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Key policy</Eyebrow>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">edit JSON</button>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-line bg-surface-2 font-mono text-[12px] leading-relaxed">
        <pre className="overflow-x-auto p-4">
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
      <div className="mt-3 flex items-center justify-between text-[12px] text-fg-dim">
        <span>2 statements · MFA required for admin · IP-restricted to VPC</span>
        <Link to="/v2/audit" className="hover:text-fg">Policy change history</Link>
      </div>
    </Card>
  );
}

type Grant = {
  to: string;
  ops: string;
  cond: string;
  exp: string;
};
const GRANTS: Grant[] = [
  { to: "service/postgres-primary-iad1", ops: "Encrypt+Decrypt+GenerateDataKey", cond: "vpce-0a4b8c", exp: "never" },
  { to: "service/postgres-replica-fra1", ops: "Decrypt+GenerateDataKey", cond: "vpce-0e1f2a", exp: "never" },
  { to: "service/backup-snapshot-worker", ops: "GenerateDataKey", cond: "tag:backup=true", exp: "in 47d" },
  { to: "principal/ops-bot", ops: "Encrypt+Decrypt", cond: "MFA required", exp: "never" },
  { to: "principal/perkinsjr", ops: "Decrypt", cond: "MFA + IP-allowlist", exp: "in 14d" },
  { to: "service/billing-worker", ops: "Decrypt", cond: "tag:env=prod", exp: "never" },
  { to: "service/audit-pipeline", ops: "Decrypt", cond: "—", exp: "never" },
  { to: "principal/ci-rotator", ops: "GenerateDataKey", cond: "scheduled-only", exp: "in 318d" },
];

function Grants() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Grants</Eyebrow>
        <span className="font-mono text-[12px] text-fg-dim">8 active · 0 expired</span>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[1.6fr_1.2fr_90px] gap-3 border-b border-line px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Granted to</span>
          <span>Operations</span>
          <span className="text-right">Expires</span>
        </div>
        {GRANTS.map((g) => (
          <div key={g.to} className="grid grid-cols-[1.6fr_1.2fr_90px] gap-3 border-b border-line px-4 py-3 last:border-b-0">
            <span className="min-w-0">
              <div className="truncate font-mono text-[12px] text-fg">{g.to}</div>
              <div className="truncate font-mono text-[11px] text-fg-dim">{g.cond}</div>
            </span>
            <span className="truncate font-mono text-[12px] text-fg-muted">{g.ops}</span>
            <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{g.exp}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function CryptoOpsChart() {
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
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Crypto operations · 24h</Eyebrow>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-cyan"><span className="size-1.5 rounded-full bg-cyan" />encrypt</span>
          <span className="inline-flex items-center gap-1.5 text-green"><span className="size-1.5 rounded-full bg-green" />decrypt</span>
          <span className="inline-flex items-center gap-1.5 text-purple"><span className="size-1.5 rounded-full bg-purple" />gen-data-key</span>
        </div>
      </div>
      <div className="mt-6 rounded-lg border border-line bg-surface-2 p-4">
        <svg viewBox="0 0 280 64" className="w-full" preserveAspectRatio="none" style={{ height: 140 }}>
          <path d={toPath(enc, maxY)} fill="none" stroke="var(--color-cyan)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={toPath(dec, maxY)} fill="none" stroke="var(--color-green)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d={toPath(gdk, maxY)} fill="none" stroke="var(--color-purple)" strokeWidth="1.4" strokeDasharray="2 2" />
        </svg>
        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-dim">
          <span>24h ago</span>
          <span>now</span>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-6">
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-cyan">412k</div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Encrypt</div>
        </div>
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-green">412k</div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Decrypt</div>
        </div>
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-purple">4.2k</div>
          <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Gen-data-key</div>
        </div>
      </div>
    </Card>
  );
}

function AuditMini() {
  const events = [
    { ts: "12s", op: "Decrypt", who: "service/postgres-primary-iad1", res: "ok" },
    { ts: "32s", op: "GenerateDataKey", who: "service/postgres-primary-iad1", res: "ok" },
    { ts: "1m", op: "Decrypt", who: "service/postgres-replica-fra1", res: "ok" },
    { ts: "4m", op: "Decrypt", who: "service/billing-worker", res: "ok" },
    { ts: "8m", op: "Encrypt", who: "service/postgres-primary-iad1", res: "ok" },
    { ts: "14m", op: "DescribeKey", who: "principal/chronark", res: "ok" },
    { ts: "32m", op: "Decrypt", who: "service/audit-pipeline", res: "ok" },
    { ts: "47m", op: "Decrypt", who: "service/postgres-replica-fra1", res: "ok" },
    { ts: "1h", op: "GenerateDataKey", who: "service/backup-snapshot-worker", res: "ok" },
    { ts: "2h", op: "Decrypt", who: "principal/perkinsjr", res: "denied" },
    { ts: "4h", op: "ScheduleKeyRotation", who: "principal/ops-bot", res: "ok" },
    { ts: "8h", op: "PutKeyPolicy", who: "principal/chronark", res: "ok" },
  ];
  return (
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Audit log · 12 latest</Eyebrow>
        <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">Open in audit</Link>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-line">
        {events.map((e, i) => (
          <div key={i} className="grid grid-cols-[60px_140px_1fr_70px] items-center gap-3 border-b border-line px-4 py-2.5 last:border-b-0">
            <span className="mono-num font-mono text-[12px] text-fg-dim">{e.ts}</span>
            <span className="truncate font-mono text-[12px] text-fg">{e.op}</span>
            <span className="truncate font-mono text-[12px] text-fg-muted">{e.who}</span>
            <span className={`text-right font-mono text-[11px] uppercase tracking-wider ${e.res === "denied" ? "text-red" : "text-green"}`}>{e.res}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

function UsedBy() {
  const items = [
    { to: "/v2/databases" as const, label: "Databases", count: 4 },
    { to: "/v2/buckets" as const, label: "Object-storage buckets", count: 12 },
    { to: "/v2/backups" as const, label: "Backup snapshots", count: 4 },
    { to: "/v2/secrets" as const, label: "Secrets vault entries", count: 8 },
  ];
  return (
    <Card>
      <Eyebrow>Used by</Eyebrow>
      <div className="mt-5 space-y-2">
        {items.map((it) => (
          <Link key={it.label} to={it.to} className="flex items-center justify-between rounded-lg border border-line bg-surface px-4 py-3 hover:bg-surface-2">
            <span className="text-[13px] text-fg">{it.label}</span>
            <span className="mono-num font-mono text-[14px] text-fg">{it.count}</span>
          </Link>
        ))}
        <Link to="/v2/explorer" className="block rounded-lg border border-dashed border-line-strong px-4 py-2.5 text-center font-mono text-[11px] text-fg-muted hover:text-fg">
          View all 28 dependent resources
        </Link>
      </div>
    </Card>
  );
}

function RotationSchedule() {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Next rotation</Eyebrow>
        <span className="font-mono text-[11px] uppercase tracking-wider text-green">On track</span>
      </div>
      <div className="mt-5">
        <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">47d</div>
        <div className="mt-2 font-mono text-[12px] text-fg-muted">Jun 17, 2026 · 03:14 UTC</div>
      </div>
      <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-line">
        <div className="h-full rounded-full bg-cyan" style={{ width: "87%" }} />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>last rotated 14d ago</span>
        <span>cycle 365d · 87%</span>
      </div>
      <div className="mt-6 space-y-2.5">
        <KV k="strategy" v="dual-issue · 14d overlap" mono />
        <KV k="on failure" v="page on-call · keep prev" mono />
        <KV k="re-encrypt envelope" v="lazy on next read" mono />
      </div>
      <button className="mt-6 w-full rounded-md border border-red/40 bg-red/[0.04] px-3 py-2 text-[13px] font-semibold text-red hover:bg-red/10">Rotate now</button>
      <div className="mt-2 text-center font-mono text-[11px] text-fg-dim">Requires 2-of-5 admin quorum</div>
    </Card>
  );
}

function HsmAttestation() {
  return (
    <div className="rounded-2xl border border-purple/30 bg-purple/[0.03] px-6 py-6">
      <div className="flex items-center justify-between">
        <Eyebrow tone="purple">HSM attestation</Eyebrow>
        <span className="font-mono text-[11px] uppercase tracking-wider text-purple">FIPS 140-2 L3</span>
      </div>
      <div className="mt-5 flex items-start gap-4">
        <svg width="48" height="48" viewBox="0 0 44 44" className="shrink-0">
          <rect x="4" y="6" width="36" height="32" rx="2" fill="none" stroke="var(--color-purple)" strokeWidth="1.4" />
          <rect x="8" y="10" width="28" height="6" rx="1" fill="var(--color-purple)" fillOpacity="0.15" />
          <rect x="8" y="18" width="28" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
          <rect x="8" y="22" width="20" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
          <rect x="8" y="26" width="24" height="2" rx="1" fill="var(--color-purple)" fillOpacity="0.4" />
          <circle cx="34" cy="33" r="2.5" fill="var(--color-green)" />
        </svg>
        <div className="min-w-0 flex-1 space-y-2.5">
          <KV k="device" v="nCipher nShield 5c" mono />
          <KV k="serial" v="NCS-5C-08AF-22B1-77D3" mono />
          <KV k="firmware" v="13.4.5 (signed)" mono />
          <KV k="cert" v="FIPS L3 · #4218" mono ok />
          <KV k="last attest" v="14m ago · ok" mono ok />
        </div>
      </div>
      <button className="mt-6 w-full rounded-md border border-purple/30 bg-surface px-3 py-2 font-mono text-[12px] text-purple hover:bg-purple/[0.08]">Download signed attestation</button>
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
    <Card>
      <div className="flex items-center justify-between">
        <Eyebrow>Multi-region replication</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">4 regions · 1 lagging</span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {regions.map((r) => (
          <div key={r.code} className={`rounded-lg border px-4 py-3 ${r.state === "lagging" ? "border-amber/30 bg-amber/[0.04]" : "border-line bg-surface"}`}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[14px] font-semibold text-fg">{r.code}</span>
              <span className={`size-2 rounded-full ${r.state === "lagging" ? "bg-amber" : "bg-green"}`} />
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{r.role}</div>
            <div className={`mt-1 mono-num font-mono text-[12px] ${r.state === "lagging" ? "text-amber" : "text-fg-muted"}`}>{r.lat}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ----------------------------------------------------------------------------
 * Infrastructure section — HSM cluster + external key store
 * -------------------------------------------------------------------------- */

function InfraSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Infrastructure"
        title="Hardware and bring-your-own-key"
        description="Three nShield 5c devices and one customer-managed XKS proxy."
      />
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <HsmCluster />
        <ExternalKeyStore />
      </div>
    </section>
  );
}

function HsmCluster() {
  const devices = [
    { rack: "iad1-rack-3 · U14", serial: "NCS-5C-08AF-22B1-77D3", firmware: "13.4.5", load: 42 },
    { rack: "iad1-rack-3 · U16", serial: "NCS-5C-08AF-22B2-77D4", firmware: "13.4.5", load: 38 },
    { rack: "fra1-rack-1 · U22", serial: "NCS-5C-08AF-44C7-12FA", firmware: "13.4.4", load: 21 },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-purple/30 bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <div>
          <Eyebrow tone="purple">HSM cluster</Eyebrow>
          <div className="mt-2 text-[14px] font-medium text-fg">3 nShield 5c devices</div>
          <div className="mt-1 text-[12px] text-fg-muted">FIPS 140-2 Level 3 · backing 4 keys</div>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-purple">Healthy</span>
      </div>
      <div className="divide-y divide-line">
        {devices.map((d) => (
          <div key={d.serial} className="flex items-center gap-5 px-6 py-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-purple/30 bg-purple/[0.06]">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4" width="14" height="12" rx="1" stroke="var(--color-purple)" strokeWidth="1.4" />
                <circle cx="14" cy="13" r="1.5" fill="var(--color-green)" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[12px] text-fg">{d.serial}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{d.rack} · firmware {d.firmware}</div>
            </div>
            <div className="w-32 shrink-0">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-fg-dim">load</span>
                <span className="mono-num text-fg">{d.load}%</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-purple" style={{ width: `${d.load}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-6 py-5">
        <Eyebrow>Administrator quorum</Eyebrow>
        <div className="mt-3 flex items-baseline gap-3">
          <span className="mono-num text-[24px] font-semibold tracking-tight text-fg">3 of 5</span>
          <span className="text-[13px] text-fg-muted">admins required for sensitive ops</span>
        </div>
        <div className="mt-4 flex gap-1.5">
          {[true, true, true, false, false].map((on, i) => (
            <span key={i} className={`grid h-7 flex-1 place-items-center rounded border font-mono text-[11px] ${on ? "border-green/40 bg-green/[0.06] text-green" : "border-line bg-surface-2 text-fg-dim"}`}>{i + 1}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExternalKeyStore() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-5">
        <div>
          <Eyebrow tone="cyan">External key store</Eyebrow>
          <div className="mt-2 text-[14px] font-medium text-fg">Customer-managed BYOK</div>
          <div className="mt-1 text-[12px] text-fg-muted">External HSM bridged via XKS proxy</div>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-wider text-green">Linked</span>
      </div>
      <div className="px-6 py-6">
        <div className="space-y-3">
          <KV k="endpoint" v="customer.hsm.fwks.com" mono />
          <KV k="protocol" v="XKS v2 over mTLS" mono />
          <KV k="last health" v="ok · 32s ago · 14ms" mono ok />
          <KV k="trust anchor" v="customer-root-ca-2026" mono />
          <KV k="audit forwarded" v="splunk-customer-acme" mono />
        </div>
        <div className="mt-7 grid grid-cols-3 gap-6 border-t border-line pt-6">
          <div>
            <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">8</div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Keys imported</div>
          </div>
          <div>
            <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">4.2k</div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Ops 24h</div>
          </div>
          <div>
            <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-green">100%</div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Success</div>
          </div>
        </div>
        <div className="mt-6 flex gap-2">
          <Link to="/v2/customer" className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-center text-[13px] hover:bg-surface-2">Customer portal</Link>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Test connection</button>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------------
 * Templates
 * -------------------------------------------------------------------------- */

function TemplatesSection() {
  const templates = [
    { name: "Database master key", desc: "AES-256 · auto-365d · service-only encrypt/decrypt" },
    { name: "Object-storage envelope key", desc: "AES-256 · GenerateDataKey only · per-object DEK" },
    { name: "JWT signing key", desc: "RSA-4096 · auto-90d · sign-only · public verify exposed" },
    { name: "Customer-data PII key", desc: "AES-256 · auto-90d · MFA + IP-restricted" },
    { name: "Audit-log integrity key", desc: "HMAC-SHA-256 · append-only · system principals" },
    { name: "Backup encryption key", desc: "AES-256 · auto-365d · cross-region replicated" },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Templates"
        title="Policy starters"
        description="Click to instantiate as a new key with sensible defaults."
      >
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Custom template</button>
      </SectionHeader>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <button key={t.name} className="group flex flex-col rounded-2xl border border-line bg-surface px-6 py-5 text-left hover:bg-surface-2">
            <span className="text-[15px] font-medium text-fg">{t.name}</span>
            <span className="mt-2 font-mono text-[12px] leading-relaxed text-fg-muted">{t.desc}</span>
            <span className="mt-4 font-mono text-[12px] text-fg-dim group-hover:text-fg">Use template →</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Compliance
 * -------------------------------------------------------------------------- */

function ComplianceSection() {
  const controls = [
    { fw: "FIPS 140-2", level: "Level 3", state: "certified", tone: "green" as const },
    { fw: "SOC 2 Type II", level: "CC6.1 · CC6.7", state: "mapped", tone: "cyan" as const },
    { fw: "FedRAMP", level: "Moderate · SC-12 · SC-13", state: "in scope", tone: "amber" as const },
    { fw: "PCI-DSS", level: "3.5 · 3.6", state: "mapped", tone: "cyan" as const },
    { fw: "ISO 27001", level: "A.10.1", state: "mapped", tone: "cyan" as const },
    { fw: "HIPAA", level: "§ 164.312(a)(2)(iv)", state: "mapped", tone: "cyan" as const },
  ];
  const toneClass = (t: "green" | "cyan" | "amber") => t === "green" ? "text-green" : t === "amber" ? "text-amber" : "text-cyan";
  return (
    <section>
      <SectionHeader
        eyebrow="Compliance"
        title="KMS controls"
        description="Encryption-key controls mapped to your active frameworks."
      >
        <Link to="/v2/compliance" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Open compliance</Link>
      </SectionHeader>
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-3 lg:divide-x">
          {controls.map((c, i) => (
            <div key={c.fw} className={`px-6 py-5 ${i >= 3 ? "lg:border-t lg:border-line" : ""} ${i === 3 || i === 4 || i === 5 ? "md:border-t md:border-line" : ""}`}>
              <Eyebrow>{c.fw}</Eyebrow>
              <div className="mt-3 truncate font-mono text-[13px] text-fg">{c.level}</div>
              <div className={`mt-1 font-mono text-[12px] uppercase tracking-wider ${toneClass(c.tone)}`}>{c.state}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------
 * Primitives
 * -------------------------------------------------------------------------- */

function Eyebrow({ children, tone = "muted" }: { children: React.ReactNode; tone?: "muted" | "purple" | "cyan" }) {
  const color = tone === "purple" ? "text-purple" : tone === "cyan" ? "text-cyan" : "text-fg-muted";
  return (
    <span className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${color}`}>{children}</span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {description && <p className="mt-2 text-[14px] text-fg-muted">{description}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-6">{children}</div>
  );
}

function KV({ k, v, mono, ok, warn }: { k: string; v: string; mono?: boolean; ok?: boolean; warn?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{k}</span>
      <span className={`text-right ${mono ? "font-mono text-[12px]" : "text-[13px]"} ${ok ? "text-green" : warn ? "text-amber" : "text-fg"}`}>{v}</span>
    </div>
  );
}
