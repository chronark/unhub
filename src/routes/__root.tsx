import { Outlet, createRootRoute, useRouterState } from "@tanstack/react-router";
import { Nav } from "~/components/Nav";
import { Footer } from "~/components/Footer";

export const Route = createRootRoute({ component: RootComp });

function RootComp() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isApp = path.startsWith("/app");

  if (isApp) {
    // /app/* routes own their entire shell (AppNav from app.tsx layout)
    return <Outlet />;
  }

  return (
    <>
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1320px] px-7 pt-6 pb-24">
        <Outlet />
        <Footer />
      </main>
    </>
  );
}
