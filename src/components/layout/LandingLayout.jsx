import PublicNavbar from "./PublicNavbar";
import PublicFooter from "./PublicFooter";
import { Outlet } from "react-router-dom";

const LandingLayout = () => {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
};

export default LandingLayout;