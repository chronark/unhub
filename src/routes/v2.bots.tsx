import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/bots")({
  component: BotsPage,
});

function BotsPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <ScoreDistribution />
      <BotCategories />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <VerifiedAllowlist />
        <ActiveCampaigns />
      </div>
      <ModelCard />
      <LiveDecisions />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <PerCustomerImpact />
        <AiScraperMonetization />
      </div>
      <CustomRules />
    </div>
  );
}

/* =========================================================================
   Eyebrow helper
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
      {children}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        <Link to="/v2" className="hover:text-fg-muted">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Bot management</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">
            Bot management
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Real-time classification of every request hitting your APIs. Verified bots pass, suspicious traffic is challenged, and known-bad fingerprints are dropped at the edge.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/captcha"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Challenge config
          </Link>
          <Link
            to="/v2/gateway"
            className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
          >
            New rule
          </Link>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single primary insight + 2 supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <Eyebrow>Live · last 24h</Eyebrow>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.6fr_1fr_1fr]">
        {/* Hero stat — bot share */}
        <div className="rounded-2xl border border-line bg-surface p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
            Bot traffic share
          </div>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-amber">
              18
            </span>
            <span className="text-[28px] font-medium text-fg-muted">%</span>
          </div>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Of <span className="mono-num text-fg">4.2M</span> requests analyzed today, roughly one in five came from automation. Up <span className="mono-num text-amber">2.4pp</span> versus the trailing seven days.
          </p>
        </div>

        {/* Supporting — blocked */}
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-red">
            Blocked at edge
          </div>
          <div className="mt-6 mono-num text-[36px] font-semibold leading-none tracking-tight text-red">
            84,218
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-fg-muted">
            Score below 30. Auto-blocked before reaching origin.
          </p>
        </div>

        {/* Supporting — verified good */}
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">
            Verified good bots
          </div>
          <div className="mt-6 mono-num text-[36px] font-semibold leading-none tracking-tight text-green">
            412
          </div>
          <p className="mt-4 text-[13px] leading-relaxed text-fg-muted">
            Whitelisted operators. Cryptographically re-verified per request.
          </p>
        </div>
      </div>

      {/* Smaller secondary numbers */}
      <div className="grid grid-cols-2 gap-x-10 gap-y-5 border-t border-line pt-6 lg:grid-cols-4">
        <Secondary label="JS-challenged" value="412k" tone="amber" sub="61% solved" />
        <Secondary label="Distribution shift" value="+8.2%" tone="cyan" sub="human-side · 24h" />
        <Secondary label="False positives" value="12" tone="fg" sub="0.014% of traffic" />
        <Secondary label="Requests analyzed" value="4.2M" tone="fg" sub="classified · 24h" />
      </div>
    </section>
  );
}

