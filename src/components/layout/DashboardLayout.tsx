import { type ReactNode } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { LayoutDashboard, Trophy, Users, Settings, LogOut, Wallet, Ticket } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_BY_ROLE: Record<string, NavItem[]> = {
  admin: [
    { label: "Visão Geral", to: "/dashboard/admin", icon: LayoutDashboard },
    { label: "Usuários", to: "/dashboard/admin", icon: Users },
    { label: "Configurações", to: "/configuracoes", icon: Settings },
  ],
  cambista: [
    { label: "Visão Geral", to: "/dashboard/cambista", icon: LayoutDashboard },
    { label: "Tickets", to: "/dashboard/cambista", icon: Ticket },
    { label: "Configurações", to: "/configuracoes", icon: Settings },
  ],
  jogador: [
    { label: "Visão Geral", to: "/dashboard/jogador", icon: LayoutDashboard },
    { label: "Bolão", to: "/bolao", icon: Trophy },
    { label: "Carteira", to: "/dashboard/jogador", icon: Wallet },
    { label: "Configurações", to: "/configuracoes", icon: Settings },
  ],
};

export function DashboardLayout({
  children,
  role,
  title,
}: {
  children: ReactNode;
  role: "admin" | "cambista" | "jogador";
  title: string;
}) {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const nav = NAV_BY_ROLE[role];

  async function handleLogout() {
    await signOut();
    router.navigate({ to: "/" });
  }

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="hidden w-60 shrink-0 border-r border-border/40 bg-sidebar md:flex md:flex-col">
        <div className="flex h-16 items-center gap-2 border-b border-border/40 px-4 font-bold">
          <span className="text-primary">FUT</span><span>BOLÃO</span>
        </div>
        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border/40 p-3">
          <Button variant="ghost" size="sm" className="w-full justify-start" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" /> Sair
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-border/40 px-6">
          <h1 className="text-lg font-semibold">{title}</h1>
          <div className="text-sm text-muted-foreground">{user?.email}</div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}