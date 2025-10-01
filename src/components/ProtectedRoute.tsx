import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredType?: "donor" | "hospital";
}

export const ProtectedRoute = ({ children, requiredType }: ProtectedRouteProps) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />;
  }

  if (requiredType && user?.type !== requiredType) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
