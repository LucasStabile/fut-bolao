import { createFileRoute } from "@tanstack/react-router";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { MatchRow } from "@/components/bolao/MatchRow";
import { MOCK_MATCHES } from "@/data/mockMatches";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/bolao")({ component: BolaoPage });

function BolaoPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="container mx-auto px-4 py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Bolão da Rodada</h1>
          <p className="text-muted-foreground">Selecione seu palpite em cada partida.</p>
        </header>
        <div className="grid gap-3 md:grid-cols-2">
          {MOCK_MATCHES.map((m) => (
            <MatchRow key={m.id} match={m} />
          ))}
        </div>
        <div className="mt-8 flex justify-end">
          <Button size="lg">Confirmar palpites</Button>
        </div>
      </main>
    </div>
  );
}