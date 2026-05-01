import { Link, type LinkProps } from "@tanstack/react-router";
import { UnkeyLogo } from "./UnkeyLogo";
import { ThemeToggle } from "./ThemeToggle";

type NavId =
  | "overview" | "apis" | "identities" | "gateway" | "deploys"
  | "databases" | "kv" | "webhooks" | "logs" | "drains" | "audit" | "settings";

const NAV: ReadonlyArray<{ id: NavId; label: string; to: LinkProps["to"]; count?: string; live?: boolean }> = [
  { id: "overview", label: "Overview", to: "/app" },
  { id: "apis", label: "APIs", to: "/app/api", count: "4" },
  { id: "identities", label: "Identities", to: "/app/identity", count: "8.2k" },
  { id: "gateway", label: "Gateway", to: "/app/gateway", live: true },
  { id: "deploys", label: "Deploys", to: "/app/deploys" },
  { id: "databases", label: "Databases", to: "/app/databases", count: "3" },
  { id: "kv", label: "KV", to: "/app/kv", count: "4" },
  { id: "webhooks", label: "Webhooks", to: "/app/webhooks", count: "7" },
  { id: "logs", label: "Logs", to: "/app/logs", live: true },
  { id: "drains", label: "Drains", to: "/app/drains" },
  { id: "audit", label: "Audit", to: "/app/audit" },
  { id: "settings", label: "Settings", to: "/app/settings" },
];

export function AppNav({ active }: { active: NavId }) {
  return (
    <>
      <nav className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-canvas/75 px-7 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/app" className="flex h-[22px] items-center text-fg shrink-0">
            <UnkeyLogo />
          </Link>
          <span className="select-none text-sm text-fg-dim">/</span>
          <button className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[13px] hover:bg-surface-2">
            <span className="size-5 rounded-md bg-gradient-to-br from-cyan to-blue" />
            <span className="font-medium text-fg">chronark</span>
            <span className="rounded-full border border-line-strong px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">free</span>
            <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
              <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-2.5">
          <a href="#" className="rounded-md px-2.5 py-1 text-xs text-fg-muted hover:bg-surface hover:text-fg">Docs</a>
          <a href="#" className="rounded-md px-2.5 py-1 text-xs text-fg-muted hover:bg-surface hover:text-fg">Support</a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs hover:bg-surface-2">⌘K</a>
          <ThemeToggle />
          <a href="#" className="relative grid h-8 w-8 place-items-center rounded-md border border-line text-fg-muted hover:border-line-strong hover:text-fg" aria-label="Notifications">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.7)]" />
          </a>
          <img className="size-7 rounded-full border border-white/10 object-cover" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="chronark" />
        </div>
      </nav>
      <nav className="border-b border-line bg-canvas/75 px-7 backdrop-blur-md">
        <div className="flex max-w-[1320px] mx-auto gap-1 overflow-x-auto">
          {NAV.map((n) => {
            const a = n.id === active;
            return (
              <Link
                key={n.id}
                to={n.to}
                className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] transition-colors ${
                  a ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"
                }`}
              >
                {n.label}
                {n.count && <span className="rounded-full border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg-muted">{n.count}</span>}
                {n.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
