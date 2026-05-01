import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/danger")({
  component: DangerPage,
});

function DangerPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <TopBanner />
      <div className="flex flex-col gap-4">
        {ACTIONS.map((a) => (
          <ActionCard key={a.id} a={a} />
        ))}
      </div>
      <Footer />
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
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter text-red">
          Danger zone
        </h2>
        <div className="mt-1.5 text-xs text-fg-muted">
          Workspace-level destructive actions. These cannot be undone.
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          ↗ Audit log
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   TOP BANNER
   ========================================================================= */

function TopBanner() {
  return (
    <section className="flex items-start gap-3 rounded-xl border border-red/40 bg-red/[0.06] px-4 py-3">
      <span className="mt-px text-[18px] leading-none text-red">⚠</span>
      <div className="flex-1 text-[12px] leading-relaxed text-fg-muted">
        <div className="text-[13px] font-semibold text-red">This page is for workspace owners only.</div>
        <div className="mt-1">
          These actions affect <span className="text-fg">all members</span>,{" "}
          <span className="text-fg">all keys</span>, and <span className="text-fg">all data</span> in this
          workspace. Every action below is logged to the audit trail and cannot be unwound after the grace
          period elapses. If you are unsure, talk to{" "}
          <a
            href="mailto:support@unkey.com"
            className="border-b border-fg-dim pb-px text-fg hover:border-fg"
          >
            support@unkey.com
          </a>{" "}
          first.
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-red/70">
          <span>workspace · chronark</span>
          <span>id · ws_8nR2TqWfPa9d</span>
          <span>members · 5</span>
          <span>keys · 2,847</span>
          <span>identities · 8,247</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ACTIONS
   ========================================================================= */

type Severity = "amber" | "red" | "severe" | "max";

type Action = {
  id: string;
  title: string;
  severity: Severity;
  summary: string;
  affects: string[];
  preserves: string[];
  notifies: string[];
  confirm: { kind: "type-slug" | "type-phrase" | "modal" | "type-slug+password" | "type-multi"; detail: string };
  buttonLabel: string;
  meta?: { left: string; right: string }[];
  extra?: React.ReactNode;
};

const ACTIONS: Action[] = [
  {
    id: "pause_keys",
    title: "Pause all keys",
    severity: "amber",
    summary:
      "Temporarily disable verification on every key in this workspace. Members cannot create new keys until paused state is lifted. Useful for incident response or pre-migration freezes.",
    affects: ["Verifications return 503 immediately", "Ratelimit hits frozen", "Bulk operations rejected"],
    preserves: ["Keys themselves are not deleted", "Identities and metadata", "Audit trail", "Webhook configs"],
    notifies: ["All workspace admins by email + Slack", "Customer-facing webhook key.paused fires"],
    confirm: {
      kind: "type-slug",
      detail: "Type the workspace slug to confirm. Re-enabling requires admin role + audit reason.",
    },
    buttonLabel: "Pause all keys",
    meta: [
      { left: "Estimated propagation", right: "≤ 60 seconds" },
      { left: "Affected verifications · projected /h", right: "12.4M" },
      { left: "Re-enable requires", right: "admin + audit reason" },
    ],
  },
  {
    id: "rotate_secrets",
    title: "Force rotate all secrets",
    severity: "amber",
    summary:
      "Rotate every encrypted environment variable, webhook signing secret, and root API token in this workspace. New values are issued and old values become invalid after a 24h grace window.",
    affects: ["All env-vars across deploys", "All webhook signing secrets", "Root API tokens"],
    preserves: ["API keys (use Pause all keys for that)", "Member sessions", "Audit history"],
    notifies: ["All members by email", "Webhook secret.rotated fires for each endpoint"],
    confirm: {
      kind: "modal",
      detail: "Confirmation modal — review the list of secrets to rotate before proceeding.",
    },
    buttonLabel: "Rotate secrets",
    meta: [
      { left: "Secrets to rotate", right: "47 env-vars · 2 webhook signing keys · 4 root tokens" },
      { left: "Old values valid until", right: "+ 24h" },
      { left: "Audit event", right: "secrets.rotate_all" },
    ],
  },
  {
    id: "revoke_tokens",
    title: "Revoke all API tokens",
    severity: "red",
    summary:
      "Revoke every management API token in this workspace. Anything calling /v1/* with a workspace token will start receiving 401 immediately. Optionally allow root tokens to be re-issued.",
    affects: ["4 active management tokens", "1 expiring token", "All CI integrations using workspace tokens"],
    preserves: ["API keys (issued to your customers) — unaffected", "Audit log", "Member personal access tokens"],
    notifies: ["Token owners by email", "Audit event token.revoked_all fires"],
    confirm: {
      kind: "type-phrase",
      detail: "Type 'revoke-all-tokens' to confirm.",
    },
    buttonLabel: "Revoke tokens",
    meta: [
      { left: "Tokens affected", right: "4 active · 1 expiring · 1 revoked already" },
      { left: "Re-issue policy", right: "manual · admin only" },
      { left: "Audit event", right: "token.revoked_all" },
    ],
    extra: (
      <label className="mt-3 flex items-start gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[11px] text-fg-muted">
        <input type="checkbox" className="mt-0.5 size-3.5 rounded border-line-strong" />
        <span>
          <span className="font-medium text-fg">Allow auto re-issue</span> for CI tokens with the same scope
          set within 1 hour. Recommended only if you trust the actor that triggered this revocation.
        </span>
      </label>
    ),
  },
  {
    id: "signout_all",
    title: "Sign out all members",
    severity: "red",
    summary:
      "Invalidate every active dashboard session — including yours. Members must sign in again with their full 2FA flow. Useful after credential leak or social-engineering incident.",
    affects: ["All 9 active sessions across 5 members", "Mobile / desktop / on-call homelab"],
    preserves: ["Member accounts", "Roles", "API tokens (use Revoke all tokens for those)"],
    notifies: ["No proactive notification — they hit the sign-in page on next request"],
    confirm: {
      kind: "modal",
      detail: "One-step confirmation modal. Audit event auth.global_signout fires immediately.",
    },
    buttonLabel: "Sign out everyone",
    meta: [
      { left: "Sessions to terminate", right: "9 active · 4 of yours" },
      { left: "Includes current session", right: "yes" },
      { left: "Audit event", right: "auth.global_signout" },
    ],
  },
  {
    id: "transfer",
    title: "Transfer workspace ownership",
    severity: "red",
    summary:
      "Move ownership of this workspace to another admin. The new owner gains all billing, security, and destructive-action privileges. Previous owner retains admin role unless explicitly demoted.",
    affects: ["Billing seat ownership", "Default invoice recipient", "Workspace SSO claim"],
    preserves: ["All members keep their roles", "API keys, identities, audit log unchanged"],
    notifies: [
      "Both old and new owner by email",
      "All admins notified · Slack ping in #unkey-alerts",
      "Audit retention policy guaranteed during 7-day handover window",
    ],
    confirm: {
      kind: "modal",
      detail: "Pick new owner, confirmation modal, two-step email confirmation by both parties.",
    },
    buttonLabel: "Start transfer",
    meta: [
      { left: "Eligible owners", right: "perkinsjr · gerhard · mike-wendland" },
      { left: "Handover window", right: "7 days · audit guaranteed" },
      { left: "Reversible by", right: "either party within 7 days" },
    ],
    extra: (
      <div className="mt-3">
        <label className="text-[11px] text-fg-muted">
          New owner
          <select className="mt-1 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted">
            <option>perkinsjr — admin · workspace since Jan 2026</option>
            <option>gerhard — admin · workspace since Mar 2026</option>
            <option>mike-wendland — admin · workspace since Apr 2026</option>
          </select>
        </label>
      </div>
    ),
  },
  {
    id: "export",
    title: "Export all data",
    severity: "amber",
    summary:
      "Generate a full dump of keys, identities, audit events, gateway configs, and workspace settings. The export is sealed, encrypted, and emailed when ready (~24h for large workspaces).",
    affects: ["Read-only operation — no changes to running systems"],
    preserves: ["Everything (it's a read-only export)"],
    notifies: ["Owner email when ready", "Audit event workspace.export_started fires"],
    confirm: {
      kind: "modal",
      detail: "Pick format(s) and confirm. Export link expires after 7 days.",
    },
    buttonLabel: "Request export",
    meta: [
      { left: "Estimated size", right: "~ 4.2 GB compressed" },
      { left: "Delivery", right: "Email signed link · 7-day expiry" },
      { left: "Encryption", right: "AES-256 with workspace key" },
    ],
    extra: (
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          ["JSON", "Structured · re-importable"],
          ["CSV", "One file per resource type"],
          ["SQL", "PostgreSQL dump · for self-host"],
        ].map(([f, sub], i) => (
          <label
            key={f}
            className={`cursor-pointer rounded-md border px-3 py-2 ${
              i === 0
                ? "border-fg-muted bg-surface-2 text-fg"
                : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
            }`}
          >
            <input type="radio" name="export-format" defaultChecked={i === 0} className="hidden" />
            <div className="font-mono text-[12px] font-medium">{f}</div>
            <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
          </label>
        ))}
      </div>
    ),
  },
  {
    id: "wipe_prod",
    title: "Wipe production data",
    severity: "severe",
    summary:
      "Drop all KV namespaces and all databases in this workspace. Data is unrecoverable past 24h soft-delete. Use only when decommissioning a workspace you intend to keep alive but reset.",
    affects: [
      "4 KV namespaces · 84k keys total",
      "3 databases · 18 GB total",
      "All cached and replicated data",
    ],
    preserves: ["API key catalog", "Identities", "Workspace settings", "Audit log"],
    notifies: ["All members by email + Slack", "On-call paged · webhook data.wiped fires"],
    confirm: {
      kind: "type-multi",
      detail: "Type 'I understand', then workspace slug, then admin password.",
    },
    buttonLabel: "Wipe production data",
    meta: [
      { left: "Soft-delete window", right: "24 hours" },
      { left: "Audit event", right: "data.wipe_production" },
      { left: "Restore SLA after grace", right: "not possible" },
    ],
    extra: (
      <div className="mt-3 grid grid-cols-1 gap-2">
        <input
          placeholder="Type 'I understand'"
          className="rounded-md border border-red/30 bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          placeholder="Type workspace slug · chronark"
          className="rounded-md border border-red/30 bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          type="password"
          placeholder="Admin password"
          className="rounded-md border border-red/30 bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
      </div>
    ),
  },
  {
    id: "delete",
    title: "Delete workspace",
    severity: "max",
    summary:
      "Permanently delete this workspace. A 30-day soft-delete grace period applies — within that window the workspace can be restored by emailing support. After 30 days, every artifact is purged.",
    affects: ["All keys · all identities · all data", "All members lose access immediately", "Domain name released after 30 days"],
    preserves: ["Audit log retained 90 days at Unkey for compliance", "Stripe billing history retained 7 years"],
    notifies: ["All members by email", "Billing contact by email + invoice", "Slack ping · audit event workspace.deleted"],
    confirm: {
      kind: "type-multi",
      detail: "Type workspace slug, then your password, then a free-text reason of at least 8 characters.",
    },
    buttonLabel: "Delete workspace permanently",
    meta: [
      { left: "Soft-delete grace", right: "30 days" },
      { left: "Restore window", right: "Email support@unkey.com · slug needed" },
      { left: "Hard purge", right: "+30d · cryptographic erasure" },
    ],
    extra: (
      <div className="mt-3 grid grid-cols-1 gap-2">
        <input
          placeholder="Type workspace slug · chronark"
          className="rounded-md border border-red/40 bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          type="password"
          placeholder="Your password"
          className="rounded-md border border-red/40 bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <textarea
          placeholder="Reason (min 8 chars) — e.g. 'shutting down side project, migrating to new workspace'"
          className="min-h-[72px] resize-y rounded-md border border-red/40 bg-surface px-3 py-2 text-[12px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
      </div>
    ),
  },
];

