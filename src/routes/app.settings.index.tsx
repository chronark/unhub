import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/")({
  component: GeneralSettings,
});

function GeneralSettings() {
  return (
    <section>
      <SectionHead
        title="General"
        sub="Basics about this workspace. Visible to all members."
      />
      <div className="rounded-xl border border-line bg-surface px-6 py-5">
        <Field label="Workspace name" hint="Shown in the dashboard, emails, and audit logs.">
          <Input value="chronark's-workspace" />
        </Field>
        <Field label="Slug" hint="Used in URLs. Read-only — contact support to change.">
          <Input
            value="chronark"
            readOnly
            mono
            prefix="unkey.com/"
            suffix={<button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-line">copy</button>}
          />
        </Field>
        <Field label="Workspace ID" hint="Stable identifier referenced from API + audit events.">
          <Input
            value="ws_8nR2TqWfPa9d"
            readOnly
            mono
            suffix={<button className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-line">copy</button>}
          />
        </Field>
        <Field label="Description" hint="A short blurb that helps teammates know what this workspace is for.">
          <textarea
            defaultValue="Production Unkey workspace for chronark.com — handles API key issuance, ratelimiting, and identity tracking across our customer-facing APIs."
            className="min-h-[88px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none placeholder:text-fg-dim focus:border-fg-muted"
          />
        </Field>
        <Field label="Default region" hint="New APIs created in this workspace default here.">
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
            <option>us-east-1 · iad1 · N. Virginia</option>
            <option>us-west-2 · pdx1 · Oregon</option>
            <option>eu-west-1 · lhr1 · London</option>
            <option>eu-central-1 · fra1 · Frankfurt</option>
            <option>ap-south-1 · bom1 · Mumbai</option>
            <option>ap-southeast-1 · sin1 · Singapore</option>
          </select>
        </Field>
        <Field label="Timezone" hint="Used for scheduled reports, billing periods, and chart axes.">
          <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg outline-none focus:border-fg-muted">
            <option>Europe/Berlin · CEST (UTC+2)</option>
            <option>UTC</option>
            <option>America/New_York · EDT (UTC−4)</option>
            <option>America/Los_Angeles · PDT (UTC−7)</option>
            <option>Asia/Tokyo · JST (UTC+9)</option>
          </select>
        </Field>
        <Field label="Date format" hint="Affects display only — API responses always use ISO 8601.">
          <div className="flex gap-1.5">
            {["DD MMM YYYY", "YYYY-MM-DD", "MMM D, YYYY", "DD/MM/YY"].map((f, i) => (
              <label key={f} className={`cursor-pointer rounded-md border px-2.5 py-1.5 font-mono text-[11px] ${i === 0 ? "border-fg-muted bg-surface-2 text-fg" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"}`}>
                <input type="radio" name="dateformat" defaultChecked={i === 0} className="hidden" />
                {f}
              </label>
            ))}
          </div>
        </Field>
        <div className="mt-2 flex items-center justify-end gap-2 border-t border-line pt-4">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">Discard</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Save changes</button>
        </div>
      </div>
    </section>
  );
}

function SectionHead({ title, sub, action }: { title: string; sub: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[18px] font-semibold tracking-tight">{title}</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>
      </div>
      {action}
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-3 border-t border-line py-4 first:border-t-0 first:pt-0 lg:grid-cols-[200px_1fr]">
      <div>
        <div className="text-[13px] font-medium text-fg">{label}</div>
        {hint && <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{hint}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Input({ value, readOnly, mono, suffix, prefix }: { value: string; readOnly?: boolean; mono?: boolean; suffix?: React.ReactNode; prefix?: React.ReactNode }) {
  return (
    <div className={`flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] focus-within:border-fg-muted ${readOnly ? "text-fg-muted" : "text-fg"}`}>
      {prefix && <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">{prefix}</span>}
      <input
        readOnly={readOnly}
        defaultValue={value}
        className={`w-full bg-transparent outline-none placeholder:text-fg-dim ${mono ? "font-mono text-[12px]" : ""}`}
      />
      {suffix}
    </div>
  );
}
