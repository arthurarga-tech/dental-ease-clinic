import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { canAccessRoute, homePathForRole, RequiredRole } from "@/lib/route-access";

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: RequiredRole;
  /** Rota exclusiva do administrador: o visualizador não entra. */
  adminOnly?: boolean;
}

export const ProtectedRoute = ({ children, requiredRole, adminOnly }: ProtectedRouteProps) => {
  const { user, loading, userRole } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // Wait for role to be loaded
  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Carregando informações do usuário...</p>
      </div>
    );
  }

  // Redirect to the user's own dashboard when the route is not for their role
  if (!canAccessRoute(userRole, requiredRole, adminOnly)) {
    return <Navigate to={homePathForRole(userRole)} replace />;
  }

  return <>{children}</>;
};
