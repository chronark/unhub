import { Link } from "@tanstack/react-router";
import { UnkeyLogo } from "./UnkeyLogo";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  return (
    <nav className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-canvas/75 px-7 backdrop-blur-md">
      <div className="flex min-w-0 items-center gap-2.5">
        <Link to="/dashboard" aria-label="unkey" className="flex h-[22px] items-center text-fg shrink-0">
          <UnkeyLogo />
        </Link>
        <span className="select-none text-sm text-fg-dim">›</span>
        <a href="#" className="rounded-md px-2 py-1 text-[13px] text-fg-muted whitespace-nowrap hover:bg-surface hover:text-fg">unkeyed</a>
        <span className="select-none text-sm text-fg-dim">›</span>
        <Link
          to="/repo"
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] font-medium text-fg whitespace-nowrap hover:bg-surface"
        >
          unkey
          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
            <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
          </svg>
        </Link>
        <Link
          to="/deployment"
          className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-2.5 py-[3px] font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:border-line-strong hover:bg-surface-2 hover:text-fg"
        >
          <span className="size-1.5 rounded-full bg-green ring-3 ring-green/20 [box-shadow:0_0_6px_rgba(52,211,153,0.6)]" />
          production <span className="font-medium text-fg">v2.0.132</span>
        </Link>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="hidden md:flex w-[280px] items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          Search
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">⌘K</kbd>
        </div>
        <ThemeToggle />
        <a href="#" className="grid h-8 w-8 place-items-center rounded-md border border-line text-fg-muted hover:border-line-strong hover:text-fg" aria-label="Help">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </a>
        <a href="#" className="relative grid h-8 w-8 place-items-center rounded-md border border-line text-fg-muted hover:border-line-strong hover:text-fg" aria-label="Notifications">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.7)]" />
        </a>
        <img
          className="size-7 rounded-full border border-white/10 object-cover"
          src="https://avatars.githubusercontent.com/u/18246773?v=4"
          alt="chronark"
        />
      </div>
    </nav>
  );
}
