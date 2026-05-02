import { Link } from "@tanstack/react-router";
import { UnkeyLogo } from "~/components/UnkeyLogo";
import { ThemeToggle } from "~/components/ThemeToggle";

export type PublicNavItem = {
  label: string;
  to: string;
  external?: boolean;
};

export type PublicHeaderProps = {
  /** Eyebrow label rendered next to the logo, e.g. "trust", "portal". */
  eyebrow: string;
  /** Currently-active sub-nav item — match by `to`. */
  active?: string;
  /** Sub-nav links shown on the right side of the bottom row. */
  nav: PublicNavItem[];
  /** Optional CTA button rendered in the top-right. */
  cta?: { label: string; href?: string; to?: string };
  /**
   * Optional workspace pill rendered between the logo and the nav. Used on
   * /customer where the customer is signed into their own workspace.
   */
  workspace?: { name: string; plan?: string; id?: string };
  /** Constrains the inner max-width (default 1200px to fit dense pages). */
  maxWidth?: number;
};

export function PublicHeader({
  eyebrow,
  active,
  nav,
  cta,
  workspace,
  maxWidth = 1200,
}: PublicHeaderProps) {
  const wrap = `mx-auto flex items-center px-6`;
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/75 backdrop-blur-md">
      <div
        className={`${wrap} h-14 justify-between gap-4`}
        style={{ maxWidth: `${maxWidth}px` }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <Link
            to="/"
            aria-label="unkey"
            className="flex h-[20px] shrink-0 items-center text-fg"
          >
            <UnkeyLogo />
          </Link>
          <span className="text-fg-dim">/</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            {eyebrow}
          </span>
          {workspace && (
            <>
              <span className="text-fg-dim">/</span>
              <button
                type="button"
                className="group inline-flex min-w-0 items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-left hover:bg-surface-2"
                title="Switch workspace"
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-[3px] bg-gradient-to-br from-cyan/40 to-purple/30 font-mono text-[8px] font-semibold uppercase text-canvas">
                  {workspace.name.slice(0, 2)}
                </span>
                <span className="truncate text-[12px] font-medium text-fg">
                  {workspace.name}
                </span>
                {workspace.plan && (
                  <span className="hidden rounded-sm border border-cyan/30 bg-cyan/[0.08] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan sm:inline">
                    {workspace.plan}
                  </span>
                )}
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  className="ml-0.5 text-fg-dim group-hover:text-fg-muted"
                >
                  <path d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" />
                </svg>
              </button>
              {workspace.id && (
                <span className="hidden font-mono text-[10.5px] text-fg-dim md:inline">
                  {workspace.id}
                </span>
              )}
            </>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {cta &&
            (cta.to ? (
              <Link
                to={cta.to}
                className="hidden items-center rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90 sm:inline-flex"
              >
                {cta.label}
              </Link>
            ) : (
              <a
                href={cta.href ?? "#"}
                className="hidden items-center rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90 sm:inline-flex"
              >
                {cta.label}
              </a>
            ))}
          <ThemeToggle />
        </div>
      </div>
      <SubNav
        nav={nav}
        active={active}
        wrapperClass={wrap}
        maxWidth={maxWidth}
      />
    </header>
  );
}

function SubNav({
  nav,
  active,
  wrapperClass,
  maxWidth,
}: {
  nav: PublicNavItem[];
  active?: string;
  wrapperClass: string;
  maxWidth: number;
}) {
  if (nav.length === 0) return null;
  return (
    <div className="border-t border-line/60">
      <div
        className={`${wrapperClass} h-10 gap-1`}
        style={{ maxWidth: `${maxWidth}px` }}
      >
        <div className="hidden sm:block" />
        <nav className="ml-auto flex items-center gap-1">
          {nav.map((item) => (
            <SubNavLink
              key={item.to}
              item={item}
              isActive={active === item.to}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

function SubNavLink({
  item,
  isActive,
}: {
  item: PublicNavItem;
  isActive: boolean;
}) {
  const cls = `relative inline-flex h-10 items-center px-3 text-[12.5px] tracking-tight ${
    isActive ? "font-medium text-fg" : "text-fg-muted hover:text-fg"
  }`;
  if (item.external) {
    return (
      <a href={item.to} className={cls}>
        {item.label}
        {isActive && <span className="absolute inset-x-3 -bottom-px h-px bg-fg" />}
      </a>
    );
  }
  return (
    <Link to={item.to} className={cls}>
      {item.label}
      {isActive && <span className="absolute inset-x-3 -bottom-px h-px bg-fg" />}
    </Link>
  );
}
