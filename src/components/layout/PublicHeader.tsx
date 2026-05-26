import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth/AuthProvider";

export function PublicHeader() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/70 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="text-primary">FUT</span>
          <span>BOLÃO</span>
        </Link>
        <nav className="hidden gap-6 text-sm md:flex">
          <Link to="/bolao" className="text-muted-foreground hover:text-foreground">Fazer Bolão</Link>
          <Link to="/ranking" className="text-muted-foreground hover:text-foreground">Ranking</Link>
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <Button asChild size="sm"><Link to="/dashboard">Dashboard</Link></Button>
          ) : (
            <>
              <Button asChild variant="ghost" size="sm"><Link to="/login">Entrar</Link></Button>
              <Button asChild size="sm"><Link to="/cadastro">Cadastrar</Link></Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}