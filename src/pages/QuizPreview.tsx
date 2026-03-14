import { useParams, useNavigate } from "react-router-dom";
import { useQuiz } from "@/hooks/useQuizzes";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, BarChart3, Users, ArrowLeft, Play, Trophy, Bookmark, LogIn } from "lucide-react";
import { useBookmarks, useToggleBookmark } from "@/hooks/useQuizzes";
import ShareQuiz from "@/components/ShareQuiz";
import { useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";

const difficultyColors: Record<string, string> = {
  Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const QuizPreview = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading } = useQuiz(quizId);
  const { data: bookmarks } = useBookmarks(user?.id);
  const toggleBookmark = useToggleBookmark();
  const isBookmarked = bookmarks?.has(quizId ?? "") ?? false;

  const { data: recentAttempts } = useQuery({
    queryKey: ["quiz-recent-attempts", quizId],
    enabled: !!quizId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_attempts")
        .select("score, total_questions, time_spent, completed_at, user_id, profiles:user_id(display_name)")
        .eq("quiz_id", quizId!)
        .order("completed_at", { ascending: false })
        .limit(10);
      if (error) throw error;
      return data as any[];
    },
  });

  const { data: myAttempts } = useQuery({
    queryKey: ["quiz-my-attempts", quizId, user?.id],
    enabled: !!quizId && !!user?.id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_attempts")
        .select("score, total_questions, time_spent, completed_at")
        .eq("quiz_id", quizId!)
        .eq("user_id", user!.id)
        .order("completed_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const quiz = data?.quiz;
  const questions = data?.questions ?? [];

  const stats = useMemo(() => {
    if (!recentAttempts?.length) return null;
    const total = recentAttempts.length;
    const avgScore = Math.round(recentAttempts.reduce((s, a) => s + (a.score * 100 / a.total_questions), 0) / total);
    const avgTime = Math.round(recentAttempts.reduce((s, a) => s + a.time_spent, 0) / total);
    return { total, avgScore, avgTime };
  }, [recentAttempts]);

  const myBest = useMemo(() => {
    if (!myAttempts?.length) return null;
    return myAttempts.reduce((best, a) => (a.score > best.score ? a : best), myAttempts[0]);
  }, [myAttempts]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Skeleton className="h-8 w-64" />
          <Skeleton className="mt-4 h-48 rounded-xl" />
        </main>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="text-muted-foreground">Quiz not found.</p>
          <Button variant="outline" className="mt-4" onClick={() => navigate("/quizzes")}>Back to Quizzes</Button>
        </main>
      </div>
    );
  }

  const topicDifficulties = questions.reduce((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <Button variant="ghost" size="sm" className="mb-4 gap-1 text-muted-foreground" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>

        <div className="rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={difficultyColors[quiz.difficulty]}>{quiz.difficulty}</Badge>
            <Badge variant="outline">{quiz.topic}</Badge>
            {quiz.tags?.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px]">{tag}</Badge>
            ))}
            <div className="ml-auto flex items-center gap-1">
              <ShareQuiz quizId={quizId!} quizTitle={quiz.title} variant="button" />
              {user && (
                <button
                  onClick={() => toggleBookmark.mutate({ quizId: quizId!, isBookmarked })}
                  className="p-1 transition-colors hover:text-primary"
                >
                  <Bookmark className={`h-5 w-5 ${isBookmarked ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                </button>
              )}
            </div>
          </div>

          <h1 className="mt-3 text-2xl font-bold text-card-foreground">{quiz.title}</h1>
          {quiz.description && <p className="mt-2 text-muted-foreground">{quiz.description}</p>}
          {quiz.creator_name && <p className="mt-1 text-sm text-muted-foreground">Created by {quiz.creator_name}</p>}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-border/50 bg-muted/30 p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{quiz.question_count}</p>
              <p className="text-xs text-muted-foreground">Questions</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/30 p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{Math.round(quiz.time_limit / 60)}</p>
              <p className="text-xs text-muted-foreground">Minutes</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/30 p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{stats?.total ?? 0}</p>
              <p className="text-xs text-muted-foreground">Times Taken</p>
            </div>
            <div className="rounded-lg border border-border/50 bg-muted/30 p-3 text-center">
              <p className="text-2xl font-bold text-foreground">{stats?.avgScore ?? "—"}%</p>
              <p className="text-xs text-muted-foreground">Avg Score</p>
            </div>
          </div>

          {Object.keys(topicDifficulties).length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium text-muted-foreground">Question breakdown</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {Object.entries(topicDifficulties).map(([d, count]) => (
                  <span key={d} className="text-xs text-muted-foreground">
                    <Badge className={`${difficultyColors[d]} mr-1`}>{d}</Badge>
                    {count}
                  </span>
                ))}
              </div>
            </div>
          )}

          {myBest && (
            <div className="mt-5 rounded-lg border border-primary/20 bg-primary/5 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Trophy className="h-4 w-4 text-primary" /> Your Best Attempt
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span>{Math.round(myBest.score * 100 / myBest.total_questions)}% score</span>
                <span>{myBest.score}/{myBest.total_questions} correct</span>
                <span>{Math.floor(myBest.time_spent / 60)}m {myBest.time_spent % 60}s</span>
              </div>
            </div>
          )}

          {user ? (
            <Button className="mt-6 w-full gap-2" variant="gradient" size="lg" onClick={() => navigate(`/quiz/${quizId}`)}>
              <Play className="h-4 w-4" /> {myAttempts?.length ? "Retake Quiz" : "Start Quiz"}
            </Button>
          ) : (
            <div className="mt-6 space-y-3">
              <Button className="w-full gap-2" variant="gradient" size="lg" onClick={() => navigate(`/auth?redirect=/quiz/${quizId}`)}>
                <LogIn className="h-4 w-4" /> Sign in to Take Quiz
              </Button>
              <p className="text-center text-xs text-muted-foreground">Create a free account to take quizzes and track your progress.</p>
            </div>
          )}
        </div>

        {recentAttempts && recentAttempts.length > 0 && (
          <div className="mt-6 rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
            <h2 className="text-lg font-semibold text-card-foreground">Recent Scores</h2>
            <div className="mt-3 space-y-2">
              {recentAttempts.slice(0, 8).map((a, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg bg-muted/30 px-3 py-2 text-sm">
                  <span className="font-medium text-foreground">{(a as any).profiles?.display_name ?? "Anonymous"}</span>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <span className="font-semibold text-foreground">{Math.round(a.score * 100 / a.total_questions)}%</span>
                    <span>{Math.floor(a.time_spent / 60)}m {a.time_spent % 60}s</span>
                    <span className="hidden sm:inline">{new Date(a.completed_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default QuizPreview;
