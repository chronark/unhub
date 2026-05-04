import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/")({
  component: GeneralSettings,
});

function GeneralSettings() {
  return (
    <section className="space-y-12">
      <Header />

      <Insight />

      <Group
        eyebrow="Identity"
        title="Workspace identity"
        description="The names and identifiers that show up across the dashboard, emails, and our API."
      >
        <Field
          label="Workspace name"
          hint="Shown in the dashboard, emails, and audit logs."
        >
          <Input value="chronark's-workspace" />
        </Field>
        <Field
          label="Slug"
          hint="Used in URLs. Read-only — contact support to change."
        >
          <Input
            value="chronark"
            readOnly
            mono
            prefix="unkey.com/"
            suffix={<CopyButton />}
          />
        </Field>
        <Field
          label="Workspace ID"
          hint="Stable identifier referenced from API and audit events."
        >
          <Input
            value="ws_8nR2TqWfPa9d"
            readOnly
            mono
            suffix={<CopyButton />}
          />
        </Field>
        <Field
          label="Description"
          hint="A short blurb that helps teammates know what this workspace is for."
        >
          <textarea
            defaultValue="Production Unkey workspace for chronark.com — handles API key issuance, ratelimiting, and identity tracking across our customer-facing APIs."
            className="min-h-[96px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2.5 text-[14px] leading-relaxed text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
          />
        </Field>
      </Group>

      <Group
        eyebrow="Locality"
        title="Region and time"
        description="Sets where new APIs run by default and how dates appear in the UI."
      >
        <Field
          label="Default region"
          hint="New APIs created in this workspace default here."
        >
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2.5 text-[14px] text-fg outline-none focus:border-fg-muted">
            <option>us-east-1 · iad1 · N. Virginia</option>
            <option>us-west-2 · pdx1 · Oregon</option>
            <option>eu-west-1 · lhr1 · London</option>
            <option>eu-central-1 · fra1 · Frankfurt</option>
            <option>ap-south-1 · bom1 · Mumbai</option>
            <option>ap-southeast-1 · sin1 · Singapore</option>
          </select>
        </Field>
        <Field
          label="Timezone"
          hint="Used for scheduled reports, billing periods, and chart axes."
        >
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2.5 text-[14px] text-fg outline-none focus:border-fg-muted">
            <option>Europe/Berlin · CEST (UTC+2)</option>
            <option>UTC</option>
            <option>America/New_York · EDT (UTC−4)</option>
            <option>America/Los_Angeles · PDT (UTC−7)</option>
            <option>Asia/Tokyo · JST (UTC+9)</option>
          </select>
        </Field>
        <Field
          label="Date format"
          hint="Affects display only — API responses always use ISO 8601."
        >
          <div className="flex flex-wrap gap-1.5">
            {["DD MMM YYYY", "YYYY-MM-DD", "MMM D, YYYY", "DD/MM/YY"].map((f, i) => (
              <label
                key={f}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-tight ${
                  i === 0
                    ? "border-fg-muted bg-surface-2 text-fg"
                    : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
                }`}
              >
                <input
                  type="radio"
                  name="dateformat"
                  defaultChecked={i === 0}
                  className="hidden"
                />
                {f}
              </label>
            ))}
          </div>
        </Field>
      </Group>

      <ActionBar />
    </section>
  );
}

function Header() {
  return (
    <header className="space-y-2">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        Settings / General
      </div>
      <h1 className="text-[26px] font-semibold tracking-tight text-fg">
        Workspace
      </h1>
      <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">
        Basics for chronark&apos;s-workspace. These details are visible to every member
        and appear across the dashboard, emails, and audit logs.
      </p>
    </header>
  );
}

function Insight() {
  return (
    <div className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="flex items-start gap-4">
        <div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-400" />
        <div className="min-w-0 flex-1">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Active workspace
          </div>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-[18px] font-semibold tracking-tight text-fg">
              chronark&apos;s-workspace
            </span>
            <span className="font-mono mono-num text-[13px] text-fg-muted">
              ws_8nR2TqWfPa9d
            </span>
          </div>
          <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-fg-muted">
            Production workspace, hosted in <span className="text-fg">us-east-1</span>,
            displayed in <span className="text-fg">Europe/Berlin</span> time. Slug and
            ID are read-only.
          </p>
        </div>
      </div>
    </div>
  );
}

function ActionBar() {
  return (
    <div className="flex items-center justify-between gap-3 border-t border-line pt-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        Unsaved changes apply on save
      </div>
      <div className="flex items-center gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-1.5 text-[13px] font-medium text-fg-muted hover:bg-surface-2">
          Discard
        </button>
        <button className="rounded-md border border-fg bg-fg px-4 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Save changes
        </button>
      </div>
    </div>
  );
}

function CopyButton() {
  return (
    <button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:bg-line">
      copy
    </button>
  );
}

function Group({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-[260px_1fr]">
      <div className="space-y-2">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          {eyebrow}
        </div>
        <h2 className="text-[18px] font-semibold tracking-tight text-fg">
          {title}
        </h2>
        <p className="text-[13px] leading-relaxed text-fg-muted">{description}</p>
      </div>
      <div className="space-y-7">{children}</div>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div>
        <div className="text-[14px] font-medium text-fg">{label}</div>
        {hint && (
          <div className="mt-0.5 text-[12px] leading-snug text-fg-muted">
            {hint}
          </div>
        )}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Input({
  value,
  readOnly,
  mono,
  suffix,
  prefix,
}: {
  value: string;
  readOnly?: boolean;
  mono?: boolean;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
}) {
  return (
    <div
      className={`flex items-center rounded-md border border-line-strong bg-surface px-3 py-2.5 text-[14px] focus-within:border-fg-muted ${
        readOnly ? "text-fg-muted" : "text-fg"
      }`}
    >
      {prefix && (
        <span className="mr-1.5 select-none font-mono text-[12px] text-fg-dim">
          {prefix}
        </span>
      )}
      <input
        readOnly={readOnly}
        defaultValue={value}
        className={`w-full bg-transparent outline-none placeholder:text-fg-dim ${
          mono ? "font-mono mono-num text-[13px]" : ""
        }`}
      />
      {suffix}
    </div>
  );
}
