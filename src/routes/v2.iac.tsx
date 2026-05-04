import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/iac")({
  component: IacPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function IacPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
      <Header />
      <HeroPlan />
      <FleetOverview />
      <PlanDetails />
      <DriftSection />
      <StateAndModules />
      <RunsAndGitOps />
      <PoliciesSection />
      <CostAndDR />
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  blurb,
  right,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6 border-b border-line pb-5">
      <div className="min-w-0">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-[1.15] tracking-tight text-fg">
          {title}
        </h2>
        {blurb && (
          <p className="mt-1.5 max-w-2xl text-[14px] text-fg-muted">{blurb}</p>
        )}
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}

function KV({
  k,
  v,
  mono,
  ok,
  warn,
}: {
  k: string;
  v: string;
  mono?: boolean;
  ok?: boolean;
  warn?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-2 last:border-b-0">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {k}
      </span>
      <span
        className={`min-w-0 truncate text-right ${mono ? "font-mono text-[12px]" : "text-[13px]"} ${
          ok ? "text-green" : warn ? "text-amber" : "text-fg"
        }`}
      >
        {v}
      </span>
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-8 pt-2">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Infrastructure-as-Code</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0 max-w-3xl">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
              Infrastructure-as-Code
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/40 bg-amber/[0.08] px-2.5 py-0.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber">
                drift detected
              </span>
            </span>
          </div>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Every cloud resource declared in code, planned in pull requests, and
            applied through GitOps.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Refresh drift
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Import resources
          </button>
          <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New stack
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — pending plan
   ========================================================================= */

function HeroPlan() {
  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Awaiting your review</Eyebrow>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.1] tracking-tight">
            One production plan needs approval
          </h2>
        </div>
        <Link
          to="/v2/deploys"
          className="text-[13px] text-fg-muted hover:text-fg"
        >
          Run logs
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-cyan/40 bg-gradient-to-b from-cyan/[0.04] to-surface">
        <div className="grid gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
          {/* Left — context + headline number */}
          <div className="bg-surface p-8">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-cyan/40 bg-cyan/[0.08] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
                plan · pending review
              </span>
              <span className="font-mono text-[12px] text-fg-dim">
                run #4218
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md border border-purple/40 bg-purple/[0.06] font-mono text-[12px] font-semibold text-purple">
                TF
              </span>
              <h3 className="font-mono text-[28px] font-semibold tracking-tight text-fg">
                prod-infra
              </h3>
              <span className="rounded-md border border-red/30 bg-red/[0.04] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-red">
                production
              </span>
            </div>

            <p className="mt-4 text-[14px] text-fg-muted">
              <span className="text-fg">perkinsjr</span> merged{" "}
              <code className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[12px] text-fg">
                a8f4c2e
              </code>{" "}
              into <span className="text-fg">master</span>, auto-plan finished
              in <span className="mono-num text-fg">42s</span>.
            </p>
            <p className="mt-1.5 font-mono text-[12px] text-fg-dim">
              "feat(db): bump primary postgres to v15 + drop legacy billing
              kms"
            </p>

            <div className="mt-6 grid grid-cols-4 gap-px overflow-hidden rounded-xl border border-line bg-line">
              <PlanTile sym="+" tone="green" count="4" label="add" />
              <PlanTile sym="~" tone="cyan" count="8" label="update" />
              <PlanTile sym="-" tone="red" count="1" label="destroy" emphasize />
              <PlanTile sym="=" tone="zinc" count="142" label="unchanged" />
            </div>
          </div>

          {/* Right — approval gate */}
          <div className="bg-surface p-8">
            <Eyebrow>Approval gate</Eyebrow>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-amber">
                1
              </span>
              <span className="text-[16px] text-fg-muted">of 2 approvers</span>
            </div>
            <p className="mt-2 text-[13px] text-fg-muted">
              Production policy requires two reviewers. Apply is blocked until
              the second approves.
            </p>

            <div className="mt-6 space-y-2.5">
              <ApproverRow
                avatar={A.chronark}
                name="chronark"
                tone="green"
                label="approved"
                detail='"DB upgrade window verified · KMS replacement key staged" · 8m ago'
              />
              <ApproverRow
                avatar={A.perkinsjr}
                name="perkinsjr"
                tone="amber"
                label="pending"
                detail="notified 14m ago · last seen 2m ago"
              />
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button className="rounded-md bg-fg px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
                Approve and apply
              </button>
              <div className="flex gap-2">
                <button className="flex-1 rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-2 text-[12px] font-medium text-amber hover:bg-amber/10">
                  Request changes
                </button>
                <button className="flex-1 rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[12px] font-medium text-red hover:bg-red/10">
                  Reject
                </button>
              </div>
            </div>
            <p className="mt-3 font-mono text-[11px] text-fg-dim">
              Apply will run on approve · ~3–5 min · ETA window 02:14 UTC
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlanTile({
  sym,
  tone,
  count,
  label,
  emphasize,
}: {
  sym: string;
  tone: "red" | "cyan" | "green" | "zinc";
  count: string;
  label: string;
  emphasize?: boolean;
}) {
  const cls =
    tone === "red"
      ? "text-red"
      : tone === "cyan"
        ? "text-cyan"
        : tone === "green"
          ? "text-green"
          : "text-fg-muted";
  return (
    <div
      className={`bg-surface p-4 ${emphasize ? "ring-1 ring-inset ring-red/30" : ""}`}
    >
      <div className="flex items-center gap-1.5">
        <span className={`font-mono text-[13px] font-semibold ${cls}`}>
          {sym}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {label}
        </span>
      </div>
      <div
        className={`mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight ${cls}`}
      >
        {count}
      </div>
    </div>
  );
}

function ApproverRow({
  avatar,
  name,
  tone,
  label,
  detail,
}: {
  avatar: string;
  name: string;
  tone: "green" | "amber";
  label: string;
  detail: string;
}) {
  const ring =
    tone === "green"
      ? "border-green/30 bg-green/[0.04]"
      : "border-amber/30 bg-amber/[0.04]";
  const pill =
    tone === "green"
      ? "border-green/40 text-green"
      : "border-amber/40 text-amber";
  return (
    <div className={`flex items-center gap-3 rounded-md border px-3 py-2.5 ${ring}`}>
      <img src={avatar} alt={name} className="!size-8 rounded-full" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[13px] text-fg">{name}</span>
          <span
            className={`rounded border bg-transparent px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${pill}`}
          >
            {label}
          </span>
        </div>
        <p className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">
          {detail}
        </p>
      </div>
    </div>
  );
}

/* =========================================================================
   FLEET OVERVIEW — simple stats + stacks table
   ========================================================================= */

function FleetOverview() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Fleet"
        title="Twelve stacks across the production estate"
        blurb="Every resource you own, grouped by the stack that defines it. Drift and pending plans surface here first."
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Resources tracked"
          value="142"
          delta="+8 vs previous plan"
          tone="up"
        />
        <BigStat
          label="Drifted resources"
          value="4"
          delta="across 3 stacks"
          tone="amber"
        />
        <BigStat
          label="Apply success · 30d"
          value="98%"
          delta="412 of 421 runs"
          tone="up"
        />
      </div>

      <StacksTable />
    </section>
  );
}

function BigStat({
  label,
  value,
  delta,
  tone,
}: {
  label: string;
  value: string;
  delta: string;
  tone: "up" | "amber" | "neutral";
}) {
  const valueCls =
    tone === "amber" ? "text-amber" : "text-fg";
  const deltaCls =
    tone === "up"
      ? "text-green"
      : tone === "amber"
        ? "text-amber"
        : "text-fg-muted";
  return (
    <div className="bg-surface p-7">
      <Eyebrow>{label}</Eyebrow>
      <div
        className={`mono-num mt-3 text-[32px] font-semibold leading-none tracking-tight ${valueCls}`}
      >
        {value}
      </div>
      <div className={`mono-num mt-2 text-[12px] ${deltaCls}`}>{delta}</div>
    </div>
  );
}

type StackStatus =
  | "clean"
  | "drift-detected"
  | "applying"
  | "locked"
  | "errored";
