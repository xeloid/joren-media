import { Outlet, ScrollRestoration } from "react-router";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";
import { DepthGauge } from "../shared/DepthGauge";

export function Root() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Scrolls window to top on every route change */}
      <ScrollRestoration />
      <NavBar />
      <DepthGauge maxDepth={40} />
      <Outlet />
      <Footer />
    </div>
  );
}
