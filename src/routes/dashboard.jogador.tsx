import { createFileRoute, Link } from "@tanstack/react-router";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, Wallet, Target } from "lucide-react";

export const Route = createFileRoute("/dashboard/jogador")({ component: JogadorDashboard });

function JogadorDashboard() {
  return (
    <ProtectedRoute roles={["jogador", "admin"]}>
      <DashboardLayout role="jogador" title="Meu Painel">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard title="Saldo" value="R$ 0,00" icon={Wallet} />
          <StatCard title="Acertos" value="0" icon={Target} />
          <StatCard title="Posição" value="—" icon={Trophy} />
        </div>
        <Card className="mt-6">
          <CardHeader><CardTitle>Próxima rodada</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">10 partidas aguardando seu palpite.</p>
            <Button asChild className="mt-4"><Link to="/bolao">Fazer Bolão</Link></Button>
          </CardContent>
        </Card>
      </DashboardLayout>
    </ProtectedRoute>
  );
}