import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/onboarding")({
  component: OnboardingPage,
});

function OnboardingPage() {
  return (
    <div className="mx-auto max-w-[1100px] pb-16">
      <Header />
      <Hero />
      <CurrentStep />
      <UpcomingSteps />
      <SkipWizard />
      <TipsStrip />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="mb-12 mt-2">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Onboarding
      </div>
      <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
        Welcome to Unkey, chronark.
      </h1>
      <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
        Most teams ship their first verified key in under five minutes. Your workspace is
        ready — let's get there together.
      </p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-fg-dim">
        <span className="text-fg-muted">chronark-test</span>
        <span>·</span>
        <span>ws_01HSJ4mn8KqRpL2v</span>
        <span>·</span>
        <span>us-east-1</span>
        <span>·</span>
        <span>free plan · 250k req/mo</span>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — progress + primary stat
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-14">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        <div className="md:col-span-2">
          <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Setup progress
          </div>
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
              25%
            </span>
            <span className="text-[16px] text-fg-muted">complete</span>
          </div>
          <p className="mt-2 text-[14px] text-fg-muted">
            Step <span className="text-fg">1</span> of <span className="text-fg">4</span> ·
            Create your first API
          </p>
          <div className="mt-6 h-[3px] overflow-hidden rounded-full bg-surface-2">
            <span className="block h-full bg-cyan" style={{ width: "25%" }} />
          </div>
        </div>

        <div className="md:border-l md:border-line md:pl-10">
          <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Estimated time
          </div>
          <div className="flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
              5
            </span>
            <span className="text-[16px] text-fg-muted">minutes left</span>
          </div>
          <p className="mt-2 text-[14px] text-fg-muted">Across the remaining steps.</p>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CURRENT STEP — the focus
   ========================================================================= */

function CurrentStep() {
  return (
    <section className="mb-16">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-cyan">
          Step 1 · Current
        </div>
        <span className="font-mono text-[11px] text-fg-dim">~1 min</span>
      </div>

      <h2 className="text-[28px] font-semibold leading-tight tracking-tight">
        Create your first API
      </h2>
      <p className="mt-2 max-w-[640px] text-[14px] leading-relaxed text-fg-muted">
        An API is a logical group of keys. You'll issue, verify, and rotate keys against it.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
        <FieldBlock label="Name" hint="letters, numbers, dash">
          <input
            type="text"
            defaultValue="production-api"
            placeholder="e.g. production-api"
            className="w-full border-0 border-b border-line-strong bg-transparent px-0 py-2 font-mono text-[14px] text-fg placeholder:text-fg-dim focus:border-cyan focus:outline-none"
          />
        </FieldBlock>
        <FieldBlock label="Key prefix" hint="prepended to every key">
          <input
            type="text"
            defaultValue="unkey_live_"
            className="w-full border-0 border-b border-line-strong bg-transparent px-0 py-2 font-mono text-[14px] text-fg focus:border-cyan focus:outline-none"
          />
        </FieldBlock>
        <FieldBlock label="Byte length" hint="24 B is the default">
          <div className="flex gap-2 pt-1">
            {[16, 24, 32].map((n, i) => (
              <button
                key={n}
                className={`rounded-md border px-3 py-1.5 font-mono text-[12px] ${
                  i === 1
                    ? "border-cyan bg-cyan/10 text-cyan"
                    : "border-line bg-transparent text-fg-muted hover:border-line-strong hover:text-fg"
                }`}
              >
                {n} B
              </button>
            ))}
          </div>
        </FieldBlock>
      </div>

      <div className="mt-10">
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          Preview
        </div>
        <code className="block break-all font-mono text-[15px]">
          <span className="text-cyan">unkey_live_</span>
          <span className="text-fg">3xQv9Lp7nRk2mFsBd8wY4t</span>
        </code>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[13px] text-fg-muted">
          You can change all of this later under{" "}
          <span className="text-fg">Settings</span>.
        </p>
        <button className="rounded-md border border-fg bg-fg px-5 py-2.5 text-[14px] font-semibold text-canvas hover:bg-fg/90">
          Create API
        </button>
      </div>

      <div className="mt-14">
        <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          SDK quickstart
        </div>
        <SDKTabs />
      </div>
    </section>
  );
}

function FieldBlock({
  label,
  hint,
  children,
}: {
  label: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-3 block font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {label}
      </label>
      {children}
      <div className="mt-2 font-mono text-[11px] text-fg-dim">{hint}</div>
    </div>
  );
}

function SDKTabs() {
  const langs = [
    { name: "Node", active: true },
    { name: "TypeScript" },
    { name: "Go" },
    { name: "Python" },
    { name: "Rust" },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center gap-1 border-b border-line px-2">
        {langs.map((l, i) => (
          <button
            key={l.name}
            className={`px-3 py-2.5 font-mono text-[12px] ${
              i === 0
                ? "border-b border-fg text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>
      <pre className="px-5 py-4 font-mono text-[13px] leading-relaxed">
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

/* =========================================================================
   UPCOMING STEPS — quiet list
   ========================================================================= */

function UpcomingSteps() {
  const steps = [
    {
      num: 2,
      title: "Issue your first key",
      desc: "Generate a verifiable key with metadata, ratelimits, and an optional expiry.",
      status: "next" as const,
      estimate: "1 min",
    },
    {
      num: 3,
      title: "Verify a key from your code",
      desc: "Drop a snippet into your middleware. We'll show you what to expect on success and failure.",
      status: "later" as const,
      estimate: "2 min",
    },
    {
      num: 4,
      title: "Set up webhooks",
      desc: "Get notified in Slack or your service when keys are created, revoked, or hit ratelimits.",
      status: "optional" as const,
      estimate: "2 min",
    },
  ];

  return (
    <section className="mb-16">
      <div className="mb-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Up next
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {steps.map((s) => (
          <li
            key={s.num}
            className="flex items-baseline gap-6 px-1 py-6"
          >
            <span className="mono-num w-6 shrink-0 font-mono text-[14px] text-fg-dim">
              0{s.num}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="text-[16px] font-medium text-fg">{s.title}</h3>
                {s.status === "optional" && (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                    Optional
                  </span>
                )}
              </div>
              <p className="mt-1.5 max-w-[560px] text-[13px] leading-relaxed text-fg-muted">
                {s.desc}
              </p>
            </div>
            <span className="hidden shrink-0 font-mono text-[11px] text-fg-dim sm:inline">
              ~{s.estimate}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          Webhook events
        </div>
        <div className="flex flex-wrap gap-1.5">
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
              className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted"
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
   SKIP WIZARD — alternative paths
   ========================================================================= */

function SkipWizard() {
  const opts = [
    {
      title: "Import keys from CSV",
      desc: "Paste a CSV or upload a file. We'll create keys with their metadata, ratelimits, and owners.",
      cta: "Import",
    },
    {
      title: "Migrate from another provider",
      desc: "Auth0, Clerk, Stytch, or your own homegrown system. Bring your existing keys.",
      cta: "Start migration",
      providers: ["Auth0", "Clerk", "Stytch", "WorkOS", "DIY"],
    },
    {
      title: "Connect a sample app",
      desc: "Spawn a Next.js, Hono, or Bun sandbox with Unkey wired up — verify works in seconds.",
      cta: "Open sandbox",
      providers: ["Next.js", "Hono", "Bun"],
    },
  ];
  return (
    <section className="mb-16">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Already have keys
      </div>
      <h2 className="text-[22px] font-semibold tracking-tight">Skip the wizard</h2>
      <p className="mt-2 max-w-[560px] text-[14px] leading-relaxed text-fg-muted">
        Bring your existing keys with you, or get going from a working sample app.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
        {opts.map((o) => (
          <div
            key={o.title}
            className="flex flex-col gap-3 bg-surface p-6 hover:bg-surface-2"
          >
            <h3 className="text-[15px] font-medium">{o.title}</h3>
            <p className="text-[13px] leading-relaxed text-fg-muted">{o.desc}</p>
            {o.providers && (
              <div className="flex flex-wrap gap-1.5">
                {o.providers.map((p) => (
                  <span
                    key={p}
                    className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                  >
                    {p}
                  </span>
                ))}
              </div>
            )}
            <button className="mt-auto self-start pt-2 text-[13px] font-medium text-cyan hover:text-fg">
              {o.cta} →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TIPS STRIP — while you're here
   ========================================================================= */

function TipsStrip() {
  const tips = [
    {
      title: "Ratelimits without a database",
      body: "Set per-key, per-identity, or by namespace. We do the math globally, fast.",
      to: "/v2" as const,
    },
    {
      title: "Identities tie keys to customers",
      body: "Group keys by user, machine, or tenant. Quotas and overage all live there.",
      to: "/v2/identity" as const,
    },
    {
      title: "Every change is auditable",
      body: "Append-only audit log, retained for 1 year on Pro and forever on Enterprise.",
      to: "/v2/audit" as const,
    },
    {
      title: "Need a hand?",
      body: "Book a 30-min call. We'll wire up your first verified key live with you, free of charge.",
    },
  ];
  return (
    <section>
      <div className="mb-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        While you're here
      </div>
      <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
        {tips.map((t) => {
          const Body = (
            <div className="group block">
              <h3 className="text-[15px] font-medium text-fg group-hover:text-cyan">
                {t.title}
              </h3>
              <p className="mt-2 max-w-[420px] text-[13px] leading-relaxed text-fg-muted">
                {t.body}
              </p>
              <span className="mt-3 inline-block font-mono text-[11px] text-fg-dim group-hover:text-cyan">
                {t.to ? "Open →" : "Read docs →"}
              </span>
            </div>
          );
          return t.to ? (
            <Link key={t.title} to={t.to}>
              {Body}
            </Link>
          ) : (
            <a key={t.title} href="#">
              {Body}
            </a>
          );
        })}
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          What's next after onboarding
        </div>
        <ul className="grid grid-cols-1 gap-x-10 gap-y-2 text-[13px] text-fg-muted md:grid-cols-2">
          <li>
            <Link to="/v2/identity" className="hover:text-fg">
              Set up identities for your customers →
            </Link>
          </li>
          <li>
            <Link to="/v2/audit" className="hover:text-fg">
              Stream audit logs to S3 / Datadog →
            </Link>
          </li>
          <li>
            <Link to="/v2/settings" className="hover:text-fg">
              Invite teammates →
            </Link>
          </li>
          <li>
            <Link to="/v2/gateway" className="hover:text-fg">
              Deploy a gateway →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
