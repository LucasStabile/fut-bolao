import { createFileRoute } from "@tanstack/react-router";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/ranking")({ component: RankingPage });

const MOCK_RANK = [
  { pos: 1, name: "Carlos M.", points: 142 },
  { pos: 2, name: "Ana S.", points: 138 },
  { pos: 3, name: "Pedro L.", points: 131 },
  { pos: 4, name: "Marcos R.", points: 119 },
  { pos: 5, name: "Juliana T.", points: 108 },
];

function RankingPage() {
  return (
    <div className="min-h-screen bg-background">
      <PublicHeader />
      <main className="container mx-auto px-4 py-12">
        <h1 className="mb-8 text-3xl font-bold">Ranking</h1>
        <Card>
          <CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="border-b border-border/40 text-left text-muted-foreground">
                <tr>
                  <th className="px-6 py-3">#</th>
                  <th className="px-6 py-3">Jogador</th>
                  <th className="px-6 py-3 text-right">Pontos</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_RANK.map((r) => (
                  <tr key={r.pos} className="border-b border-border/30 last:border-0">
                    <td className="px-6 py-3 font-semibold">{r.pos}</td>
                    <td className="px-6 py-3">{r.name}</td>
                    <td className="px-6 py-3 text-right font-semibold text-primary">{r.points}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}