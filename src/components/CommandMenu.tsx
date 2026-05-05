import { Command } from "cmdk";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useRouterState, type LinkProps } from "@tanstack/react-router";
import { NAV, type NavId } from "./AppNav";

type CommandItem = {
  id: string;
  label: string;
  desc: string;
  group: string;
  groupId: NavId;
  to: string;
};

const ITEMS: CommandItem[] = (() => {
  const out: CommandItem[] = [];
  for (const entry of NAV) {
    if (entry.kind === "link") {
      out.push({
        id: `top:${entry.id}`,
        label: entry.label,
        desc: "",
        group: "Workspace",
        groupId: entry.id,
        to: entry.to,
      });
    } else {
      for (const item of entry.items) {
        out.push({
          id: `${entry.id}:${item.to}`,
          label: item.label,
          desc: item.desc,
          group: entry.label,
          groupId: entry.id,
          to: item.to,
        });
      }
    }
  }
  return out;
})();

const ITEM_BY_TO = new Map(ITEMS.map((i) => [i.to, i]));

const RECENTS_KEY = "cmdk:recents";
const MAX_RECENTS = 6;

function loadRecents(): string[] {
  try {
    const raw = localStorage.getItem(RECENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function pushRecent(to: string): string[] {
  const current = loadRecents().filter((x) => x !== to);
  const next = [to, ...current].slice(0, MAX_RECENTS);
  try {
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  return next;
}

const GLYPHS: Record<NavId, React.ReactNode> = {
  overview: <path d="M2 8l6-5 6 5M3.5 7.5V13h9V7.5" />,
  inbox: (
    <>
      <path d="M2 9h3l1 2h4l1-2h3" />
      <path d="M2 9l1.5-5h9L14 9v4H2z" />
    </>
  ),
  apis: (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1.5" />
      <path d="M2 6h12M5 9h2M5 11h4" />
    </>
  ),
  gateway: (
    <>
      <path d="M2 4h12M2 8h12M2 12h12" />
      <circle cx="5" cy="4" r="0.8" fill="currentColor" />
      <circle cx="10" cy="8" r="0.8" fill="currentColor" />
      <circle cx="6" cy="12" r="0.8" fill="currentColor" />
    </>
  ),
  deploys: (
    <>
      <path d="M3 13l5-9 5 9z" />
      <path d="M5.5 11h5" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="8" cy="4" rx="5" ry="1.5" />
      <path d="M3 4v8c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5V4" />
      <path d="M3 8c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5" />
    </>
  ),
  events: (
    <>
      <circle cx="4" cy="4" r="1.5" />
      <circle cx="12" cy="8" r="1.5" />
      <circle cx="4" cy="12" r="1.5" />
      <path d="M5.3 4.7l5.4 2.6M5.3 11.3l5.4-2.6" />
    </>
  ),
  comms: (
    <>
      <rect x="2" y="4" width="12" height="8" rx="1.5" />
      <path d="M2 5l6 4 6-4" />
    </>
  ),
  media: (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1.5" />
      <path d="M6 6.5l4 1.5-4 1.5z" fill="currentColor" />
    </>
  ),
  observability: (
    <>
      <path d="M2 12l3-4 3 2 3-5 3 4" />
      <circle cx="5" cy="8" r="0.8" fill="currentColor" />
      <circle cx="11" cy="5" r="0.8" fill="currentColor" />
    </>
  ),
  alerts: (
    <>
      <path d="M3 11.5h10L11 4.5a3 3 0 0 0-6 0z" />
      <path d="M7 13.5h2" />
    </>
  ),
  webhooks: (
    <>
      <circle cx="4" cy="6" r="1.5" />
      <circle cx="12" cy="6" r="1.5" />
      <circle cx="8" cy="12" r="1.5" />
      <path d="M5.2 7l2.4 4M10.8 7l-2.4 4" />
    </>
  ),
  ai: (
    <>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.5 3.5l1.4 1.4M11.1 11.1l1.4 1.4M3.5 12.5l1.4-1.4M11.1 4.9l1.4-1.4" />
    </>
  ),
  network: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2c2 1.5 3 3.5 3 6s-1 4.5-3 6c-2-1.5-3-3.5-3-6s1-4.5 3-6z" />
    </>
  ),
  audit: (
    <>
      <path d="M3 2h7l3 3v9H3z" />
      <path d="M10 2v3h3M5 8h6M5 10h6M5 12h4" />
    </>
  ),
  customers: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <path d="M2 13c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <circle cx="11.5" cy="6.5" r="1.6" />
      <path d="M9.5 13c0-1.8 1.4-3 3-3s2.5 1 2.5 2.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="8" cy="8" r="2" />
      <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
    </>
  ),
  more: (
    <>
      <circle cx="4" cy="8" r="1" fill="currentColor" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </>
  ),
};

function Glyph({ id }: { id: NavId }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden
    >
      {GLYPHS[id]}
    </svg>
  );
}

function rewriteTo(to: string, basePath: "/app" | "/v2"): string {
  if (basePath === "/v2") {
    if (to === "/app") return "/v2";
    if (to.startsWith("/app/")) return "/v2/" + to.slice(5);
  }
  return to;
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [recents, setRecents] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : loadRecents(),
  );
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const basePath: "/app" | "/v2" = path.startsWith("/v2") ? "/v2" : "/app";

  // For breadcrumb status bar — track the highlighted value cmdk reports.
  const [activeValue, setActiveValue] = useState<string>("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const openEvt = () => setOpen(true);
    window.addEventListener("keydown", handler);
    window.addEventListener("cmdk:open", openEvt);
    return () => {
      window.removeEventListener("keydown", handler);
      window.removeEventListener("cmdk:open", openEvt);
    };
  }, []);

  // Reset search when reopened.
  useEffect(() => {
    if (open) setSearch("");
  }, [open]);

  function go(to: string) {
    setOpen(false);
    setRecents(pushRecent(to));
    navigate({ to: rewriteTo(to, basePath) as LinkProps["to"] });
  }

  const recentItems = useMemo(() => {
    return recents
      .map((to) => ITEM_BY_TO.get(to))
      .filter((x): x is CommandItem => Boolean(x));
  }, [recents]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of ITEMS) {
      const list = map.get(item.group);
      if (list) list.push(item);
      else map.set(item.group, [item]);
    }
    return Array.from(map.entries());
  }, []);

  const activeItem = activeValue ? ITEM_BY_TO.get(activeValue) : undefined;

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command menu"
      shouldFilter
      loop
      value={activeValue}
      onValueChange={setActiveValue}
      overlayClassName="fixed inset-0 z-40 bg-canvas/70 backdrop-blur-md animate-[cmdkFade_120ms_ease-out]"
      contentClassName="fixed left-1/2 top-[12vh] z-50 w-[min(660px,calc(100vw-2rem))] -translate-x-1/2 origin-top overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.04)_inset] animate-[cmdkPop_140ms_cubic-bezier(0.2,0.8,0.2,1)]"
    >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0 text-fg-dim"
            aria-hidden
          >
            <circle cx="7" cy="7" r="5" />
            <path d="M11 11l3 3" />
          </svg>
          <Command.Input
            autoFocus
            value={search}
            onValueChange={setSearch}
            placeholder="Search routes, resources…"
            className="h-[52px] w-full bg-transparent text-[15px] tracking-tight text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim sm:inline-block">
            esc
          </kbd>
        </div>

        <Command.List
          ref={listRef}
          className="cmdk-list max-h-[440px] overflow-y-auto overscroll-contain px-2 py-2"
        >
          <Command.Empty className="px-3 py-12 text-center text-[13px] text-fg-muted">
            No matches for{" "}
            <span className="font-mono text-fg">"{search}"</span>.
          </Command.Empty>

          {!search && recentItems.length > 0 && (
            <Command.Group
              heading="Recent"
              className="cmdk-group [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-fg-dim"
            >
              {recentItems.map((item) => (
                <Row key={`recent:${item.to}`} item={item} basePath={basePath} onSelect={go} />
              ))}
            </Command.Group>
          )}

          {groups.map(([group, items]) => (
            <Command.Group
              key={group}
              heading={group}
              className="cmdk-group [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1.5 [&_[cmdk-group-heading]]:pt-2 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-fg-dim"
            >
              {items.map((item) => (
                <Row key={item.id} item={item} basePath={basePath} onSelect={go} />
              ))}
            </Command.Group>
          ))}
        </Command.List>

        <div className="flex h-9 items-center justify-between gap-3 border-t border-line bg-surface-2/40 px-3 text-[11px] text-fg-dim">
          <span className="flex min-w-0 items-center gap-2 font-mono uppercase tracking-wider">
            <span className="size-1.5 rounded-full bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.7)]" />
            {activeItem ? (
              <span className="truncate">
                {activeItem.group} <span className="text-fg-dim/60">/</span>{" "}
                <span className="text-fg-muted">{activeItem.label}</span>
              </span>
            ) : (
              <span>Command menu</span>
            )}
          </span>
          <span className="flex shrink-0 items-center gap-3 font-mono">
            <Hint kbd="↑↓" label="navigate" />
            <Hint kbd="↵" label={activeItem ? "open" : "select"} />
            <Hint kbd="esc" label="close" />
          </span>
        </div>
    </Command.Dialog>
  );
}

