import { Outlet } from "react-router";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";
import { DepthGauge } from "../shared/DepthGauge";

export function Root() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />
      <DepthGauge maxDepth={40} />
      <Outlet />
      <Footer />
    </div>
  );
}
