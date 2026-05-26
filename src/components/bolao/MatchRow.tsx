import { useState } from "react";
import { cn } from "@/lib/utils";
import type { MockMatch } from "@/data/mockMatches";

type Pick = "home" | "draw" | "away" | null;

export function MatchRow({ match }: { match: MockMatch }) {
  const [pick, setPick] = useState<Pick>(null);

  const Btn = ({ value, label }: { value: Exclude<Pick, null>; label: string }) => (
    <button
      type="button"
      onClick={() => setPick(value)}
      className={cn(
        "flex-1 rounded-md border border-border/60 px-3 py-2 text-sm font-medium transition-colors hover:border-primary/60",
        pick === value && "border-primary bg-primary text-primary-foreground",
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="rounded-lg border border-border/50 bg-card p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span>{match.kickoff}</span>
      </div>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold">
        <span>{match.home}</span>
        <span className="text-muted-foreground">vs</span>
        <span>{match.away}</span>
      </div>
      <div className="flex gap-2">
        <Btn value="home" label={match.home} />
        <Btn value="draw" label="Empate" />
        <Btn value="away" label={match.away} />
      </div>
    </div>
  );
}