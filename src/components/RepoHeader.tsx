import { Link } from "@tanstack/react-router";

export function RepoHeader() {
  return (
    <section className="flex items-start justify-between gap-8 pb-4">
      <div className="min-w-0 flex-1">
        <h1 className="mb-2.5 flex items-center gap-2.5 text-[22px] font-semibold leading-[1.1] tracking-tight">
          <svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted">
            <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1H4.5a1 1 0 0 0-1 1v7.55a2.5 2.5 0 0 1 1-.2h7.5Z" />
          </svg>
          <span className="font-normal text-fg-muted">unkeyed</span>
          <span className="font-light text-fg-dim">/</span>
          <Link to="/repo">unkey</Link>
          <span className="ml-1 rounded-full border border-line-strong px-2 py-0.5 font-mono text-[10px] font-medium tracking-wider text-fg-muted lowercase">public</span>
        </h1>
      </div>
    </section>
  );
}
