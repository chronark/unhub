import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/ssh")({
  component: SshPage,
});

function SshPage() {
  return (
    <div className="flex min-w-0 flex-col gap-16">
      <Header />
      <Headline />
      <ActiveSessions />
      <KeysSection />
      <RecentSessions />
      <PolicySection />
      <IntegrationsSection />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">SSH access</span>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-green ring-4 ring-green/15" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-green">Bastion live</span>
          </div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">SSH access</h1>
          <p className="max-w-xl text-[16px] leading-relaxed text-fg-muted">
            Approval-gated console access to production. Every session is recorded, every key is rotated, every command is logged.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Audit log</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Request JIT</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Add public key</button>
        </div>
      </div>
    </section>
  );
}

function Headline() {
  return (
    <section className="flex flex-col gap-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">At a glance</div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <div className="bg-surface px-8 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Active sessions</div>
          <div className="mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter">3</div>
          <div className="mt-3 text-[14px] text-amber">1 long-running &middot; 12m</div>
        </div>
        <div className="bg-surface px-8 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Keys in rotation</div>
          <div className="mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter">47</div>
          <div className="mt-3 text-[14px] text-fg-muted">+2 this week &middot; <span className="text-amber">1 weak</span></div>
        </div>
        <div className="bg-surface px-8 py-7">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">JIT pending</div>
          <div className="mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter text-amber">1</div>
          <div className="mt-3 text-[14px] text-fg-muted">Flo4604 &middot; billing-worker &middot; 4m ago</div>
        </div>
      </div>
    </section>
  );
}

type Session = {
  user: string;
  initial: string;
  target: string;
  bastion: string;
  duration: string;
  cmd: string;
  bytes: string;
  longRun?: boolean;
};

const SESSIONS: Session[] = [
  { user: "chronark", initial: "C", target: "auth-api-prod-iad1-pod-7x82a", bastion: "bastion-iad1", duration: "12m 04s", cmd: "tail -f /var/log/auth.log", bytes: "8.4 MB", longRun: true },
  { user: "andreas", initial: "A", target: "billing-worker-prod-iad1-pod-3kn4q", bastion: "bastion-iad1", duration: "4m 18s", cmd: "psql $DATABASE_URL", bytes: "412 KB" },
  { user: "max", initial: "M", target: "edge-gateway-fra1-pod-9pl2x", bastion: "bastion-fra1", duration: "47s", cmd: "go tool pprof -http :8080 cpu.prof", bytes: "12 KB" },
];

function ActiveSessions() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Live now</div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">Active sessions</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-fg-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green/60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            recording all
          </span>
          <button className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-1.5 text-[12px] text-red hover:bg-red/15">Terminate all</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {SESSIONS.map((s, i) => <SessionRow key={i} s={s} />)}
        </div>
      </div>
    </section>
  );
}

