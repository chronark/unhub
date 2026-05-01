import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/onboarding")({
  component: OnboardingPage,
});

function OnboardingPage() {
  return (
    <>
      <Welcome />
      <ProgressBar />
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_280px]">
        <Wizard />
        <RightRail />
      </div>
      <SkipWizard />
      <TipsStrip />
    </>
  );
}

/* =========================================================================
   WELCOME BANNER
   ========================================================================= */

function Welcome() {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.06] via-surface to-surface px-6 py-6">
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-2.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            <span className="size-1.5 rounded-full bg-cyan" />
            new workspace
          </div>
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">
            Welcome to Unkey, chronark.
          </h1>
          <p className="mt-2 max-w-[640px] text-[13px] text-fg-muted">
            Your workspace <span className="font-medium text-fg">chronark-test</span> is ready.
            Let's get your first API up and running. Most teams ship their first verified key in
            under <strong className="text-fg">5 minutes</strong>.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[11px] text-fg-muted">
            <span className="rounded border border-line-strong bg-surface-2 px-2 py-px">
              ws_01HSJ4mn8KqRpL2v
            </span>
            <span className="text-fg-dim">·</span>
            <span>created 2 minutes ago</span>
            <span className="text-fg-dim">·</span>
            <span>region: us-east-1</span>
            <span className="text-fg-dim">·</span>
            <span>plan: free · 250k req/mo</span>
          </div>
        </div>
        <div className="hidden shrink-0 sm:block">
          <img
            src="https://avatars.githubusercontent.com/u/18246773?v=4"
            alt="chronark"
            className="!size-12 !rounded-full ring-2 ring-cyan/30"
          />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PROGRESS BAR
   ========================================================================= */

function ProgressBar() {
  return (
    <section className="mb-5 flex items-center gap-4 rounded-xl border border-line bg-surface px-5 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        progress
      </div>
      <div className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-cyan" style={{ width: "25%" }} />
      </div>
      <div className="font-mono text-[11px] text-fg-muted">
        <span className="text-fg">1</span> of 4 ·{" "}
        <span className="text-cyan">25%</span>
      </div>
      <a href="#" className="text-[11px] text-fg-muted hover:text-fg">
        Skip onboarding
      </a>
    </section>
  );
}

/* =========================================================================
   WIZARD STEPS
   ========================================================================= */

function Wizard() {
  return (
    <div className="flex flex-col gap-4">
      <Step1 />
      <Step2 />
      <Step3 />
      <Step4 />
    </div>
  );
}

function StepHeader({
  num,
  title,
  desc,
  status,
  estimate,
}: {
  num: number;
  title: string;
  desc: string;
  status: "current" | "locked" | "done" | "optional";
  estimate?: string;
}) {
  const numCls =
    status === "current"
      ? "border-cyan bg-cyan/15 text-cyan"
      : status === "done"
      ? "border-green bg-green text-canvas"
      : status === "optional"
      ? "border-line-strong bg-surface-2 text-fg-muted"
      : "border-line-strong bg-surface-2 text-fg-dim";
  const pill =
    status === "current"
      ? { label: "Current step", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" }
      : status === "locked"
      ? {
          label: `Available after step ${num - 1}`,
          cls: "border-line-strong bg-surface-2 text-fg-dim",
        }
      : status === "optional"
      ? { label: "Optional", cls: "border-line-strong bg-surface-2 text-fg-muted" }
      : { label: "Done", cls: "border-green/30 bg-green/[0.06] text-green" };
  return (
    <div className="flex items-start gap-4 border-b border-line px-5 py-4">
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-full border font-mono text-[12px] font-semibold ${numCls}`}
      >
        {status === "done" ? (
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
            <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
          </svg>
        ) : (
          num
        )}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2.5">
          <h3 className="text-[15px] font-medium">{title}</h3>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${pill.cls}`}
          >
            {pill.label}
          </span>
        </div>
        <p className="mt-1 text-[12px] text-fg-muted">{desc}</p>
      </div>
      {estimate && (
        <span className="hidden shrink-0 font-mono text-[10px] text-fg-dim sm:inline">
          ~{estimate}
        </span>
      )}
    </div>
  );
}

