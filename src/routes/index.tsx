import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Trophy, Zap, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PublicHeader />
      <main className="relative overflow-hidden">
        {/* gradient backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,oklch(0.78_0.19_145/0.18),transparent_70%)]"
        />
        <section className="container mx-auto flex flex-col items-center px-4 py-24 text-center md:py-32">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-2xl border border-primary/30 bg-card shadow-lg shadow-primary/10">
            <Trophy className="h-12 w-12 text-primary" />
          </div>
          <h1 className="bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-6xl font-extrabold tracking-tight text-transparent md:text-7xl">
            FUT BOLÃO
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Só ganha quem aposta. Bom jogo!
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="h-12 px-8">
              <Link to="/bolao">Fazer Bolão</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="h-12 px-8">
              <Link to="/ranking">Ranking</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="h-12 px-8">
              <Link to="/login">Entrar</Link>
            </Button>
          </div>
        </section>

        <section className="container mx-auto grid gap-4 px-4 pb-24 md:grid-cols-3">
          {[
            { icon: Zap, title: "Rápido", desc: "Aposte em segundos pelo celular." },
            { icon: Trophy, title: "Premiações", desc: "Dispute o ranking semanal." },
            { icon: ShieldCheck, title: "Seguro", desc: "Sua carteira protegida." },
          ].map((f) => (
            <div key={f.title} className="rounded-xl border border-border/50 bg-card p-6">
              <f.icon className="mb-3 h-6 w-6 text-primary" />
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
