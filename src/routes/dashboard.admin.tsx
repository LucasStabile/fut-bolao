import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Users, Ticket, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/dashboard/admin")({ component: AdminDashboard });

const MOCK_USERS = [
  { id: 1, name: "Carlos M.", role: "jogador", balance: "R$ 320,00" },
  { id: 2, name: "Ana S.", role: "cambista", balance: "R$ 1.250,00" },
  { id: 3, name: "Pedro L.", role: "jogador", balance: "R$ 75,00" },
];

function AdminDashboard() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <DashboardLayout role="admin" title="Painel Admin">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Receita" value="R$ 24.5k" icon={DollarSign} hint="+12% este mês" />
          <StatCard title="Usuários" value="1.284" icon={Users} hint="+48 esta semana" />
          <StatCard title="Tickets" value="3.421" icon={Ticket} />
          <StatCard title="Conversão" value="34%" icon={TrendingUp} />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle>Receita (placeholder)</CardTitle></CardHeader>
            <CardContent>
              <div className="flex h-64 items-center justify-center rounded-md border border-dashed border-border/60 text-sm text-muted-foreground">
                Gráfico Recharts em breve
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Atividade</CardTitle></CardHeader>
            <CardContent>
              <div className="flex h-64 items-center justify-center rounded-md border border-dashed border-border/60 text-sm text-muted-foreground">
                Placeholder
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader><CardTitle>Usuários</CardTitle></CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-border/40 text-left text-muted-foreground">
                <tr>
                  <th className="px-6 py-3">Nome</th>
                  <th className="px-6 py-3">Papel</th>
                  <th className="px-6 py-3 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((u) => (
                  <tr key={u.id} className="border-b border-border/30 last:border-0">
                    <td className="px-6 py-3">{u.name}</td>
                    <td className="px-6 py-3 capitalize text-muted-foreground">{u.role}</td>
                    <td className="px-6 py-3 text-right">{u.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </DashboardLayout>
    </ProtectedRoute>
  );
}