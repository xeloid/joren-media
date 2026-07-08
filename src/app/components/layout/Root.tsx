import { Outlet } from "react-router";
import { NavBar } from "./NavBar";
import { Footer } from "./Footer";

export function Root() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
}
