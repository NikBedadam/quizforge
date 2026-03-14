import Navbar from "@/components/Navbar";
import StatsCard from "@/components/StatsCard";
import QuizCard from "@/components/QuizCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Target, Flame, Trophy, ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { useQuizzes, useUserAttempts, useBookmarks } from "@/hooks/useQuizzes";
import { useAuth } from "@/contexts/AuthContext";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMemo } from "react";
import { useProfile } from "@/hooks/useProfile";
import StreakReminder from "@/components/StreakReminder";

const Dashboard = () => {
  const { user } = useAuth();
  const { data: quizzes, isLoading: quizzesLoading } = useQuizzes();
  const { data: attempts, isLoading: attemptsLoading } = useUserAttempts(user?.id);
  const { data: bookmarks } = useBookmarks(user?.id);
  const { data: profile } = useProfile(user?.id);

  const totalQuizzes = attempts?.length ?? 0;
  const avgScore = totalQuizzes > 0 ? Math.round((attempts?.reduce((s, a) => s + (a.score ?? 0), 0) ?? 0) / totalQuizzes) : 0;

  const recentAttempts = attempts?.slice(0, 3) ?? [];

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const weeklyProgress = days.map(day => ({ day, score: 0, quizzes: 0 }));
  attempts?.slice(0, 20).forEach(a => {
    const d = new Date(a.completed_at).getDay();
    const idx = d === 0 ? 6 : d - 1;
    weeklyProgress[idx].score += a.score ?? 0;
    weeklyProgress[idx].quizzes += 1;
  });

  const myCreatedQuizzes = useMemo(() => quizzes?.filter(q => q.created_by === user?.id) ?? [], [quizzes, user?.id]);
  const mySavedQuizzes = useMemo(() => quizzes?.filter(q => bookmarks?.has(q.id)) ?? [], [quizzes, bookmarks]);

  const displayName = user?.user_metadata?.display_name || user?.email?.split("@")[0] || "Developer";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {displayName}! 👋</h1>
          <p className="mt-1 text-muted-foreground">Here's your progress overview.</p>
        </div>

        <StreakReminder streak={profile?.streak ?? 0} lastQuizDate={profile?.last_quiz_date ?? null} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard title="Quizzes Completed" value={totalQuizzes} subtitle={totalQuizzes > 0 ? "Keep going!" : "Take your first quiz"} icon={Brain} gradient />
          <StatsCard title="Avg Score" value={`${avgScore}%`} subtitle="Across all attempts" icon={Target} />
          <StatsCard title="Questions Answered" value={attempts?.reduce((s, a) => s + (a.total_questions ?? 0), 0) ?? 0} subtitle="Total" icon={Flame} />
          <StatsCard title="Current Streak" value={`${profile?.streak ?? 0}🔥`} subtitle={`Best: ${profile?.best_streak ?? 0} days`} icon={Zap} />
        </div>

        <div className="mt-8 rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <h2 className="mb-4 text-lg font-semibold text-card-foreground">Weekly Progress</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklyProgress}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", color: "hsl(var(--card-foreground))" }} />
              <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* My Quizzes Section */}
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-foreground">My Quizzes</h2>
          <Tabs defaultValue="created" className="w-full">
            <TabsList>
              <TabsTrigger value="created">Created ({myCreatedQuizzes.length})</TabsTrigger>
              <TabsTrigger value="saved">Saved ({mySavedQuizzes.length})</TabsTrigger>
            </TabsList>
            <TabsContent value="created" className="mt-4">
              {quizzesLoading ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}</div>
              ) : myCreatedQuizzes.length === 0 ? (
                <div className="rounded-lg border border-border/50 bg-muted/30 p-8 text-center">
                  <p className="text-muted-foreground">You haven't created any quizzes yet.</p>
                  <Link to="/create-quiz"><Button variant="gradient" size="sm" className="mt-3">Create Your First Quiz</Button></Link>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {myCreatedQuizzes.map(q => <QuizCard key={q.id} quiz={q} />)}
                </div>
              )}
            </TabsContent>
            <TabsContent value="saved" className="mt-4">
              {quizzesLoading ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}</div>
              ) : mySavedQuizzes.length === 0 ? (
                <div className="rounded-lg border border-border/50 bg-muted/30 p-8 text-center">
                  <p className="text-muted-foreground">No saved quizzes yet. Bookmark quizzes to find them here!</p>
                  <Link to="/quizzes"><Button variant="outline" size="sm" className="mt-3">Browse Quizzes</Button></Link>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {mySavedQuizzes.map(q => <QuizCard key={q.id} quiz={q} isBookmarked />)}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">Recent Attempts</h2>
            <Link to="/profile"><Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-3 w-3" /></Button></Link>
          </div>
          {attemptsLoading ? (
            <div className="mt-4 space-y-3">{[1, 2, 3].map(i => <Skeleton key={i} className="h-16 rounded-lg" />)}</div>
          ) : recentAttempts.length === 0 ? (
            <p className="mt-4 text-muted-foreground">No attempts yet. Take a quiz to get started!</p>
          ) : (
            <div className="mt-4 space-y-3">
              {recentAttempts.map((a: any) => (
                <div key={a.id} className="flex items-center justify-between rounded-lg border border-border/50 bg-card p-4">
                  <div>
                    <p className="font-medium text-card-foreground">{a.quizzes?.title ?? "Quiz"}</p>
                    <p className="text-xs text-muted-foreground">{new Date(a.completed_at).toLocaleDateString()}</p>
                  </div>
                  <Badge className={a.score >= 80 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" : a.score >= 60 ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}>
                    {a.score}%
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-foreground">Recommended for You</h2>
          {quizzesLoading ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[1, 2, 3].map(i => <Skeleton key={i} className="h-48 rounded-xl" />)}</div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {quizzes?.slice(0, 3).map(q => <QuizCard key={q.id} quiz={q} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
