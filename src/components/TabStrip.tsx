import { Link, type LinkProps } from "@tanstack/react-router";

type TabId = "code" | "issues" | "prs" | "deployments" | "security" | "insights";

const TABS: ReadonlyArray<{ id: TabId; label: string; to: LinkProps["to"]; count?: string; live?: boolean }> = [
  { id: "code", label: "Code", to: "/repo" },
  { id: "issues", label: "Issues", to: "/issues", count: "192" },
  { id: "prs", label: "Pull requests", to: "/prs", count: "51" },
  { id: "deployments", label: "Deployments", to: "/deployments", live: true },
  { id: "security", label: "Security", to: "/security" },
  { id: "insights", label: "Insights", to: "/insights" },
];

export function TabStrip({ active }: { active: TabId }) {
  return (
    <nav className="mb-5 flex gap-1 overflow-x-auto border-b border-line">
      {TABS.map((t) => {
        const isActive = t.id === active;
        return (
          <Link
            key={t.id}
            to={t.to}
            className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] transition-colors ${
              isActive
                ? "border-fg text-fg"
                : "border-transparent text-fg-muted hover:text-fg"
            }`}
          >
            {t.label}
            {t.count && (
              <span className="rounded-full border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg-muted">
                {t.count}
              </span>
            )}
            {t.live && (
              <span className="size-1.5 rounded-full bg-green ring-3 ring-green/20" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