type Provider =
  | "Terraform 1.7"
  | "Pulumi 3.110"
  | "CDKTF 0.20"
  | "OpenTofu 1.8"
  | "Crossplane 1.16";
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
  {
    name: "prod-infra",
    provider: "Terraform 1.7",
    resources: 47,
    lastApplied: "14m ago",
    drift: 0,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "production",
    status: "applying",
    selected: true,
  },
  {
    name: "staging-infra",
    provider: "Terraform 1.7",
    resources: 38,
    lastApplied: "1h ago",
    drift: 0,
    ownerAv: A.perkinsjr,
    owner: "perkinsjr",
    env: "staging",
    status: "clean",
  },
  {
    name: "prod-databases",
    provider: "Terraform 1.7",
    resources: 12,
    lastApplied: "4h ago",
    drift: 2,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "production",
    status: "drift-detected",
  },
  {
    name: "cdn-edge-config",
    provider: "Pulumi 3.110",
    resources: 18,
    lastApplied: "2d ago",
    drift: 0,
    ownerAv: A.perkinsjr,
    owner: "perkinsjr",
    env: "production",
    status: "clean",
  },
  {
    name: "gateway-rules-prod",
    provider: "CDKTF 0.20",
    resources: 22,
    lastApplied: "8h ago",
    drift: 1,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "production",
    status: "drift-detected",
  },
  {
    name: "kms-keys",
    provider: "Terraform 1.7",
    resources: 14,
    lastApplied: "12d ago",
    drift: 0,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "shared",
    status: "locked",
  },
  {
    name: "iam-roles",
    provider: "Terraform 1.7",
    resources: 41,
    lastApplied: "3d ago",
    drift: 1,
    ownerAv: A.perkinsjr,
    owner: "perkinsjr",
    env: "shared",
    status: "drift-detected",
  },
  {
    name: "dns-zones",
    provider: "OpenTofu 1.8",
    resources: 28,
    lastApplied: "6h ago",
    drift: 0,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "shared",
    status: "clean",
  },
  {
    name: "customer-resources",
    provider: "Crossplane 1.16",
    resources: 84,
    lastApplied: "47m ago",
    drift: 0,
    ownerAv: A.chronark,
    owner: "chronark",
    env: "production",
    status: "clean",
  },
  {
    name: "monitoring-stack",
    provider: "Pulumi 3.110",
    resources: 31,
    lastApplied: "1d ago",
    drift: 0,
    ownerAv: A.perkinsjr,
    owner: "perkinsjr",
    env: "shared",
    status: "errored",
  },
];

function statusPill(s: StackStatus) {
  if (s === "clean") return "border-green/30 bg-green/[0.06] text-green";
  if (s === "drift-detected")
    return "border-amber/40 bg-amber/[0.06] text-amber";
  if (s === "applying") return "border-cyan/40 bg-cyan/[0.06] text-cyan";
  if (s === "locked") return "border-line-strong bg-surface-2 text-fg-muted";
  return "border-red/40 bg-red/[0.06] text-red";
}

function envTone(e: Env) {
  if (e === "production") return "text-red";
  if (e === "staging") return "text-amber";
  if (e === "development") return "text-cyan";
  return "text-fg-muted";
}

