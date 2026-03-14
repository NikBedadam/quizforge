import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import type { LeaderboardEntry } from "@/data/mockData";

const trendIcon = {
  up: <TrendingUp className="h-4 w-4 text-emerald-500" />, 
  down: <TrendingDown className="h-4 w-4 text-red-500" />,
  same: <Minus className="h-4 w-4 text-muted-foreground" />,
};

const rankStyle = (rank: number) => {
  if (rank === 1) return "[background:var(--gradient-warm)] text-accent-foreground";
  if (rank === 2) return "bg-muted text-muted-foreground";
  if (rank === 3) return "bg-muted text-muted-foreground";
  return "bg-muted text-muted-foreground";
};

const LeaderboardRow = ({ entry }: { entry: LeaderboardEntry }) => (
  <div className="flex items-center gap-4 rounded-lg border border-border/50 bg-card p-3 transition-colors hover:bg-muted/50">
    <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${rankStyle(entry.rank)}`}>
      {entry.rank}
    </span>
    <img src={entry.avatar} alt={entry.name} className="h-10 w-10 rounded-full border-2 border-border" />
    <div className="flex-1 min-w-0">
      <p className="truncate font-medium text-card-foreground">{entry.name}</p>
      <p className="text-xs text-muted-foreground">{entry.quizzesCompleted} quizzes</p>
    </div>
    <div className="flex items-center gap-2">
      <span className="text-lg font-bold text-foreground">{entry.score}</span>
      {trendIcon[entry.trend]}
    </div>
  </div>
);

export default LeaderboardRow;