function Secondary({
  label,
  value,
  tone,
  sub,
}: {
  label: string;
  value: string;
  tone: "amber" | "cyan" | "fg";
  sub: string;
}) {
  const valueCls =
    tone === "amber" ? "text-amber" : tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">
        {label}
      </div>
      <div className={`mono-num text-[22px] font-semibold leading-none tracking-tight ${valueCls}`}>
        {value}
      </div>
      <div className="text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   BOT SCORE DISTRIBUTION
   ========================================================================= */

function makeBuckets() {
  const buckets: Array<{
    score: number;
    human: number;
    verified: number;
    suspicious: number;
    bot: number;
  }> = [];
  for (let s = 0; s < 100; s++) {
    const r = Math.abs(Math.sin(s * 13.37 + 4) * 91) % 1;
    const botPeak = Math.exp(-((s - 12) ** 2) / 80);
    const humanPeak = Math.exp(-((s - 86) ** 2) / 60);
    const verifiedPeak = Math.exp(-((s - 95) ** 2) / 18);
    const suspiciousPeak = Math.exp(-((s - 45) ** 2) / 240);
    const bot = Math.round(botPeak * 8400 + r * 200);
    const verified = Math.round(verifiedPeak * 4200 + r * 80);
    const human = Math.round(humanPeak * 12000 + r * 220);
    const suspicious = Math.round(suspiciousPeak * 2200 + r * 120);
    buckets.push({ score: s, human, verified, suspicious, bot });
  }
  return buckets;
}

function ScoreDistribution() {
  const buckets = makeBuckets();
  const max = Math.max(...buckets.map((b) => b.human + b.verified + b.suspicious + b.bot));
  const W = 1200;
  const H = 220;
  const bw = W / buckets.length;
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Distribution</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            How requests scored, 0 to 100
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Stacked by classifier category. Scores below 30 are blocked, 30 to 60 are challenged, above 60 pass.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-sm bg-red" />likely bot</span>
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-sm bg-amber" />suspicious</span>
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-sm bg-cyan" />verified bot</span>
          <span className="inline-flex items-center gap-2"><span className="size-2 rounded-sm bg-green" />human</span>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-8">
        <svg viewBox={`0 0 ${W} ${H + 40}`} className="w-full">
          <rect x={0} y={0} width={bw * 30} height={H} fill="var(--color-red)" opacity="0.04" />
          <rect x={bw * 30} y={0} width={bw * 30} height={H} fill="var(--color-amber)" opacity="0.03" />
          <rect x={bw * 60} y={0} width={bw * 40} height={H} fill="var(--color-green)" opacity="0.03" />

          {[0.25, 0.5, 0.75].map((p) => (
            <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 4" />
          ))}

          {buckets.map((b, i) => {
            const total = b.bot + b.suspicious + b.verified + b.human;
            const x = i * bw;
            let y = H;
            const segs: Array<{ v: number; color: string }> = [
              { v: b.human, color: "var(--color-green)" },
              { v: b.verified, color: "var(--color-cyan)" },
              { v: b.suspicious, color: "var(--color-amber)" },
              { v: b.bot, color: "var(--color-red)" },
            ];
            return (
              <g key={i}>
                {segs.map((s, j) => {
                  const h = (s.v / max) * H;
                  y -= h;
                  return <rect key={j} x={x} y={y} width={bw - 0.4} height={h} fill={s.color} opacity={0.85} />;
                })}
                <title>{`score ${i}: ${total.toLocaleString()} reqs`}</title>
              </g>
            );
          })}

          <line x1={bw * 30} y1={0} x2={bw * 30} y2={H} stroke="var(--color-red)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <line x1={bw * 60} y1={0} x2={bw * 60} y2={H} stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <text x={bw * t} y={H + 22} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="10">{t}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        <ZoneStat tone="red" label="Block · 0–30" value="84,218" sub="Auto-blocked at edge" />
        <ZoneStat
          tone="amber"
          label="Challenge · 30–60"
          value="412,884"
          sub={
            <>
              JS / managed challenge ·{" "}
              <Link to="/v2/captcha" className="hover:text-fg underline-offset-2 hover:underline">
                configure
              </Link>
            </>
          }
        />
        <ZoneStat tone="green" label="Allow · 60–100" value="3,684,217" sub="Human + verified bots" />
      </div>
    </section>
  );
}