function Row({
  item,
  basePath,
  onSelect,
}: {
  item: CommandItem;
  basePath: "/app" | "/v2";
  onSelect: (to: string) => void;
}) {
  return (
    <Command.Item
      value={item.to}
      keywords={[item.label, item.desc, item.group]}
      onSelect={onSelect}
      className="group/cmd flex cursor-pointer items-center gap-3 rounded-md px-2.5 py-2 text-[13px] text-fg-muted aria-selected:bg-surface-2 aria-selected:text-fg"
    >
      <span className="grid size-7 shrink-0 place-items-center rounded-md border border-line bg-canvas/60 text-fg-dim group-aria-selected/cmd:border-line-strong group-aria-selected/cmd:bg-surface group-aria-selected/cmd:text-fg">
        <Glyph id={item.groupId} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-medium text-fg">{item.label}</span>
        {item.desc && (
          <span className="truncate text-[11.5px] text-fg-dim">{item.desc}</span>
        )}
      </span>
      <span className="hidden shrink-0 font-mono text-[10.5px] text-fg-dim group-aria-selected/cmd:text-fg-muted sm:inline">
        {rewriteTo(item.to, basePath)}
      </span>
      <span className="hidden shrink-0 items-center gap-1 font-mono text-[10px] text-fg-dim opacity-0 group-aria-selected/cmd:opacity-100 sm:flex">
        <kbd className="rounded border border-line-strong bg-surface px-1 py-px">↵</kbd>
      </span>
    </Command.Item>
  );
}

function Hint({ kbd, label }: { kbd: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <kbd className="rounded border border-line-strong bg-surface px-1 py-px">{kbd}</kbd>
      {label}
    </span>
  );
}
