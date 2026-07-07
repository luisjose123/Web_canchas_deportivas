import { Outlet, Navigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export function AuthLayout() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen">
      <Outlet />
    </div>
  );
}
