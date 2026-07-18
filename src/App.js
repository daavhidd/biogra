import React from "react";
import Home from "./pages/index";
import Login from "./pages/login";
import Error from "./components/error";
import PaymentSuccess from "./pages/successPage";
import ArticleDetails from "./pages/articleDetails";
import DashboardLayout from "./pages/dashboardlayout";
import { BrowserRouter as Router, Route, Routes, Navigate, Outlet } from "react-router-dom";
import ViewArticles from "./pages/viewArticles";
import { TOKEN_KEY, USER_KEY } from './utilities/auth';

function ProtectedRoute() {
  const token = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route path="/viewArticles/:journalId" element={<ViewArticles />} />
        <Route path="/article-detail/:articleId" element={<ArticleDetails />} />
        <Route path="/payment_success" element={<PaymentSuccess />} />
        <Route exact path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/*" element={<DashboardLayout />} />
        </Route>
        
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>
  );
}

export default App;
