import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/iac")({
  component: IacPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function IacPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <StacksTable />
      <PlanPreview />
      <CodePreview />
      <DriftDetection />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <StateFileInfo />
        <ModuleCatalog />
      </div>
      <RunHistory />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <DriftSchedule />
        <GitOpsCard />
      </div>
      <Policies />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <CostForecast />
        <DisasterRecovery />
      </div>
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
          <span className="text-fg">Infrastructure-as-Code</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Infrastructure-as-Code</h1>
          <span className="size-2 rounded-full bg-amber ring-3 ring-amber/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-amber">drift detected</span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Manage all resources as code</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">12</span> stacks</span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber"><span className="mono-num">4</span> with drift</span>
          <span className="text-fg-dim">·</span>
          <span className="text-cyan"><span className="mono-num">1</span> plan pending review</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">142</span> resources tracked</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↻ Refresh drift</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Import resources</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New stack</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Stacks", v: "12", delta: "10 active · 2 archived", spark: "M0,12 L20,12 L40,11 L60,11 L80,10" },
    { lbl: "Resources tracked", v: "142", delta: "+8 vs prev plan", up: true, spark: "M0,18 L20,17 L40,15 L60,12 L80,10" },
    { lbl: "Pending plans", v: "1", delta: "prod-infra · awaiting approval", color: "cyan" as const, spark: "M0,14 L20,14 L40,14 L60,13 L80,12" },
    { lbl: "Drifted resources", v: "4", delta: "across 3 stacks", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,12 L80,10" },
    { lbl: "Apply success rate", v: "98%", delta: "412 of 421 in 30d", up: true, spark: "M0,8 L20,8 L40,9 L60,8 L80,8" },
    { lbl: "Last deployed", v: "14m", delta: "prod-infra · perkinsjr", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "GitOps PRs merged 30d", v: "47", delta: "↑ 12 vs prev", up: true, spark: "M0,16 L20,14 L40,12 L60,10 L80,7" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 truncate text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   STACKS TABLE
   ========================================================================= */

type StackStatus = "clean" | "drift-detected" | "applying" | "locked" | "errored";
type Provider = "Terraform 1.7" | "Pulumi 3.110" | "CDKTF 0.20" | "OpenTofu 1.8" | "Crossplane 1.16";
type Env = "production" | "staging" | "development" | "shared";

type Stack = {
  name: string;
  provider: Provider;
  resources: number;
  lastApplied: string;
  drift: number;
  ownerAv: string;
  owner: string;
  env: Env;
  status: StackStatus;
  selected?: boolean;
};

const STACKS: Stack[] = [
  { name: "prod-infra", provider: "Terraform 1.7", resources: 47, lastApplied: "14m ago", drift: 0, ownerAv: A.chronark, owner: "chronark", env: "production", status: "applying", selected: true },
  { name: "staging-infra", provider: "Terraform 1.7", resources: 38, lastApplied: "1h ago", drift: 0, ownerAv: A.perkinsjr, owner: "perkinsjr", env: "staging", status: "clean" },
  { name: "prod-databases", provider: "Terraform 1.7", resources: 12, lastApplied: "4h ago", drift: 2, ownerAv: A.chronark, owner: "chronark", env: "production", status: "drift-detected" },
  { name: "cdn-edge-config", provider: "Pulumi 3.110", resources: 18, lastApplied: "2d ago", drift: 0, ownerAv: A.perkinsjr, owner: "perkinsjr", env: "production", status: "clean" },
  { name: "gateway-rules-prod", provider: "CDKTF 0.20", resources: 22, lastApplied: "8h ago", drift: 1, ownerAv: A.chronark, owner: "chronark", env: "production", status: "drift-detected" },
  { name: "kms-keys", provider: "Terraform 1.7", resources: 14, lastApplied: "12d ago", drift: 0, ownerAv: A.chronark, owner: "chronark", env: "shared", status: "locked" },
  { name: "iam-roles", provider: "Terraform 1.7", resources: 41, lastApplied: "3d ago", drift: 1, ownerAv: A.perkinsjr, owner: "perkinsjr", env: "shared", status: "drift-detected" },
  { name: "dns-zones", provider: "OpenTofu 1.8", resources: 28, lastApplied: "6h ago", drift: 0, ownerAv: A.chronark, owner: "chronark", env: "shared", status: "clean" },
  { name: "customer-resources", provider: "Crossplane 1.16", resources: 84, lastApplied: "47m ago", drift: 0, ownerAv: A.chronark, owner: "chronark", env: "production", status: "clean" },
  { name: "monitoring-stack", provider: "Pulumi 3.110", resources: 31, lastApplied: "1d ago", drift: 0, ownerAv: A.perkinsjr, owner: "perkinsjr", env: "shared", status: "errored" },
];

function statusPill(s: StackStatus) {
  if (s === "clean") return "border-green/30 bg-green/[0.06] text-green";
  if (s === "drift-detected") return "border-amber/40 bg-amber/[0.06] text-amber";
  if (s === "applying") return "border-cyan/40 bg-cyan/[0.06] text-cyan";
  if (s === "locked") return "border-line-strong bg-surface-2 text-fg-muted";
  return "border-red/40 bg-red/[0.06] text-red";
}

function envPill(e: Env) {
  if (e === "production") return "border-red/30 bg-red/[0.04] text-red";
  if (e === "staging") return "border-amber/30 bg-amber/[0.04] text-amber";
  if (e === "development") return "border-cyan/30 bg-cyan/[0.04] text-cyan";
  return "border-line-strong bg-surface-2 text-fg-muted";
}

function providerTag(p: Provider) {
  if (p.startsWith("Terraform")) return { i: "TF", cls: "border-purple/30 bg-purple/[0.06] text-purple" };
  if (p.startsWith("Pulumi")) return { i: "P", cls: "border-blue/30 bg-blue/[0.06] text-blue" };
  if (p.startsWith("CDKTF")) return { i: "CDK", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" };
  if (p.startsWith("OpenTofu")) return { i: "OT", cls: "border-green/30 bg-green/[0.06] text-green" };
  return { i: "XP", cls: "border-amber/30 bg-amber/[0.06] text-amber" };
}

function StacksTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Stacks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 active stacks · click to inspect plan · 1 currently applying · 4 with drift</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["All", "12", true], ["Drift", "4"], ["Applying", "1"], ["Errored", "1"]].map(([l, n, a]) => (
              <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
              </button>
            ))}
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ refresh all</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px_90px_120px_70px_120px_110px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>stack</span>
        <span>provider</span>
        <span className="text-right">resources</span>
        <span>last applied</span>
        <span className="text-right">drift</span>
        <span>environment</span>
        <span>status</span>
        <span className="text-right">owner</span>
      </div>
      {STACKS.map((s) => <StackRow key={s.name} s={s} />)}
    </section>
  );
}

