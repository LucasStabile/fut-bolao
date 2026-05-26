import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/lib/auth/ProtectedRoute";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/configuracoes")({ component: SettingsPage });

function SettingsPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background">
        <PublicHeader />
        <main className="container mx-auto max-w-2xl px-4 py-12">
          <h1 className="mb-8 text-3xl font-bold">Configurações</h1>
          <Card>
            <CardHeader>
              <CardTitle>Perfil</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nome de exibição</Label>
                <Input id="name" placeholder="Seu nome" />
              </div>
              <Button>Salvar</Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </ProtectedRoute>
  );
}