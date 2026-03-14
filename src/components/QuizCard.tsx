import { Link, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, Pencil, Trash2, Users, BarChart3, Bookmark } from "lucide-react";
import ShareQuiz from "@/components/ShareQuiz";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/contexts/AuthContext";
import { useToggleBookmark } from "@/hooks/useQuizzes";
import type { DbQuiz } from "@/hooks/useQuizzes";

const difficultyColors: Record<string, string> = {
  Easy: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const QuizCard = ({ quiz, isBookmarked = false }: { quiz: DbQuiz; isBookmarked?: boolean }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const isOwner = user?.id === quiz.created_by;
  const toggleBookmark = useToggleBookmark();

  const handleDelete = async () => {
    const { error: qErr } = await supabase.from("questions").delete().eq("quiz_id", quiz.id);
    if (qErr) { toast({ title: "Error", description: qErr.message, variant: "destructive" }); return; }
    const { error } = await supabase.from("quizzes").delete().eq("id", quiz.id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    toast({ title: "Quiz deleted" });
    queryClient.invalidateQueries({ queryKey: ["quizzes"] });
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark.mutate({ quizId: quiz.id, isBookmarked });
  };

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ boxShadow: "var(--shadow-card)" }}>
      <div className="absolute inset-x-0 top-0 h-1 [background:var(--gradient-primary)] opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="flex items-start justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge className={difficultyColors[quiz.difficulty]}>{quiz.difficulty}</Badge>
          {quiz.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-[10px]">{tag}</Badge>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <ShareQuiz quizId={quiz.id} quizTitle={quiz.title} />
          <button onClick={handleBookmark} className="p-1 transition-colors hover:text-primary">
            <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-primary text-primary" : "text-muted-foreground"}`} />
          </button>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" /> {Math.round(quiz.time_limit / 60)} min
          </span>
        </div>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-card-foreground">{quiz.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{quiz.description}</p>
      {quiz.creator_name && (
        <p className="mt-1 text-xs text-muted-foreground">by {quiz.creator_name}</p>
      )}
      <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" /> {quiz.times_taken} taken
        </span>
        {quiz.avg_score_pct != null && (
          <span className="flex items-center gap-1">
            <BarChart3 className="h-3 w-3" /> {quiz.avg_score_pct}% avg
          </span>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{quiz.question_count} questions</span>
        <div className="flex items-center gap-1">
          {isOwner && (
            <>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/edit-quiz/${quiz.id}`)}>
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete quiz?</AlertDialogTitle>
                    <AlertDialogDescription>This will permanently delete "{quiz.title}" and all its questions.</AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </>
          )}
          <Link to={`/quiz/${quiz.id}/preview`}>
            <Button variant="gradient" size="sm" className="gap-1">
              View <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default QuizCard;