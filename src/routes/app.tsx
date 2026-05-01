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
    path.startsWith("/app/logs") ? "logs" :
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
