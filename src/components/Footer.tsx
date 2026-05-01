import { Link } from "@tanstack/react-router";
import { UnkeyLogo } from "./UnkeyLogo";

export function Footer() {
  return (
    <footer className="mt-14 flex items-center justify-between border-t border-line pt-6 text-xs text-fg-dim">
      <span className="inline-flex items-center gap-3.5">
        <span className="opacity-60"><UnkeyLogo className="h-3.5 w-auto" /></span>
        <span>Ship APIs, not infrastructure.</span>
      </span>
      <div className="space-x-4">
        <Link to="/dashboard" className="text-fg-muted hover:text-fg">Dashboard</Link>
        <Link to="/repo" className="text-fg-muted hover:text-fg">Repo</Link>
        <Link to="/deployments" className="text-fg-muted hover:text-fg">Deployments</Link>
        <Link to="/prs" className="text-fg-muted hover:text-fg">PRs</Link>
        <Link to="/issues" className="text-fg-muted hover:text-fg">Issues</Link>
      </div>
    </footer>
  );
}