function StackRow({ s }: { s: Stack }) {
  const tp = providerTag(s.provider);
  return (
    <div className={`grid grid-cols-[1fr_140px_90px_120px_70px_120px_110px_60px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${s.selected ? "bg-cyan/[0.03] ring-1 ring-inset ring-cyan/20" : ""} ${s.status === "errored" ? "bg-red/[0.03]" : ""}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`grid size-5 shrink-0 place-items-center rounded border font-mono text-[9px] uppercase tracking-wider ${tp.cls}`}>{tp.i}</span>
        <span className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-mono text-[12px] text-fg">{s.name}</span>
            {s.selected && <span className="rounded border border-cyan/40 bg-cyan/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">selected</span>}
            {s.status === "locked" && <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">locked</span>}
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">unkey/infra · stacks/{s.name}.tf</div>
        </span>
      </span>
      <span className="font-mono text-[10px] text-fg-muted">{s.provider}</span>
      <span className="mono-num text-right text-[11px] text-fg">{s.resources}</span>
      <span className="font-mono text-[10px] text-fg-muted">{s.lastApplied}</span>
      <span className={`mono-num text-right text-[11px] ${s.drift > 0 ? "text-amber" : "text-fg-dim"}`}>{s.drift > 0 ? s.drift : "—"}</span>
      <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${envPill(s.env)}`}>{s.env}</span></span>
      <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] ${statusPill(s.status)}`}>{s.status}</span></span>
      <span className="flex justify-end">
        <img src={s.ownerAv} alt={s.owner} className="!size-5 rounded-full" title={s.owner} />
      </span>
    </div>
  );
}

/* =========================================================================
   PLAN PREVIEW (selected stack — prod-infra)
   ========================================================================= */

function PlanPreview() {
  return (
    <section className="overflow-hidden rounded-2xl border border-cyan/40 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <PlanHeader />
      <SummaryTiles />
      <ResourceDiffList />
      <CostChange />
      <RiskIndicators />
      <ApprovalGate />
    </section>
  );
}

function PlanHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line bg-surface-2/40 px-6 py-5">
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-full border border-cyan/40 bg-cyan/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">plan · pending review</span>
          <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted">run #4218</span>
          <span className="font-mono text-[10px] text-fg-dim">auto-plan</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded border border-purple/40 bg-purple/[0.06] font-mono text-[11px] text-purple">TF</span>
          <h2 className="font-mono text-[20px] font-semibold tracking-tight text-fg">prod-infra</h2>
          <span className="rounded border border-red/30 bg-red/[0.04] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">production</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <span>triggered by</span>
          <img src={A.perkinsjr} alt="perkinsjr" className="!size-4 rounded-full" />
          <span className="font-mono text-fg">perkinsjr</span>
          <span className="text-fg-dim">·</span>
          <span>merged into <code className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[10px] text-fg">master</code></span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">14m ago</span>
          <span className="text-fg-dim">·</span>
          <span>auto-plan executed in <span className="mono-num text-fg">42s</span></span>
          <span className="text-fg-dim">·</span>
          <Link to="/app/deploys" className="text-cyan hover:text-fg">↗ run logs</Link>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>commit <span className="text-fg-muted">a8f4c2e</span></span>
          <span>·</span>
          <span>"feat(db): bump primary postgres to v15 + drop legacy billing kms"</span>
          <span>·</span>
          <Link to="/app/build" className="hover:text-fg">↗ build</Link>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↻ Re-plan</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Download tfplan</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⊕ Comment</button>
      </div>
    </div>
  );
}

function SummaryTiles() {
  return (
    <div className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
      <SummaryTile count="4" label="to add" tone="green" hint="new resources" sym="+" />
      <SummaryTile count="8" label="to update" tone="cyan" hint="in-place mods" sym="~" />
      <SummaryTile count="1" label="to destroy" tone="red" hint="irreversible" sym="-" ring />
      <SummaryTile count="142" label="unchanged" tone="zinc" hint="no diff" sym="=" />
    </div>
  );
}

function SummaryTile({ count, label, tone, hint, sym, ring }: { count: string; label: string; tone: "red" | "cyan" | "green" | "zinc"; hint: string; sym: string; ring?: boolean }) {
  const cls =
    tone === "red" ? "text-red" :
    tone === "cyan" ? "text-cyan" :
    tone === "green" ? "text-green" :
    "text-fg-muted";
  return (
    <div className={`relative bg-surface px-4 py-3.5 ${ring ? "ring-1 ring-red/30 [box-shadow:inset_0_0_0_1px_rgba(248,113,113,0.10)]" : ""}`}>
      <div className="flex items-center gap-1.5">
        <span className={`font-mono text-[11px] font-semibold ${cls}`}>{sym}</span>
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</span>
      </div>
      <div className={`mono-num mt-1 text-[26px] font-semibold leading-none tracking-tighter ${cls}`}>{count}</div>
      <div className={`mt-1 font-mono text-[10px] ${cls}`}>{hint}</div>
    </div>
  );
}

/* ---------- Resource diff list ---------- */

type DiffAction = "ADD" | "UPDATE" | "DESTROY" | "MOVE";
type DiffSeverity = "ok" | "warn" | "danger";

type ResourceDiff = {
  id: string;
  action: DiffAction;
  type: string;
  address: string;
  severity?: DiffSeverity;
  forcesReplace?: boolean;
  snippet: React.ReactNode;
  why?: string;
};

const DIFFS: ResourceDiff[] = [
  {
    id: "r1",
    action: "DESTROY",
    type: "aws_kms_key",
    address: 'aws_kms_key.legacy_billing_key',
    severity: "danger",
    snippet: (
      <>
        <DiffLine n="84" tone="red" prefix="-">resource &quot;aws_kms_key&quot; &quot;legacy_billing_key&quot; {"{"}</DiffLine>
        <DiffLine n="85" tone="red" prefix="-">  description = "billing legacy 2022"</DiffLine>
        <DiffLine n="86" tone="red" prefix="-">  deletion_window_in_days = 7</DiffLine>
        <DiffLine n="87" tone="red" prefix="-">  enable_key_rotation = true</DiffLine>
        <DiffLine n="88" tone="red" prefix="-">{"}"}</DiffLine>
      </>
    ),
    why: "Pending-deletion window: 7d. After that, ciphertext encrypted with this key is unrecoverable.",
  },
  {
    id: "r2",
    action: "UPDATE",
    type: "aws_db_instance",
    address: 'aws_db_instance.primary',
    severity: "danger",
    forcesReplace: true,
    snippet: (
      <>
        <DiffLine n="142" tone="dim">resource &quot;aws_db_instance&quot; &quot;primary&quot; {"{"}</DiffLine>
        <DiffLine n="143" tone="dim">  identifier = "prod-postgres-primary"</DiffLine>
        <DiffLine n="144" tone="red" prefix="-">  engine_version = "14.11"</DiffLine>
        <DiffLine n="145" tone="green" prefix="+">  engine_version = "15.5" # forces replacement</DiffLine>
        <DiffLine n="146" tone="dim">  instance_class = "db.r6g.4xlarge"</DiffLine>
      </>
    ),
    why: "Engine major-version bump triggers blue/green replacement. ~4 min downtime expected.",
  },
  {
    id: "r3",
    action: "ADD",
    type: "aws_db_instance",
    address: 'aws_db_instance.primary_replica_fra1',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="184" tone="green" prefix="+">resource &quot;aws_db_instance&quot; &quot;primary_replica_fra1&quot; {"{"}</DiffLine>
        <DiffLine n="185" tone="green" prefix="+">  replicate_source_db = aws_db_instance.primary.arn</DiffLine>
        <DiffLine n="186" tone="green" prefix="+">  region = "fra1"</DiffLine>
        <DiffLine n="187" tone="green" prefix="+">  instance_class = "db.r6g.2xlarge"</DiffLine>
        <DiffLine n="188" tone="green" prefix="+">{"}"}</DiffLine>
      </>
    ),
  },
  {
    id: "r4",
    action: "UPDATE",
    type: "cloudflare_record",
    address: 'cloudflare_record.api_unkey_dev',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">resource &quot;cloudflare_record&quot; &quot;api_unkey_dev&quot; {"{"}</DiffLine>
        <DiffLine n="219" tone="dim">  name = "api"</DiffLine>
        <DiffLine n="220" tone="red" prefix="-">  ttl = 300</DiffLine>
        <DiffLine n="221" tone="green" prefix="+">  ttl = 60</DiffLine>
        <DiffLine n="222" tone="dim">  proxied = true</DiffLine>
      </>
    ),
  },
  {
    id: "r5",
    action: "ADD",
    type: "unkey_api",
    address: 'unkey_api.payments_v2',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="312" tone="green" prefix="+">resource &quot;unkey_api&quot; &quot;payments_v2&quot; {"{"}</DiffLine>
        <DiffLine n="313" tone="green" prefix="+">  name = "payments-v2"</DiffLine>
        <DiffLine n="314" tone="green" prefix="+">  workspace_id = unkey_workspace.chronark.id</DiffLine>
        <DiffLine n="315" tone="green" prefix="+">  ip_whitelist = []</DiffLine>
        <DiffLine n="316" tone="green" prefix="+">{"}"}</DiffLine>
      </>
    ),
  },
  {
    id: "r6",
    action: "UPDATE",
    type: "unkey_gateway_rule",
    address: 'unkey_gateway_rule.rate_limit_global',
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="412" tone="dim">resource &quot;unkey_gateway_rule&quot; &quot;rate_limit_global&quot; {"{"}</DiffLine>
        <DiffLine n="413" tone="red" prefix="-">  limit = 1000</DiffLine>
        <DiffLine n="414" tone="green" prefix="+">  limit = 2500</DiffLine>
        <DiffLine n="415" tone="red" prefix="-">  window = "1m"</DiffLine>
        <DiffLine n="416" tone="green" prefix="+">  window = "1m"</DiffLine>
      </>
    ),
  },
  {
    id: "r7",
    action: "MOVE",
    type: "aws_s3_bucket",
    address: 'module.storage.aws_s3_bucket.audit → module.audit.aws_s3_bucket.archive',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="48" tone="amber" prefix="@">moved {"{"}</DiffLine>
        <DiffLine n="49" tone="amber" prefix="@">  from = module.storage.aws_s3_bucket.audit</DiffLine>
        <DiffLine n="50" tone="amber" prefix="@">  to   = module.audit.aws_s3_bucket.archive</DiffLine>
        <DiffLine n="51" tone="amber" prefix="@">{"}"}</DiffLine>
      </>
    ),
  },
  {
    id: "r8",
    action: "UPDATE",
    type: "aws_iam_role_policy",
    address: 'aws_iam_role_policy.gateway_executor',
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">policy = jsonencode({"{"}</DiffLine>
        <DiffLine n="219" tone="red" prefix="-">  Action = ["kms:Decrypt", "kms:GenerateDataKey"]</DiffLine>
        <DiffLine n="220" tone="green" prefix="+">  Action = ["kms:Decrypt", "kms:GenerateDataKey", "kms:DescribeKey"]</DiffLine>
        <DiffLine n="221" tone="dim">  Resource = aws_kms_key.prod_postgres.arn</DiffLine>
      </>
    ),
  },
  {
    id: "r9",
    action: "ADD",
    type: "unkey_dns_record",
    address: 'unkey_dns_record.status_page',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="612" tone="green" prefix="+">resource &quot;unkey_dns_record&quot; &quot;status_page&quot; {"{"}</DiffLine>
        <DiffLine n="613" tone="green" prefix="+">  zone = "unkey.dev"</DiffLine>
        <DiffLine n="614" tone="green" prefix="+">  name = "status"</DiffLine>
        <DiffLine n="615" tone="green" prefix="+">  type = "CNAME"</DiffLine>
        <DiffLine n="616" tone="green" prefix="+">  value = "status.statuspage.io"</DiffLine>
      </>
    ),
  },
  {
    id: "r10",
    action: "UPDATE",
    type: "aws_security_group_rule",
    address: 'aws_security_group_rule.gateway_ingress',
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="84" tone="dim">resource &quot;aws_security_group_rule&quot; &quot;gateway_ingress&quot; {"{"}</DiffLine>
        <DiffLine n="85" tone="red" prefix="-">  cidr_blocks = ["10.0.0.0/16"]</DiffLine>
        <DiffLine n="86" tone="green" prefix="+">  cidr_blocks = ["10.0.0.0/16", "10.4.0.0/16"]</DiffLine>
        <DiffLine n="87" tone="dim">  from_port = 443</DiffLine>
      </>
    ),
  },
  {
    id: "r11",
    action: "UPDATE",
    type: "aws_cloudwatch_log_group",
    address: 'aws_cloudwatch_log_group.gateway',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="148" tone="dim">resource &quot;aws_cloudwatch_log_group&quot; &quot;gateway&quot; {"{"}</DiffLine>
        <DiffLine n="149" tone="red" prefix="-">  retention_in_days = 30</DiffLine>
        <DiffLine n="150" tone="green" prefix="+">  retention_in_days = 90</DiffLine>
        <DiffLine n="151" tone="dim">  kms_key_id = aws_kms_key.audit.arn</DiffLine>
      </>
    ),
  },
  {
    id: "r12",
    action: "UPDATE",
    type: "aws_lb",
    address: 'aws_lb.gateway_alb',
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">resource &quot;aws_lb&quot; &quot;gateway_alb&quot; {"{"}</DiffLine>
        <DiffLine n="219" tone="red" prefix="-">  idle_timeout = 60</DiffLine>
        <DiffLine n="220" tone="green" prefix="+">  idle_timeout = 120</DiffLine>
        <DiffLine n="221" tone="dim">  drop_invalid_header_fields = true</DiffLine>
      </>
    ),
  },
  {
    id: "r13",
    action: "ADD",
    type: "aws_wafv2_web_acl",
    address: 'aws_wafv2_web_acl.api_protect',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="412" tone="green" prefix="+">resource &quot;aws_wafv2_web_acl&quot; &quot;api_protect&quot; {"{"}</DiffLine>
        <DiffLine n="413" tone="green" prefix="+">  name = "api-protect"</DiffLine>
        <DiffLine n="414" tone="green" prefix="+">  scope = "REGIONAL"</DiffLine>
        <DiffLine n="415" tone="green" prefix="+">  default_action {"{"} allow {"{}"} {"}"}</DiffLine>
      </>
    ),
  },
  {
    id: "r14",
    action: "UPDATE",
    type: "unkey_api",
    address: 'unkey_api.production',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">resource &quot;unkey_api&quot; &quot;production&quot; {"{"}</DiffLine>
        <DiffLine n="219" tone="red" prefix="-">  ip_whitelist = []</DiffLine>
        <DiffLine n="220" tone="green" prefix="+">  ip_whitelist = ["10.0.0.0/16"]</DiffLine>
      </>
    ),
  },
  {
    id: "r15",
    action: "UPDATE",
    type: "aws_dynamodb_table",
    address: 'aws_dynamodb_table.tf_state_lock',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="42" tone="dim">resource &quot;aws_dynamodb_table&quot; &quot;tf_state_lock&quot; {"{"}</DiffLine>
        <DiffLine n="43" tone="red" prefix="-">  billing_mode = "PROVISIONED"</DiffLine>
        <DiffLine n="44" tone="green" prefix="+">  billing_mode = "PAY_PER_REQUEST"</DiffLine>
      </>
    ),
  },
  {
    id: "r16",
    action: "ADD",
    type: "unkey_workspace_member",
    address: 'unkey_workspace_member.security_team',
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="612" tone="green" prefix="+">resource &quot;unkey_workspace_member&quot; &quot;security_team&quot; {"{"}</DiffLine>
        <DiffLine n="613" tone="green" prefix="+">  workspace_id = unkey_workspace.chronark.id</DiffLine>
        <DiffLine n="614" tone="green" prefix="+">  role = "auditor"</DiffLine>
        <DiffLine n="615" tone="green" prefix="+">  email = "security@unkey.dev"</DiffLine>
      </>
    ),
  },
];

function actionChip(a: DiffAction) {
  if (a === "ADD") return { sym: "+", cls: "border-green/40 bg-green/[0.08] text-green" };
  if (a === "UPDATE") return { sym: "~", cls: "border-cyan/40 bg-cyan/[0.08] text-cyan" };
  if (a === "DESTROY") return { sym: "-", cls: "border-red/40 bg-red/[0.08] text-red" };
  return { sym: "@", cls: "border-amber/40 bg-amber/[0.08] text-amber" };
}

function ResourceDiffList() {
  return (
    <div className="border-b border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2/30 px-4 py-2.5">
        <div className="flex items-center gap-1">
          {[["All", "16", true], ["Add", "4", false, "green"], ["Update", "8", false, "cyan"], ["Destroy", "1", false, "red"], ["Move", "1", false, "amber"]].map(([n, c, a, t]) => {
            const active = a === true;
            const cls = active ? "bg-fg/10 text-fg"
              : t === "red" ? "text-red hover:bg-red/[0.08]"
              : t === "amber" ? "text-amber hover:bg-amber/[0.08]"
              : t === "green" ? "text-green hover:bg-green/[0.08]"
              : t === "cyan" ? "text-cyan hover:bg-cyan/[0.08]"
              : "text-fg-muted hover:bg-surface-2";
            return (
              <button key={n as string} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] ${cls}`}>
                {n as string}
                <span className="font-mono text-[10px] opacity-70">{c as string}</span>
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[10px] text-fg-dim">sorted · severity · destroys first</span>
      </div>
      <div className="flex flex-col gap-2 px-4 py-3">
        {DIFFS.map((d) => <DiffCard key={d.id} d={d} />)}
        <button className="rounded-md border border-dashed border-line bg-surface-2/40 px-3 py-2 text-left font-mono text-[11px] text-fg-dim hover:bg-surface-2 hover:text-fg-muted">
          + 142 unchanged resources (no diff) ↓
        </button>
      </div>
    </div>
  );
}