function providerBadge(p: Provider) {
  if (p.startsWith("Terraform"))
    return { i: "TF", cls: "border-purple/30 bg-purple/[0.06] text-purple" };
  if (p.startsWith("Pulumi"))
    return { i: "P", cls: "border-blue/30 bg-blue/[0.06] text-blue" };
  if (p.startsWith("CDKTF"))
    return { i: "CDK", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" };
  if (p.startsWith("OpenTofu"))
    return { i: "OT", cls: "border-green/30 bg-green/[0.06] text-green" };
  return { i: "XP", cls: "border-amber/30 bg-amber/[0.06] text-amber" };
}

function StacksTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
        <div className="flex items-center gap-1">
          {[
            ["All", "12", true],
            ["Drift", "4", false],
            ["Applying", "1", false],
            ["Errored", "1", false],
          ].map(([l, n, a]) => (
            <button
              key={l as string}
              className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[12px] font-medium ${
                a
                  ? "bg-surface-2 text-fg"
                  : "text-fg-muted hover:text-fg"
              }`}
            >
              {l as string}
              <span className="font-mono text-[11px] text-fg-dim">
                {n as string}
              </span>
            </button>
          ))}
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Refresh all
        </button>
      </div>
      <div className="grid grid-cols-[1.6fr_120px_90px_140px_120px_60px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Stack</span>
        <span>Provider</span>
        <span className="text-right">Resources</span>
        <span>Last applied</span>
        <span>Status</span>
        <span className="text-right">Owner</span>
      </div>
      {STACKS.map((s) => (
        <StackRow key={s.name} s={s} />
      ))}
    </div>
  );
}

function StackRow({ s }: { s: Stack }) {
  const tp = providerBadge(s.provider);
  return (
    <div
      className={`grid grid-cols-[1.6fr_120px_90px_140px_120px_60px] items-center gap-4 border-t border-line/70 px-6 py-4 text-[13px] hover:bg-surface-2 ${
        s.selected ? "bg-cyan/[0.025]" : ""
      } ${s.status === "errored" ? "bg-red/[0.025]" : ""}`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`grid size-7 shrink-0 place-items-center rounded-md border font-mono text-[10px] uppercase tracking-wider ${tp.cls}`}
        >
          {tp.i}
        </span>
        <span className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] text-fg">
              {s.name}
            </span>
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${envTone(s.env)}`}
            >
              {s.env}
            </span>
            {s.drift > 0 && (
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                {s.drift} drift
              </span>
            )}
          </div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
            stacks/{s.name}.tf
          </div>
        </span>
      </span>
      <span className="font-mono text-[11px] text-fg-muted">{s.provider}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg">
        {s.resources}
      </span>
      <span className="font-mono text-[11px] text-fg-muted">
        {s.lastApplied}
      </span>
      <span>
        <span
          className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusPill(s.status)}`}
        >
          {s.status}
        </span>
      </span>
      <span className="flex justify-end">
        <img
          src={s.ownerAv}
          alt={s.owner}
          className="!size-6 rounded-full"
          title={s.owner}
        />
      </span>
    </div>
  );
}

/* =========================================================================
   PLAN DETAILS — diffs, code, cost, risks
   ========================================================================= */

function PlanDetails() {
  return (
    <section className="space-y-10">
      <SectionHeader
        eyebrow="Plan #4218"
        title="What changes if this applies"
        blurb="Sixteen resources touched. One destroy and one forced replacement carry the weight; everything else is in-place."
        right={
          <>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2">
              Re-plan
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2">
              Download tfplan
            </button>
          </>
        }
      />

      <ResourceDiffList />

      <CostChange />

      <CodePreview />

      <RiskIndicators />
    </section>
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
    address: "aws_kms_key.legacy_billing_key",
    severity: "danger",
    snippet: (
      <>
        <DiffLine n="84" tone="red" prefix="-">
          resource &quot;aws_kms_key&quot; &quot;legacy_billing_key&quot; {"{"}
        </DiffLine>
        <DiffLine n="85" tone="red" prefix="-">
          {'  description = "billing legacy 2022"'}
        </DiffLine>
        <DiffLine n="86" tone="red" prefix="-">
          {"  deletion_window_in_days = 7"}
        </DiffLine>
        <DiffLine n="87" tone="red" prefix="-">
          {"  enable_key_rotation = true"}
        </DiffLine>
        <DiffLine n="88" tone="red" prefix="-">
          {"}"}
        </DiffLine>
      </>
    ),
    why: "Pending-deletion window: 7d. After that, ciphertext encrypted with this key is unrecoverable.",
  },
  {
    id: "r2",
    action: "UPDATE",
    type: "aws_db_instance",
    address: "aws_db_instance.primary",
    severity: "danger",
    forcesReplace: true,
    snippet: (
      <>
        <DiffLine n="142" tone="dim">
          resource &quot;aws_db_instance&quot; &quot;primary&quot; {"{"}
        </DiffLine>
        <DiffLine n="143" tone="dim">
          {'  identifier = "prod-postgres-primary"'}
        </DiffLine>
        <DiffLine n="144" tone="red" prefix="-">
          {'  engine_version = "14.11"'}
        </DiffLine>
        <DiffLine n="145" tone="green" prefix="+">
          {'  engine_version = "15.5" # forces replacement'}
        </DiffLine>
        <DiffLine n="146" tone="dim">
          {'  instance_class = "db.r6g.4xlarge"'}
        </DiffLine>
      </>
    ),
    why: "Engine major-version bump triggers blue/green replacement. ~4 min downtime expected.",
  },
  {
    id: "r3",
    action: "ADD",
    type: "aws_db_instance",
    address: "aws_db_instance.primary_replica_fra1",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="184" tone="green" prefix="+">
          resource &quot;aws_db_instance&quot; &quot;primary_replica_fra1&quot;{" "}
          {"{"}
        </DiffLine>
        <DiffLine n="185" tone="green" prefix="+">
          {"  replicate_source_db = aws_db_instance.primary.arn"}
        </DiffLine>
        <DiffLine n="186" tone="green" prefix="+">
          {'  region = "fra1"'}
        </DiffLine>
        <DiffLine n="187" tone="green" prefix="+">
          {'  instance_class = "db.r6g.2xlarge"'}
        </DiffLine>
        <DiffLine n="188" tone="green" prefix="+">
          {"}"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r4",
    action: "UPDATE",
    type: "cloudflare_record",
    address: "cloudflare_record.api_unkey_dev",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">
          resource &quot;cloudflare_record&quot; &quot;api_unkey_dev&quot;{" "}
          {"{"}
        </DiffLine>
        <DiffLine n="219" tone="dim">
          {'  name = "api"'}
        </DiffLine>
        <DiffLine n="220" tone="red" prefix="-">
          {"  ttl = 300"}
        </DiffLine>
        <DiffLine n="221" tone="green" prefix="+">
          {"  ttl = 60"}
        </DiffLine>
        <DiffLine n="222" tone="dim">
          {"  proxied = true"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r5",
    action: "ADD",
    type: "unkey_api",
    address: "unkey_api.payments_v2",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="312" tone="green" prefix="+">
          resource &quot;unkey_api&quot; &quot;payments_v2&quot; {"{"}
        </DiffLine>
        <DiffLine n="313" tone="green" prefix="+">
          {'  name = "payments-v2"'}
        </DiffLine>
        <DiffLine n="314" tone="green" prefix="+">
          {"  workspace_id = unkey_workspace.chronark.id"}
        </DiffLine>
        <DiffLine n="315" tone="green" prefix="+">
          {"  ip_whitelist = []"}
        </DiffLine>
        <DiffLine n="316" tone="green" prefix="+">
          {"}"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r6",
    action: "UPDATE",
    type: "unkey_gateway_rule",
    address: "unkey_gateway_rule.rate_limit_global",
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="412" tone="dim">
          resource &quot;unkey_gateway_rule&quot;
          &quot;rate_limit_global&quot; {"{"}
        </DiffLine>
        <DiffLine n="413" tone="red" prefix="-">
          {"  limit = 1000"}
        </DiffLine>
        <DiffLine n="414" tone="green" prefix="+">
          {"  limit = 2500"}
        </DiffLine>
        <DiffLine n="415" tone="red" prefix="-">
          {'  window = "1m"'}
        </DiffLine>
        <DiffLine n="416" tone="green" prefix="+">
          {'  window = "1m"'}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r7",
    action: "MOVE",
    type: "aws_s3_bucket",
    address:
      "module.storage.aws_s3_bucket.audit → module.audit.aws_s3_bucket.archive",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="48" tone="amber" prefix="@">
          moved {"{"}
        </DiffLine>
        <DiffLine n="49" tone="amber" prefix="@">
          {"  from = module.storage.aws_s3_bucket.audit"}
        </DiffLine>
        <DiffLine n="50" tone="amber" prefix="@">
          {"  to   = module.audit.aws_s3_bucket.archive"}
        </DiffLine>
        <DiffLine n="51" tone="amber" prefix="@">
          {"}"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r8",
    action: "UPDATE",
    type: "aws_iam_role_policy",
    address: "aws_iam_role_policy.gateway_executor",
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">
          policy = jsonencode({"{"}
        </DiffLine>
        <DiffLine n="219" tone="red" prefix="-">
          {'  Action = ["kms:Decrypt", "kms:GenerateDataKey"]'}
        </DiffLine>
        <DiffLine n="220" tone="green" prefix="+">
          {
            '  Action = ["kms:Decrypt", "kms:GenerateDataKey", "kms:DescribeKey"]'
          }
        </DiffLine>
        <DiffLine n="221" tone="dim">
          {"  Resource = aws_kms_key.prod_postgres.arn"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r9",
    action: "ADD",
    type: "unkey_dns_record",
    address: "unkey_dns_record.status_page",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="612" tone="green" prefix="+">
          resource &quot;unkey_dns_record&quot; &quot;status_page&quot; {"{"}
        </DiffLine>
        <DiffLine n="613" tone="green" prefix="+">
          {'  zone = "unkey.dev"'}
        </DiffLine>
        <DiffLine n="614" tone="green" prefix="+">
          {'  name = "status"'}
        </DiffLine>
        <DiffLine n="615" tone="green" prefix="+">
          {'  type = "CNAME"'}
        </DiffLine>
        <DiffLine n="616" tone="green" prefix="+">
          {'  value = "status.statuspage.io"'}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r10",
    action: "UPDATE",
    type: "aws_security_group_rule",
    address: "aws_security_group_rule.gateway_ingress",
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="84" tone="dim">
          resource &quot;aws_security_group_rule&quot;
          &quot;gateway_ingress&quot; {"{"}
        </DiffLine>
        <DiffLine n="85" tone="red" prefix="-">
          {'  cidr_blocks = ["10.0.0.0/16"]'}
        </DiffLine>
        <DiffLine n="86" tone="green" prefix="+">
          {'  cidr_blocks = ["10.0.0.0/16", "10.4.0.0/16"]'}
        </DiffLine>
        <DiffLine n="87" tone="dim">
          {"  from_port = 443"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r11",
    action: "UPDATE",
    type: "aws_cloudwatch_log_group",
    address: "aws_cloudwatch_log_group.gateway",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="148" tone="dim">
          resource &quot;aws_cloudwatch_log_group&quot; &quot;gateway&quot;{" "}
          {"{"}
        </DiffLine>
        <DiffLine n="149" tone="red" prefix="-">
          {"  retention_in_days = 30"}
        </DiffLine>
        <DiffLine n="150" tone="green" prefix="+">
          {"  retention_in_days = 90"}
        </DiffLine>
        <DiffLine n="151" tone="dim">
          {"  kms_key_id = aws_kms_key.audit.arn"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r12",
    action: "UPDATE",
    type: "aws_lb",
    address: "aws_lb.gateway_alb",
    severity: "warn",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">
          resource &quot;aws_lb&quot; &quot;gateway_alb&quot; {"{"}
        </DiffLine>
        <DiffLine n="219" tone="red" prefix="-">
          {"  idle_timeout = 60"}
        </DiffLine>
        <DiffLine n="220" tone="green" prefix="+">
          {"  idle_timeout = 120"}
        </DiffLine>
        <DiffLine n="221" tone="dim">
          {"  drop_invalid_header_fields = true"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r13",
    action: "ADD",
    type: "aws_wafv2_web_acl",
    address: "aws_wafv2_web_acl.api_protect",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="412" tone="green" prefix="+">
          resource &quot;aws_wafv2_web_acl&quot; &quot;api_protect&quot; {"{"}
        </DiffLine>
        <DiffLine n="413" tone="green" prefix="+">
          {'  name = "api-protect"'}
        </DiffLine>
        <DiffLine n="414" tone="green" prefix="+">
          {'  scope = "REGIONAL"'}
        </DiffLine>
        <DiffLine n="415" tone="green" prefix="+">
          {"  default_action {"} allow {"{}"} {"}"}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r14",
    action: "UPDATE",
    type: "unkey_api",
    address: "unkey_api.production",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="218" tone="dim">
          resource &quot;unkey_api&quot; &quot;production&quot; {"{"}
        </DiffLine>
        <DiffLine n="219" tone="red" prefix="-">
          {"  ip_whitelist = []"}
        </DiffLine>
        <DiffLine n="220" tone="green" prefix="+">
          {'  ip_whitelist = ["10.0.0.0/16"]'}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r15",
    action: "UPDATE",
    type: "aws_dynamodb_table",
    address: "aws_dynamodb_table.tf_state_lock",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="42" tone="dim">
          resource &quot;aws_dynamodb_table&quot; &quot;tf_state_lock&quot;{" "}
          {"{"}
        </DiffLine>
        <DiffLine n="43" tone="red" prefix="-">
          {'  billing_mode = "PROVISIONED"'}
        </DiffLine>
        <DiffLine n="44" tone="green" prefix="+">
          {'  billing_mode = "PAY_PER_REQUEST"'}
        </DiffLine>
      </>
    ),
  },
  {
    id: "r16",
    action: "ADD",
    type: "unkey_workspace_member",
    address: "unkey_workspace_member.security_team",
    severity: "ok",
    snippet: (
      <>
        <DiffLine n="612" tone="green" prefix="+">
          resource &quot;unkey_workspace_member&quot;
          &quot;security_team&quot; {"{"}
        </DiffLine>
        <DiffLine n="613" tone="green" prefix="+">
          {"  workspace_id = unkey_workspace.chronark.id"}
        </DiffLine>
        <DiffLine n="614" tone="green" prefix="+">
          {'  role = "auditor"'}
        </DiffLine>
        <DiffLine n="615" tone="green" prefix="+">
          {'  email = "security@unkey.dev"'}
        </DiffLine>
      </>
    ),
  },
];

function actionChip(a: DiffAction) {
  if (a === "ADD")
    return { sym: "+", cls: "border-green/40 bg-green/[0.08] text-green" };
  if (a === "UPDATE")
    return { sym: "~", cls: "border-cyan/40 bg-cyan/[0.08] text-cyan" };
  if (a === "DESTROY")
    return { sym: "-", cls: "border-red/40 bg-red/[0.08] text-red" };
  return { sym: "@", cls: "border-amber/40 bg-amber/[0.08] text-amber" };
}

function ResourceDiffList() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Eyebrow>Resource diffs · 16</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">
          sorted · severity · destroys first
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {DIFFS.map((d) => (
          <DiffCard key={d.id} d={d} />
        ))}
        <button className="rounded-md border border-dashed border-line bg-surface px-4 py-3 text-left font-mono text-[12px] text-fg-dim hover:bg-surface-2 hover:text-fg-muted">
          + 142 unchanged resources (no diff)
        </button>
      </div>
    </div>
  );
}

function DiffCard({ d }: { d: ResourceDiff }) {
  const a = actionChip(d.action);
  const ringCls =
    d.severity === "danger"
      ? "ring-1 ring-red/40"
      : d.severity === "warn"
        ? "ring-1 ring-amber/30"
        : "";
  return (
    <div
      className={`overflow-hidden rounded-lg border border-line bg-surface ${ringCls}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className={`grid size-5 shrink-0 place-items-center rounded border font-mono text-[11px] font-semibold ${a.cls}`}
          >
            {a.sym}
          </span>
          <span
            className={`rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${a.cls}`}
          >
            {d.action}
          </span>
          <span className="truncate font-mono text-[12px] text-fg">
            {d.address}
          </span>
          {d.forcesReplace && (
            <span className="rounded border border-red/40 bg-red/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">
              forces replacement
            </span>
          )}
        </div>
        <span className="shrink-0 font-mono text-[11px] text-fg-muted">
          {d.type}
        </span>
      </div>
      <div className="bg-surface py-2">{d.snippet}</div>
      {d.why && (
        <div
          className={`border-t border-line px-4 py-2.5 text-[12px] ${
            d.severity === "danger"
              ? "bg-red/[0.04] text-red"
              : d.severity === "warn"
                ? "bg-amber/[0.04] text-amber"
                : "text-fg-muted"
          }`}
        >
          {d.why}
        </div>
      )}
    </div>
  );
}

