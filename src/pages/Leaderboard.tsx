import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useLeaderboard } from "@/hooks/useQuizzes";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, User } from "lucide-react";

const Leaderboard = () => {
  const { data: entries, isLoading } = useLeaderboard();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-foreground">Leaderboard</h1>
        <p className="mt-1 text-muted-foreground">See how you stack up against other developers.</p>

        {isLoading ? (
          <div className="mt-6 space-y-2">{[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
        ) : entries?.length === 0 ? (
          <p className="mt-8 text-center text-muted-foreground">No entries yet. Be the first to take a quiz!</p>
        ) : (
          <div className="mt-6 space-y-2">
            {entries?.map((e, idx) => (
              <div key={e.user_id} className="flex items-center gap-4 rounded-lg border border-border/50 bg-card p-3 transition-colors hover:bg-muted/50">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                  idx === 0 ? "[background:var(--gradient-warm)] text-accent-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {idx + 1}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <User className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate font-medium text-card-foreground">{e.display_name}</p>
                  <p className="text-xs text-muted-foreground">{e.total_quizzes} quizzes · {e.avg_score}% avg</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-foreground">{e.total_score}</span>
                  <TrendingUp className="h-4 w-4 text-emerald-500" />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Leaderboard;