function DiffCard({ d }: { d: ResourceDiff }) {
  const a = actionChip(d.action);
  const ringCls =
    d.severity === "danger" ? "ring-1 ring-red/40 [box-shadow:inset_0_0_0_1px_rgba(248,113,113,0.10)]"
    : d.severity === "warn" ? "ring-1 ring-amber/30"
    : "";
  const replaceCls = d.forcesReplace ? "ring-1 ring-red/40" : "";
  return (
    <div className={`overflow-hidden rounded-md border border-line bg-surface-2/30 ${ringCls} ${replaceCls}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/40 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`grid size-5 shrink-0 place-items-center rounded border font-mono text-[11px] font-semibold ${a.cls}`}>{a.sym}</span>
          <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${a.cls}`}>{d.action}</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{d.type}</span>
          <span className="truncate font-mono text-[11px] text-fg">{d.address}</span>
          {d.forcesReplace && <span className="rounded border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">forces replacement</span>}
          {d.severity === "danger" && d.action === "DESTROY" && <span className="rounded border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">⚠ irreversible</span>}
        </div>
        <button className="shrink-0 rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted hover:text-fg">expand</button>
      </div>
      <div className="bg-surface py-1">
        {d.snippet}
      </div>
      {d.why && (
        <div className={`flex items-center gap-2 border-t border-line px-3 py-1.5 font-mono text-[10px] ${d.severity === "danger" ? "bg-red/[0.04] text-red" : d.severity === "warn" ? "bg-amber/[0.04] text-amber" : "text-fg-muted"}`}>
          <span>{d.severity === "danger" ? "⚠" : d.severity === "warn" ? "△" : "ⓘ"}</span>
          <span>{d.why}</span>
        </div>
      )}
    </div>
  );
}

