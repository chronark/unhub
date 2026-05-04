import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/danger")({
  component: DangerPage,
});

function DangerPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-24">
      <Header />
      <div className="flex flex-col">
        {ACTIONS.map((a, i) => (
          <ActionRow key={a.id} a={a} isLast={i === ACTIONS.length - 1} />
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
    <section className="flex flex-col gap-10">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Settings · Workspace
          </div>
          <h2 className="mt-3 text-[26px] font-semibold leading-[1.1] tracking-tight text-fg">
            Danger zone
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Workspace-level destructive actions. Each one is logged to the audit trail and most cannot be
            undone after the grace period elapses.
          </p>
        </div>
        <Link
          to="/v2/audit"
          className="shrink-0 rounded-md border border-line px-3 py-1.5 text-[13px] font-medium text-fg hover:bg-surface-2"
        >
          Audit log
        </Link>
      </div>

      <dl className="grid grid-cols-2 gap-x-10 gap-y-4 border-y border-line py-5 sm:grid-cols-5">
        {[
          ["Workspace", "chronark"],
          ["ID", "ws_8nR2TqWfPa9d"],
          ["Members", "5"],
          ["Keys", "2,847"],
          ["Identities", "8,247"],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1">
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">{k}</dt>
            <dd className="mono-num text-[13px] text-fg">{v}</dd>
          </div>
        ))}
      </dl>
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
      <label className="mt-6 flex items-start gap-3 text-[13px] text-fg-muted">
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
      <div className="mt-6 max-w-md">
        <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          New owner
        </label>
        <select className="mt-2 w-full rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
          <option>perkinsjr — admin · workspace since Jan 2026</option>
          <option>gerhard — admin · workspace since Mar 2026</option>
          <option>mike-wendland — admin · workspace since Apr 2026</option>
        </select>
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
      <div className="mt-6 grid max-w-2xl grid-cols-3 gap-3">
        {[
          ["JSON", "Structured · re-importable"],
          ["CSV", "One file per resource type"],
          ["SQL", "PostgreSQL dump · for self-host"],
        ].map(([f, sub], i) => (
          <label
            key={f}
            className={`cursor-pointer rounded-md border px-3 py-2.5 ${
              i === 0
                ? "border-fg-muted bg-surface-2 text-fg"
                : "border-line bg-transparent text-fg-muted hover:bg-surface-2"
            }`}
          >
            <input type="radio" name="export-format" defaultChecked={i === 0} className="hidden" />
            <div className="font-mono text-[12px] font-medium">{f}</div>
            <div className="mt-1 text-[11px] text-fg-muted">{sub}</div>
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
      <div className="mt-6 grid max-w-md grid-cols-1 gap-2">
        <input
          placeholder="Type 'I understand'"
          className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          placeholder="Type workspace slug · chronark"
          className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          type="password"
          placeholder="Admin password"
          className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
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
      <div className="mt-6 grid max-w-md grid-cols-1 gap-2">
        <input
          placeholder="Type workspace slug · chronark"
          className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <input
          type="password"
          placeholder="Your password"
          className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
        <textarea
          placeholder="Reason (min 8 chars) — e.g. 'shutting down side project, migrating to new workspace'"
          className="min-h-[72px] resize-y rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg outline-none placeholder:text-fg-dim/70 focus:border-red"
        />
      </div>
    ),
  },
];

function ActionRow({ a, isLast }: { a: Action; isLast: boolean }) {
  const tone = severityTone(a.severity);
  return (
    <section className={`grid grid-cols-1 gap-8 py-10 lg:grid-cols-[1fr_auto] ${isLast ? "" : "border-b border-line"}`}>
      <div className="min-w-0 max-w-2xl">
        <div className={`font-mono text-[11px] uppercase tracking-[0.14em] ${tone.eyebrow}`}>
          {severityLabel(a.severity)}
        </div>
        <h3 className="mt-2 text-[18px] font-semibold leading-tight tracking-tight text-fg">{a.title}</h3>
        <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{a.summary}</p>

        <div className="mt-7 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-3">
          <DetailList tone={tone.eyebrow} title="Affects" items={a.affects} />
          <DetailList tone="text-fg-dim" title="Preserves" items={a.preserves} />
          <DetailList tone="text-fg-dim" title="Notifies" items={a.notifies} />
        </div>

        {a.meta && (
          <dl className="mt-7 flex flex-col gap-2.5">
            {a.meta.map((m) => (
              <div key={m.left} className="flex items-baseline justify-between gap-6 text-[13px]">
                <dt className="text-fg-muted">{m.left}</dt>
                <dd className="mono-num truncate text-right text-fg">{m.right}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-6 flex items-baseline gap-3 text-[13px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">Confirm</span>
          <span className="text-fg-muted">{a.confirm.detail}</span>
        </div>

        {a.extra}
      </div>

      <div className="flex shrink-0 lg:justify-end">
        <button className={`h-fit rounded-md border px-4 py-2 text-[13px] font-medium ${tone.btn}`}>
          {a.buttonLabel}
        </button>
      </div>
    </section>
  );
}

function DetailList({
  tone,
  title,
  items,
}: {
  tone: string;
  title: string;
  items: string[];
}) {
  return (
    <div>
      <div className={`font-mono text-[11px] uppercase tracking-[0.12em] ${tone}`}>{title}</div>
      <ul className="mt-2 space-y-1.5">
        {items.map((it) => (
          <li key={it} className="text-[13px] leading-snug text-fg-muted">
            {it}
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
        eyebrow: "text-amber",
        btn: "border-line bg-transparent text-fg hover:bg-surface-2",
      };
    case "red":
      return {
        eyebrow: "text-fg-dim",
        btn: "border-line bg-transparent text-fg hover:bg-surface-2",
      };
    case "severe":
      return {
        eyebrow: "text-red",
        btn: "border-red/40 bg-transparent text-red hover:bg-red/[0.08]",
      };
    case "max":
      return {
        eyebrow: "text-red",
        btn: "border-red bg-red text-canvas hover:bg-red/90",
      };
  }
}

function severityLabel(s: Severity) {
  switch (s) {
    case "amber":
      return "Cautious";
    case "red":
      return "Destructive";
    case "severe":
      return "Severe · irreversible";
    case "max":
      return "Permanent";
  }
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <section className="flex flex-col gap-4 border-t border-line pt-8 text-[13px] text-fg-muted lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          Destructive actions audit
        </span>
        <Link
          to="/v2/audit"
          className="text-fg underline decoration-fg-dim underline-offset-4 hover:decoration-fg"
        >
          Track every destructive action in the audit log
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <span>Need help, second opinion, or undo a recent action?</span>
        <a
          href="mailto:support@unkey.com"
          className="rounded-md border border-line px-3 py-1.5 text-[13px] font-medium text-fg hover:bg-surface-2"
        >
          Contact support
        </a>
      </div>
    </section>
  );
}
