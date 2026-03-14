import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useQuiz } from "@/hooks/useQuizzes";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useState, useEffect, useCallback } from "react";
import { Flag, ChevronLeft, ChevronRight, Send, Eye, EyeOff } from "lucide-react";
import CircularTimer from "@/components/CircularTimer";
import { Skeleton } from "@/components/ui/skeleton";

const QuizTaking = () => {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data, isLoading } = useQuiz(quizId);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [started, setStarted] = useState(false);

  const quiz = data?.quiz;
  const questions = data?.questions ?? [];

  useEffect(() => {
    if (quiz && !started) {
      setTimeLeft(quiz.time_limit);
      setStarted(true);
    }
  }, [quiz, started]);

  useEffect(() => {
    if (submitted || !started) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(interval); handleSubmit(); return 0; }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [submitted, started]);

  const handleSubmit = useCallback(async () => {
    if (!quiz || !user || submitted) return;
    setSubmitted(true);
    const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.correct_answer ? 1 : 0), 0);
    const pct = Math.round((score / questions.length) * 100);
    const timeSpent = quiz.time_limit - timeLeft;

    await supabase.from("quiz_attempts").insert({
      user_id: user.id,
      quiz_id: quiz.id,
      score: pct,
      total_questions: questions.length,
      time_spent: timeSpent,
      answers: Object.entries(answers).map(([idx, ans]) => ({
        question_idx: Number(idx),
        selected: ans,
        correct: questions[Number(idx)]?.correct_answer,
      })),
    } as any);

    navigate(`/results?score=${pct}&total=${questions.length}&correct=${score}&topic=${quiz.topic}&quizTitle=${encodeURIComponent(quiz.title)}`);
  }, [quiz, questions, answers, navigate, user, timeLeft, submitted]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Skeleton className="h-96 w-full max-w-3xl rounded-xl" />
      </div>
    );
  }

  if (!quiz || questions.length === 0) {
    return <div className="flex min-h-screen items-center justify-center bg-background text-foreground">Quiz not found.</div>;
  }

  const question = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;
  const options = question.options as string[];

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 border-b border-border/50 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-4">
          <h2 className="truncate font-semibold text-foreground">{quiz.title}</h2>
          <div className="flex items-center gap-4">
            <CircularTimer timeLeft={timeLeft} totalTime={quiz.time_limit} />
            <Badge variant="outline" className="text-foreground">{currentIdx + 1}/{questions.length}</Badge>
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {questions.map((_, i) => (
            <button key={i} onClick={() => { setCurrentIdx(i); setShowExplanation(false); }}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-all
                ${i === currentIdx ? "[background:var(--gradient-primary)] text-primary-foreground" : answers[i] !== undefined ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}
                ${flagged.has(i) ? "ring-2 ring-accent" : ""}`}>
              {i + 1}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-border/50 bg-card p-6" style={{ boxShadow: "var(--shadow-card)" }}>
          <div className="mb-4 flex items-center justify-between">
            <Badge className="bg-muted text-muted-foreground">{question.difficulty}</Badge>
            <Button variant="ghost" size="sm" className="gap-1" onClick={() => setFlagged(prev => { const n = new Set(prev); n.has(currentIdx) ? n.delete(currentIdx) : n.add(currentIdx); return n; })}>
              <Flag className={`h-4 w-4 ${flagged.has(currentIdx) ? "text-accent fill-accent" : "text-muted-foreground"}`} />
              {flagged.has(currentIdx) ? "Flagged" : "Flag"}
            </Button>
          </div>
          <h3 className="text-lg font-semibold text-card-foreground">{question.text}</h3>

          <div className="mt-6 space-y-3">
            {options.map((opt, i) => (
              <button key={i} onClick={() => setAnswers(prev => ({ ...prev, [currentIdx]: i }))}
                className={`w-full rounded-lg border p-4 text-left text-sm transition-all
                  ${answers[currentIdx] === i
                    ? "border-primary bg-primary/10 text-foreground font-medium"
                    : "border-border/50 bg-background text-foreground hover:border-primary/50 hover:bg-muted/50"}`}>
                <span className="mr-3 inline-flex h-6 w-6 items-center justify-center rounded-full border border-border text-xs font-medium">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>

          <div className="mt-4">
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" onClick={() => setShowExplanation(!showExplanation)}>
              {showExplanation ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showExplanation ? "Hide" : "Show"} Explanation
            </Button>
            {showExplanation && (
              <div className="mt-2 rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
                <strong className="text-foreground">Answer: {String.fromCharCode(65 + question.correct_answer)}</strong> — {question.explanation}
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Button variant="outline" disabled={currentIdx === 0} onClick={() => { setCurrentIdx(currentIdx - 1); setShowExplanation(false); }} className="gap-1">
            <ChevronLeft className="h-4 w-4" /> Previous
          </Button>
          {currentIdx === questions.length - 1 ? (
            <Button variant="gradient" onClick={handleSubmit} className="gap-1">
              <Send className="h-4 w-4" /> Submit Quiz
            </Button>
          ) : (
            <Button variant="gradient" onClick={() => { setCurrentIdx(currentIdx + 1); setShowExplanation(false); }} className="gap-1">
              Next <ChevronRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </main>
    </div>
  );
};

export default QuizTaking;
