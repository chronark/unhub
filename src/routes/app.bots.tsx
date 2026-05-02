import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/bots")({
  component: BotsPage,
});

function BotsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ScoreDistribution />
      <BotCategories />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <VerifiedAllowlist />
        <ActiveCampaigns />
      </div>
      <ModelCard />
      <LiveDecisions />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <PerCustomerImpact />
        <AiScraperMonetization />
      </div>
      <CustomRules />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Bot management</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Bot management</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono">
            <span className="text-fg-muted">Real-time bot classification · </span>
            <strong className="text-fg mono-num">4.2M</strong>
            <span className="text-fg-muted"> requests/24h analyzed · </span>
            <strong className="text-amber mono-num">18%</strong>
            <span className="text-fg-muted"> classified as bot · </span>
            <strong className="text-cyan mono-num">412</strong>
            <span className="text-fg-muted"> verified-good bots whitelisted</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/captcha" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Challenge config →
        </Link>
        <Link to="/app/gateway" className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + Custom rule
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Requests · 24h", v: "4.2", unit: "M", delta: "analyzed · classified", spark: "M0,18 L20,17 L40,15 L60,14 L80,12" },
    { lbl: "Bot traffic share", v: "18", unit: "%", delta: "↑ 2.4pp vs 7d", color: "amber" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,11" },
    { lbl: "Verified-good", v: "412", color: "green" as const, delta: "whitelisted", spark: "M0,17 L20,17 L40,16 L60,16 L80,15" },
    { lbl: "Likely-bad blocked", v: "84k", color: "red" as const, delta: "score < 30", spark: "M0,16 L20,14 L40,11 L60,7 L80,4" },
    { lbl: "JS-challenged", v: "412k", color: "amber" as const, delta: "61% solved", spark: "M0,17 L20,16 L40,14 L60,13 L80,11" },
    { lbl: "Distribution shift", v: "+8.2", unit: "%", color: "cyan" as const, delta: "human-side · 24h", spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
    { lbl: "False positives", v: "12", delta: "reported · 0.014%", spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
              x.color === "red" ? "text-red" :
              x.color === "amber" ? "text-amber" :
              x.color === "green" ? "text-green" :
              x.color === "cyan" ? "text-cyan" :
              "text-fg"
            }`}
          >
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-16" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "red" ? "var(--color-red)"
                : x.color === "amber" ? "var(--color-amber)"
                : x.color === "green" ? "var(--color-green)"
                : x.color === "cyan" ? "var(--color-cyan)"
                : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   BOT SCORE DISTRIBUTION
   ========================================================================= */

// Histogram of 100 buckets stacked by category. Hand-tuned for shape: bimodal,
// with a fat human peak near 80-95 and a smaller bot peak near 5-25.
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
    // bimodal mix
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Bot score distribution · 24h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            100 buckets · 0 = definitely bot · 100 = definitely human · stacked by category
          </div>
        </div>
        <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><span className="mr-1.5 inline-block size-2 rounded bg-red" />likely bot</span>
          <span><span className="mr-1.5 inline-block size-2 rounded bg-amber" />suspicious</span>
          <span><span className="mr-1.5 inline-block size-2 rounded bg-cyan" />verified bot</span>
          <span><span className="mr-1.5 inline-block size-2 rounded bg-green" />human</span>
        </div>
      </div>
      <div className="px-5 py-5">
        <svg viewBox={`0 0 ${W} ${H + 36}`} className="w-full">
          {/* threshold zones */}
          <rect x={0} y={0} width={bw * 30} height={H} fill="var(--color-red)" opacity="0.05" />
          <rect x={bw * 30} y={0} width={bw * 30} height={H} fill="var(--color-amber)" opacity="0.04" />
          <rect x={bw * 60} y={0} width={bw * 40} height={H} fill="var(--color-green)" opacity="0.04" />

          {/* gridlines */}
          {[0.25, 0.5, 0.75].map((p) => (
            <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 3" />
          ))}

          {/* stacked bars */}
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
                {/* invisible total tooltip area - just use placeholder */}
                <title>{`score ${i}: ${total.toLocaleString()} reqs`}</title>
              </g>
            );
          })}

          {/* threshold lines */}
          <line x1={bw * 30} y1={0} x2={bw * 30} y2={H} stroke="var(--color-red)" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1={bw * 60} y1={0} x2={bw * 60} y2={H} stroke="var(--color-amber)" strokeWidth="1.4" strokeDasharray="4 3" />

          {/* threshold labels */}
          <text x={bw * 15} y={16} textAnchor="middle" className="font-mono fill-red" fontSize="11" fontWeight="600">BLOCK · 0–30</text>
          <text x={bw * 45} y={16} textAnchor="middle" className="font-mono fill-amber" fontSize="11" fontWeight="600">CHALLENGE · 30–60</text>
          <text x={bw * 80} y={16} textAnchor="middle" className="font-mono fill-green" fontSize="11" fontWeight="600">ALLOW · 60–100</text>

          {/* x-axis */}
          {[0, 25, 50, 75, 100].map((t) => (
            <g key={t}>
              <line x1={bw * t} y1={H} x2={bw * t} y2={H + 4} stroke="var(--color-fg-dim)" />
              <text x={bw * t} y={H + 16} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="9">{t}</text>
            </g>
          ))}
          <text x={W / 2} y={H + 32} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="10">bot score (low = bot · high = human)</text>
        </svg>
      </div>
      <div className="grid grid-cols-3 gap-px border-t border-line bg-line">
        <div className="bg-surface px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-red">block · 0–30</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-red">84,218</div>
          <div className="text-[11px] text-fg-muted">requests · auto-blocked at edge</div>
        </div>
        <div className="bg-surface px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-amber">challenge · 30–60</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-amber">412,884</div>
          <div className="text-[11px] text-fg-muted">
            JS / managed challenge · <Link to="/app/captcha" className="hover:text-fg underline-offset-2 hover:underline">configure →</Link>
          </div>
        </div>
        <div className="bg-surface px-5 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-green">allow · 60–100</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-green">3,684,217</div>
          <div className="text-[11px] text-fg-muted">human + verified bots · pass through</div>
        </div>
      </div>
    </section>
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
  {
    name: "Search engines",
    blurb: "Googlebot · Bingbot · DuckDuckGo · Yandex",
    count: "47,218",
    action: "ALLOW",
    actionTone: "green",
    lastSeen: "2s ago",
    tone: "green",
    example: "Googlebot/2.1 · 32k · verified rDNS",
  },
  {
    name: "AI crawlers",
    blurb: "GPTBot · ClaudeBot · Perplexity-User · CCBot",
    count: "12,481 blocked",
    action: "MIXED",
    actionTone: "amber",
    lastSeen: "11s ago",
    tone: "cyan",
    example: "4 verified · 8k unverified blocked",
  },
  {
    name: "Scrapers",
    blurb: "Headless Chrome · Puppeteer · Playwright · custom",
    count: "8,418 blocked",
    action: "BLOCK",
    actionTone: "red",
    lastSeen: "now",
    tone: "red",
    example: "JA3 mismatch · UA spoofed Chrome 119",
  },
  {
    name: "Vulnerability scanners",
    blurb: "Nuclei · ZAP · Acunetix · Nikto signatures",
    count: "412 blocked",
    action: "BLOCK",
    actionTone: "red",
    lastSeen: "44s ago",
    tone: "red",
    example: "User-Agent: Nuclei/3.2.1 · burst",
  },
  {
    name: "Spam-comment bots",
    blurb: "Forum / login-page registration spam",
    count: "188 challenged",
    action: "CHALLENGE",
    actionTone: "amber",
    lastSeen: "4m ago",
    tone: "amber",
    example: "form-fill < 200ms · honeypot field set",
  },
  {
    name: "Credential-stuffing bots",
    blurb: "Open Bullet · SentryMBA · Snipr",
    count: "412 in active campaign",
    action: "BLOCK",
    actionTone: "red",
    lastSeen: "now",
    tone: "red",
    example: "FORTRESS-7 · combolist replay",
  },
  {
    name: "Verified API consumers",
    blurb: "Your customers' integrations · signed key fingerprints",
    count: "4.2M passes",
    action: "ALLOW",
    actionTone: "green",
    lastSeen: "now",
    tone: "green",
    example: "fireworks-ai · cal.com · dub · midday",
  },
  {
    name: "Unknown automation",
    blurb: "Headless signals + atypical behavior · unclassified",
    count: "412 challenged",
    action: "CHALLENGE",
    actionTone: "amber",
    lastSeen: "12s ago",
    tone: "amber",
    example: "low mouse entropy · script-driven nav",
  },
];

function BotCategories() {
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">01</span>
        <span>Categories</span>
        <span className="rule" />
        <span className="text-fg-dim">8 classes</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {CATEGORIES.map((c) => <CategoryCard key={c.name} c={c} />)}
      </div>
    </section>
  );
}

function CategoryCard({ c }: { c: Category }) {
  const ring =
    c.tone === "red" ? "border-red/30 [box-shadow:0_0_18px_rgba(248,113,113,0.06)]" :
    c.tone === "amber" ? "border-amber/30" :
    c.tone === "cyan" ? "border-cyan/30" :
    c.tone === "green" ? "border-green/30" :
    "border-line";
  const actCls =
    c.actionTone === "red" ? "border-red/30 bg-red/[0.06] text-red" :
    c.actionTone === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    c.actionTone === "green" ? "border-green/30 bg-green/[0.06] text-green" :
    c.actionTone === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
    "border-line bg-surface-2 text-fg-muted";
  return (
    <div className={`flex flex-col gap-2 rounded-xl border bg-surface px-4 py-3.5 ${ring}`}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[13px] font-medium text-fg">{c.name}</div>
          <div className="mt-0.5 truncate text-[10.5px] text-fg-muted">{c.blurb}</div>
        </div>
        <span className={`shrink-0 rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${actCls}`}>{c.action}</span>
      </div>
      <div className={`mono-num text-[20px] font-semibold leading-none ${c.tone === "red" ? "text-red" : c.tone === "amber" ? "text-amber" : c.tone === "cyan" ? "text-cyan" : c.tone === "green" ? "text-green" : "text-fg"}`}>
        {c.count}
      </div>
      {c.example && (
        <div className="truncate font-mono text-[10px] text-fg-dim">{c.example}</div>
      )}
      <div className="mt-auto flex items-center justify-between border-t border-line pt-2 text-[10.5px]">
        <span className="text-fg-dim">last seen <span className="text-fg-muted">{c.lastSeen}</span></span>
        <Link to="/app/logs" className="font-mono text-cyan hover:underline">View live →</Link>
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
  method: string;
  action: "ALLOW" | "RATE-LIMIT" | "BLOCK";
  daily: string;
  dailyTone?: "red" | "amber" | "fg";
};

const VERIFIED: VerifiedBot[] = [
  { name: "Googlebot",        owner: "Google",     method: "rDNS + forward-DNS",         action: "ALLOW",      daily: "32,418" },
  { name: "Bingbot",          owner: "Microsoft",  method: "rDNS + forward-DNS",         action: "ALLOW",      daily: "8,217" },
  { name: "DuckDuckBot",      owner: "DuckDuckGo", method: "Published IP-list",          action: "ALLOW",      daily: "1,488" },
  { name: "ClaudeBot",        owner: "Anthropic",  method: "rDNS + forward-DNS",         action: "ALLOW",      daily: "2,841" },
  { name: "Anthropic-User",   owner: "Anthropic",  method: "Signed JWT (operator)",      action: "ALLOW",      daily: "412" },
  { name: "GPTBot",           owner: "OpenAI",     method: "Published IP-list",          action: "RATE-LIMIT", daily: "1,847", dailyTone: "amber" },
  { name: "OAI-SearchBot",    owner: "OpenAI",     method: "Published IP-list",          action: "ALLOW",      daily: "847" },
  { name: "Perplexity-User",  owner: "Perplexity", method: "rDNS + forward-DNS",         action: "ALLOW",      daily: "318" },
  { name: "PerplexityBot",    owner: "Perplexity", method: "rDNS + forward-DNS",         action: "RATE-LIMIT", daily: "412", dailyTone: "amber" },
  { name: "Meta-ExternalAgent", owner: "Meta",     method: "Published IP-list",          action: "RATE-LIMIT", daily: "188", dailyTone: "amber" },
  { name: "Applebot",         owner: "Apple",      method: "rDNS + forward-DNS",         action: "ALLOW",      daily: "612" },
  { name: "YandexBot",        owner: "Yandex",     method: "rDNS + forward-DNS",         action: "RATE-LIMIT", daily: "47", dailyTone: "amber" },
  { name: "ScrapingBee",      owner: "ScrapingBee", method: "API key fingerprint",         action: "BLOCK",      daily: "0", dailyTone: "red" },
  { name: "ScraperAPI",       owner: "ScraperAPI", method: "ASN reputation + fingerprint", action: "BLOCK",    daily: "0", dailyTone: "red" },
];

function VerifiedAllowlist() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Verified bot allowlist</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 known operators · cryptographically verified · always re-checked</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">+ Add operator</button>
      </div>
      <div className="grid grid-cols-[1fr_120px_180px_100px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>bot</span>
        <span>owner</span>
        <span>verification</span>
        <span>action</span>
        <span className="text-right">req/day</span>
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
          <div key={b.name} className="grid grid-cols-[1fr_120px_180px_100px_80px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
            <span className="truncate font-mono text-[12px] text-fg">{b.name}</span>
            <span className="truncate text-fg-muted text-[11px]">{b.owner}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{b.method}</span>
            <span className={`font-mono text-[10px] ${actCls}`}>{b.action}</span>
            <span className={`mono-num text-right text-[11px] ${dailyCls}`}>{b.daily}</span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 14 of 14 verified operators</span>
        <a href="#" className="text-fg-muted hover:text-fg">verification policy →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   ACTIVE BOT CAMPAIGNS (from /app/threats)
   ========================================================================= */

type BotCampaign = {
  codename: string;
  family: string;
  signature: string;
  status: "ATTACKING YOU" | "OBSERVED" | "MITIGATED";
  rate: string;
};

const BOT_CAMPAIGNS: BotCampaign[] = [
  {
    codename: "FORTRESS-7",
    family: "credential-stuffing · OpenBullet variant",
    signature: "JA3=fp_obull_v3 · UA cycles 4 patterns · 200ms intervals",
    status: "ATTACKING YOU",
    rate: "412/sec peak",
  },
  {
    codename: "VOLT-AGENT",
    family: "token-scraping · Go-http-client family",
    signature: "Go-http-client/1.1 · TLS no-SNI · ASN AS14061",
    status: "OBSERVED",
    rate: "84/sec",
  },
  {
    codename: "PALE-MIRROR",
    family: "LLM scraper · GPTBot impersonator",
    signature: "UA spoofs GPTBot · IP not in OpenAI list · TLS=Go fingerprint",
    status: "OBSERVED",
    rate: "novel · 0.4/sec",
  },
  {
    codename: "GHOST-MOUSE",
    family: "headless puppeteer · webdriver leak",
    signature: "navigator.webdriver=true · canvas fp = headless-chrome-119",
    status: "MITIGATED",
    rate: "12/sec · falling",
  },
];

function ActiveCampaigns() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Active bot campaigns</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            From <Link to="/app/threats" className="text-cyan hover:underline">threat atlas</Link> · observed-against-you status
          </div>
        </div>
        <Link to="/app/threats" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">All →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line">
        {BOT_CAMPAIGNS.map((c) => {
          const tone =
            c.status === "ATTACKING YOU" ? "red" :
            c.status === "MITIGATED" ? "green" :
            "amber";
          const statusCls =
            tone === "red" ? "border-red/40 bg-red/[0.06] text-red" :
            tone === "green" ? "border-green/30 bg-green/[0.06] text-green" :
            "border-amber/30 bg-amber/[0.06] text-amber";
          return (
            <div key={c.codename} className="bg-surface px-4 py-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[13px] font-bold tracking-wider text-fg">{c.codename}</span>
                    <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${statusCls}`}>{c.status.toLowerCase()}</span>
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-fg-muted">{c.family}</div>
                </div>
                <span className={`mono-num shrink-0 text-[11px] ${tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-amber"}`}>{c.rate}</span>
              </div>
              <div className="mt-2 truncate rounded-md border border-line bg-surface-2 px-2 py-1.5 font-mono text-[10px] text-fg-dim">
                <span className="text-fg-muted">sig·</span> {c.signature}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   ML MODEL CARD
   ========================================================================= */

function ModelCard() {
  const features = [
    "User-Agent",
    "TLS fingerprint",
    "JA3 hash",
    "JA4 hash",
    "TLS-extensions order",
    "HTTP/2 settings frame",
    "header anomalies",
    "header order",
    "Accept-Language",
    "browser canvas",
    "WebGL fingerprint",
    "screen geometry",
    "fingerprint stability",
    "mouse entropy",
    "keystroke entropy",
    "scroll velocity",
    "time-on-page",
    "click-to-form ratio",
    "navigator.webdriver",
    "automation flags",
    "IP type",
    "ASN reputation",
    "ASN known-bot pool",
    "rDNS validity",
    "geo-vs-language match",
    "session age",
    "request rate",
    "burst pattern",
    "path entropy",
    "referer chain",
    "cookie persistence",
    "TLS resumption",
    "+ 15 more",
  ];
  // confusion matrix · 99.4% accuracy
  // tn: true human, tp: true bot, fn: missed bot, fp: human flagged
  const cm = { tp: 18420, fn: 84, fp: 12, tn: 187220 };
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-surface [box-shadow:0_0_28px_rgba(192,132,252,0.05)]">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-gradient-to-b from-purple/[0.05] to-transparent px-5 py-3.5">
        <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.08] text-purple">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a3 3 0 0 1 3 3v1.05a4 4 0 0 1 3 3.86V11a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7.9a4 4 0 0 1 3-3.85V3a3 3 0 0 1 3-3Zm-2 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm4 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"/></svg>
        </span>
        <div className="min-w-0">
          <h3 className="text-[13px] font-medium">
            <span className="text-purple">Classifier</span> v4.2.1
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Last retrained <span className="text-fg-muted">14d ago</span> · 47 signals · accuracy <span className="text-cyan">99.4%</span> on labeled set · p99 inference <span className="font-mono">0.8ms</span>
          </div>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">Training history</button>
          <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-2.5 py-1 text-[11px] font-semibold text-purple hover:bg-purple/15">Retrain now</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.6fr_1fr]">
        {/* features */}
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">feature set · 47 signals</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {features.map((f) => (
              <span key={f} className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                {f}
              </span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-3 border-t border-line pt-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">labeled set</div>
              <div className="mono-num text-[15px] font-semibold text-fg">2.4M</div>
              <div className="font-mono text-[10px] text-fg-dim">honeypots + customer-flagged</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">accuracy</div>
              <div className="mono-num text-[15px] font-semibold text-cyan">99.4%</div>
              <div className="font-mono text-[10px] text-fg-dim">f1 = 0.987</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">drift</div>
              <div className="mono-num text-[15px] font-semibold text-amber">+1.8%</div>
              <div className="font-mono text-[10px] text-fg-dim">retrain due in 16d</div>
            </div>
          </div>
        </div>
        {/* confusion matrix */}
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">confusion matrix · 24h</div>
          <div className="mt-2 grid grid-cols-[60px_1fr_1fr] gap-1 text-[10px]">
            <span />
            <span className="text-center font-mono text-fg-muted">pred bot</span>
            <span className="text-center font-mono text-fg-muted">pred human</span>

            <span className="font-mono text-fg-muted self-center">actual bot</span>
            <div className="rounded border border-green/30 bg-green/[0.08] px-2 py-2.5 text-center">
              <div className="mono-num text-[14px] font-semibold text-green">{cm.tp.toLocaleString()}</div>
              <div className="font-mono text-[9px] text-fg-dim">true positive</div>
            </div>
            <div className="rounded border border-red/30 bg-red/[0.06] px-2 py-2.5 text-center">
              <div className="mono-num text-[14px] font-semibold text-red">{cm.fn}</div>
              <div className="font-mono text-[9px] text-fg-dim">false negative</div>
            </div>

            <span className="font-mono text-fg-muted self-center">actual human</span>
            <div className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-2.5 text-center">
              <div className="mono-num text-[14px] font-semibold text-amber">{cm.fp}</div>
              <div className="font-mono text-[9px] text-fg-dim">false positive</div>
            </div>
            <div className="rounded border border-green/30 bg-green/[0.08] px-2 py-2.5 text-center">
              <div className="mono-num text-[14px] font-semibold text-green">{cm.tn.toLocaleString()}</div>
              <div className="font-mono text-[9px] text-fg-dim">true negative</div>
            </div>
          </div>
          <div className="mt-3 border-t border-line pt-3 font-mono text-[10px] text-fg-dim">
            precision <span className="text-fg">99.93%</span> · recall <span className="text-fg">99.55%</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE DECISIONS FEED
   ========================================================================= */

type Decision = {
  ts: string;
  ip: string;
  flag: string;
  url: string;
  signals: string;
  score: number;
  action: "ALLOW" | "CHALLENGE" | "BLOCK" | "TARPIT";
  pulse?: boolean;
};

const DECISIONS: Decision[] = [
  { ts: "10:42:18.412", ip: "147.182.231.4", flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 behavior=script ua=python", score: 6,  action: "BLOCK",     pulse: true },
  { ts: "10:42:18.398", ip: "73.42.18.221",  flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 behavior=human time=4.2s",  score: 92, action: "ALLOW" },
  { ts: "10:42:18.371", ip: "194.32.99.41",  flag: "🇷🇺", url: "POST /v1/keys.verify", signals: "JA3=fp_go behavior=script burst=200/min",   score: 4,  action: "BLOCK" },
  { ts: "10:42:18.344", ip: "82.18.114.9",   flag: "🇬🇧", url: "POST /v1/keys.verify", signals: "JA3=fp_safari behavior=human entropy=high", score: 88, action: "ALLOW" },
  { ts: "10:42:18.321", ip: "172.105.88.12", flag: "🇯🇵", url: "GET /v1/api.list",     signals: "ua=node-fetch headers=missing-9 webdriver=t",score: 22, action: "BLOCK" },
  { ts: "10:42:18.298", ip: "13.107.42.14",  flag: "🇺🇸", url: "GET /robots.txt",      signals: "ua=Bingbot rDNS=verified asn=AS8075",       score: 95, action: "ALLOW" },
  { ts: "10:42:18.271", ip: "84.21.18.99",   flag: "🇬🇧", url: "POST /v1/keys.verify", signals: "ua=empty headers=anomalous score=marginal", score: 42, action: "CHALLENGE" },
  { ts: "10:42:18.244", ip: "147.182.231.7", flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 behavior=script ip=botnet", score: 7,  action: "BLOCK" },
  { ts: "10:42:18.218", ip: "104.28.42.91",  flag: "🇸🇬", url: "POST /v1/ratelimit/limit", signals: "JA3=fp_browserlike behavior=human key=v",score: 84, action: "ALLOW" },
  { ts: "10:42:18.198", ip: "203.0.113.42",  flag: "🇩🇪", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 behavior=script-typing", score: 38, action: "CHALLENGE" },
  { ts: "10:42:18.171", ip: "62.149.18.4",   flag: "🇮🇹", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 behavior=human time=8.1s", score: 91, action: "ALLOW" },
  { ts: "10:42:18.144", ip: "147.182.231.9", flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_obull_v3 behavior=script burst=420", score: 3,  action: "BLOCK" },
  { ts: "10:42:18.118", ip: "8.8.4.4",       flag: "🇺🇸", url: "GET /v1/keys",         signals: "ua=curl/8.4 ip=cloud asn=AS15169",          score: 28, action: "TARPIT" },
  { ts: "10:42:18.091", ip: "189.4.18.221",  flag: "🇧🇷", url: "POST /v1/keys.verify", signals: "JA3=fp_safari behavior=human entropy=med", score: 78, action: "ALLOW" },
  { ts: "10:42:18.064", ip: "52.84.150.48",  flag: "🇺🇸", url: "GET /v1/api.list",     signals: "ua=GPTBot/1.0 ip=NOT-IN-OAI-LIST",          score: 18, action: "BLOCK" },
  { ts: "10:42:18.041", ip: "117.220.18.42", flag: "🇮🇳", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 behavior=human time=12s",  score: 89, action: "ALLOW" },
  { ts: "10:42:18.018", ip: "151.101.193.7", flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome behavior=marginal entropy=lo", score: 52, action: "CHALLENGE" },
  { ts: "10:42:17.991", ip: "73.42.18.221",  flag: "🇺🇸", url: "POST /v1/keys.verify", signals: "JA3=fp_chrome119 behavior=human time=3.8s", score: 90, action: "ALLOW" },
];

function LiveDecisions() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live decisions</strong>{" "}
          <span className="text-fg-muted">· edge classifier · </span>
          <span className="mono-num text-fg">3,847</span>
          <span className="text-fg-muted"> req/s</span>
        </span>
        <div className="ml-auto flex flex-wrap items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">allow 82%</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">challenge 8%</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">block 9%</span>
          <span className="rounded-full border border-fg-dim/30 bg-surface px-2 py-px text-fg-muted">tarpit 1%</span>
          <Link to="/app/logs" className="ml-2 text-fg-muted hover:text-fg">Open in logs →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[110px_140px_36px_180px_1fr_56px_88px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>source</span>
        <span>geo</span>
        <span>url</span>
        <span>signals</span>
        <span className="text-right">score</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[460px] overflow-y-auto">
        {DECISIONS.map((d, i) => <DecisionRow key={i} d={d} top={i === 0} />)}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 18 of <strong className="text-fg mono-num">4,218,401</strong> decisions · last 24h</span>
        <span className="font-mono text-fg-dim">tail follow ON · ⏸ pause</span>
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
    <div className={`grid grid-cols-[110px_140px_36px_180px_1fr_56px_88px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${top ? "bg-cyan/[0.03] ring-1 ring-inset ring-cyan/20" : ""}`}>
      <span className="text-fg-dim mono-num">{d.ts}</span>
      <span className="truncate text-fg mono-num">{d.ip}</span>
      <span className="text-fg-dim">{d.flag}</span>
      <span className="truncate text-fg-muted">{d.url}</span>
      <span className="truncate text-fg-dim">{d.signals}</span>
      <span className={`mono-num text-right ${scoreCls}`}>{d.score}</span>
      <span className={`flex items-center justify-end gap-1 ${actCls}`}>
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
    { name: "cal.com",         pct: 28, reqs: "1.18M", botReqs: "330k", trend: "↑" },
    { name: "fireworks-ai",    pct: 14, reqs: "847k",  botReqs: "118k", trend: "→" },
    { name: "papermark",       pct: 8,  reqs: "412k",  botReqs: "33k",  trend: "↓" },
    { name: "midday",          pct: 6,  reqs: "188k",  botReqs: "11k",  trend: "→" },
    { name: "dub",             pct: 4,  reqs: "612k",  botReqs: "24k",  trend: "↓" },
    { name: "formbricks",      pct: 3,  reqs: "84k",   botReqs: "2.5k", trend: "→" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Per-customer impact</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Most affected by bot traffic · last 24h</div>
        </div>
        <Link to="/app/customer" className="text-[11px] text-fg-muted hover:text-fg">All customers →</Link>
      </div>
      <div className="grid grid-cols-[1fr_60px_80px_80px_30px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>customer</span>
        <span className="text-right">bot %</span>
        <span className="text-right">requests</span>
        <span className="text-right">bot reqs</span>
        <span className="text-right">trend</span>
      </div>
      {customers.map((c) => {
        const tone = c.pct >= 20 ? "red" : c.pct >= 10 ? "amber" : "fg-muted";
        return (
          <div key={c.name} className="border-t border-line px-4 py-2 hover:bg-surface-2">
            <div className="grid grid-cols-[1fr_60px_80px_80px_30px] items-center gap-3 text-xs">
              <Link to="/app/customer" className="truncate font-mono text-[12px] text-cyan hover:underline">{c.name}</Link>
              <span className={`mono-num text-right text-[12px] font-semibold ${tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg"}`}>{c.pct}%</span>
              <span className="mono-num text-right text-[11px] text-fg-muted">{c.reqs}</span>
              <span className="mono-num text-right text-[11px] text-fg">{c.botReqs}</span>
              <span className="text-right text-[11px] text-fg-dim">{c.trend}</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${c.pct * 3.5}%` }} />
            </div>
          </div>
        );
      })}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span className="text-fg">cal.com</span> bot rate <span className="text-red">28%</span> · likely SEO scrapers · <a href="#" className="hover:text-fg">notify customer →</a>
      </div>
    </div>
  );
}

/* =========================================================================
   AI SCRAPER MONETIZATION
   ========================================================================= */

function AiScraperMonetization() {
  const crawlers = [
    { name: "GPTBot",         owner: "OpenAI",     visits: 412, paying: false, route: "/v1/keys.verify" },
    { name: "ClaudeBot",      owner: "Anthropic",  visits: 84,  paying: true,  route: "/v1/api.list" },
    { name: "PerplexityBot",  owner: "Perplexity", visits: 188, paying: false, route: "/v1/keys.verify" },
    { name: "CCBot",          owner: "CommonCrawl",visits: 612, paying: false, route: "/v1/api.list" },
    { name: "Bytespider",     owner: "ByteDance",  visits: 312, paying: false, route: "/v1/keys.verify" },
    { name: "Meta-ExternalAgent", owner: "Meta",   visits: 47,  paying: false, route: "/v1/api.list" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-purple/30 bg-surface [box-shadow:0_0_24px_rgba(192,132,252,0.06)]">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-gradient-to-b from-purple/[0.05] to-transparent px-5 py-3.5">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            <span className="grid size-5 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
              <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-1 4v4l3 2 .8-1.2L9 7.5V4H7Z"/></svg>
            </span>
            <span className="text-purple">AI scraper monetization</span>
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            AI crawlers visiting your APIs but not paying you · configure paywall in <a href="#" className="text-purple hover:underline">/app/monetize</a>
          </div>
        </div>
        <div className="text-right">
          <div className="mono-num text-[18px] font-semibold text-purple">1,655</div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">visits · 24h</div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_100px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>crawler · route</span>
        <span>owner</span>
        <span className="text-right">visits</span>
        <span className="text-right">paying</span>
      </div>
      {crawlers.map((c) => (
        <div key={c.name} className="grid grid-cols-[1fr_100px_80px_80px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
          <span className="min-w-0 truncate">
            <span className="font-mono text-[12px] text-fg">{c.name}</span>
            <span className="ml-2 font-mono text-[10px] text-fg-dim">{c.route}</span>
          </span>
          <span className="truncate text-[11px] text-fg-muted">{c.owner}</span>
          <span className="mono-num text-right text-[11px] text-fg">{c.visits}</span>
          <span className={`text-right font-mono text-[10px] ${c.paying ? "text-green" : "text-amber"}`}>
            {c.paying ? "yes" : "FREELOADER"}
          </span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <strong className="text-purple">412</strong> visits/24h from <span className="font-mono">GPTBot</span> to <span className="font-mono">/v1/keys.verify</span> · <a href="#" className="text-purple hover:underline">enable paywall →</a>
      </div>
    </div>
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
  { id: "bot_001", name: "Known-bad JA3 bucket",         scope: "ja3.hash IN known_bot_bucket",                  action: "BLOCK",      hits: "18,402", state: "hot" },
  { id: "bot_002", name: "/16 burst",                    scope: "rate(source.cidr/16) > 50/min",                 action: "CHALLENGE",  hits: "4,218",  state: "active" },
  { id: "bot_003", name: "UA scraper signature",         scope: "ua ~ /(scrapy|wget|curl|httpie)/i",             action: "TARPIT",     hits: "847",    state: "active" },
  { id: "bot_004", name: "navigator.webdriver leak",     scope: "client.webdriver = true",                       action: "BLOCK",      hits: "1,488",  state: "active" },
  { id: "bot_005", name: "Headless Chrome canvas",       scope: "canvas.fp IN headless_chrome_set",              action: "BLOCK",      hits: "612",    state: "active" },
  { id: "bot_006", name: "GPTBot impersonator",          scope: "ua ~ 'GPTBot' AND ip NOT IN openai_iplist",     action: "BLOCK",      hits: "412",    state: "shadow" },
];

function CustomRules() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Custom bot rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            6 rules · linked to <Link to="/app/gateway" className="text-cyan hover:underline">gateway</Link> for evaluation
          </div>
        </div>
        <Link to="/app/gateway" className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ New rule</Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_110px_80px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>rule · scope</span>
        <span>action</span>
        <span className="text-right">hits/h</span>
        <span className="text-right">state</span>
      </div>
      {RULES.map((r) => {
        const actCls =
          r.action === "BLOCK" ? "text-red" :
          r.action === "TARPIT" ? "text-purple" :
          r.action === "CHALLENGE" ? "text-amber" :
          "text-amber";
        const hot = r.state === "hot";
        const shadow = r.state === "shadow";
        return (
          <div key={r.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
            <div className="grid grid-cols-[80px_1fr_110px_80px_70px] items-center gap-3 text-xs">
              <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
              <div className="flex min-w-0 items-center gap-2">
                {hot && <span className="size-1 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" />}
                {!hot && !shadow && <span className="size-1 rounded-full bg-fg-muted" />}
                {shadow && <span className="size-1 rounded-full bg-fg-dim ring-1 ring-fg-dim/50" />}
                <span className={`truncate ${shadow ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
              </div>
              <span className={`font-mono text-[11px] ${actCls}`}>{r.action}</span>
              <span className={`mono-num text-right ${hot ? "text-red" : shadow ? "text-fg-dim" : "text-fg"}`}>{r.hits}</span>
              <span className="text-right font-mono text-[10px] uppercase tracking-wider">
                {hot && <span className="text-red">on fire</span>}
                {!hot && !shadow && <span className="text-fg-muted">active</span>}
                {shadow && <span className="text-fg-dim">shadow</span>}
              </span>
            </div>
            <div className="mt-1.5 truncate font-mono text-[10px] text-fg-dim">└ {r.scope}</div>
          </div>
        );
      })}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>
          Cross-links: <Link to="/app/gateway" className="hover:text-fg">/app/gateway</Link>
          {" · "}<Link to="/app/threats" className="hover:text-fg">/app/threats</Link>
          {" · "}<Link to="/app/captcha" className="hover:text-fg">/app/captcha</Link>
          {" · "}<Link to="/app/cdn" className="hover:text-fg">/app/cdn</Link>
          {" · "}<Link to="/app/api" className="hover:text-fg">/app/api</Link>
          {" · "}<Link to="/app/customer" className="hover:text-fg">/app/customer</Link>
          {" · "}<Link to="/app/synthetics" className="hover:text-fg">/app/synthetics</Link>
        </span>
        <a href="#" className="text-fg-muted hover:text-fg">audit log →</a>
      </div>
    </section>
  );
}