function Step1() {
  return (
    <section className="overflow-hidden rounded-xl border-2 border-cyan/40 bg-surface shadow-[0_0_0_4px_rgba(34,211,238,0.04)]">
      <StepHeader
        num={1}
        title="Create your first API"
        desc="An API is a logical group of keys. You'll issue, verify, and rotate keys against it."
        status="current"
        estimate="1 min"
      />
      <div className="px-5 py-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Name
            </label>
            <input
              type="text"
              defaultValue="production-api"
              placeholder="e.g. production-api"
              className="w-full rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[13px] text-fg placeholder:text-fg-dim focus:border-cyan focus:outline-none"
            />
            <div className="mt-1 font-mono text-[10px] text-fg-dim">letters, numbers, dash</div>
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Key prefix
            </label>
            <input
              type="text"
              defaultValue="unkey_live_"
              className="w-full rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[13px] text-fg focus:border-cyan focus:outline-none"
            />
            <div className="mt-1 font-mono text-[10px] text-fg-dim">prepended to every key</div>
          </div>
          <div>
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Byte length
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[16, 24, 32].map((n, i) => (
                <button
                  key={n}
                  className={`rounded-md border px-2 py-2 font-mono text-[12px] ${
                    i === 1
                      ? "border-cyan bg-cyan/10 text-cyan"
                      : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
                  }`}
                >
                  {n} B
                </button>
              ))}
            </div>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">24 B is the default</div>
          </div>
        </div>

        <div className="mt-5 rounded-md border border-line bg-surface-2 px-3 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <span className="text-fg-dim">preview</span>
            <span className="text-fg-dim">·</span>
            <span>your first key will look like</span>
          </div>
          <code className="mt-1.5 block break-all font-mono text-[12px]">
            <span className="text-cyan">unkey_live_</span>
            <span className="text-fg">3xQv9Lp7nRk2mFsBd8wY4t</span>
          </code>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="text-[11px] text-fg-muted">
            You can change all of this later under <span className="text-fg">Settings</span>.
          </div>
          <button className="inline-flex items-center gap-2 rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Create API
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.78 12.78a.75.75 0 0 1-1.06 0l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.751.751 0 0 1 1.061.018.751.751 0 0 1-.018 1.042L6.06 7.5h7.69a.75.75 0 0 1 0 1.5H6.06l2.72 2.72a.75.75 0 0 1 0 1.06Z" transform="rotate(180 8 8)" />
            </svg>
          </button>
        </div>

        <div className="mt-6 border-t border-line pt-5">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            SDK quickstart
          </div>
          <SDKTabs />
        </div>
      </div>
    </section>
  );
}

