import { Outlet, createRootRoute } from "@tanstack/react-router";
import { Nav } from "~/components/Nav";
import { Footer } from "~/components/Footer";

export const Route = createRootRoute({
  component: () => (
    <>
      <Nav />
      <main className="relative z-10 mx-auto max-w-[1320px] px-7 pt-6 pb-24">
        <Outlet />
        <Footer />
      </main>
    </>
  ),
});
