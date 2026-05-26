import { useEffect, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAuth, type AppRole } from "./AuthProvider";

interface Props {
  children: ReactNode;
  roles?: AppRole[]; // if provided, user must have at least one
}

export function ProtectedRoute({ children, roles }: Props) {
  const { user, roles: userRoles, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({ to: "/login" });
      return;
    }
    if (roles && !roles.some((r) => userRoles.includes(r))) {
      navigate({ to: "/dashboard" });
    }
  }, [user, userRoles, loading, roles, navigate]);

  if (loading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Carregando...
      </div>
    );
  }

  if (roles && !roles.some((r) => userRoles.includes(r))) return null;

  return <>{children}</>;
}