function ActionCard({ a }: { a: Action }) {
  const tone = severityTone(a.severity);
  return (
    <section className={`rounded-xl border ${tone.border} ${tone.bg} px-5 py-4`}>
      <div className="flex items-start justify-between gap-4 border-b border-line/60 pb-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className={`text-[15px] font-semibold tracking-tight ${tone.title}`}>{a.title}</h3>
            <span
              className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${tone.pill}`}
            >
              {severityLabel(a.severity)}
            </span>
          </div>
          <div className="mt-1 max-w-3xl text-[12px] leading-relaxed text-fg-muted">{a.summary}</div>
        </div>
        <button className={`shrink-0 rounded-md border px-3 py-1.5 text-[12px] font-semibold ${tone.btn}`}>
          {a.buttonLabel}
        </button>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-3">
        <BulletList tone="red" title="Affects" items={a.affects} />
        <BulletList tone="muted" title="Preserves" items={a.preserves} />
        <BulletList tone="muted" title="Notifies" items={a.notifies} />
      </div>

      {a.meta && (
        <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-3">
          {a.meta.map((m) => (
            <div key={m.left} className="bg-surface px-3 py-2 text-[11px]">
              <div className="text-fg-muted">{m.left}</div>
              <div className="mt-0.5 truncate font-mono text-fg">{m.right}</div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-3 rounded-md border border-line bg-surface px-3 py-2 text-[11px] text-fg-muted">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">confirmation · </span>
        {a.confirm.detail}
      </div>

      {a.extra}
    </section>
  );
}

function BulletList({
  tone,
  title,
  items,
}: {
  tone: "red" | "muted";
  title: string;
  items: string[];
}) {
  return (
    <div>
      <div
        className={`mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
          tone === "red" ? "text-red/80" : "text-fg-muted"
        }`}
      >
        {title}
      </div>
      <ul className="space-y-1">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2 text-[11px] leading-snug text-fg-muted">
            <span className={`mt-1.5 size-1 shrink-0 rounded-full ${tone === "red" ? "bg-red" : "bg-fg-dim"}`} />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function severityTone(s: Severity) {
  switch (s) {
    case "amber":
      return {
        border: "border-amber/30",
        bg: "bg-amber/[0.03]",
        title: "text-fg",
        pill: "border-amber/30 bg-amber/[0.05] text-amber",
        btn: "border-amber/40 bg-surface text-amber hover:bg-amber/[0.08]",
      };
    case "red":
      return {
        border: "border-red/30",
        bg: "bg-red/[0.03]",
        title: "text-fg",
        pill: "border-red/30 bg-red/[0.05] text-red",
        btn: "border-red/40 bg-surface text-red hover:bg-red/[0.08]",
      };
    case "severe":
      return {
        border: "border-red/50",
        bg: "bg-red/[0.05]",
        title: "text-red",
        pill: "border-red/50 bg-red/[0.08] text-red",
        btn: "border-red bg-red/10 text-red hover:bg-red/20",
      };
    case "max":
      return {
        border: "border-red/70",
        bg: "bg-red/[0.07]",
        title: "text-red",
        pill: "border-red bg-red text-canvas",
        btn: "border-red bg-red text-canvas hover:bg-red/90",
      };
  }
}

function severityLabel(s: Severity) {
  switch (s) {
    case "amber":
      return "warning";
    case "red":
      return "destructive";
    case "severe":
      return "severe";
    case "max":
      return "irreversible";
  }
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <section className="flex flex-col gap-3 rounded-xl border border-line bg-surface px-5 py-4 text-[12px] text-fg-muted lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          destructive actions audit
        </span>
        <Link
          to="/app/audit"
          className="text-fg underline decoration-fg-dim underline-offset-2 hover:decoration-fg"
        >
          Track every destructive action in the audit log →
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <span>Need help, second opinion, or undo a recent action?</span>
        <a
          href="mailto:support@unkey.com"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg hover:bg-surface-2"
        >
          Contact support
        </a>
      </div>
    </section>
  );
}
