import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { AppNav } from "~/components/AppNav";

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const active =
    path === "/app" || path === "/app/" ? "overview" :
    path.startsWith("/app/api") ? "apis" :
    path.startsWith("/app/key") ? "apis" :
    path.startsWith("/app/identity") ? "identities" :
    path.startsWith("/app/gateway") ? "gateway" :
    path.startsWith("/app/deploy") ? "deploys" :
    path.startsWith("/app/database") ? "databases" :
    path.startsWith("/app/kv") ? "kv" :
    path.startsWith("/app/webhook") ? "webhooks" :
    path.startsWith("/app/logs") ? "logs" :
    path.startsWith("/app/drains") ? "drains" :
    path.startsWith("/app/audit") ? "audit" :
    path.startsWith("/app/settings") ? "settings" :
    "overview";
  return (
    <>
      <AppNav active={active as any} />
      <main className="relative z-10 mx-auto max-w-[1320px] px-7 pt-6 pb-24">
        <Outlet />
      </main>
    </>
  );
}
