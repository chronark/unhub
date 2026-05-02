import { Link, useRouterState } from "@tanstack/react-router";
import { UnkeyLogo } from "~/components/UnkeyLogo";
import { ThemeToggle } from "~/components/ThemeToggle";

type ActiveTab = "status" | "incidents" | "history";

export function StatusHeader({ active }: { active?: ActiveTab }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  // resolve active when not given explicitly
  const resolved: ActiveTab =
    active ??
    (path.startsWith("/status/history")
      ? "history"
      : path.startsWith("/status/incident")
        ? "incidents"
        : "status");

  return (
    <header className="border-b border-line bg-canvas/75 backdrop-blur-md sticky top-0 z-30">
      <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            aria-label="unkey"
            className="flex h-[20px] items-center text-fg shrink-0"
          >
            <UnkeyLogo />
          </Link>
          <span className="text-fg-dim">/</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            status
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg hover:bg-surface-2"
          >
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1.75 3a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h12.5a.75.75 0 0 0 .75-.75v-8.5A.75.75 0 0 0 14.25 3H1.75ZM2.5 4.5h11v.41l-5.5 3.4-5.5-3.4V4.5Zm0 1.96 5.05 3.12a.75.75 0 0 0 .9 0l5.05-3.12V11.5h-11V6.46Z" />
            </svg>
            Subscribe to updates
          </button>
          <ThemeToggle />
        </div>
      </div>
      <SubNav active={resolved} />
    </header>
  );
}

function SubNav({ active }: { active: ActiveTab }) {
  return (
    <div className="border-t border-line/60">
      <div className="mx-auto flex h-10 max-w-[960px] items-center gap-1 px-6">
        <SubNavLink to="/status" label="Status" active={active === "status"} />
        <SubNavLink
          to="/status/incident"
          label="Incidents"
          active={active === "incidents"}
        />
        <SubNavLink
          to="/status/history"
          label="History"
          active={active === "history"}
        />
        <div className="ml-auto hidden items-center gap-3 sm:flex">
          <a
            href="#"
            aria-label="RSS feed"
            className="text-fg-dim hover:text-fg"
            title="RSS feed"
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
              <path d="M2 2.75A.75.75 0 0 1 2.75 2c6.213 0 11.25 5.037 11.25 11.25a.75.75 0 0 1-1.5 0c0-5.385-4.365-9.75-9.75-9.75A.75.75 0 0 1 2 2.75ZM2 6.75A.75.75 0 0 1 2.75 6c4.004 0 7.25 3.246 7.25 7.25a.75.75 0 0 1-1.5 0c0-3.176-2.574-5.75-5.75-5.75A.75.75 0 0 1 2 6.75ZM3.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            </svg>
          </a>
          <a
            href="#"
            aria-label="X / Twitter"
            className="font-mono text-[11px] text-fg-muted hover:text-fg"
            title="X / Twitter"
          >
            @unkeydev
          </a>
        </div>
      </div>
    </div>
  );
}

function SubNavLink({
  to,
  label,
  active,
}: {
  to: "/status" | "/status/incident" | "/status/history";
  label: string;
  active: boolean;
}) {
  return (
    <Link
      to={to}
      className={`relative inline-flex h-10 items-center px-3 text-[12.5px] tracking-tight ${
        active
          ? "text-fg font-medium"
          : "text-fg-muted hover:text-fg"
      }`}
    >
      {label}
      {active && (
        <span className="absolute inset-x-3 -bottom-px h-px bg-fg" />
      )}
    </Link>
  );
}
