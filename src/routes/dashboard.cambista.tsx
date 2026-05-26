import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ticket, DollarSign, Users } from "lucide-react";

export const Route = createFileRoute("/dashboard/cambista")({ component: CambistaDashboard });

function CambistaDashboard() {
  return (
    <ProtectedRoute roles={["cambista", "admin"]}>
      <DashboardLayout role="cambista" title="Painel Cambista">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Tickets" value="42" icon={Ticket} />
          <StatCard title="Comissão" value="R$ 540,00" icon={DollarSign} />
          <StatCard title="Jogadores" value="18" icon={Users} />
        </div>
        <Card className="mt-6">
          <CardHeader><CardTitle>Tickets recentes</CardTitle></CardHeader>
          <CardContent>
            <div className="flex h-48 items-center justify-center rounded-md border border-dashed border-border/60 text-sm text-muted-foreground">
              Em breve
            </div>
          </CardContent>
        </Card>
      </DashboardLayout>
    </ProtectedRoute>
  );
}