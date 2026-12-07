import { Navigate, Outlet } from "react-router-dom";
import SiteBar from "../component/SiteBar";

function LayoutToday() {
  const accessToken = localStorage.getItem("accessToken");

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-shell">
      <SiteBar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default LayoutToday;