function ZoneStat({
  tone,
  label,
  value,
  sub,
}: {
  tone: "red" | "amber" | "green";
  label: string;
  value: string;
  sub: React.ReactNode;
}) {
  const valueCls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-green";
  const labelCls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-green";
  return (
    <div className="flex flex-col gap-2">
      <div className={`font-mono text-[11px] uppercase tracking-[0.16em] ${labelCls}`}>{label}</div>
      <div className={`mono-num text-[28px] font-semibold leading-none tracking-tight ${valueCls}`}>
        {value}
      </div>
      <div className="text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   BOT CATEGORIES
   ========================================================================= */

type Category = {
  name: string;
  blurb: string;
  count: string;
  action: string;
  actionTone: "green" | "amber" | "red" | "cyan" | "fg-muted";
  lastSeen: string;
  tone: "neutral" | "red" | "amber" | "cyan" | "green";
  example?: string;
};

const CATEGORIES: Category[] = [
  { name: "Search engines", blurb: "Googlebot · Bingbot · DuckDuckGo · Yandex", count: "47,218", action: "ALLOW", actionTone: "green", lastSeen: "2s ago", tone: "green", example: "Googlebot/2.1 · 32k · verified rDNS" },
  { name: "AI crawlers", blurb: "GPTBot · ClaudeBot · Perplexity-User · CCBot", count: "12,481 blocked", action: "MIXED", actionTone: "amber", lastSeen: "11s ago", tone: "cyan", example: "4 verified · 8k unverified blocked" },
  { name: "Scrapers", blurb: "Headless Chrome · Puppeteer · Playwright", count: "8,418 blocked", action: "BLOCK", actionTone: "red", lastSeen: "now", tone: "red", example: "JA3 mismatch · UA spoofed Chrome 119" },
  { name: "Vulnerability scanners", blurb: "Nuclei · ZAP · Acunetix · Nikto signatures", count: "412 blocked", action: "BLOCK", actionTone: "red", lastSeen: "44s ago", tone: "red", example: "User-Agent: Nuclei/3.2.1 · burst" },
  { name: "Spam-comment bots", blurb: "Forum / login-page registration spam", count: "188 challenged", action: "CHALLENGE", actionTone: "amber", lastSeen: "4m ago", tone: "amber", example: "form-fill < 200ms · honeypot field set" },
  { name: "Credential-stuffing bots", blurb: "Open Bullet · SentryMBA · Snipr", count: "412 in active campaign", action: "BLOCK", actionTone: "red", lastSeen: "now", tone: "red", example: "FORTRESS-7 · combolist replay" },
  { name: "Verified API consumers", blurb: "Customer integrations · signed key fingerprints", count: "4.2M passes", action: "ALLOW", actionTone: "green", lastSeen: "now", tone: "green", example: "fireworks-ai · cal.com · dub · midday" },
  { name: "Unknown automation", blurb: "Headless signals + atypical behavior", count: "412 challenged", action: "CHALLENGE", actionTone: "amber", lastSeen: "12s ago", tone: "amber", example: "low mouse entropy · script-driven nav" },
];

function BotCategories() {
  return (
    <section className="flex flex-col gap-6">
      <div>
        <Eyebrow>Categories</Eyebrow>
        <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
          Eight classes the classifier recognizes
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {CATEGORIES.map((c) => <CategoryCard key={c.name} c={c} />)}
      </div>
    </section>
  );
}

function CategoryCard({ c }: { c: Category }) {
  const actCls =
    c.actionTone === "red" ? "border-red/30 bg-red/[0.06] text-red" :
    c.actionTone === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    c.actionTone === "green" ? "border-green/30 bg-green/[0.06] text-green" :
    c.actionTone === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
    "border-line bg-surface-2 text-fg-muted";
  const valCls =
    c.tone === "red" ? "text-red" :
    c.tone === "amber" ? "text-amber" :
    c.tone === "cyan" ? "text-cyan" :
    c.tone === "green" ? "text-green" :
    "text-fg";
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[14px] font-medium text-fg">{c.name}</div>
          <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{c.blurb}</div>
        </div>
        <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${actCls}`}>
          {c.action}
        </span>
      </div>
      <div className={`mono-num text-[24px] font-semibold leading-none tracking-tight ${valCls}`}>
        {c.count}
      </div>
      {c.example && (
        <div className="font-mono text-[11px] text-fg-dim">{c.example}</div>
      )}
      <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-[11px]">
        <span className="text-fg-dim">Last seen <span className="text-fg-muted">{c.lastSeen}</span></span>
        <Link to="/v2/logs" className="font-mono text-cyan hover:underline">
          View live
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   VERIFIED ALLOWLIST
   ========================================================================= */

type VerifiedBot = {
  name: string;
  owner: string;
  action: "ALLOW" | "RATE-LIMIT" | "BLOCK";
  daily: string;
  dailyTone?: "red" | "amber" | "fg";
};

const VERIFIED: VerifiedBot[] = [
  { name: "Googlebot", owner: "Google", action: "ALLOW", daily: "32,418" },
  { name: "Bingbot", owner: "Microsoft", action: "ALLOW", daily: "8,217" },
  { name: "DuckDuckBot", owner: "DuckDuckGo", action: "ALLOW", daily: "1,488" },
  { name: "ClaudeBot", owner: "Anthropic", action: "ALLOW", daily: "2,841" },
  { name: "Anthropic-User", owner: "Anthropic", action: "ALLOW", daily: "412" },
  { name: "GPTBot", owner: "OpenAI", action: "RATE-LIMIT", daily: "1,847", dailyTone: "amber" },
  { name: "OAI-SearchBot", owner: "OpenAI", action: "ALLOW", daily: "847" },
  { name: "Perplexity-User", owner: "Perplexity", action: "ALLOW", daily: "318" },
  { name: "PerplexityBot", owner: "Perplexity", action: "RATE-LIMIT", daily: "412", dailyTone: "amber" },
  { name: "Meta-ExternalAgent", owner: "Meta", action: "RATE-LIMIT", daily: "188", dailyTone: "amber" },
  { name: "Applebot", owner: "Apple", action: "ALLOW", daily: "612" },
  { name: "YandexBot", owner: "Yandex", action: "RATE-LIMIT", daily: "47", dailyTone: "amber" },
  { name: "ScrapingBee", owner: "ScrapingBee", action: "BLOCK", daily: "0", dailyTone: "red" },
  { name: "ScraperAPI", owner: "ScraperAPI", action: "BLOCK", daily: "0", dailyTone: "red" },
];

function VerifiedAllowlist() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Allowlist</Eyebrow>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            Verified bot operators
          </h2>
          <p className="mt-1.5 text-[13px] text-fg-muted">
            14 known operators · cryptographically verified · re-checked per request.
          </p>
        </div>
        <button className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          Add operator
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_110px_100px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Bot</span>
          <span>Owner</span>
          <span>Action</span>
          <span className="text-right">Req / day</span>
        </div>
        {VERIFIED.map((b) => {
          const actCls =
            b.action === "BLOCK" ? "text-red" :
            b.action === "RATE-LIMIT" ? "text-amber" :
            "text-green";
          const dailyCls =
            b.dailyTone === "red" ? "text-red" :
            b.dailyTone === "amber" ? "text-amber" :
            "text-fg";
          return (
            <div
              key={b.name}
              className="grid grid-cols-[1fr_140px_110px_100px] items-center gap-4 border-t border-line/60 px-6 py-3 text-[13px] hover:bg-surface-2"
            >
              <span className="truncate font-mono text-fg">{b.name}</span>
              <span className="truncate text-fg-muted">{b.owner}</span>
              <span className={`font-mono text-[11px] ${actCls}`}>{b.action}</span>
              <span className={`mono-num text-right text-[13px] ${dailyCls}`}>{b.daily}</span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[12px] text-fg-muted">
        <span>Showing 14 of 14 verified operators</span>
        <a href="#" className="hover:text-fg">Verification policy</a>
      </div>
    </section>
  );
}

/* =========================================================================
   ACTIVE BOT CAMPAIGNS
   ========================================================================= */

type BotCampaign = {
  codename: string;
  family: string;
  signature: string;
  status: "ATTACKING YOU" | "OBSERVED" | "MITIGATED";
  rate: string;
};

const BOT_CAMPAIGNS: BotCampaign[] = [
  { codename: "FORTRESS-7", family: "credential-stuffing · OpenBullet variant", signature: "JA3=fp_obull_v3 · UA cycles 4 patterns · 200ms intervals", status: "ATTACKING YOU", rate: "412/sec peak" },
  { codename: "VOLT-AGENT", family: "token-scraping · Go-http-client family", signature: "Go-http-client/1.1 · TLS no-SNI · ASN AS14061", status: "OBSERVED", rate: "84/sec" },
  { codename: "PALE-MIRROR", family: "LLM scraper · GPTBot impersonator", signature: "UA spoofs GPTBot · IP not in OpenAI list · TLS=Go fingerprint", status: "OBSERVED", rate: "novel · 0.4/sec" },
  { codename: "GHOST-MOUSE", family: "headless puppeteer · webdriver leak", signature: "navigator.webdriver=true · canvas fp = headless-chrome-119", status: "MITIGATED", rate: "12/sec · falling" },
];

function ActiveCampaigns() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Campaigns</Eyebrow>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            Active against you
          </h2>
          <p className="mt-1.5 text-[13px] text-fg-muted">
            From <Link to="/v2/threats" className="text-cyan hover:underline">threat atlas</Link>.
          </p>
        </div>
        <Link
          to="/v2/threats"
          className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          View all
        </Link>
      </div>

      <div className="flex flex-col gap-3">
        {BOT_CAMPAIGNS.map((c) => {
          const tone =
            c.status === "ATTACKING YOU" ? "red" :
            c.status === "MITIGATED" ? "green" :
            "amber";
          const statusCls =
            tone === "red" ? "border-red/40 bg-red/[0.06] text-red" :
            tone === "green" ? "border-green/30 bg-green/[0.06] text-green" :
            "border-amber/30 bg-amber/[0.06] text-amber";
          const rateCls =
            tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-amber";
          const cardCls =
            tone === "red"
              ? "rounded-2xl border border-red/30 bg-surface p-5"
              : "rounded-2xl border border-line bg-surface p-5";
          return (
            <div key={c.codename} className={cardCls}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[14px] font-semibold tracking-wider text-fg">
                      {c.codename}
                    </span>
                    <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
                      {c.status.toLowerCase()}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[13px] text-fg-muted">{c.family}</div>
                </div>
                <span className={`mono-num shrink-0 text-[12px] ${rateCls}`}>{c.rate}</span>
              </div>
              <div className="mt-3 truncate rounded-md border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg-dim">
                <span className="text-fg-muted">sig</span>  {c.signature}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   ML MODEL CARD
   ========================================================================= */

function ModelCard() {
  const features = [
    "User-Agent", "TLS fingerprint", "JA3 hash", "JA4 hash", "TLS-extensions order",
    "HTTP/2 settings frame", "header anomalies", "header order", "Accept-Language",
    "browser canvas", "WebGL fingerprint", "screen geometry", "fingerprint stability",
    "mouse entropy", "keystroke entropy", "scroll velocity", "time-on-page",
    "click-to-form ratio", "navigator.webdriver", "automation flags", "IP type",
    "ASN reputation", "ASN known-bot pool", "rDNS validity", "geo-vs-language match",
    "session age", "request rate", "burst pattern", "path entropy", "referer chain",
    "cookie persistence", "TLS resumption", "+ 15 more",
  ];
  const cm = { tp: 18420, fn: 84, fp: 12, tn: 187220 };
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow><span className="text-purple">Classifier</span></Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            v4.2.1 · 47 signals · 99.4% accuracy
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Last retrained 14 days ago. p99 inference at <span className="font-mono">0.8ms</span>.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            Training history
          </button>
          <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[12px] font-semibold text-purple hover:bg-purple/15">
            Retrain now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* features + headline numbers */}
        <div className="rounded-2xl border border-line bg-surface p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
            Feature set
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {features.map((f) => (
              <span
                key={f}
                className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted"
              >
                {f}
              </span>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6 border-t border-line pt-5">
            <ModelStat label="Labeled set" value="2.4M" sub="honeypots + flagged" />
            <ModelStat label="Accuracy" value="99.4%" tone="cyan" sub="f1 = 0.987" />
            <ModelStat label="Drift" value="+1.8%" tone="amber" sub="retrain in 16d" />
          </div>
        </div>

        {/* confusion matrix */}
        <div className="rounded-2xl border border-line bg-surface p-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
            Confusion matrix · 24h
          </div>
          <div className="mt-4 grid grid-cols-[80px_1fr_1fr] gap-2">
            <span />
            <span className="text-center font-mono text-[10px] uppercase tracking-wider text-fg-dim">pred bot</span>
            <span className="text-center font-mono text-[10px] uppercase tracking-wider text-fg-dim">pred human</span>

            <span className="self-center font-mono text-[11px] text-fg-muted">actual bot</span>
            <CmCell tone="green" value={cm.tp.toLocaleString()} label="true positive" />
            <CmCell tone="red" value={cm.fn.toString()} label="false negative" />

            <span className="self-center font-mono text-[11px] text-fg-muted">actual human</span>
            <CmCell tone="amber" value={cm.fp.toString()} label="false positive" />
            <CmCell tone="green" value={cm.tn.toLocaleString()} label="true negative" />
          </div>
          <div className="mt-5 border-t border-line pt-4 text-[12px] text-fg-muted">
            Precision <span className="font-mono text-fg">99.93%</span> · recall <span className="font-mono text-fg">99.55%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ModelStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "cyan" | "amber";
}) {
  const valCls = tone === "cyan" ? "text-cyan" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[22px] font-semibold leading-none tracking-tight ${valCls}`}>
        {value}
      </div>
      <div className="font-mono text-[11px] text-fg-dim">{sub}</div>
    </div>
  );
}