function SessionRow({ s }: { s: Session }) {
  return (
    <div className={`flex flex-col gap-4 px-6 py-5 lg:grid lg:grid-cols-[220px_1fr_220px] lg:items-center lg:gap-6 ${s.longRun ? "bg-amber/[0.02]" : ""}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[13px] text-fg">{s.initial}</span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-[14px] font-medium text-fg">{s.user}</span>
            {s.longRun && <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">long</span>}
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">via {s.bastion}</div>
        </div>
      </div>

      <div className="min-w-0 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green animate-pulse" />
          <span className="truncate font-mono text-[13px] text-fg">{s.target}</span>
        </div>
        <div className="truncate font-mono text-[12px] text-fg-muted">$ {s.cmd}</div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-dim">
          <span>{s.duration}</span>
          <span>&middot;</span>
          <span className="mono-num">{s.bytes}</span>
        </div>
      </div>

      <div className="flex gap-2 lg:justify-end">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Watch</button>
        <button className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-1.5 text-[12px] text-red hover:bg-red/15">Terminate</button>
      </div>
    </div>
  );
}

type Key = {
  fp: string;
  label: string;
  owner: string;
  initial: string;
  type: "Ed25519" | "RSA" | "ECDSA";
  strength: string;
  lastUsed: string;
  expires: string;
  scope: string[];
  source: "uploaded" | "github-sync" | "tailscale" | "teleport";
  status: "active" | "weak" | "expiring" | "revoked";
};

const KEYS: Key[] = [
  { fp: "SHA256:WkF2pNm9bQrSwKfJa6Bv2Lh8YnRxQv9LpZ8nFx72mV", label: "chronark macbook", owner: "chronark", initial: "C", type: "Ed25519", strength: "256", lastUsed: "4m", expires: "in 84d", scope: ["*"], source: "github-sync", status: "active" },
  { fp: "SHA256:8nR2TqWfPa9dKp3WkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "chronark yubikey", owner: "chronark", initial: "C", type: "Ed25519", strength: "256 hw", lastUsed: "1h", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:4mKfJa6Bv2Lh8Yn9wQrKn3vMa8Tx6L1aBcDeFgHi2J", label: "andreas macbook", owner: "andreas", initial: "A", type: "Ed25519", strength: "256", lastUsed: "2m", expires: "in 47d", scope: ["auth-api", "billing-worker"], source: "github-sync", status: "active" },
  { fp: "SHA256:2pLwSm9aQ4nMxBr4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "max linux", owner: "max", initial: "M", type: "Ed25519", strength: "256", lastUsed: "47s", expires: "in 12d", scope: ["edge-gateway", "ingest-worker"], source: "github-sync", status: "expiring" },
  { fp: "SHA256:7zJmRb1xYqWp4Ns2pLwSm9aQ4nMxBr4mKfJa6Bv2Lh", label: "ci-runner gh-actions", owner: "ci-bot", initial: "C", type: "Ed25519", strength: "256", lastUsed: "12m", expires: "never", scope: ["ci-runner"], source: "uploaded", status: "active" },
  { fp: "SHA256:5xVnPlKj4tBhWf2WkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "ops-bot rotation", owner: "ops-bot", initial: "O", type: "Ed25519", strength: "256", lastUsed: "32m", expires: "in 14d", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:9wQrKn3vMa8Tx6L1aBcDeFgHi2Jk3L4mKfJa6Bv2Lh", label: "andreas yubikey", owner: "andreas", initial: "A", type: "Ed25519", strength: "256 hw", lastUsed: "yesterday", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:6kGhFs2rPx5Db1Q4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "flo4604 personal", owner: "flo4604", initial: "F", type: "Ed25519", strength: "256", lastUsed: "3h", expires: "in 60d", scope: ["billing-worker"], source: "github-sync", status: "active" },
  { fp: "SHA256:1aBcDeFgHi2Jk3L4mKfJa6Bv2Lh8YnRxQv9LpZ8nFx", label: "tailscale node iad1", owner: "tailscale", initial: "T", type: "Ed25519", strength: "256", lastUsed: "now", expires: "never", scope: ["*"], source: "tailscale", status: "active" },
  { fp: "SHA256:3xQv9LpZ8nFx72mVWkF2pNm9bQrSwKfJa6Bv2Lh8Yn", label: "teleport auth-srv", owner: "teleport", initial: "T", type: "ECDSA", strength: "p-256", lastUsed: "32s", expires: "in 24h", scope: ["*"], source: "teleport", status: "active" },
  { fp: "SHA256:old:legacy:rsa1024:nogood:bv2lh8yn", label: "legacy bastion key", owner: "—", initial: "?", type: "RSA", strength: "1024", lastUsed: "84d", expires: "expired", scope: ["bastion"], source: "uploaded", status: "weak" },
  { fp: "SHA256:revoked:abcdef0123456789", label: "old-laptop chronark", owner: "chronark", initial: "C", type: "Ed25519", strength: "256", lastUsed: "120d", expires: "revoked", scope: ["—"], source: "uploaded", status: "revoked" },
  { fp: "SHA256:8a9bc12f4d5e6789aBcDeFgHi2Jk3L4mKfJa6Bv2Lh", label: "max yubikey", owner: "max", initial: "M", type: "Ed25519", strength: "256 hw", lastUsed: "2d", expires: "never", scope: ["*"], source: "uploaded", status: "active" },
  { fp: "SHA256:reviewer-bot-pr-key:8a9bc12f4d5e6789", label: "review-bot pr-bot", owner: "review-bot", initial: "R", type: "Ed25519", strength: "256", lastUsed: "8m", expires: "in 30d", scope: ["preview-only"], source: "uploaded", status: "active" },
];

function KeysSection() {
  return (
    <section className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
      <KeysTable />
      <JitRequests />
    </section>
  );
}

function KeysTable() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Trust roster</div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">SSH keys</h2>
          <p className="text-[14px] text-fg-muted">14 of 47 shown &middot; 1 weak &middot; 1 revoked</p>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["All", "47", true], ["Active", "44"], ["Weak", "1"], ["Expiring", "1"], ["Revoked", "1"]].map(([l, n, a]) => (
            <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_120px_100px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Key &middot; owner</span>
          <span>Type</span>
          <span className="text-right">Last used</span>
          <span className="text-right">Status</span>
        </div>
        <div className="divide-y divide-line">
          {KEYS.map((k) => <KeyRow key={k.fp} k={k} />)}
        </div>
      </div>
    </div>
  );
}

function KeyRow({ k }: { k: Key }) {
  const statusCls =
    k.status === "active" ? "text-green" :
    k.status === "expiring" ? "text-amber" :
    k.status === "weak" ? "text-red" :
    "text-fg-dim";
  const dotCls =
    k.status === "active" ? "bg-green" :
    k.status === "expiring" ? "bg-amber" :
    k.status === "weak" ? "bg-red" :
    "bg-fg-dim";
  const isRevoked = k.status === "revoked";
  return (
    <div className={`grid grid-cols-[1fr_140px_120px_100px] items-center gap-4 px-6 py-4 hover:bg-surface-2 ${k.status === "weak" ? "bg-red/[0.03]" : ""} ${isRevoked ? "opacity-50" : ""}`}>
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[11px] text-fg">{k.initial}</span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-[13px] font-medium text-fg">{k.label}</span>
            {k.status === "weak" && <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">weak</span>}
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">{k.source}</span>
          </div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">{k.owner} &middot; {k.fp.slice(0, 28)}…</div>
        </div>
      </div>

      <div className="font-mono text-[12px] text-fg-muted">
        <span className="text-fg">{k.type}</span> &middot; {k.strength}
      </div>

      <div className="mono-num text-right font-mono text-[12px] text-fg-muted">
        <div>{k.lastUsed}</div>
        <div className={`mt-1 text-[11px] ${k.status === "expiring" ? "text-amber" : k.status === "revoked" ? "text-red" : "text-fg-dim"}`}>{k.expires}</div>
      </div>

      <div className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {k.status}
      </div>
    </div>
  );
}

function JitRequests() {
  const requests = [
    { user: "Flo4604", initial: "F", target: "billing-worker-prod", duration: "1h", reason: "investigate stuck job in queue", ts: "4m ago", state: "pending" as const },
    { user: "andreas", initial: "A", target: "auth-api-prod", duration: "30m", reason: "regression on /verify p99", ts: "12m ago", state: "approved" as const },
    { user: "max", initial: "M", target: "edge-gateway-fra1", duration: "1h", reason: "tcpdump for hanging connection", ts: "1h ago", state: "expired" as const },
  ];
  return (
    <aside className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Approval queue</div>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">Just-in-time</h2>
        <p className="text-[14px] text-fg-muted">Approval-gated SSH &middot; auto-revoke at TTL</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {requests.map((r, i) => {
            const tone = r.state === "pending" ? "text-amber" : r.state === "approved" ? "text-green" : "text-fg-dim";
            return (
              <div key={i} className={`p-5 ${r.state === "pending" ? "bg-amber/[0.03]" : ""}`}>
                <div className="flex items-start gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[12px] text-fg">{r.initial}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[13px] font-medium text-fg">{r.user}</span>
                      <span className="font-mono text-[11px] text-fg-dim">→</span>
                      <span className="truncate font-mono text-[12px] text-fg">{r.target}</span>
                    </div>
                    <div className="mt-2 text-[13px] leading-relaxed text-fg-muted">"{r.reason}"</div>
                    <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
                      <span className="text-fg-dim">{r.ts} &middot; {r.duration}</span>
                      <span className={`uppercase tracking-wider ${tone}`}>{r.state}</span>
                    </div>
                    {r.state === "pending" && (
                      <div className="mt-4 flex gap-2">
                        <button className="flex-1 rounded-md border border-green/40 bg-green/[0.05] px-3 py-2 text-[12px] font-medium text-green hover:bg-green/15">Approve</button>
                        <button className="flex-1 rounded-md border border-red/30 bg-red/[0.04] px-3 py-2 text-[12px] font-medium text-red hover:bg-red/15">Deny</button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-5 py-4 font-mono text-[12px]">
        <div className="flex items-center justify-between py-1.5">
          <span className="text-fg-muted">Auto-recorded</span>
          <span className="text-green">all sessions</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-fg-muted">Reason required</span>
          <span className="text-green">enforced</span>
        </div>
        <div className="flex items-center justify-between py-1.5">
          <span className="text-fg-muted">Max TTL</span>
          <span className="text-fg">4h</span>
        </div>
      </div>
    </aside>
  );
}

type Past = {
  ts: string;
  user: string;
  initial: string;
  target: string;
  duration: string;
  exit: number;
  cmd: string;
  bytes: string;
  recorded: boolean;
};

const PAST: Past[] = [
  { ts: "12m ago", user: "andreas", initial: "A", target: "auth-api-prod-iad1", duration: "8m 32s", exit: 0, cmd: "psql · 14 queries", bytes: "412 KB", recorded: true },
  { ts: "47m ago", user: "max", initial: "M", target: "edge-gateway-fra1", duration: "2m 04s", exit: 0, cmd: "tcpdump -i eth0 port 443", bytes: "12.4 MB", recorded: true },
  { ts: "1h ago", user: "chronark", initial: "C", target: "billing-worker-iad1", duration: "14m 12s", exit: 0, cmd: "go tool pprof", bytes: "84 KB", recorded: true },
  { ts: "2h ago", user: "flo4604", initial: "F", target: "ingest-worker-iad1", duration: "32s", exit: 1, cmd: "kafka-console-consumer", bytes: "8 KB", recorded: true },
  { ts: "3h ago", user: "andreas", initial: "A", target: "auth-api-prod-fra1", duration: "1m 08s", exit: 0, cmd: "redis-cli", bytes: "2 KB", recorded: true },
  { ts: "5h ago", user: "ops-bot", initial: "O", target: "vault-prod-iad1", duration: "4s", exit: 0, cmd: "vault status", bytes: "412 B", recorded: false },
  { ts: "7h ago", user: "max", initial: "M", target: "edge-gateway-iad1", duration: "12m 47s", exit: 0, cmd: "strace -p $(pgrep envoy)", bytes: "4.2 MB", recorded: true },
  { ts: "12h ago", user: "chronark", initial: "C", target: "auth-api-prod-iad1", duration: "47s", exit: 0, cmd: "ls /var/log", bytes: "1 KB", recorded: true },
  { ts: "yesterday", user: "andreas", initial: "A", target: "billing-worker-iad1", duration: "32m 14s", exit: 130, cmd: "node debug.js (SIGINT)", bytes: "84 KB", recorded: true },
  { ts: "yesterday", user: "ci-bot", initial: "C", target: "test-runner-fra1", duration: "8m", exit: 0, cmd: "pytest -k integration", bytes: "412 KB", recorded: false },
  { ts: "2d ago", user: "flo4604", initial: "F", target: "ingest-worker-iad1", duration: "4m 22s", exit: 0, cmd: "kafka-topics --describe", bytes: "8 KB", recorded: true },
  { ts: "2d ago", user: "max", initial: "M", target: "edge-gateway-fra1", duration: "12s", exit: 1, cmd: "permission denied", bytes: "0", recorded: false },
];

function RecentSessions() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">History</div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">Recent sessions</h2>
          <p className="text-[14px] text-fg-muted">Last 12 of 412 &middot; recorded sessions are replayable</p>
        </div>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">View all →</a>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[120px_1fr_120px_120px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>When</span>
          <span>User &middot; target &middot; command</span>
          <span className="text-right">Duration</span>
          <span className="text-right">Recording</span>
        </div>
        <div className="divide-y divide-line">
          {PAST.map((p, i) => (
            <div key={i} className="grid grid-cols-[120px_1fr_120px_120px] items-center gap-4 px-6 py-4 hover:bg-surface-2">
              <div className="mono-num font-mono text-[12px] text-fg-dim">{p.ts}</div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-line-strong font-mono text-[10px] text-fg">{p.initial}</span>
                  <span className="truncate font-mono text-[12px] text-fg-muted">{p.user}</span>
                  <span className="font-mono text-[11px] text-fg-dim">→</span>
                  <span className="truncate font-mono text-[12px] text-fg">{p.target}</span>
                </div>
                <div className="mt-1.5 truncate font-mono text-[11px] text-fg-muted">$ {p.cmd}</div>
              </div>
              <div className="text-right">
                <div className="mono-num font-mono text-[12px] text-fg-muted">{p.duration}</div>
                <div className={`mono-num mt-1 font-mono text-[11px] ${p.exit === 0 ? "text-fg-dim" : "text-red"}`}>exit {p.exit} &middot; {p.bytes}</div>
              </div>
              <div className="text-right">
                {p.recorded ? (
                  <button className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">Replay</button>
                ) : (
                  <span className="font-mono text-[11px] text-fg-dim">—</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PolicySection() {
  const services = [
    { name: "auth-api", ssh: true, regions: 3, role: "admins" },
    { name: "billing-worker", ssh: true, regions: 2, role: "admins" },
    { name: "mail-service", ssh: true, regions: 1, role: "admins" },
    { name: "ingest-worker", ssh: true, regions: 2, role: "admins, sre" },
    { name: "edge-gateway", ssh: true, regions: 5, role: "admins, sre" },
    { name: "vault-prod", ssh: false, regions: 3, role: "—" },
    { name: "kv-store", ssh: false, regions: 3, role: "—" },
    { name: "test-runner", ssh: true, regions: 1, role: "everyone" },
  ];
  const roles = [
    { role: "owner", count: 1, can: true },
    { role: "admin", count: 2, can: true },
    { role: "sre", count: 3, can: true, note: "scoped" },
    { role: "developer", count: 8, can: false, note: "via JIT only" },
    { role: "viewer", count: 4, can: false },
  ];

  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Policy</div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">Allowed targets</h2>
          <p className="text-[14px] text-fg-muted">Which services accept SSH and who may connect</p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Edit</button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Services</div>
          <div className="divide-y divide-line">
            {services.map((s) => (
              <div key={s.name} className="flex items-center justify-between gap-3 px-6 py-3.5">
                <div className="flex items-center gap-3">
                  <span className={`size-1.5 rounded-full ${s.ssh ? "bg-green" : "bg-fg-dim"}`} />
                  <span className="font-mono text-[13px] text-fg">{s.name}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-[11px]">
                  <span className="mono-num text-fg-dim">{s.regions} reg</span>
                  <span className="text-fg-muted">{s.role}</span>
                  <button className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${s.ssh ? "bg-fg" : "bg-line-strong"}`}>
                    <span className={`inline-block size-3 rounded-full bg-canvas transition-transform ${s.ssh ? "translate-x-3.5" : "translate-x-0.5"}`} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Roles &middot; who can SSH</div>
            <div className="divide-y divide-line">
              {roles.map((r) => (
                <div key={r.role} className="flex items-center justify-between gap-3 px-6 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className={`size-1.5 rounded-full ${r.can ? "bg-green" : "bg-fg-dim"}`} />
                    <span className="font-mono text-[13px] text-fg">{r.role}</span>
                    <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">{r.count}</span>
                  </div>
                  <span className={`font-mono text-[11px] uppercase tracking-wider ${r.can ? "text-green" : "text-fg-dim"}`}>
                    {r.can ? "allow" : "deny"}
                    {r.note && <span className="ml-2 font-normal lowercase text-fg-muted">{r.note}</span>}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface px-6 py-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Guardrails</div>
            <div className="mt-3 flex flex-col gap-2.5 font-mono text-[12px]">
              <div className="flex items-center justify-between">
                <span className="text-fg-muted">Step-up MFA at session start</span>
                <span className="text-green">required</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-fg-muted">Session recording</span>
                <span className="text-green">always</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-fg-muted">Idle timeout</span>
                <span className="text-fg">15 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function IntegrationsSection() {
  const items = [
    { name: "Tailscale", state: "connected", detail: "tailnet chronark.ts.net · 14 nodes online", color: "var(--color-green)", initial: "TS" },
    { name: "Teleport", state: "connected", detail: "auth-server v15.4 · cert-authority synced", color: "var(--color-green)", initial: "TP" },
    { name: "GitHub SSH key sync", state: "enabled", detail: "8 collaborators · re-synced 12m ago", color: "var(--color-green)", initial: "GH" },
    { name: "1Password SSH agent", state: "available", detail: "not connected · 3 user keys offered", color: "var(--color-fg-muted)", initial: "1P" },
    { name: "AWS SSM session manager", state: "fallback", detail: "used when bastion unreachable", color: "var(--color-fg-muted)", initial: "SM" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">External</div>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">Integrations</h2>
        <p className="text-[14px] text-fg-muted">Providers and key sources connected to this workspace</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {items.map((i) => (
            <div key={i.name} className="grid grid-cols-[44px_1fr_140px_80px] items-center gap-4 px-6 py-5">
              <span className="grid size-10 place-items-center rounded-md bg-line-strong font-mono text-[12px] font-semibold text-fg">{i.initial}</span>
              <div className="min-w-0">
                <div className="text-[14px] font-medium text-fg">{i.name}</div>
                <div className="mt-1 truncate text-[12px] text-fg-muted">{i.detail}</div>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: i.color }}>
                <span className="mr-2 inline-block size-1.5 rounded-full align-middle" style={{ background: i.color }} />
                {i.state}
              </span>
              <button className="text-right font-mono text-[11px] text-fg-muted hover:text-fg">Manage</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