function DiffLine({
  n,
  tone,
  prefix = " ",
  children,
}: {
  n: string;
  tone: "red" | "green" | "amber" | "dim";
  prefix?: string;
  children: React.ReactNode;
}) {
  const lineCls =
    tone === "red"
      ? "bg-red/[0.06] text-red"
      : tone === "green"
        ? "bg-green/[0.06] text-green"
        : tone === "amber"
          ? "bg-amber/[0.06] text-amber"
          : "text-fg-dim";
  const prefixCls =
    tone === "red"
      ? "text-red"
      : tone === "green"
        ? "text-green"
        : tone === "amber"
          ? "text-amber"
          : "text-fg-dim";
  return (
    <div
      className={`grid grid-cols-[36px_12px_1fr] items-baseline gap-2 px-4 py-0.5 ${lineCls}`}
    >
      <span className="select-none text-right font-mono text-[10px] text-fg-dim/70">
        {n}
      </span>
      <span className={`select-none font-mono text-[11px] ${prefixCls}`}>
        {prefix}
      </span>
      <code className="whitespace-pre font-mono text-[12px]">{children}</code>
    </div>
  );
}

/* ---------- Cost change ---------- */

function CostChange() {
  const items = [
    {
      label: "aws_db_instance.primary_replica_fra1",
      amt: "+$184/mo",
      tone: "red" as const,
    },
    {
      label: "aws_wafv2_web_acl.api_protect",
      amt: "+$12/mo",
      tone: "red" as const,
    },
    {
      label: "aws_kms_key.legacy_billing_key",
      amt: "-$1/mo",
      tone: "green" as const,
    },
    {
      label: "aws_dynamodb_table.tf_state_lock (PAY_PER_REQUEST)",
      amt: "-$8/mo",
      tone: "green" as const,
    },
    {
      label: "aws_cloudwatch_log_group.gateway (90d retention)",
      amt: "+$4/mo",
      tone: "red" as const,
    },
    {
      label: "8 unkey_* resources (free tier)",
      amt: "$0/mo",
      tone: "zinc" as const,
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-8">
      <Eyebrow>Estimated cost change</Eyebrow>
      <div className="mt-3 flex flex-wrap items-baseline gap-4">
        <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-cyan">
          +$47
          <span className="text-[16px] text-fg-muted">/mo</span>
        </span>
        <span className="rounded-md border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] text-cyan">
          +2.5%
        </span>
        <span className="text-[14px] text-fg-muted">
          $1,842 today → $1,889 projected
        </span>
        <Link
          to="/v2/cost"
          className="ml-auto text-[13px] text-fg-muted hover:text-fg"
        >
          Open cost
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
        {items.map((it) => (
          <div
            key={it.label}
            className="flex items-center justify-between gap-3 bg-surface px-4 py-3 font-mono text-[12px]"
          >
            <span className="truncate text-fg-muted">{it.label}</span>
            <span
              className={`mono-num shrink-0 ${
                it.tone === "red"
                  ? "text-red"
                  : it.tone === "green"
                    ? "text-green"
                    : "text-fg-dim"
              }`}
            >
              {it.amt}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-fg-dim">
        Source · Infracost · last refreshed 14m ago · region us-east-1
      </p>
    </div>
  );
}

/* ---------- Code preview ---------- */

function CodePreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
        <div>
          <Eyebrow>Code preview</Eyebrow>
          <p className="mt-2 font-mono text-[12px] text-fg-muted">
            stacks/prod-infra/databases.tf · 28 lines · changed in this plan
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/v2/build"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2"
          >
            Build
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Raw
          </button>
        </div>
      </div>
      <div className="overflow-hidden bg-surface font-mono text-[12px] leading-relaxed">
        <pre className="overflow-x-auto px-6 py-5">
          {`  1  `}
          <span className="text-fg-dim">
            {"// stacks/prod-infra/databases.tf — managed by IaC"}
          </span>
          {`
  2
  3  `}
          <span className="text-purple">terraform</span>
          {` {
  4    `}
          <span className="text-cyan">required_version</span>
          {` = `}
          <span className="text-green">"&gt;= 1.7.0"</span>
          {`
  5    `}
          <span className="text-cyan">required_providers</span>
          {` {
  6      `}
          <span className="text-cyan">aws</span>
          {`        = { `}
          <span className="text-cyan">source</span>
          {` = `}
          <span className="text-green">"hashicorp/aws"</span>
          {`,    `}
          <span className="text-cyan">version</span>
          {` = `}
          <span className="text-green">"~&gt; 5.42"</span>
          {` }
  7      `}
          <span className="text-cyan">cloudflare</span>
          {` = { `}
          <span className="text-cyan">source</span>
          {` = `}
          <span className="text-green">"cloudflare/cloudflare"</span>
          {`, `}
          <span className="text-cyan">version</span>
          {` = `}
          <span className="text-green">"~&gt; 4.30"</span>
          {` }
  8      `}
          <span className="text-cyan">unkey</span>
          {`      = { `}
          <span className="text-cyan">source</span>
          {` = `}
          <span className="text-green">"unkey/unkey"</span>
          {`,         `}
          <span className="text-cyan">version</span>
          {` = `}
          <span className="text-green">"~&gt; 0.18"</span>
          {` }
  9    }
 10  }
 11
 12  `}
          <span className="text-purple">resource</span>
          {` `}
          <span className="text-green">"aws_db_instance"</span>
          {` `}
          <span className="text-green">"primary"</span>
          {` {
 13    `}
          <span className="text-cyan">identifier</span>
          {`              = `}
          <span className="text-green">"prod-postgres-primary"</span>
          {`
 14  `}
          <span className="text-red">{`- engine_version          = "14.11"`}</span>
          {`
 15  `}
          <span className="text-green">{`+ engine_version          = "15.5"`}</span>
          {`  `}
          <span className="text-fg-dim"># forces replacement</span>
          {`
 16    `}
          <span className="text-cyan">instance_class</span>
          {`          = `}
          <span className="text-green">"db.r6g.4xlarge"</span>
          {`
 17    `}
          <span className="text-cyan">allocated_storage</span>
          {`       = `}
          <span className="text-amber">512</span>
          {`
 18    `}
          <span className="text-cyan">storage_encrypted</span>
          {`       = `}
          <span className="text-amber">true</span>
          {`
 19    `}
          <span className="text-cyan">kms_key_id</span>
          {`              = `}
          <span className="text-fg">aws_kms_key.prod_postgres.arn</span>
          {`
 20    `}
          <span className="text-cyan">backup_retention_period</span>
          {` = `}
          <span className="text-amber">30</span>
          {`
 21    `}
          <span className="text-cyan">deletion_protection</span>
          {`     = `}
          <span className="text-amber">true</span>
          {`
 22    `}
          <span className="text-cyan">multi_az</span>
          {`                = `}
          <span className="text-amber">true</span>
          {`
 23
 24    `}
          <span className="text-cyan">tags</span>
          {` = {
 25      `}
          <span className="text-cyan">team</span>
          {`        = `}
          <span className="text-green">"platform"</span>
          {`
 26      `}
          <span className="text-cyan">environment</span>
          {` = `}
          <span className="text-green">"production"</span>
          {`
 27      `}
          <span className="text-cyan">managed_by</span>
          {`  = `}
          <span className="text-green">"iac"</span>
          {`
 28    }
 29  }`}
        </pre>
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 font-mono text-[11px] text-fg-dim">
        <span>
          HCL · pinned to Terraform 1.7.0+ · 3 providers · last edited by
          perkinsjr 14m ago
        </span>
        <span>commit a8f4c2e</span>
      </div>
    </div>
  );
}

/* ---------- Risk indicators ---------- */

function RiskIndicators() {
  const flags = [
    {
      tone: "red" as const,
      t: "DESTROY of aws_kms_key.legacy_billing_key — irreversible after 7-day waiting period",
      check: "manual override required · admin quorum 2-of-5",
    },
    {
      tone: "red" as const,
      t: "aws_db_instance.primary engine_version 14 → 15 — blue/green replacement",
      check:
        "expect ~4 min connection drain · maintenance window scheduled 02:14 UTC",
    },
    {
      tone: "amber" as const,
      t: "Security group ingress widened to extra /16 CIDR",
      check: "review against zero-trust policy",
    },
    {
      tone: "amber" as const,
      t: "IAM policy adds kms:DescribeKey scope",
      check: "principle-of-least-privilege check passes",
    },
    {
      tone: "amber" as const,
      t: "Gateway rate-limit raised 1000 → 2500 RPS",
      check: "downstream capacity confirmed (see /app/capacity)",
    },
    {
      tone: "amber" as const,
      t: "Log retention extended 30d → 90d",
      check: "compliance benefit · cost impact +$4/mo",
    },
    {
      tone: "green" as const,
      t: "All new resources tagged with team=platform + environment=production",
      check: "policy: required-tags · pass",
    },
    {
      tone: "green" as const,
      t: "All RDS instances encrypted at rest with customer-managed KMS",
      check: "policy: encryption-at-rest · pass",
    },
    {
      tone: "green" as const,
      t: "No public S3 buckets introduced",
      check: "policy: no-public-buckets · pass",
    },
    {
      tone: "green" as const,
      t: "No default-VPC resources",
      check: "policy: no-default-vpc · pass",
    },
    {
      tone: "green" as const,
      t: "All resources fit declared region scope",
      check: "policy: region-scope · pass",
    },
    {
      tone: "green" as const,
      t: "Module versions pinned (no floating refs)",
      check: "policy: pinned-versions · pass",
    },
    {
      tone: "green" as const,
      t: "tfsec scan: 0 critical, 0 high",
      check: "scanner v1.28.7 · 412 rules",
    },
    {
      tone: "green" as const,
      t: "Checkov scan: 0 fails",
      check: "748 checks evaluated",
    },
  ];
  const counts = {
    red: flags.filter((f) => f.tone === "red").length,
    amber: flags.filter((f) => f.tone === "amber").length,
    green: flags.filter((f) => f.tone === "green").length,
  };
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Risk indicators</Eyebrow>
          <div className="mt-3 flex items-baseline gap-5">
            <span className="mono-num text-[28px] font-semibold leading-none tracking-tight text-red">
              {counts.red}
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">
                critical
              </span>
            </span>
            <span className="mono-num text-[20px] font-semibold leading-none tracking-tight text-amber">
              {counts.amber}
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">
                review
              </span>
            </span>
            <span className="mono-num text-[20px] font-semibold leading-none tracking-tight text-green">
              {counts.green}
              <span className="ml-1.5 text-[13px] font-normal text-fg-muted">
                pass
              </span>
            </span>
          </div>
        </div>
        <Link
          to="/v2/incidents"
          className="text-[13px] text-fg-muted hover:text-fg"
        >
          Runbook
        </Link>
      </div>
      <div className="mt-6 flex flex-col gap-2">
        {flags.map((f, i) => (
          <div
            key={i}
            className={`flex items-start gap-3 rounded-md border px-4 py-3 text-[13px] ${
              f.tone === "red"
                ? "border-red/30 bg-red/[0.04]"
                : f.tone === "amber"
                  ? "border-amber/30 bg-amber/[0.04]"
                  : "border-line"
            }`}
          >
            <span
              className={`mt-0.5 inline-flex size-1.5 shrink-0 rounded-full ${
                f.tone === "red"
                  ? "bg-red"
                  : f.tone === "amber"
                    ? "bg-amber"
                    : "bg-green"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div
                className={`font-medium ${
                  f.tone === "red"
                    ? "text-red"
                    : f.tone === "amber"
                      ? "text-amber"
                      : "text-fg"
                }`}
              >
                {f.t}
              </div>
              <p className="mt-1 font-mono text-[11px] text-fg-dim">
                {f.check}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   DRIFT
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
  {
    resource: "aws_security_group.gateway_alb",
    stack: "prod-databases",
    field: "ingress[2].cidr_blocks",
    fromCode: '["10.0.0.0/16"]',
    inActual: '["10.0.0.0/16","203.0.113.4/32"]',
    detected: "47m ago",
    changedBy: "console · root user",
  },
  {
    resource: "aws_lambda_function.audit_drain",
    stack: "prod-databases",
    field: "environment.variables.LOG_LEVEL",
    fromCode: '"info"',
    inActual: '"debug"',
    detected: "2h ago",
    changedBy: "console · perkinsjr",
  },
  {
    resource: "cloudflare_record.staging_api",
    stack: "gateway-rules-prod",
    field: "ttl",
    fromCode: "300",
    inActual: "60",
    detected: "4h ago",
    changedBy: "api · ci-token",
  },
  {
    resource: "aws_iam_role.legacy_admin",
    stack: "iam-roles",
    field: "max_session_duration",
    fromCode: "3600",
    inActual: "43200",
    detected: "1d ago",
    changedBy: "console · root user",
  },
];

function DriftSection() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Drift"
        title="Four resources changed outside of code"
        blurb="Continuous drift scans compare every tracked resource against its declaration. Reconcile from code or pull the change back into Git."
        right={
          <>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2">
              Rescan
            </button>
            <Link
              to="/v2/audit"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2"
            >
              Audit changes
            </Link>
          </>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-amber/30 bg-amber/[0.02] divide-y divide-line">
        {DRIFTS.map((d) => (
          <div
            key={d.resource}
            className="grid grid-cols-1 gap-6 px-7 py-6 lg:grid-cols-[1.4fr_1fr_auto]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-amber/40 bg-amber/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
                  drift
                </span>
                <span className="font-mono text-[13px] text-fg">
                  {d.resource}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] text-fg-muted">
                in stack <span className="text-fg">{d.stack}</span> · field{" "}
                <span className="text-fg">{d.field}</span>
              </p>
              <div className="mt-4 overflow-hidden rounded-md border border-line">
                <div className="grid grid-cols-[80px_1fr] bg-red/[0.06] px-3 py-2 font-mono text-[12px]">
                  <span className="text-red">in code</span>
                  <code className="whitespace-pre text-red">{d.fromCode}</code>
                </div>
                <div className="grid grid-cols-[80px_1fr] border-t border-line bg-green/[0.06] px-3 py-2 font-mono text-[12px]">
                  <span className="text-green">in actual</span>
                  <code className="whitespace-pre text-green">
                    {d.inActual}
                  </code>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-2 text-[12px]">
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Detected
                </span>
                <span className="font-mono text-fg">{d.detected}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Changed by
                </span>
                <span className="font-mono text-amber">
                  {d.changedBy ?? "—"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Scope
                </span>
                <span className="font-mono text-fg-dim">single field</span>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3.5 py-2 text-[12px] font-semibold text-cyan hover:bg-cyan/10">
                Reconcile to code
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[12px] hover:bg-surface-2">
                Update code from actual
              </button>
              <Link
                to="/v2/audit"
                className="text-center text-[12px] text-fg-muted hover:text-fg"
              >
                Open audit trail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   STATE & MODULES
   ========================================================================= */

function StateAndModules() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="State and modules"
        title="State health and reusable building blocks"
        blurb="The Terraform state file is encrypted, versioned, and replicated across regions. Modules are the libraries every stack reaches for."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_1fr]">
        <StateFileInfo />
        <ModuleCatalog />
      </div>
    </section>
  );
}

function StateFileInfo() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-7">
      <div className="flex items-center justify-between">
        <Eyebrow>State file · prod-infra</Eyebrow>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-green">
          healthy
        </span>
      </div>
      <p className="mt-3 text-[14px] text-fg-muted">
        S3 backend with DynamoDB locking, encrypted with a customer-managed
        KMS key.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-0 md:grid-cols-2">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Backend
          </div>
          <KV k="type" v="s3" mono />
          <KV k="bucket" v="unkey-tf-state-iad1" mono />
          <KV k="key" v="prod-infra/terraform.tfstate" mono />
          <KV k="region" v="iad1 · replicated to fra1" mono />
          <KV k="lock" v="dynamodb · tf-state-lock" mono />
          <KV k="last lock" v="perkinsjr · 14m ago · 42s" mono />
        </div>
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Encryption
          </div>
          <KV k="encryption" v="SSE-KMS (CMK)" mono ok />
          <KV k="kms key" v="alias/prod-tf-state" mono />
          <KV k="versioning" v="enabled · MFA-delete" mono ok />
          <KV k="size" v="412 KB · 247 versions" mono />
          <KV k="checksum" v="sha256:a8f4c2e9b1d2…" mono />
          <KV k="serial" v="3,184" mono />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4 font-mono text-[11px] text-fg-dim">
        <span>refreshed 14m ago · plan run #4218 · terraform 1.7.4</span>
        <Link
          to="/v2/kms"
          className="rounded-md border border-purple/30 bg-purple/[0.04] px-2.5 py-1 font-mono text-[11px] text-purple hover:bg-purple/[0.08]"
        >
          Open KMS key
        </Link>
      </div>
    </div>
  );
}

function ModuleCatalog() {
  const modules = [
    {
      name: "unkey/postgres-primary",
      v: "v3.4.2",
      uses: 6,
      tag: "DB",
      cls: "border-blue/30 bg-blue/[0.06] text-blue",
    },
    {
      name: "unkey/kms-key-customer",
      v: "v2.1.0",
      uses: 14,
      tag: "KMS",
      cls: "border-purple/30 bg-purple/[0.06] text-purple",
    },
    {
      name: "unkey/cloudflare-zone",
      v: "v1.8.4",
      uses: 8,
      tag: "DNS",
      cls: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    },
    {
      name: "unkey/api-gateway",
      v: "v4.2.1",
      uses: 12,
      tag: "GW",
      cls: "border-amber/30 bg-amber/[0.06] text-amber",
    },
    {
      name: "unkey/audit-pipeline",
      v: "v2.0.7",
      uses: 4,
      tag: "AUD",
      cls: "border-line-strong bg-surface-2 text-fg-muted",
    },
    {
      name: "unkey/iam-role-bundle",
      v: "v1.4.0",
      uses: 18,
      tag: "IAM",
      cls: "border-red/30 bg-red/[0.06] text-red",
    },
    {
      name: "unkey/s3-private-bucket",
      v: "v3.1.2",
      uses: 22,
      tag: "S3",
      cls: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    },
    {
      name: "unkey/vpc-default-prod",
      v: "v2.4.1",
      uses: 3,
      tag: "NET",
      cls: "border-green/30 bg-green/[0.06] text-green",
    },
    {
      name: "unkey/dynamo-tf-lock",
      v: "v1.0.4",
      uses: 2,
      tag: "LOCK",
      cls: "border-line-strong bg-surface-2 text-fg-muted",
    },
    {
      name: "unkey/wafv2-baseline",
      v: "v1.2.0",
      uses: 4,
      tag: "WAF",
      cls: "border-amber/30 bg-amber/[0.06] text-amber",
    },
    {
      name: "unkey/cloudwatch-alarm",
      v: "v3.0.1",
      uses: 38,
      tag: "ALR",
      cls: "border-red/30 bg-red/[0.06] text-red",
    },
    {
      name: "unkey/secrets-rotation",
      v: "v2.2.0",
      uses: 7,
      tag: "SEC",
      cls: "border-purple/30 bg-purple/[0.06] text-purple",
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
        <div>
          <Eyebrow>Module catalog</Eyebrow>
          <p className="mt-2 text-[13px] text-fg-muted">
            12 modules · semver-pinned · internal registry
          </p>
        </div>
        <Link
          to="/v2/registry"
          className="text-[12px] text-fg-muted hover:text-fg"
        >
          Registry
        </Link>
      </div>
      <div className="divide-y divide-line/70">
        {modules.map((m) => (
          <div
            key={m.name}
            className="flex items-center gap-3 px-6 py-3 hover:bg-surface-2"
          >
            <span
              className={`grid size-7 shrink-0 place-items-center rounded-md border font-mono text-[10px] uppercase tracking-wider ${m.cls}`}
            >
              {m.tag}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[12px] text-fg">
                {m.name}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
                used by{" "}
                <span className="mono-num text-fg-muted">{m.uses}</span> stacks
              </div>
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{m.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   RUN HISTORY + GITOPS
   ========================================================================= */

function RunsAndGitOps() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Pipeline"
        title="Recent runs and the GitOps loop"
        blurb="Every change starts as a pull request, gets auto-planned, and applies on merge once policy clears."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <RunHistory />
        <GitOpsCard />
      </div>
      <DriftSchedule />
    </section>
  );
}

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
  {
    ts: "now",
    stack: "prod-infra",
    action: "apply",
    trigger: "PR-merge",
    duration: "applying…",
    outcome: "applying",
    approvedBy: "chronark",
    approvedByAv: A.chronark,
  },
  {
    ts: "14m ago",
    stack: "prod-infra",
    action: "plan",
    trigger: "PR-merge",
    duration: "42s",
    outcome: "ok",
    approvedBy: "auto",
    approvedByAv: A.chronark,
  },
  {
    ts: "47m ago",
    stack: "customer-resources",
    action: "apply",
    trigger: "PR-merge",
    duration: "1m 12s",
    outcome: "ok",
    approvedBy: "chronark",
    approvedByAv: A.chronark,
  },
  {
    ts: "1h ago",
    stack: "staging-infra",
    action: "apply",
    trigger: "PR-merge",
    duration: "2m 04s",
    outcome: "ok",
    approvedBy: "perkinsjr",
    approvedByAv: A.perkinsjr,
  },
  {
    ts: "4h ago",
    stack: "prod-databases",
    action: "plan",
    trigger: "scheduled",
    duration: "32s",
    outcome: "ok",
  },
  {
    ts: "6h ago",
    stack: "dns-zones",
    action: "apply",
    trigger: "PR-merge",
    duration: "12s",
    outcome: "ok",
    approvedBy: "perkinsjr",
    approvedByAv: A.perkinsjr,
  },
  {
    ts: "8h ago",
    stack: "gateway-rules-prod",
    action: "apply",
    trigger: "manual",
    duration: "47s",
    outcome: "ok",
    approvedBy: "chronark",
    approvedByAv: A.chronark,
  },
  {
    ts: "1d ago",
    stack: "monitoring-stack",
    action: "apply",
    trigger: "PR-merge",
    duration: "1m 48s",
    outcome: "failed",
    approvedBy: "perkinsjr",
    approvedByAv: A.perkinsjr,
  },
  {
    ts: "1d ago",
    stack: "iam-roles",
    action: "plan",
    trigger: "scheduled",
    duration: "18s",
    outcome: "ok",
  },
  {
    ts: "2d ago",
    stack: "cdn-edge-config",
    action: "apply",
    trigger: "PR-merge",
    duration: "32s",
    outcome: "ok",
    approvedBy: "perkinsjr",
    approvedByAv: A.perkinsjr,
  },
  {
    ts: "3d ago",
    stack: "iam-roles",
    action: "apply",
    trigger: "PR-merge",
    duration: "47s",
    outcome: "ok",
    approvedBy: "chronark",
    approvedByAv: A.chronark,
  },
  {
    ts: "12d ago",
    stack: "kms-keys",
    action: "apply",
    trigger: "manual",
    duration: "1m 12s",
    outcome: "blocked",
    approvedBy: "chronark",
    approvedByAv: A.chronark,
  },
];

function actionTone(a: RunAction) {
  if (a === "plan") return "text-cyan";
  if (a === "apply") return "text-green";
  return "text-red";
}

function outcomePill(o: RunOutcome) {
  if (o === "ok") return "border-green/30 bg-green/[0.06] text-green";
  if (o === "failed") return "border-red/40 bg-red/[0.06] text-red";
  if (o === "applying") return "border-cyan/40 bg-cyan/[0.06] text-cyan";
  return "border-amber/40 bg-amber/[0.06] text-amber";
}

function RunHistory() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
        <div>
          <Eyebrow>Run history · last 12</Eyebrow>
          <p className="mt-2 text-[13px] text-fg-muted">
            Auto, manual, and scheduled across all stacks
          </p>
        </div>
        <Link
          to="/v2/deploys"
          className="text-[12px] text-fg-muted hover:text-fg"
        >
          All runs
        </Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_90px_100px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>When</span>
        <span>Stack</span>
        <span>Action</span>
        <span>Outcome</span>
        <span>Approver</span>
      </div>
      {RUNS.map((r, i) => (
        <div
          key={i}
          className={`grid grid-cols-[80px_1fr_90px_100px_110px] items-center gap-4 border-t border-line/70 px-6 py-3.5 text-[13px] hover:bg-surface-2 ${
            r.outcome === "applying"
              ? "bg-cyan/[0.025]"
              : r.outcome === "failed"
                ? "bg-red/[0.025]"
                : ""
          }`}
        >
          <span className="font-mono text-[11px] text-fg-muted">{r.ts}</span>
          <div className="min-w-0">
            <div className="truncate font-mono text-[12px] text-fg">
              {r.stack}
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
              {r.trigger} · <span className="mono-num">{r.duration}</span>
            </div>
          </div>
          <span
            className={`font-mono text-[11px] uppercase tracking-wider ${actionTone(r.action)}`}
          >
            {r.action}
          </span>
          <span>
            <span
              className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${outcomePill(r.outcome)}`}
            >
              {r.outcome}
            </span>
          </span>
          <span className="flex items-center gap-2 font-mono text-[11px]">
            {r.approvedByAv && r.approvedBy !== "auto" && (
              <img
                src={r.approvedByAv}
                alt={r.approvedBy ?? ""}
                className="!size-5 rounded-full"
              />
            )}
            <span className="truncate text-fg-muted">
              {r.approvedBy ?? "—"}
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function GitOpsCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-7">
      <div className="flex items-center justify-between">
        <Eyebrow>GitOps</Eyebrow>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-green">
          connected
        </span>
      </div>
      <div className="mt-3">
        <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">
          47
          <span className="ml-2 text-[14px] font-normal text-fg-muted">
            PRs merged
          </span>
        </div>
        <p className="mt-2 text-[13px] text-fg-muted">
          412 auto-plans triggered in the last 30 days, with 98% apply success.
        </p>
      </div>

      <div className="mt-6 space-y-0">
        <KV k="repository" v="unkey/infra" mono />
        <KV k="default branch" v="main" mono />
        <KV k="webhook" v="200 OK · 2s ago" mono ok />
        <KV k="auto-plan" v="on PR open + push" mono />
        <KV k="auto-apply" v="on merge to main" mono />
        <KV k="commit signing" v="required · GPG verified" mono ok />
        <KV k="branch protection" v="2 reviewers · linear" mono ok />
        <KV k="codeowners" v="@chronark @perkinsjr" mono />
      </div>

      <div className="mt-6 flex gap-2">
        <Link
          to="/v2/deploys"
          className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-center text-[12px] hover:bg-surface-2"
        >
          Recent deploys
        </Link>
        <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] hover:bg-surface-2">
          Webhook settings
        </button>
      </div>
    </div>
  );
}

function DriftSchedule() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-7">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Drift schedule</Eyebrow>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">
              2h 14m
            </span>
            <span className="text-[14px] text-fg-muted">
              until next scan · May 1, 2026 · 06:14 UTC
            </span>
          </div>
        </div>
        <span className="rounded-full border border-amber/30 bg-amber/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-amber">
          drift open
        </span>
      </div>

      <div className="mt-5 h-1.5 overflow-hidden rounded bg-line">
        <div className="h-full bg-cyan" style={{ width: "44%" }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>last scan 1h 46m ago</span>
        <span>4h cycle · 44% elapsed</span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
        <div className="bg-surface px-5 py-4">
          <Eyebrow>Scans 30d</Eyebrow>
          <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight text-fg">
            412
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <Eyebrow>Drifts found 30d</Eyebrow>
          <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight text-amber">
            14
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <Eyebrow>Auto-reconciled</Eyebrow>
          <div className="mono-num mt-2 text-[22px] font-semibold tracking-tight text-cyan">
            10
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-x-8 md:grid-cols-2">
        <KV k="cadence" v="every 4h · cron 0 */4 * * *" mono />
        <KV k="scope" v="10 stacks · 142 resources" mono />
        <KV k="on drift" v="open ticket · slack #infra" mono />
        <KV k="auto-reconcile" v="tagged-mutable resources only" mono />
      </div>
    </div>
  );
}

/* =========================================================================
   POLICIES
   ========================================================================= */

function PoliciesSection() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Policies-as-code"
        title="Eight rules guard every plan before it applies"
        blurb="OPA + Sentinel evaluate every plan against compliance and least-privilege rules. Violations block the apply automatically."
        right={
          <Link
            to="/v2/compliance"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg hover:bg-surface-2"
          >
            Compliance
          </Link>
        }
      />
      <Policies />
    </section>
  );
}

