import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { useAuth } from "@/lib/auth/AuthProvider";

export const Route = createFileRoute("/dashboard")({ component: DashboardRedirect });

function DashboardRedirect() {
  return (
    <ProtectedRoute>
      <Redirector />
    </ProtectedRoute>
  );
}

function Redirector() {
  const { roles, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) return;
    if (roles.includes("admin")) navigate({ to: "/dashboard/admin" });
    else if (roles.includes("cambista")) navigate({ to: "/dashboard/cambista" });
    else navigate({ to: "/dashboard/jogador" });
  }, [roles, loading, navigate]);

  return <div className="flex min-h-screen items-center justify-center text-muted-foreground">Carregando...</div>;
}