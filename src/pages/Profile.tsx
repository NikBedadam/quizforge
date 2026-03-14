import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useUserAttempts } from "@/hooks/useQuizzes";
import { User, Award, Target } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import TopicRadarChart from "@/components/TopicRadarChart";
import StreakCalendar from "@/components/StreakCalendar";
import { useProfile } from "@/hooks/useProfile";
import { Flame } from "lucide-react";

const Profile = () => {
  const { user } = useAuth();
  const { data: attempts, isLoading } = useUserAttempts(user?.id);
  const { data: profile } = useProfile(user?.id);

  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "Developer";
  const totalQuizzes = attempts?.length ?? 0;
  const avgScore = totalQuizzes > 0 ? Math.round((attempts?.reduce((s, a) => s + (a.score ?? 0), 0) ?? 0) / totalQuizzes) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-20 w-20 items-center justify-center rounded-full [background:var(--gradient-primary)]">
              <User className="h-10 w-10 text-primary-foreground" />
            </div>
            <div className="text-center sm:text-left">
              <h1 className="text-2xl font-bold text-card-foreground">{displayName}</h1>
              <p className="text-muted-foreground">{user?.email}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2 sm:justify-start">
                <Badge className="[background:var(--gradient-primary)] text-primary-foreground">Avg {avgScore}%</Badge>
                <Badge variant="outline" className="text-foreground"><Target className="mr-1 h-3 w-3" /> {totalQuizzes} quizzes</Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Streak Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border/50 bg-card p-5 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
            <Flame className="mx-auto h-6 w-6 text-primary" />
            <p className="mt-2 text-2xl font-bold text-card-foreground">{profile?.streak ?? 0}</p>
            <p className="text-sm text-muted-foreground">Current Streak</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-5 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
            <Award className="mx-auto h-6 w-6 text-primary" />
            <p className="mt-2 text-2xl font-bold text-card-foreground">{profile?.best_streak ?? 0}</p>
            <p className="text-sm text-muted-foreground">Best Streak</p>
          </div>
          <div className="rounded-xl border border-border/50 bg-card p-5 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
            <Target className="mx-auto h-6 w-6 text-primary" />
            <p className="mt-2 text-2xl font-bold text-card-foreground">{totalQuizzes}</p>
            <p className="text-sm text-muted-foreground">Total Quizzes</p>
          </div>
        </div>

        {/* Streak Calendar */}
        <div className="mt-8 rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-card-foreground">Activity Calendar</h2>
          {isLoading ? (
            <Skeleton className="h-32 rounded-lg" />
          ) : (
            <StreakCalendar attempts={attempts} />
          )}
        </div>

        <div className="mt-8 rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-card-foreground">Topic Strengths</h2>
          {isLoading ? (
            <Skeleton className="h-64 rounded-lg" />
          ) : (
            <TopicRadarChart attempts={attempts} />
          )}
        </div>

        <div className="mt-8 rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-card-foreground">All Attempts</h2>
          {isLoading ? (
            <div className="space-y-3">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
          ) : !attempts?.length ? (
            <p className="text-muted-foreground">No attempts yet.</p>
          ) : (
            <div className="space-y-3">
              {attempts.map((a: any) => (
                <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/50 bg-background p-4">
                  <div>
                    <p className="font-medium text-foreground">{a.quizzes?.title ?? "Quiz"}</p>
                    <p className="text-xs text-muted-foreground">{new Date(a.completed_at).toLocaleDateString()} · {Math.round((a.time_spent ?? 0) / 60)} min</p>
                  </div>
                  <Badge className={a.score >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : a.score >= 60 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}>
                    {a.score}%
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Profile;