function Policies() {
  const policies = [
    {
      id: "pol-no-public-s3",
      name: "no public S3 bucket",
      evals: "47",
      violations: "0",
      framework: "SOC2 · CC6.1",
      state: "enforced",
      cls: "text-green",
    },
    {
      id: "pol-rds-encrypted",
      name: "all RDS encrypted at rest",
      evals: "112",
      violations: "0",
      framework: "PCI-DSS 3.5",
      state: "enforced",
      cls: "text-green",
    },
    {
      id: "pol-no-default-vpc",
      name: "no default-VPC resources",
      evals: "84",
      violations: "1",
      framework: "internal",
      state: "enforced",
      cls: "text-amber",
    },
    {
      id: "pol-required-tags",
      name: "required tags · team + environment",
      evals: "142",
      violations: "2",
      framework: "internal",
      state: "enforced",
      cls: "text-amber",
    },
    {
      id: "pol-deny-destroy-pinned",
      name: "deny destroy of compliance-pinned resources",
      evals: "12",
      violations: "0",
      framework: "SOC2 · CC8.1",
      state: "enforced",
      cls: "text-green",
    },
    {
      id: "pol-max-3-natgw",
      name: "max 3 NAT gateways per region",
      evals: "4",
      violations: "0",
      framework: "cost",
      state: "enforced",
      cls: "text-green",
    },
    {
      id: "pol-iam-no-wildcard",
      name: "no wildcard (*) IAM actions",
      evals: "84",
      violations: "1",
      framework: "least-privilege",
      state: "enforced",
      cls: "text-amber",
    },
    {
      id: "pol-cmk-required",
      name: "all secrets encrypted with customer-managed KMS",
      evals: "27",
      violations: "0",
      framework: "FedRAMP SC-13",
      state: "enforced",
      cls: "text-green",
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[1.6fr_120px_140px_100px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>Rule</span>
        <span className="text-right">Violations · 24h</span>
        <span>Framework</span>
        <span>State</span>
      </div>
      {policies.map((p) => (
        <div
          key={p.id}
          className="grid grid-cols-[1.6fr_120px_140px_100px] items-center gap-4 border-t border-line/70 px-6 py-4 hover:bg-surface-2"
        >
          <div className="min-w-0">
            <div className="truncate text-[13px] text-fg">{p.name}</div>
            <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
              {p.id} · {p.evals} evals
            </div>
          </div>
          <span
            className={`mono-num text-right text-[14px] ${p.violations === "0" ? "text-fg-dim" : "text-amber"}`}
          >
            {p.violations}
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            {p.framework}
          </span>
          <span>
            <span
              className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                p.cls === "text-green"
                  ? "border-green/30 bg-green/[0.06] text-green"
                  : "border-amber/40 bg-amber/[0.06] text-amber"
              }`}
            >
              {p.state}
            </span>
          </span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2/40 px-6 py-3 font-mono text-[11px] text-fg-dim">
        Engine OPA + Sentinel · 412 evals 24h · 4 violations blocked apply ·
        last edited 2d ago by chronark
      </div>
    </div>
  );
}

/* =========================================================================
   COST + DR
   ========================================================================= */

function CostAndDR() {
  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Forecast and recovery"
        title="What this costs you, and how fast you recover"
        blurb="Run-rate projection assuming the pending plan applies, alongside the state-file backup posture."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CostForecast />
        <DisasterRecovery />
      </div>
    </section>
  );
}

function CostForecast() {
  const points = 12;
  const current: number[] = [];
  const projected: number[] = [];
  for (let i = 0; i < points; i++) {
    current.push(38 + Math.sin(i / 2) * 3 + i * 0.4);
    projected.push(
      38 + Math.sin(i / 2) * 3 + i * 0.4 + (i > 4 ? 1 + (i - 4) * 0.6 : 0),
    );
  }
  const path = (vals: number[]) =>
    vals
      .map((v, i) => {
        const x = (i / (points - 1)) * 280;
        const y = 64 - (v / 60) * 56;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Cost forecast</Eyebrow>
        <Link
          to="/v2/cost"
          className="text-[12px] text-fg-muted hover:text-fg"
        >
          Open cost
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
        <div className="bg-surface p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Today
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight text-fg">
            $1,842
          </div>
          <p className="mt-2 font-mono text-[11px] text-fg-dim">
            trailing 30d run-rate · 142 resources
          </p>
        </div>
        <div className="bg-surface p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-cyan">
            If plan applies
          </div>
          <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight text-cyan">
            $1,889
          </div>
          <p className="mt-2 font-mono text-[11px] text-cyan/80">
            +$47/mo · +2.5% · 148 resources
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-line bg-surface-2/40 p-4">
        <svg
          viewBox="0 0 280 70"
          className="w-full"
          preserveAspectRatio="none"
          style={{ height: 120 }}
        >
          <path
            d={path(current)}
            fill="none"
            stroke="var(--color-fg-dim)"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          <path
            d={path(projected)}
            fill="none"
            stroke="var(--color-cyan)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
        <div className="mt-2 flex items-center justify-between font-mono text-[11px]">
          <span className="text-fg-dim">Apr 1</span>
          <span className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-fg-dim">
              <span className="size-1.5 rounded-full bg-fg-dim" />
              current
            </span>
            <span className="inline-flex items-center gap-1.5 text-cyan">
              <span className="size-1.5 rounded-full bg-cyan" />
              projected
            </span>
          </span>
          <span className="text-fg-dim">May 12</span>
        </div>
      </div>

      <div className="mt-6">
        <KV k="annualized impact" v="+$564/yr" mono />
        <KV
          k="biggest contributor"
          v="aws_db_instance.primary_replica_fra1 (+$184/mo)"
          mono
        />
        <KV
          k="savings opportunities"
          v="2 idle NAT gateways · -$96/mo possible"
          mono
        />
      </div>
    </div>
  );
}

function DisasterRecovery() {
  const backups = [
    {
      ts: "now",
      serial: "3,184",
      size: "412 KB",
      checksum: "sha256:a8f4c2e9",
      state: "current",
    },
    {
      ts: "1h ago",
      serial: "3,183",
      size: "412 KB",
      checksum: "sha256:1b3d7f21",
      state: "ok",
    },
    {
      ts: "2h ago",
      serial: "3,182",
      size: "411 KB",
      checksum: "sha256:c84ea2bb",
      state: "ok",
    },
    {
      ts: "3h ago",
      serial: "3,181",
      size: "411 KB",
      checksum: "sha256:9d12fa48",
      state: "ok",
    },
    {
      ts: "4h ago",
      serial: "3,180",
      size: "411 KB",
      checksum: "sha256:42b78c1e",
      state: "ok",
    },
    {
      ts: "5h ago",
      serial: "3,179",
      size: "411 KB",
      checksum: "sha256:7f014e22",
      state: "ok",
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface p-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Disaster recovery</Eyebrow>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2.5 py-0.5 font-mono text-[11px] text-green">
          healthy
        </span>
      </div>

      <div className="mt-3 flex items-baseline gap-3">
        <span className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">
          12 min
        </span>
        <span className="text-[14px] text-fg-muted">
          recovery time · 1h RPO · cross-region
        </span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
        <div className="bg-surface p-4">
          <Eyebrow>Cadence</Eyebrow>
          <div className="mt-2 text-[14px] text-fg">every 1h</div>
        </div>
        <div className="bg-surface p-4">
          <Eyebrow>Retention</Eyebrow>
          <div className="mt-2 text-[14px] text-fg">90 days</div>
        </div>
        <div className="bg-surface p-4">
          <Eyebrow>Replicas</Eyebrow>
          <div className="mt-2 text-[14px] text-green">iad1 · fra1</div>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[80px_80px_1fr_80px] gap-3 border-b border-line bg-surface-2/40 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>When</span>
          <span>Serial</span>
          <span>Checksum</span>
          <span className="text-right">State</span>
        </div>
        {backups.map((b) => (
          <div
            key={b.serial}
            className={`grid grid-cols-[80px_80px_1fr_80px] items-center gap-3 border-t border-line/70 px-4 py-2.5 ${
              b.state === "current" ? "bg-cyan/[0.025]" : ""
            }`}
          >
            <span className="font-mono text-[11px] text-fg-muted">{b.ts}</span>
            <span className="mono-num font-mono text-[11px] text-fg">
              {b.serial}
            </span>
            <span className="truncate font-mono text-[11px] text-fg-dim">
              {b.checksum}
            </span>
            <span className="text-right">
              <span
                className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  b.state === "current"
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : "border-green/30 bg-green/[0.06] text-green"
                }`}
              >
                {b.state}
              </span>
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 font-mono text-[11px] text-fg-dim">
        Last DR drill 18d ago · runbook /app/incidents/dr-state-loss
      </p>
    </div>
  );
}
