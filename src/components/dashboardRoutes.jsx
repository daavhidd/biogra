import Home from "../pages/home";
import ManageAdmin from "../pages/manageAdmin";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import ManageJournal from "../pages/manageJournal";
import ManageArticle from "../pages/manageArticle";
import ManagePayment from "../pages/managePayment";
import { USER_KEY } from "../utilities/auth"; 

// User IDs allowed to access /manage-admin
const ADMIN_ALLOWED_IDS = [1, 2, 3];

/** Redirects to /admin if authenticated but not in the allowed-admin list */
function AdminOnlyRoute() {
  const raw = localStorage.getItem(USER_KEY);
  const user = raw ? JSON.parse(raw) : null;

  if (!ADMIN_ALLOWED_IDS.includes(Number(user?.userId))) {
    return <Navigate to="/admin" replace />;
  }

  return <Outlet />;
}

const DashboardRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/manage-article" element={<ManageArticle />} />
      <Route path="/manage-journal" element={<ManageJournal />} />
      <Route path="/manage-payment-history" element={<ManagePayment />} />

      {/* Only users with allowed IDs can access manage-admin */}
      <Route element={<AdminOnlyRoute />}>
        <Route path="/manage-admin" element={<ManageAdmin />} />
      </Route>
    </Routes>
  );
};

export default DashboardRoutes;