function DiffLine({ n, tone, prefix = " ", children }: { n: string; tone: "red" | "green" | "amber" | "dim"; prefix?: string; children: React.ReactNode }) {
  const lineCls =
    tone === "red" ? "bg-red/[0.08] text-red" :
    tone === "green" ? "bg-green/[0.08] text-green" :
    tone === "amber" ? "bg-amber/[0.08] text-amber" :
    "text-fg-dim";
  const prefixCls =
    tone === "red" ? "text-red" :
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" :
    "text-fg-dim";
  return (
    <div className={`grid grid-cols-[28px_10px_1fr] items-baseline gap-1 px-2 ${lineCls}`}>
      <span className="select-none text-right font-mono text-[9.5px] text-fg-dim/70">{n}</span>
      <span className={`select-none font-mono text-[10px] ${prefixCls}`}>{prefix}</span>
      <code className="whitespace-pre font-mono text-[10.5px]">{children}</code>
    </div>
  );
}

/* ---------- Cost change ---------- */

function CostChange() {
  const items = [
    { label: "aws_db_instance.primary_replica_fra1", amt: "+$184/mo", tone: "red" as const },
    { label: "aws_wafv2_web_acl.api_protect", amt: "+$12/mo", tone: "red" as const },
    { label: "aws_kms_key.legacy_billing_key", amt: "-$1/mo", tone: "green" as const },
    { label: "aws_dynamodb_table.tf_state_lock (PAY_PER_REQUEST)", amt: "-$8/mo", tone: "green" as const },
    { label: "aws_cloudwatch_log_group.gateway (90d retention)", amt: "+$4/mo", tone: "red" as const },
    { label: "8 unkey_* resources (free tier)", amt: "$0/mo", tone: "zinc" as const },
  ];
  return (
    <div className="border-b border-line bg-cyan/[0.02] px-6 py-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Estimated cost change</div>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-cyan">+$47<span className="text-[14px] text-fg-muted">/mo</span></span>
            <span className="font-mono text-[10px] text-fg-muted">current $1,842/mo · projected $1,889/mo</span>
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">+2.5%</span>
          </div>
        </div>
        <Link to="/app/cost" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ open cost</Link>
      </div>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-2">
        {items.map((it) => (
          <div key={it.label} className="flex items-center justify-between bg-surface px-3 py-1.5 font-mono text-[10.5px]">
            <span className="truncate text-fg-muted">{it.label}</span>
            <span className={`mono-num shrink-0 ${it.tone === "red" ? "text-red" : it.tone === "green" ? "text-green" : "text-fg-dim"}`}>{it.amt}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 font-mono text-[10px] text-fg-dim">price source: Infracost · last refreshed 14m ago · region us-east-1</div>
    </div>
  );
}

/* ---------- Risk indicators ---------- */

function RiskIndicators() {
  const flags = [
    { tone: "red" as const, t: "DESTROY of aws_kms_key.legacy_billing_key — irreversible after 7-day waiting period", check: "manual override required · admin quorum 2-of-5" },
    { tone: "red" as const, t: "aws_db_instance.primary engine_version 14 → 15 — blue/green replacement", check: "expect ~4 min connection drain · maintenance window scheduled 02:14 UTC" },
    { tone: "amber" as const, t: "Security group ingress widened to extra /16 CIDR", check: "review against zero-trust policy" },
    { tone: "amber" as const, t: "IAM policy adds kms:DescribeKey scope", check: "principle-of-least-privilege check passes" },
    { tone: "amber" as const, t: "Gateway rate-limit raised 1000 → 2500 RPS", check: "downstream capacity confirmed (see /app/capacity)" },
    { tone: "amber" as const, t: "Log retention extended 30d → 90d", check: "compliance benefit · cost impact +$4/mo" },
    { tone: "green" as const, t: "All new resources tagged with team=platform + environment=production", check: "policy: required-tags · pass" },
    { tone: "green" as const, t: "All RDS instances encrypted at rest with customer-managed KMS", check: "policy: encryption-at-rest · pass" },
    { tone: "green" as const, t: "No public S3 buckets introduced", check: "policy: no-public-buckets · pass" },
    { tone: "green" as const, t: "No default-VPC resources", check: "policy: no-default-vpc · pass" },
    { tone: "green" as const, t: "All resources fit declared region scope", check: "policy: region-scope · pass" },
    { tone: "green" as const, t: "Module versions pinned (no floating refs)", check: "policy: pinned-versions · pass" },
    { tone: "green" as const, t: "tfsec scan: 0 critical, 0 high", check: "scanner v1.28.7 · 412 rules" },
    { tone: "green" as const, t: "Checkov scan: 0 fails", check: "748 checks evaluated" },
  ];
  const counts = { red: flags.filter(f => f.tone === "red").length, amber: flags.filter(f => f.tone === "amber").length, green: flags.filter(f => f.tone === "green").length };
  return (
    <div className="border-b border-line bg-surface px-6 py-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Risk indicators</div>
          <div className="mt-1 flex items-center gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1 rounded border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] text-red"><span className="size-1.5 rounded-full bg-red" />{counts.red} critical</span>
            <span className="inline-flex items-center gap-1 rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] text-amber"><span className="size-1.5 rounded-full bg-amber" />{counts.amber} review</span>
            <span className="inline-flex items-center gap-1 rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green"><span className="size-1.5 rounded-full bg-green" />{counts.green} pass</span>
          </div>
        </div>
        <Link to="/app/incidents" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ runbook</Link>
      </div>
      <div className="flex flex-col gap-1.5">
        {flags.map((f, i) => (
          <div key={i} className={`flex items-start gap-2 rounded border px-3 py-2 text-[11px] ${f.tone === "red" ? "border-red/30 bg-red/[0.04]" : f.tone === "amber" ? "border-amber/30 bg-amber/[0.04]" : "border-line bg-surface-2/30"}`}>
            <span className={`mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded font-mono text-[10px] ${f.tone === "red" ? "bg-red/20 text-red" : f.tone === "amber" ? "bg-amber/20 text-amber" : "bg-green/20 text-green"}`}>{f.tone === "red" ? "!" : f.tone === "amber" ? "△" : "✓"}</span>
            <div className="min-w-0 flex-1">
              <div className={`font-medium ${f.tone === "red" ? "text-red" : f.tone === "amber" ? "text-amber" : "text-fg"}`}>{f.t}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{f.check}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Approval gate ---------- */

function ApprovalGate() {
  return (
    <div className="px-6 py-5">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Approval gate</div>
          <div className="mt-1 text-[12px] text-fg">Requires <span className="mono-num font-semibold">2</span> approvers · production stack policy</div>
        </div>
        <div className="font-mono text-[10px] text-fg-muted">apply blocked · <span className="mono-num text-amber">1 of 2</span></div>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        <div className="flex items-center gap-3 rounded border border-green/30 bg-green/[0.04] px-3 py-2.5">
          <img src={A.chronark} alt="chronark" className="!size-7 rounded-full" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[12px] text-fg">chronark</span>
              <span className="rounded border border-green/40 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">approved</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">"Verified DB upgrade window · KMS replacement key staged" · 8m ago</div>
          </div>
          <span className="font-mono text-[14px] text-green">✓</span>
        </div>
        <div className="flex items-center gap-3 rounded border border-amber/30 bg-amber/[0.04] px-3 py-2.5">
          <img src={A.perkinsjr} alt="perkinsjr" className="!size-7 rounded-full" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[12px] text-fg">perkinsjr</span>
              <span className="rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">pending</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">notified · review-requested 14m ago · last seen 2m ago</div>
          </div>
          <span className="font-mono text-[14px] text-amber">…</span>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">✓ Approve &amp; apply</button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-4 py-2 text-[13px] font-semibold text-amber hover:bg-amber/10">△ Request changes</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-4 py-2 text-[13px] font-semibold text-red hover:bg-red/10">✕ Reject</button>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">apply will run on approve · ~3-5 min · ETA window 02:14 UTC</span>
      </div>
    </div>
  );
}

/* =========================================================================
   CODE PREVIEW
   ========================================================================= */

function CodePreview() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Code preview</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <code className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[10px] text-fg">stacks/prod-infra/databases.tf</code> · 28 lines · changed in this plan
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/app/build" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ build</Link>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ raw</button>
        </div>
      </div>
      <div className="overflow-hidden bg-surface font-mono text-[11px] leading-relaxed">
        <pre className="overflow-x-auto px-4 py-3">
{`  1  `}<span className="text-fg-dim">// stacks/prod-infra/databases.tf — managed by IaC</span>{`
  2
  3  `}<span className="text-purple">terraform</span>{` {
  4    `}<span className="text-cyan">required_version</span>{` = `}<span className="text-green">"&gt;= 1.7.0"</span>{`
  5    `}<span className="text-cyan">required_providers</span>{` {
  6      `}<span className="text-cyan">aws</span>{`        = { `}<span className="text-cyan">source</span>{` = `}<span className="text-green">"hashicorp/aws"</span>{`,    `}<span className="text-cyan">version</span>{` = `}<span className="text-green">"~&gt; 5.42"</span>{` }
  7      `}<span className="text-cyan">cloudflare</span>{` = { `}<span className="text-cyan">source</span>{` = `}<span className="text-green">"cloudflare/cloudflare"</span>{`, `}<span className="text-cyan">version</span>{` = `}<span className="text-green">"~&gt; 4.30"</span>{` }
  8      `}<span className="text-cyan">unkey</span>{`      = { `}<span className="text-cyan">source</span>{` = `}<span className="text-green">"unkey/unkey"</span>{`,         `}<span className="text-cyan">version</span>{` = `}<span className="text-green">"~&gt; 0.18"</span>{` }
  9    }
 10  }
 11
 12  `}<span className="text-purple">resource</span>{` `}<span className="text-green">"aws_db_instance"</span>{` `}<span className="text-green">"primary"</span>{` {
 13    `}<span className="text-cyan">identifier</span>{`              = `}<span className="text-green">"prod-postgres-primary"</span>{`
 14  `}<span className="text-red">{`- engine_version          = "14.11"`}</span>{`
 15  `}<span className="text-green">{`+ engine_version          = "15.5"`}</span>{`  `}<span className="text-fg-dim"># forces replacement</span>{`
 16    `}<span className="text-cyan">instance_class</span>{`          = `}<span className="text-green">"db.r6g.4xlarge"</span>{`
 17    `}<span className="text-cyan">allocated_storage</span>{`       = `}<span className="text-amber">512</span>{`
 18    `}<span className="text-cyan">storage_encrypted</span>{`       = `}<span className="text-amber">true</span>{`
 19    `}<span className="text-cyan">kms_key_id</span>{`              = `}<span className="text-fg">aws_kms_key.prod_postgres.arn</span>{`
 20    `}<span className="text-cyan">backup_retention_period</span>{` = `}<span className="text-amber">30</span>{`
 21    `}<span className="text-cyan">deletion_protection</span>{`     = `}<span className="text-amber">true</span>{`
 22    `}<span className="text-cyan">multi_az</span>{`                = `}<span className="text-amber">true</span>{`
 23
 24    `}<span className="text-cyan">tags</span>{` = {
 25      `}<span className="text-cyan">team</span>{`        = `}<span className="text-green">"platform"</span>{`
 26      `}<span className="text-cyan">environment</span>{` = `}<span className="text-green">"production"</span>{`
 27      `}<span className="text-cyan">managed_by</span>{`  = `}<span className="text-green">"iac"</span>{`
 28    }
 29  }`}
        </pre>
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2/30 px-4 py-2 font-mono text-[10px] text-fg-dim">
        <span>HCL · pinned to Terraform 1.7.0+ · 3 providers · last edited by perkinsjr 14m ago</span>
        <span>commit a8f4c2e</span>
      </div>
    </section>
  );
}

/* =========================================================================
   DRIFT DETECTION
   ========================================================================= */

type Drift = {
  resource: string;
  stack: string;
  field: string;
  fromCode: string;
  inActual: string;
  detected: string;
  changedBy?: string;
};

const DRIFTS: Drift[] = [
  { resource: 'aws_security_group.gateway_alb', stack: "prod-databases", field: "ingress[2].cidr_blocks", fromCode: '["10.0.0.0/16"]', inActual: '["10.0.0.0/16","203.0.113.4/32"]', detected: "47m ago", changedBy: "console · root user" },
  { resource: 'aws_lambda_function.audit_drain', stack: "prod-databases", field: "environment.variables.LOG_LEVEL", fromCode: '"info"', inActual: '"debug"', detected: "2h ago", changedBy: "console · perkinsjr" },
  { resource: 'cloudflare_record.staging_api', stack: "gateway-rules-prod", field: "ttl", fromCode: "300", inActual: "60", detected: "4h ago", changedBy: "api · ci-token" },
  { resource: 'aws_iam_role.legacy_admin', stack: "iam-roles", field: "max_session_duration", fromCode: "3600", inActual: "43200", detected: "1d ago", changedBy: "console · root user" },
];

function DriftDetection() {
  return (
    <section className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.02]">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            Drift detected
            <span className="rounded border border-amber/40 bg-amber/[0.08] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">4 resources</span>
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Code-vs-actual difference detected during continuous drift scan · last 4h</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ rescan</button>
          <Link to="/app/audit" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ console-changes audit</Link>
        </div>
      </div>
      <div className="divide-y divide-line">
        {DRIFTS.map((d) => (
          <div key={d.resource} className="grid grid-cols-1 gap-3 px-5 py-4 lg:grid-cols-[1.4fr_1fr_auto]">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded border border-amber/40 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">drift</span>
                <span className="font-mono text-[11px] text-fg">{d.resource}</span>
                <span className="font-mono text-[10px] text-fg-dim">in stack <span className="text-fg-muted">{d.stack}</span></span>
              </div>
              <div className="mt-1.5 overflow-hidden rounded border border-line">
                <div className="grid grid-cols-[80px_1fr] border-b border-line bg-surface-2/40 px-2 py-1 font-mono text-[9.5px] uppercase tracking-wider text-fg-muted">
                  <span>field</span>
                  <span className="font-mono normal-case tracking-normal text-fg">{d.field}</span>
                </div>
                <div className="grid grid-cols-[80px_1fr] border-b border-line bg-red/[0.06] px-2 py-1 font-mono text-[10px]">
                  <span className="text-red">- in code</span>
                  <code className="whitespace-pre text-red">{d.fromCode}</code>
                </div>
                <div className="grid grid-cols-[80px_1fr] bg-green/[0.06] px-2 py-1 font-mono text-[10px]">
                  <span className="text-green">+ in actual</span>
                  <code className="whitespace-pre text-green">{d.inActual}</code>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-1 font-mono text-[10px]">
              <div className="flex items-center gap-2"><span className="w-20 text-fg-muted">detected</span><span className="text-fg">{d.detected}</span></div>
              <div className="flex items-center gap-2"><span className="w-20 text-fg-muted">changed by</span><span className="text-amber">{d.changedBy ?? "—"}</span></div>
              <div className="flex items-center gap-2"><span className="w-20 text-fg-muted">scope</span><span className="text-fg-dim">single field</span></div>
            </div>
            <div className="flex shrink-0 flex-col gap-1.5">
              <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[11px] font-semibold text-cyan hover:bg-cyan/10">↶ Reconcile to code</button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] hover:bg-surface-2">↑ Update code from actual</button>
              <button className="rounded-md border border-line bg-surface-2/40 px-3 py-1.5 text-[11px] text-fg-muted hover:text-fg">↗ open audit trail</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   STATE FILE INFO
   ========================================================================= */

function StateFileInfo() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">State file</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">prod-infra · S3 backend with DynamoDB lock · KMS-encrypted</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] text-green">healthy</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        <div className="bg-surface p-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">backend</div>
          <div className="space-y-1.5 text-[11px]">
            <KV k="type" v="s3" mono />
            <KV k="bucket" v="unkey-tf-state-iad1" mono />
            <KV k="key" v="prod-infra/terraform.tfstate" mono />
            <KV k="region" v="iad1 (replicated to fra1)" mono />
            <KV k="lock table" v="dynamodb · tf-state-lock" mono />
            <KV k="lock holder" v="—" mono />
            <KV k="last lock" v="held by perkinsjr · 14m ago · 42s" mono />
          </div>
        </div>
        <div className="bg-surface p-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">encryption + integrity</div>
          <div className="space-y-1.5 text-[11px]">
            <KV k="encryption" v="SSE-KMS (CMK)" mono ok />
            <KV k="kms key" v="alias/prod-tf-state" mono />
            <KV k="kms key arn" v="arn:fwks:kms:iad1:.../key_8nQrM3pK2vYxL7tBz" mono />
            <KV k="file size" v="412 KB" mono />
            <KV k="version count" v="247 versions" mono />
            <KV k="versioning" v="enabled · MFA-delete" mono ok />
            <KV k="checksum" v="sha256:a8f4c2e9b1d2e3f4..." mono />
          </div>
          <Link to="/app/kms" className="mt-3 inline-flex items-center gap-1 rounded-md border border-purple/30 bg-purple/[0.04] px-2.5 py-1 font-mono text-[10px] text-purple hover:bg-purple/[0.08]">↗ open KMS key</Link>
        </div>
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5">
        <div className="grid grid-cols-3 gap-4 font-mono text-[10px]">
          <div>
            <div className="text-fg-muted">last refreshed</div>
            <div className="mt-0.5 text-fg">14m ago · plan run #4218</div>
          </div>
          <div>
            <div className="text-fg-muted">serial</div>
            <div className="mono-num mt-0.5 text-fg">3,184</div>
          </div>
          <div>
            <div className="text-fg-muted">terraform version</div>
            <div className="mt-0.5 text-fg">1.7.4</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MODULE CATALOG
   ========================================================================= */

function ModuleCatalog() {
  const modules = [
    { name: "unkey/postgres-primary", v: "v3.4.2", uses: 6, tag: "DB", cls: "border-blue/30 bg-blue/[0.06] text-blue" },
    { name: "unkey/kms-key-customer", v: "v2.1.0", uses: 14, tag: "KMS", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
    { name: "unkey/cloudflare-zone", v: "v1.8.4", uses: 8, tag: "DNS", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
    { name: "unkey/api-gateway", v: "v4.2.1", uses: 12, tag: "GW", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    { name: "unkey/audit-pipeline", v: "v2.0.7", uses: 4, tag: "AUD", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    { name: "unkey/iam-role-bundle", v: "v1.4.0", uses: 18, tag: "IAM", cls: "border-red/30 bg-red/[0.06] text-red" },
    { name: "unkey/s3-private-bucket", v: "v3.1.2", uses: 22, tag: "S3", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
    { name: "unkey/vpc-default-prod", v: "v2.4.1", uses: 3, tag: "NET", cls: "border-green/30 bg-green/[0.06] text-green" },
    { name: "unkey/dynamo-tf-lock", v: "v1.0.4", uses: 2, tag: "LOCK", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    { name: "unkey/wafv2-baseline", v: "v1.2.0", uses: 4, tag: "WAF", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    { name: "unkey/cloudwatch-alarm", v: "v3.0.1", uses: 38, tag: "ALR", cls: "border-red/30 bg-red/[0.06] text-red" },
    { name: "unkey/secrets-rotation", v: "v2.2.0", uses: 7, tag: "SEC", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Module catalog</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 reusable modules · semver-pinned · published to internal registry</div>
        </div>
        <Link to="/app/registry" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ registry</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        {modules.map((m) => (
          <div key={m.name} className="flex items-center gap-3 bg-surface px-4 py-2.5">
            <span className={`grid size-7 shrink-0 place-items-center rounded border font-mono text-[9px] uppercase tracking-wider ${m.cls}`}>{m.tag}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[11px] text-fg">{m.name}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">used by <span className="mono-num text-fg-muted">{m.uses}</span> stacks</div>
            </div>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{m.v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RUN HISTORY
   ========================================================================= */

type RunAction = "plan" | "apply" | "destroy";
type RunTrigger = "PR-merge" | "manual" | "scheduled";
type RunOutcome = "ok" | "failed" | "blocked" | "applying";

type Run = {
  ts: string;
  stack: string;
  action: RunAction;
  trigger: RunTrigger;
  duration: string;
  outcome: RunOutcome;
  approvedBy?: string;
  approvedByAv?: string;
};

const RUNS: Run[] = [
  { ts: "now", stack: "prod-infra", action: "apply", trigger: "PR-merge", duration: "applying…", outcome: "applying", approvedBy: "chronark", approvedByAv: A.chronark },
  { ts: "14m ago", stack: "prod-infra", action: "plan", trigger: "PR-merge", duration: "42s", outcome: "ok", approvedBy: "auto", approvedByAv: A.chronark },
  { ts: "47m ago", stack: "customer-resources", action: "apply", trigger: "PR-merge", duration: "1m 12s", outcome: "ok", approvedBy: "chronark", approvedByAv: A.chronark },
  { ts: "1h ago", stack: "staging-infra", action: "apply", trigger: "PR-merge", duration: "2m 04s", outcome: "ok", approvedBy: "perkinsjr", approvedByAv: A.perkinsjr },
  { ts: "4h ago", stack: "prod-databases", action: "plan", trigger: "scheduled", duration: "32s", outcome: "ok" },
  { ts: "6h ago", stack: "dns-zones", action: "apply", trigger: "PR-merge", duration: "12s", outcome: "ok", approvedBy: "perkinsjr", approvedByAv: A.perkinsjr },
  { ts: "8h ago", stack: "gateway-rules-prod", action: "apply", trigger: "manual", duration: "47s", outcome: "ok", approvedBy: "chronark", approvedByAv: A.chronark },
  { ts: "1d ago", stack: "monitoring-stack", action: "apply", trigger: "PR-merge", duration: "1m 48s", outcome: "failed", approvedBy: "perkinsjr", approvedByAv: A.perkinsjr },
  { ts: "1d ago", stack: "iam-roles", action: "plan", trigger: "scheduled", duration: "18s", outcome: "ok" },
  { ts: "2d ago", stack: "cdn-edge-config", action: "apply", trigger: "PR-merge", duration: "32s", outcome: "ok", approvedBy: "perkinsjr", approvedByAv: A.perkinsjr },
  { ts: "3d ago", stack: "iam-roles", action: "apply", trigger: "PR-merge", duration: "47s", outcome: "ok", approvedBy: "chronark", approvedByAv: A.chronark },
  { ts: "12d ago", stack: "kms-keys", action: "apply", trigger: "manual", duration: "1m 12s", outcome: "blocked", approvedBy: "chronark", approvedByAv: A.chronark },
];

function actionPill(a: RunAction) {
  if (a === "plan") return "border-cyan/30 bg-cyan/[0.06] text-cyan";
  if (a === "apply") return "border-green/30 bg-green/[0.06] text-green";
  return "border-red/30 bg-red/[0.06] text-red";
}
function outcomePill(o: RunOutcome) {
  if (o === "ok") return "border-green/30 bg-green/[0.06] text-green";
  if (o === "failed") return "border-red/40 bg-red/[0.06] text-red";
  if (o === "applying") return "border-cyan/40 bg-cyan/[0.06] text-cyan";
  return "border-amber/40 bg-amber/[0.06] text-amber";
}

function RunHistory() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Run history</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 most recent runs · all stacks · auto + manual + scheduled</div>
        </div>
        <Link to="/app/deploys" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ all runs</Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_80px_110px_90px_100px_110px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>when</span>
        <span>stack</span>
        <span>action</span>
        <span>trigger</span>
        <span className="text-right">duration</span>
        <span>outcome</span>
        <span>approver</span>
        <span className="text-right">log</span>
      </div>
      {RUNS.map((r, i) => (
        <div key={i} className={`grid grid-cols-[80px_1fr_80px_110px_90px_100px_110px_60px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${r.outcome === "applying" ? "bg-cyan/[0.03]" : r.outcome === "failed" ? "bg-red/[0.03]" : ""}`}>
          <span className="font-mono text-[10px] text-fg-muted">{r.ts}</span>
          <span className="truncate font-mono text-[11px] text-fg">{r.stack}</span>
          <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${actionPill(r.action)}`}>{r.action}</span></span>
          <span className="font-mono text-[10px] text-fg-muted">{r.trigger}</span>
          <span className="mono-num text-right font-mono text-[11px] text-fg">{r.duration}</span>
          <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${outcomePill(r.outcome)}`}>{r.outcome}</span></span>
          <span className="flex items-center gap-1.5 font-mono text-[10px]">
            {r.approvedByAv && r.approvedBy !== "auto" && <img src={r.approvedByAv} alt={r.approvedBy ?? ""} className="!size-4 rounded-full" />}
            <span className="truncate text-fg-muted">{r.approvedBy ?? "—"}</span>
          </span>
          <span className="text-right">
            <Link to="/app/audit" className="font-mono text-[10px] text-fg-dim hover:text-fg">↗</Link>
          </span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   DRIFT SCHEDULE
   ========================================================================= */

function DriftSchedule() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">Drift schedule</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Continuous drift detection · runs every 4h across all stacks</div>
      </div>
      <div className="px-5 py-4">
        <div className="rounded border border-line bg-surface-2/40 p-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">next scheduled scan</span>
            <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] text-amber">drift open</span>
          </div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="mono-num text-[24px] font-semibold tracking-tighter text-fg">2h 14m</span>
            <span className="font-mono text-[10px] text-fg-muted">May 1, 2026 · 06:14 UTC</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded bg-line">
            <div className="h-full bg-cyan" style={{ width: "44%" }} />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
            <span>last scan 1h 46m ago</span>
            <span>4h cycle · 44% elapsed</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[16px] font-semibold text-fg">412</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">scans 30d</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[16px] font-semibold text-amber">14</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">drifts found 30d</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[16px] font-semibold text-cyan">10</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">auto-reconciled</div>
          </div>
        </div>
        <div className="mt-3 space-y-1 text-[11px]">
          <KV k="cadence" v="every 4h · cron 0 */4 * * *" mono />
          <KV k="scope" v="10 active stacks · 142 resources" mono />
          <KV k="on drift" v="open ticket · notify slack #infra" mono />
          <KV k="auto-reconcile" v="enabled for tagged-mutable resources only" mono />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GITOPS CARD
   ========================================================================= */

function GitOpsCard() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">GitOps integration</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Source-of-truth: Git · auto-plan on PR · auto-apply on merge</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] text-green">connected</span>
      </div>
      <div className="px-5 py-4">
        <div className="rounded border border-line bg-surface-2/40 p-3 font-mono text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-fg-muted">repository</span>
            <span className="text-fg">unkey/infra</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg-muted">default branch</span>
            <span className="text-fg">main</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg-muted">webhook</span>
            <span className="text-green">delivered · 2s ago · 200 OK</span>
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-fg-muted">app installation</span>
            <span className="text-fg">unkey-iac-bot</span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-fg">47</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">PRs merged 30d</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-fg">412</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">auto-plans 30d</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 p-2">
            <div className="mono-num text-[18px] font-semibold tracking-tighter text-green">98%</div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">apply success</div>
          </div>
        </div>
        <div className="mt-3 space-y-1 text-[11px]">
          <KV k="auto-plan on" v="pull-request open + push" mono />
          <KV k="auto-apply on" v="merge to main · prod stacks gated" mono />
          <KV k="commit signing" v="required · GPG verified" mono ok />
          <KV k="branch protection" v="2 reviewers · status checks · linear" mono ok />
          <KV k="codeowners" v="@chronark @perkinsjr (infra/)" mono />
        </div>
        <div className="mt-3 flex gap-2">
          <Link to="/app/deploys" className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-center text-[11px] hover:bg-surface-2">↗ recent deploys</Link>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] hover:bg-surface-2">⚙ webhook settings</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   POLICIES (policies-as-code)
   ========================================================================= */

function Policies() {
  const policies = [
    { id: "pol-no-public-s3", name: "no public S3 bucket", evals: "47", violations: "0", framework: "SOC2 · CC6.1", state: "enforced", cls: "text-green" },
    { id: "pol-rds-encrypted", name: "all RDS encrypted at rest", evals: "112", violations: "0", framework: "PCI-DSS 3.5", state: "enforced", cls: "text-green" },
    { id: "pol-no-default-vpc", name: "no default-VPC resources", evals: "84", violations: "1", framework: "internal", state: "enforced", cls: "text-amber" },
    { id: "pol-required-tags", name: "required tags · team + environment", evals: "142", violations: "2", framework: "internal", state: "enforced", cls: "text-amber" },
    { id: "pol-deny-destroy-pinned", name: "deny destroy of compliance-pinned resources", evals: "12", violations: "0", framework: "SOC2 · CC8.1", state: "enforced", cls: "text-green" },
    { id: "pol-max-3-natgw", name: "max 3 NAT gateways per region", evals: "4", violations: "0", framework: "cost", state: "enforced", cls: "text-green" },
    { id: "pol-iam-no-wildcard", name: "no wildcard (*) IAM actions", evals: "84", violations: "1", framework: "least-privilege", state: "enforced", cls: "text-amber" },
    { id: "pol-cmk-required", name: "all secrets encrypted with customer-managed KMS", evals: "27", violations: "0", framework: "FedRAMP SC-13", state: "enforced", cls: "text-green" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Policies-as-code</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 policy rules · evaluated on every plan · violations block apply</div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted">last 24h: <span className="mono-num text-fg">412</span> evals · <span className="mono-num text-amber">4</span> blocked</span>
          <Link to="/app/compliance" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ compliance</Link>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_90px_90px_140px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>rule</span>
        <span className="text-right">evals 24h</span>
        <span className="text-right">violations</span>
        <span>framework</span>
        <span>state</span>
      </div>
      {policies.map((p) => (
        <div key={p.id} className="grid grid-cols-[1fr_90px_90px_140px_90px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
          <span className="flex min-w-0 items-center gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-muted">P</span>
            <span className="min-w-0 flex-1">
              <div className="truncate text-[12px] text-fg">{p.name}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{p.id}</div>
            </span>
          </span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{p.evals}</span>
          <span className={`mono-num text-right text-[11px] ${p.violations === "0" ? "text-fg-dim" : "text-amber"}`}>{p.violations}</span>
          <span className="font-mono text-[10px] text-fg-muted">{p.framework}</span>
          <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${p.cls === "text-green" ? "border-green/30 bg-green/[0.06] text-green" : "border-amber/40 bg-amber/[0.06] text-amber"}`}>{p.state}</span></span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-dim">
        engine: OPA + Sentinel · sources: policy/* · 412 evaluations 24h · 4 violations blocked apply · last edit 2d ago by chronark
      </div>
    </section>
  );
}

/* =========================================================================
   COST FORECAST
   ========================================================================= */

function CostForecast() {
  const points = 12;
  const current: number[] = [];
  const projected: number[] = [];
  for (let i = 0; i < points; i++) {
    current.push(38 + Math.sin(i / 2) * 3 + i * 0.4);
    projected.push(38 + Math.sin(i / 2) * 3 + i * 0.4 + (i > 4 ? 1 + (i - 4) * 0.6 : 0));
  }
  const path = (vals: number[]) => vals.map((v, i) => {
    const x = (i / (points - 1)) * 280;
    const y = 64 - (v / 60) * 56;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Cost forecast</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Monthly projection · current vs assuming this plan applies</div>
        </div>
        <Link to="/app/cost" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ cost</Link>
      </div>
      <div className="px-5 py-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded border border-line bg-surface-2/40 p-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">current monthly</div>
            <div className="mono-num mt-1 text-[24px] font-semibold tracking-tighter text-fg">$1,842</div>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">trailing 30d run-rate · 142 resources</div>
          </div>
          <div className="rounded border border-cyan/30 bg-cyan/[0.04] p-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">if plan applies</div>
            <div className="mono-num mt-1 text-[24px] font-semibold tracking-tighter text-cyan">$1,889</div>
            <div className="mt-1 font-mono text-[10px] text-cyan/80">+$47/mo · +2.5% · 148 resources</div>
          </div>
        </div>
        <div className="mt-3 overflow-hidden rounded border border-line bg-surface-2/40 p-3">
          <svg viewBox="0 0 280 70" className="w-full" preserveAspectRatio="none" style={{ height: 110 }}>
            <path d={path(current)} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeDasharray="3 3" />
            <path d={path(projected)} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div className="mt-1 flex items-center justify-between font-mono text-[9px]">
            <span className="text-fg-dim">Apr 1</span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-fg-dim"><span className="size-1.5 rounded-full bg-fg-dim" />current</span>
              <span className="inline-flex items-center gap-1 text-cyan"><span className="size-1.5 rounded-full bg-cyan" />projected</span>
            </span>
            <span className="text-fg-dim">May 12</span>
          </div>
        </div>
        <div className="mt-3 space-y-1 text-[11px]">
          <KV k="annualized impact" v="+$564/yr" mono />
          <KV k="biggest contributor" v="aws_db_instance.primary_replica_fra1 (+$184/mo)" mono />
          <KV k="savings opportunities" v="2 idle NAT gateways · -$96/mo possible" mono />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DISASTER RECOVERY
   ========================================================================= */

function DisasterRecovery() {
  const backups = [
    { ts: "now", serial: "3,184", size: "412 KB", checksum: "sha256:a8f4c2e9", state: "current" },
    { ts: "1h ago", serial: "3,183", size: "412 KB", checksum: "sha256:1b3d7f21", state: "ok" },
    { ts: "2h ago", serial: "3,182", size: "411 KB", checksum: "sha256:c84ea2bb", state: "ok" },
    { ts: "3h ago", serial: "3,181", size: "411 KB", checksum: "sha256:9d12fa48", state: "ok" },
    { ts: "4h ago", serial: "3,180", size: "411 KB", checksum: "sha256:42b78c1e", state: "ok" },
    { ts: "5h ago", serial: "3,179", size: "411 KB", checksum: "sha256:7f014e22", state: "ok" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Disaster recovery</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">State-file backups · 1h cadence · 90-day retention · cross-region</div>
        </div>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[10px] text-green">healthy</span>
      </div>
      <div className="grid grid-cols-3 gap-px bg-line">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">cadence</div>
          <div className="mono-num mt-1 text-[18px] font-semibold tracking-tighter text-fg">every 1h</div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">cron 0 * * * *</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">retention</div>
          <div className="mono-num mt-1 text-[18px] font-semibold tracking-tighter text-fg">90d</div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">2,160 snapshots max</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">replicas</div>
          <div className="mono-num mt-1 text-[18px] font-semibold tracking-tighter text-fg">iad1 · fra1</div>
          <div className="mt-1 font-mono text-[10px] text-green">in sync · 84ms lag</div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="grid grid-cols-[80px_80px_80px_1fr_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>when</span>
          <span>serial</span>
          <span className="text-right">size</span>
          <span>checksum</span>
          <span>state</span>
          <span className="text-right">restore</span>
        </div>
        {backups.map((b) => (
          <div key={b.serial} className={`grid grid-cols-[80px_80px_80px_1fr_70px_70px] items-center gap-3 border-t border-line px-4 py-1.5 text-xs ${b.state === "current" ? "bg-cyan/[0.03]" : ""}`}>
            <span className="font-mono text-[10px] text-fg-muted">{b.ts}</span>
            <span className="mono-num font-mono text-[10px] text-fg">{b.serial}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-muted">{b.size}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{b.checksum}</span>
            <span><span className={`inline-flex rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${b.state === "current" ? "border-cyan/40 bg-cyan/[0.06] text-cyan" : "border-green/30 bg-green/[0.06] text-green"}`}>{b.state}</span></span>
            <span className="text-right">
              <button className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted hover:text-fg">↶</button>
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-dim">
        rpo: 1h · rto: ~12 min (state restore) · last DR drill 18d ago · runbook /app/incidents/dr-state-loss
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function KV({ k, v, mono, ok, warn }: { k: string; v: string; mono?: boolean; ok?: boolean; warn?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="font-mono text-[10px] text-fg-muted">{k}</span>
      <span className={`min-w-0 truncate ${mono ? "font-mono text-[10px]" : ""} ${ok ? "text-green" : warn ? "text-amber" : "text-fg"}`}>{v}</span>
    </div>
  );
}
