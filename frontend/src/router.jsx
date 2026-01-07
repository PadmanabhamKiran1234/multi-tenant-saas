import { createBrowserRouter } from "react-router-dom";
import AuthLayout from "./layouts/AuthLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

const router = createBrowserRouter([
  {
    element: <AuthLayout />,
    children: [
      { path: "/login", element: <Login /> }
    ],
  },
  {
    element: <DashboardLayout />,
    children: [
      { path: "/", element: <Dashboard /> }
    ],
  },
]);

export default router;