function SDKTabs() {
  const langs = [
    { name: "Node", install: "npm install @unkey/api", active: true },
    { name: "TypeScript", install: "bun add @unkey/api" },
    { name: "Go", install: "go get github.com/unkeyed/unkey/go" },
    { name: "Python", install: "pip install unkey.py" },
    { name: "Rust", install: "cargo add unkey" },
  ];
  return (
    <div className="overflow-hidden rounded-md border border-line">
      <div className="flex items-center gap-px border-b border-line bg-surface-2">
        {langs.map((l, i) => (
          <button
            key={l.name}
            className={`px-3 py-2 font-mono text-[11px] ${
              i === 0
                ? "bg-surface text-fg"
                : "text-fg-muted hover:bg-surface hover:text-fg"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <pre className="bg-surface px-4 py-3 font-mono text-[12px] leading-relaxed">
{`# install the SDK
`}<span className="text-fg-muted">$</span>{` npm install @unkey/api

`}<span className="text-fg-dim">// verify a key</span>{`
`}<span className="text-cyan">import</span>{` { Unkey } `}<span className="text-cyan">from</span>{` `}<span className="text-green">"@unkey/api"</span>{`

`}<span className="text-cyan">const</span>{` unkey = `}<span className="text-cyan">new</span>{` Unkey({ rootKey: process.env.UNKEY_ROOT_KEY! })

`}<span className="text-cyan">const</span>{` { result, error } = `}<span className="text-cyan">await</span>{` unkey.keys.verify({
  apiId: `}<span className="text-green">"api_4xKf2"</span>{`,
  key: req.headers.get(`}<span className="text-green">"x-api-key"</span>{`)!,
})

`}<span className="text-cyan">if</span>{` (!result.valid) `}<span className="text-cyan">return</span>{` `}<span className="text-cyan">new</span>{` Response(`}<span className="text-green">"unauthorized"</span>{`, { status: `}<span className="text-amber">401</span>{` })`}
      </pre>
    </div>
  );
}

function Step2() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface opacity-75">
      <StepHeader
        num={2}
        title="Issue your first key"
        desc="Generate a verifiable key with metadata, ratelimits, and an optional expiry."
        status="locked"
        estimate="1 min"
      />
      <div className="grid grid-cols-1 gap-4 px-5 py-5 md:grid-cols-2">
        <PreviewField label="Name" value="my-first-key" />
        <PreviewField label="Owner ID" value="user_4kF2pLn8" mono />
        <PreviewField label="Expires" value="never · or pick a date" />
        <PreviewField label="Metadata (JSON)" value={`{ "plan": "free" }`} mono />
        <PreviewField label="Ratelimit" value="100 / 60s" />
        <PreviewField label="Remaining uses" value="∞ · or set N" />
      </div>
      <div className="border-t border-line px-5 py-3 text-[11px] text-fg-muted">
        <span className="font-mono text-fg-dim">↑</span> available after{" "}
        <span className="text-fg">step 1</span>
      </div>
    </section>
  );
}

function PreviewField({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        {label}
      </label>
      <div
        className={`w-full rounded-md border border-line bg-surface-2 px-3 py-2 text-[13px] text-fg-dim ${
          mono ? "font-mono text-[12px]" : ""
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function Step3() {
  const snippets = [
    {
      lang: "ts",
      label: "TypeScript",
      code: `import { verifyKey } from "@unkey/api"\n\nconst { result } = await verifyKey({ key, apiId })`,
    },
    {
      lang: "go",
      label: "Go",
      code: `import "github.com/unkeyed/unkey/go"\n\nres, _ := unkey.Keys.Verify(ctx, key)`,
    },
    {
      lang: "py",
      label: "Python",
      code: `from unkey import Client\n\nresult = client.keys.verify(key=key)`,
    },
    {
      lang: "rs",
      label: "Rust",
      code: `use unkey::Client;\n\nlet result = client.verify_key(key).await?;`,
    },
    {
      lang: "curl",
      label: "cURL",
      code: `curl https://api.unkey.com/v1/keys.verify \\\n  -d '{"key":"unkey_live_..."}'`,
    },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface opacity-60">
      <StepHeader
        num={3}
        title="Verify a key from your code"
        desc="Drop a snippet into your middleware. We'll show you what to expect on success and failure."
        status="locked"
        estimate="2 min"
      />
      <div className="grid grid-cols-1 gap-2 px-5 py-5 md:grid-cols-5">
        {snippets.map((s) => (
          <div
            key={s.lang}
            className="rounded-md border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10px]"
          >
            <div className="mb-1 text-fg-dim">{s.label}</div>
            <pre className="text-fg-muted whitespace-pre-wrap text-[10px] leading-snug">{s.code}</pre>
          </div>
        ))}
      </div>
    </section>
  );
}

function Step4() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <StepHeader
        num={4}
        title="Set up webhooks (optional)"
        desc="Get notified in Slack or your service when keys are created, revoked, or hit ratelimits."
        status="optional"
        estimate="2 min"
      />
      <div className="grid grid-cols-1 gap-3 px-5 py-5 md:grid-cols-2">
        <button className="flex items-start gap-3 rounded-md border border-line-strong bg-surface-2 px-4 py-3.5 text-left hover:bg-surface">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line-strong bg-surface text-purple">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5 2a1.5 1.5 0 0 0 0 3h1.5V3.5A1.5 1.5 0 0 0 5 2Zm0 4H1.5a1.5 1.5 0 1 0 0 3H5a1.5 1.5 0 0 0 0-3ZM11 14a1.5 1.5 0 0 0 0-3H9.5v1.5A1.5 1.5 0 0 0 11 14Zm0-4h3.5a1.5 1.5 0 1 0 0-3H11a1.5 1.5 0 1 0 0 3ZM2 11a1.5 1.5 0 0 0 3 0V9.5H3.5A1.5 1.5 0 0 0 2 11Zm4 0v3.5a1.5 1.5 0 1 0 3 0V11a1.5 1.5 0 1 0-3 0Zm8-6a1.5 1.5 0 0 0-3 0v1.5h1.5A1.5 1.5 0 0 0 14 5Zm-4 0V1.5a1.5 1.5 0 1 0-3 0V5a1.5 1.5 0 1 0 3 0Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-[13px] font-medium">Connect Slack</div>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              Pings on key.revoked, ratelimit.exceeded, and leaked-key alerts.
            </div>
          </div>
        </button>
        <button className="flex items-start gap-3 rounded-md border border-line-strong bg-surface-2 px-4 py-3.5 text-left hover:bg-surface">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line-strong bg-surface text-fg-muted">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8.5 9.5a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Zm5 0a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Z" />
            </svg>
          </span>
          <div className="min-w-0">
            <div className="text-[13px] font-medium">HTTP webhook endpoint</div>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              POST signed JSON to your URL. Retries on 5xx, with replay protection.
            </div>
          </div>
        </button>
      </div>
      <div className="border-t border-line px-5 py-3">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          events available
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[
            "key.created",
            "key.revoked",
            "key.rotated",
            "ratelimit.exceeded",
            "identity.quota_warn",
            "leak.detected",
            "deploy.promoted",
          ].map((e) => (
            <code
              key={e}
              className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted"
            >
              {e}
            </code>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   RIGHT RAIL
   ========================================================================= */

function RightRail() {
  const checks = [
    { label: "Workspace created", done: true },
    { label: "First API", done: false, current: true },
    { label: "First key issued", done: false },
    { label: "Verify call landed", done: false },
    { label: "Webhooks (optional)", done: false, optional: true },
  ];
  return (
    <aside className="flex flex-col gap-4">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h4 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          Setup checklist
        </h4>
        <ul className="space-y-2">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2.5">
              <span
                className={`grid size-4 place-items-center rounded-full border ${
                  c.done
                    ? "border-green bg-green text-canvas"
                    : c.current
                    ? "border-cyan bg-cyan/10 text-cyan"
                    : "border-line-strong bg-surface-2 text-fg-dim"
                }`}
              >
                {c.done ? (
                  <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                  </svg>
                ) : c.current ? (
                  <span className="size-1.5 rounded-full bg-cyan" />
                ) : null}
              </span>
              <span
                className={`text-[12px] ${
                  c.done
                    ? "text-fg-muted line-through decoration-fg-dim"
                    : c.current
                    ? "font-medium text-fg"
                    : "text-fg-muted"
                }`}
              >
                {c.label}
              </span>
              {c.optional && (
                <span className="ml-auto font-mono text-[9px] uppercase tracking-wider text-fg-dim">
                  opt
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          Need a hand?
        </h4>
        <p className="text-[12px] text-fg-muted leading-relaxed">
          Book a 30-min call. We'll wire up your first verified key live with you, free of
          charge.
        </p>
        <a
          href="#"
          className="mt-3 block rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-center text-[12px] font-medium hover:bg-surface"
        >
          Book onboarding call →
        </a>
        <a
          href="#"
          className="mt-2 block rounded-md border border-line bg-surface px-3 py-2 text-center text-[12px] text-fg-muted hover:text-fg"
        >
          Join Discord
        </a>
      </div>

      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <h4 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          What's next?
        </h4>
        <ul className="space-y-2 text-[12px] text-fg-muted">
          <li>
            <Link to="/app/identity" className="hover:text-fg">
              · Set up identities for your customers
            </Link>
          </li>
          <li>
            <Link to="/app/audit" className="hover:text-fg">
              · Stream audit logs to S3 / Datadog
            </Link>
          </li>
          <li>
            <Link to="/app/settings" className="hover:text-fg">
              · Invite teammates
            </Link>
          </li>
          <li>
            <Link to="/app/gateway" className="hover:text-fg">
              · Deploy a gateway
            </Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}

/* =========================================================================
   SKIP WIZARD
   ========================================================================= */

function SkipWizard() {
  const opts = [
    {
      icon: "csv",
      title: "Import keys from CSV",
      desc: "Paste a CSV or upload a file. We'll create keys with their metadata, ratelimits, and owners.",
      cta: "Import",
    },
    {
      icon: "migrate",
      title: "Migrate from another provider",
      desc: "Auth0, Clerk, Stytch, or your own homegrown system. Bring your existing keys.",
      cta: "Migrate",
      providers: ["Auth0", "Clerk", "Stytch", "WorkOS", "DIY"],
    },
    {
      icon: "sandbox",
      title: "Connect a sample app",
      desc: "Spawn a Next.js, Hono, or Bun sandbox with Unkey wired up — verify works in seconds.",
      cta: "Open sandbox",
      providers: ["Next.js", "Hono", "Bun"],
    },
  ];
  return (
    <section className="mb-6 rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-1 flex items-center gap-3">
        <h3 className="text-[14px] font-medium">Or skip the wizard</h3>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          for advanced users
        </span>
      </div>
      <p className="mb-4 text-[12px] text-fg-muted">
        Already have keys? Bring them with you.
      </p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {opts.map((o) => (
          <div
            key={o.title}
            className="flex flex-col gap-2 rounded-md border border-line-strong bg-surface-2 p-4 hover:bg-surface"
          >
            <div className="flex items-center gap-2">
              <SkipIcon kind={o.icon} />
              <h4 className="text-[13px] font-medium">{o.title}</h4>
            </div>
            <p className="text-[11px] leading-relaxed text-fg-muted">{o.desc}</p>
            {o.providers && (
              <div className="flex flex-wrap gap-1.5">
                {o.providers.map((p) => (
                  <span
                    key={p}
                    className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
            <button className="mt-auto self-start rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              {o.cta} →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkipIcon({ kind }: { kind: string }) {
  const c = { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "csv":
      return (
        <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface text-fg-muted">
          <svg {...c}>
            <path d="M3 1.75A1.75 1.75 0 0 1 4.75 0h5.586a1.75 1.75 0 0 1 1.237.513l2.914 2.914a1.75 1.75 0 0 1 .513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-8.5A1.75 1.75 0 0 1 3 14.25V1.75Zm2 5.5h6v1.5H5v-1.5Zm0 3h6v1.5H5v-1.5Z" />
          </svg>
        </span>
      );
    case "migrate":
      return (
        <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface text-cyan">
          <svg {...c}>
            <path d="M5.5 1A1.5 1.5 0 0 0 4 2.5v11A1.5 1.5 0 0 0 5.5 15h.5v-2.5h2V15h.5a1.5 1.5 0 0 0 1.5-1.5V12l3 3v-4.5l-3-3V5l3-3v4.5L11 7v-3a1.5 1.5 0 0 0-1.5-3H8.5L8 1.5L7.5 1H5.5Z" />
          </svg>
        </span>
      );
    case "sandbox":
      return (
        <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface text-green">
          <svg {...c}>
            <path d="M2 1.75C2 .784 2.784 0 3.75 0h8.5C13.216 0 14 .784 14 1.75v12.5A1.75 1.75 0 0 1 12.25 16h-8.5A1.75 1.75 0 0 1 2 14.25V1.75ZM3.5 6h9v1.5h-9V6Z" />
          </svg>
        </span>
      );
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   TIPS STRIP
   ========================================================================= */

function TipsStrip() {
  const tips = [
    {
      icon: "rate",
      title: "Ratelimits without a database",
      body: "Set per-key, per-identity, or by namespace. We do the math globally, fast.",
      to: "/app" as const,
    },
    {
      icon: "id",
      title: "Identities tie keys to customers",
      body: "Group keys by user, machine, or tenant. Quotas and overage all live there.",
      to: "/app/identity" as const,
    },
    {
      icon: "audit",
      title: "Every change is auditable",
      body: "Append-only audit log, retained for 1 year on Pro and forever on Enterprise.",
      to: "/app/audit" as const,
    },
    {
      icon: "docs",
      title: "Docs first, always",
      body: "Most questions are 1 search away. We pride ourselves on clear, runnable examples.",
    },
  ];
  return (
    <section className="mb-6">
      <h3 className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        While you're here
      </h3>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {tips.map((t) => {
          const Body = (
            <>
              <div className="mb-2 flex items-center gap-2">
                <TipIcon kind={t.icon} />
                <h4 className="text-[12px] font-medium">{t.title}</h4>
              </div>
              <p className="text-[11px] leading-relaxed text-fg-muted">{t.body}</p>
              {t.to ? (
                <span className="mt-3 inline-block font-mono text-[10px] text-cyan">
                  Open →
                </span>
              ) : (
                <span className="mt-3 inline-block font-mono text-[10px] text-fg-muted">
                  Read docs →
                </span>
              )}
            </>
          );
          return t.to ? (
            <Link
              key={t.title}
              to={t.to}
              className="flex flex-col rounded-xl border border-line bg-surface p-4 hover:bg-surface-2"
            >
              {Body}
            </Link>
          ) : (
            <a
              key={t.title}
              href="#"
              className="flex flex-col rounded-xl border border-line bg-surface p-4 hover:bg-surface-2"
            >
              {Body}
            </a>
          );
        })}
      </div>
    </section>
  );
}

function TipIcon({ kind }: { kind: string }) {
  const c = { width: "11", height: "11", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  const path =
    kind === "rate" ? (
      <path d="M2 8a6 6 0 1 1 12 0 .75.75 0 0 1-1.5 0 4.5 4.5 0 1 0-9 0A.75.75 0 0 1 2 8Zm6-3a.75.75 0 0 1 .75.75v2.69l1.97 1.97a.75.75 0 1 1-1.06 1.06l-2.19-2.19a.75.75 0 0 1-.22-.53V5.75A.75.75 0 0 1 8 5Z" />
    ) : kind === "id" ? (
      <path d="M5.5 8.5A4.5 4.5 0 1 0 5.5 0a4.5 4.5 0 0 0 0 8.5Zm0 .5A5.5 5.5 0 0 1 11 14.5V16H0v-1.5A5.5 5.5 0 0 1 5.5 9Z" />
    ) : kind === "audit" ? (
      <path d="M3 1v14h10V1H3Zm1 1h8v12H4V2Zm1 2h6v1H5V4Zm0 2h6v1H5V6Zm0 2h4v1H5V8Z" />
    ) : (
      <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.745 3.745 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Z" />
    );
  return (
    <span className="grid size-5 place-items-center rounded-md border border-line-strong bg-surface-2 text-fg-muted">
      <svg {...c}>{path}</svg>
    </span>
  );
}