function CmCell({
  tone,
  value,
  label,
}: {
  tone: "green" | "red" | "amber";
  value: string;
  label: string;
}) {
  const cls =
    tone === "green" ? "border-green/30 bg-green/[0.06] text-green" :
    tone === "red" ? "border-red/30 bg-red/[0.06] text-red" :
    "border-amber/30 bg-amber/[0.06] text-amber";
  return (
    <div className={`rounded-md border px-3 py-3 text-center ${cls}`}>
      <div className="mono-num text-[16px] font-semibold leading-none">{value}</div>
      <div className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
    </div>
  );
}

/* =========================================================================
   LIVE DECISIONS FEED
   ========================================================================= */

type Decision = {
  ts: string;
  ip: string;
  url: string;
  signals: string;
  score: number;
  action: "ALLOW" | "CHALLENGE" | "BLOCK" | "TARPIT";
  pulse?: boolean;
};

const DECISIONS: Decision[] = [
  { ts: "10:42:18.412", ip: "147.182.231.4", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 · script · ua=python", score: 6, action: "BLOCK", pulse: true },
  { ts: "10:42:18.398", ip: "73.42.18.221", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 · human · 4.2s", score: 92, action: "ALLOW" },
  { ts: "10:42:18.371", ip: "194.32.99.41", url: "POST /v1/keys.verify", signals: "JA3=fp_go · script · burst 200/min", score: 4, action: "BLOCK" },
  { ts: "10:42:18.344", ip: "82.18.114.9", url: "POST /v1/keys.verify", signals: "JA3=fp_safari · human · entropy high", score: 88, action: "ALLOW" },
  { ts: "10:42:18.321", ip: "172.105.88.12", url: "GET /v1/api.list", signals: "ua=node-fetch · headers missing-9", score: 22, action: "BLOCK" },
  { ts: "10:42:18.298", ip: "13.107.42.14", url: "GET /robots.txt", signals: "ua=Bingbot · rDNS verified · AS8075", score: 95, action: "ALLOW" },
  { ts: "10:42:18.271", ip: "84.21.18.99", url: "POST /v1/keys.verify", signals: "ua=empty · headers anomalous", score: 42, action: "CHALLENGE" },
  { ts: "10:42:18.244", ip: "147.182.231.7", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 · botnet IP", score: 7, action: "BLOCK" },
  { ts: "10:42:18.218", ip: "104.28.42.91", url: "POST /v1/ratelimit/limit", signals: "JA3=fp_browserlike · key=v", score: 84, action: "ALLOW" },
  { ts: "10:42:18.198", ip: "203.0.113.42", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 · script-typing", score: 38, action: "CHALLENGE" },
  { ts: "10:42:18.171", ip: "62.149.18.4", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 · human · 8.1s", score: 91, action: "ALLOW" },
  { ts: "10:42:18.144", ip: "147.182.231.9", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 · burst 420", score: 3, action: "BLOCK" },
  { ts: "10:42:18.118", ip: "8.8.4.4", url: "GET /v1/keys", signals: "ua=curl/8.4 · cloud · AS15169", score: 28, action: "TARPIT" },
  { ts: "10:42:18.091", ip: "189.4.18.221", url: "POST /v1/keys.verify", signals: "JA3=fp_safari · human · entropy med", score: 78, action: "ALLOW" },
  { ts: "10:42:18.064", ip: "52.84.150.48", url: "GET /v1/api.list", signals: "ua=GPTBot/1.0 · NOT in OAI list", score: 18, action: "BLOCK" },
  { ts: "10:42:18.041", ip: "117.220.18.42", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 · human · 12s", score: 89, action: "ALLOW" },
  { ts: "10:42:18.018", ip: "151.101.193.7", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome · marginal", score: 52, action: "CHALLENGE" },
  { ts: "10:42:17.991", ip: "73.42.18.221", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 · human · 3.8s", score: 90, action: "ALLOW" },
];

function LiveDecisions() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <Eyebrow><span className="text-cyan">Live decisions</span></Eyebrow>
          </div>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            <span className="mono-num">3,847</span> req/s flowing through the edge classifier
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2.5 py-0.5 text-green">allow 82%</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2.5 py-0.5 text-amber">challenge 8%</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2.5 py-0.5 text-red">block 9%</span>
          <span className="rounded-full border border-line-strong bg-surface px-2.5 py-0.5 text-fg-muted">tarpit 1%</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[120px_140px_1fr_70px_100px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Time</span>
          <span>Source</span>
          <span>URL · Signals</span>
          <span className="text-right">Score</span>
          <span className="text-right">Action</span>
        </div>
        <div className="max-h-[520px] overflow-y-auto">
          {DECISIONS.map((d, i) => <DecisionRow key={i} d={d} top={i === 0} />)}
        </div>
      </div>

      <div className="flex items-center justify-between text-[12px] text-fg-muted">
        <span>
          Showing 18 of <strong className="mono-num text-fg">4,218,401</strong> decisions in the last 24h
        </span>
        <Link to="/v2/logs" className="hover:text-fg">Open in logs</Link>
      </div>
    </section>
  );
}

function DecisionRow({ d, top }: { d: Decision; top?: boolean }) {
  const actCls =
    d.action === "BLOCK" ? "text-red" :
    d.action === "TARPIT" ? "text-purple" :
    d.action === "CHALLENGE" ? "text-amber" :
    "text-green";
  const scoreCls =
    d.score < 30 ? "text-red" :
    d.score < 60 ? "text-amber" :
    "text-green";
  return (
    <div
      className={`grid grid-cols-[120px_140px_1fr_70px_100px] items-center gap-4 border-t border-line/60 px-6 py-3 font-mono text-[12px] hover:bg-surface-2 ${top ? "bg-cyan/[0.03]" : ""}`}
    >
      <span className="mono-num text-fg-dim">{d.ts}</span>
      <span className="truncate text-fg mono-num">{d.ip}</span>
      <span className="min-w-0 truncate">
        <span className="text-fg-muted">{d.url}</span>
        <span className="ml-2 text-fg-dim">{d.signals}</span>
      </span>
      <span className={`mono-num text-right ${scoreCls}`}>{d.score}</span>
      <span className={`flex items-center justify-end gap-1.5 ${actCls}`}>
        {top && (
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-current" />
          </span>
        )}
        {d.action}
      </span>
    </div>
  );
}

/* =========================================================================
   PER-CUSTOMER IMPACT
   ========================================================================= */

function PerCustomerImpact() {
  const customers = [
    { name: "cal.com", pct: 28, reqs: "1.18M", botReqs: "330k" },
    { name: "fireworks-ai", pct: 14, reqs: "847k", botReqs: "118k" },
    { name: "papermark", pct: 8, reqs: "412k", botReqs: "33k" },
    { name: "midday", pct: 6, reqs: "188k", botReqs: "11k" },
    { name: "dub", pct: 4, reqs: "612k", botReqs: "24k" },
    { name: "formbricks", pct: 3, reqs: "84k", botReqs: "2.5k" },
  ];
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Per-customer impact</Eyebrow>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            Most affected customers
          </h2>
          <p className="mt-1.5 text-[13px] text-fg-muted">
            Last 24 hours · share of bot traffic out of total.
          </p>
        </div>
        <Link to="/v2/customer" className="shrink-0 text-[12px] text-fg-muted hover:text-fg">
          All customers
        </Link>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-6">
        <div className="flex flex-col gap-5">
          {customers.map((c) => {
            const tone = c.pct >= 20 ? "red" : c.pct >= 10 ? "amber" : "fg-muted";
            const barCls = tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-fg-muted";
            const pctCls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
            return (
              <div key={c.name} className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-3">
                  <Link to="/v2/customer" className="font-mono text-[14px] text-cyan hover:underline">
                    {c.name}
                  </Link>
                  <div className="flex items-baseline gap-4 text-[12px]">
                    <span className="text-fg-dim">
                      <span className="mono-num text-fg-muted">{c.botReqs}</span> bot
                    </span>
                    <span className="text-fg-dim">
                      <span className="mono-num text-fg-muted">{c.reqs}</span> total
                    </span>
                    <span className={`mono-num text-[15px] font-semibold ${pctCls}`}>
                      {c.pct}%
                    </span>
                  </div>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <span
                    className={`block h-full ${barCls}`}
                    style={{ width: `${c.pct * 3.5}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-[12px] text-fg-muted">
        <span className="text-fg">cal.com</span> bot rate <span className="text-red">28%</span> · likely SEO scrapers ·{" "}
        <a href="#" className="hover:text-fg">notify customer</a>
      </div>
    </section>
  );
}

/* =========================================================================
   AI SCRAPER MONETIZATION
   ========================================================================= */

function AiScraperMonetization() {
  const crawlers = [
    { name: "GPTBot", owner: "OpenAI", visits: 412, paying: false, route: "/v1/keys.verify" },
    { name: "ClaudeBot", owner: "Anthropic", visits: 84, paying: true, route: "/v1/api.list" },
    { name: "PerplexityBot", owner: "Perplexity", visits: 188, paying: false, route: "/v1/keys.verify" },
    { name: "CCBot", owner: "CommonCrawl", visits: 612, paying: false, route: "/v1/api.list" },
    { name: "Bytespider", owner: "ByteDance", visits: 312, paying: false, route: "/v1/keys.verify" },
    { name: "Meta-ExternalAgent", owner: "Meta", visits: 47, paying: false, route: "/v1/api.list" },
  ];
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow><span className="text-purple">AI scraper monetization</span></Eyebrow>
          <h2 className="mt-3 text-[20px] font-semibold tracking-tight">
            <span className="mono-num text-purple">1,655</span> AI crawler visits · 24h
          </h2>
          <p className="mt-1.5 text-[13px] text-fg-muted">
            Crawlers consuming your APIs. Configure paywall in{" "}
            <a href="#" className="text-purple hover:underline">/app/monetize</a>.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-purple/30 bg-surface">
        <div className="grid grid-cols-[1fr_120px_80px_110px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Crawler · Route</span>
          <span>Owner</span>
          <span className="text-right">Visits</span>
          <span className="text-right">Paying</span>
        </div>
        {crawlers.map((c) => (
          <div
            key={c.name}
            className="grid grid-cols-[1fr_120px_80px_110px] items-center gap-4 border-t border-line/60 px-6 py-3 text-[13px] hover:bg-surface-2"
          >
            <span className="min-w-0 truncate">
              <span className="font-mono text-fg">{c.name}</span>
              <span className="ml-2 font-mono text-[11px] text-fg-dim">{c.route}</span>
            </span>
            <span className="truncate text-[12px] text-fg-muted">{c.owner}</span>
            <span className="mono-num text-right text-fg">{c.visits}</span>
            <span className={`text-right font-mono text-[11px] ${c.paying ? "text-green" : "text-amber"}`}>
              {c.paying ? "yes" : "freeloader"}
            </span>
          </div>
        ))}
      </div>

      <div className="text-[12px] text-fg-muted">
        <strong className="text-purple">412</strong> visits/24h from{" "}
        <span className="font-mono text-fg">GPTBot</span> hitting{" "}
        <span className="font-mono text-fg">/v1/keys.verify</span> ·{" "}
        <a href="#" className="text-purple hover:underline">enable paywall</a>
      </div>
    </section>
  );
}

/* =========================================================================
   CUSTOM RULES
   ========================================================================= */

type Rule = {
  id: string;
  name: string;
  scope: string;
  action: "BLOCK" | "CHALLENGE" | "TARPIT" | "RATE-LIMIT";
  hits: string;
  state: "active" | "shadow" | "hot";
};

const RULES: Rule[] = [
  { id: "bot_001", name: "Known-bad JA3 bucket", scope: "ja3.hash IN known_bot_bucket", action: "BLOCK", hits: "18,402", state: "hot" },
  { id: "bot_002", name: "/16 burst", scope: "rate(source.cidr/16) > 50/min", action: "CHALLENGE", hits: "4,218", state: "active" },
  { id: "bot_003", name: "UA scraper signature", scope: "ua ~ /(scrapy|wget|curl|httpie)/i", action: "TARPIT", hits: "847", state: "active" },
  { id: "bot_004", name: "navigator.webdriver leak", scope: "client.webdriver = true", action: "BLOCK", hits: "1,488", state: "active" },
  { id: "bot_005", name: "Headless Chrome canvas", scope: "canvas.fp IN headless_chrome_set", action: "BLOCK", hits: "612", state: "active" },
  { id: "bot_006", name: "GPTBot impersonator", scope: "ua ~ 'GPTBot' AND ip NOT IN openai_iplist", action: "BLOCK", hits: "412", state: "shadow" },
];

function CustomRules() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Custom rules</Eyebrow>
          <h2 className="mt-3 text-[22px] font-semibold tracking-tight">
            6 rules · evaluated by gateway
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Linked to{" "}
            <Link to="/v2/gateway" className="text-cyan hover:underline">gateway</Link>{" "}
            for evaluation per request.
          </p>
        </div>
        <Link
          to="/v2/gateway"
          className="shrink-0 rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
        >
          New rule
        </Link>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[100px_1fr_120px_100px_90px] gap-4 px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
          <span>ID</span>
          <span>Rule · Scope</span>
          <span>Action</span>
          <span className="text-right">Hits / h</span>
          <span className="text-right">State</span>
        </div>
        {RULES.map((r) => {
          const actCls =
            r.action === "BLOCK" ? "text-red" :
            r.action === "TARPIT" ? "text-purple" :
            "text-amber";
          const hot = r.state === "hot";
          const shadow = r.state === "shadow";
          const hitsCls = hot ? "text-red" : shadow ? "text-fg-dim" : "text-fg";
          return (
            <div
              key={r.id}
              className="grid grid-cols-[100px_1fr_120px_100px_90px] items-start gap-4 border-t border-line/60 px-6 py-4 hover:bg-surface-2"
            >
              <span className="font-mono text-[11px] text-fg-dim">{r.id}</span>
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex items-center gap-2">
                  {hot && <span className="size-1.5 rounded-full bg-red" />}
                  {!hot && !shadow && <span className="size-1.5 rounded-full bg-fg-muted" />}
                  {shadow && <span className="size-1.5 rounded-full bg-fg-dim" />}
                  <span className={`text-[13px] ${shadow ? "text-fg-dim" : "text-fg"}`}>
                    {r.name}
                  </span>
                </div>
                <div className="truncate font-mono text-[11px] text-fg-dim">{r.scope}</div>
              </div>
              <span className={`font-mono text-[12px] ${actCls}`}>{r.action}</span>
              <span className={`mono-num text-right text-[13px] ${hitsCls}`}>{r.hits}</span>
              <span className="text-right font-mono text-[10px] uppercase tracking-wider">
                {hot && <span className="text-red">on fire</span>}
                {!hot && !shadow && <span className="text-fg-muted">active</span>}
                {shadow && <span className="text-fg-dim">shadow</span>}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-fg-muted">
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          <span className="text-fg-dim">Cross-links:</span>
          <Link to="/v2/gateway" className="hover:text-fg">/app/gateway</Link>
          <Link to="/v2/threats" className="hover:text-fg">/app/threats</Link>
          <Link to="/v2/captcha" className="hover:text-fg">/app/captcha</Link>
          <Link to="/v2/cdn" className="hover:text-fg">/app/cdn</Link>
          <Link to="/v2/api" className="hover:text-fg">/app/api</Link>
          <Link to="/v2/customer" className="hover:text-fg">/app/customer</Link>
          <Link to="/v2/synthetics" className="hover:text-fg">/app/synthetics</Link>
        </span>
        <a href="#" className="hover:text-fg">Audit log</a>
      </div>
    </section>
  );
}
