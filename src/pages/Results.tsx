import { useSearchParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { Trophy, RotateCcw, Home, Target, Clock } from "lucide-react";

const Results = () => {
  const [params] = useSearchParams();
  const score = Number(params.get("score") || 0);
  const total = Number(params.get("total") || 0);
  const correct = Number(params.get("correct") || 0);
  const topic = params.get("topic") || "General";
  const quizTitle = params.get("quizTitle") || "Quiz";

  const getGrade = () => {
    if (score >= 90) return { label: "Excellent!", emoji: "🏆", color: "text-emerald-500" };
    if (score >= 70) return { label: "Great job!", emoji: "🌟", color: "text-primary" };
    if (score >= 50) return { label: "Good effort!", emoji: "💪", color: "text-amber-500" };
    return { label: "Keep practicing!", emoji: "📚", color: "text-destructive" };
  };

  const grade = getGrade();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-border/50 bg-card p-8 text-center" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="text-6xl">{grade.emoji}</div>
          <h1 className={`mt-4 text-3xl font-bold ${grade.color}`}>{grade.label}</h1>
          <p className="mt-2 text-muted-foreground">{quizTitle}</p>

          {/* Score circle */}
          <div className="mx-auto mt-8 flex h-40 w-40 items-center justify-center rounded-full border-4 border-primary/20">
            <div>
              <span className="text-5xl font-extrabold text-foreground">{score}</span>
              <span className="text-xl text-muted-foreground">%</span>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-lg bg-muted/50 p-4">
              <Target className="mx-auto h-5 w-5 text-primary" />
              <p className="mt-1 text-2xl font-bold text-foreground">{correct}/{total}</p>
              <p className="text-xs text-muted-foreground">Correct</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <Trophy className="mx-auto h-5 w-5 text-accent" />
              <p className="mt-1 text-2xl font-bold text-foreground">{topic}</p>
              <p className="text-xs text-muted-foreground">Topic</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-4">
              <Clock className="mx-auto h-5 w-5 text-secondary" />
              <p className="mt-1 text-2xl font-bold text-foreground">Avg</p>
              <p className="text-xs text-muted-foreground">vs. 72%</p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/quizzes">
              <Button variant="gradient" className="w-full gap-2 sm:w-auto">
                <RotateCcw className="h-4 w-4" /> Try Another Quiz
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" className="w-full gap-2 sm:w-auto">
                <Home className="h-4 w-4" /> Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Results;
