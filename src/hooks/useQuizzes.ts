import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface DbQuiz {
  id: string;
  title: string;
  description: string | null;
  topic: string;
  difficulty: string;
  time_limit: number;
  question_count: number;
  created_by: string | null;
  creator_name: string | null;
  created_at: string;
  times_taken: number;
  avg_score_pct: number | null;
  tags: string[];
}

export interface DbQuestion {
  id: string;
  quiz_id: string;
  text: string;
  options: string[];
  correct_answer: number;
  explanation: string | null;
  difficulty: string;
  company_tags: string[];
  sort_order: number;
}

export const useQuizzes = () =>
  useQuery({
    queryKey: ["quizzes"],
    queryFn: async () => {
      const [quizzesRes, statsRes] = await Promise.all([
        supabase.from("quizzes").select("*, profiles:created_by(display_name)").order("created_at"),
        supabase.from("quiz_stats" as any).select("*"),
      ]);
      if (quizzesRes.error) throw quizzesRes.error;
      const statsMap = new Map((statsRes.data as any[] ?? []).map((s: any) => [s.quiz_id, s]));
      return (quizzesRes.data as any[]).map((q) => {
        const stats = statsMap.get(q.id);
        return {
          ...q,
          creator_name: q.profiles?.display_name ?? null,
          profiles: undefined,
          times_taken: stats?.times_taken ?? 0,
          avg_score_pct: stats?.avg_score_pct ?? null,
          tags: q.tags ?? [],
        };
      }) as DbQuiz[];
    },
  });

export const useQuiz = (quizId: string | undefined) =>
  useQuery({
    queryKey: ["quiz", quizId],
    enabled: !!quizId,
    queryFn: async () => {
      const [quizRes, questionsRes] = await Promise.all([
        supabase.from("quizzes").select("*, profiles:created_by(display_name)").eq("id", quizId!).single(),
        supabase.from("questions").select("*").eq("quiz_id", quizId!).order("sort_order"),
      ]);
      if (quizRes.error) throw quizRes.error;
      if (questionsRes.error) throw questionsRes.error;
      const q = quizRes.data as any;
      return {
        quiz: { ...q, creator_name: q.profiles?.display_name ?? null, profiles: undefined, tags: q.tags ?? [] } as DbQuiz,
        questions: questionsRes.data as DbQuestion[],
      };
    },
  });

export const useLeaderboard = () =>
  useQuery({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("leaderboard")
        .select("*")
        .limit(50);
      if (error) throw error;
      return data as {
        user_id: string;
        display_name: string;
        avatar_url: string | null;
        total_quizzes: number;
        avg_score: number;
        total_score: number;
        streak: number;
      }[];
    },
  });

export const useUserAttempts = (userId: string | undefined) =>
  useQuery({
    queryKey: ["attempts", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("quiz_attempts")
        .select("*, quizzes(title, topic)")
        .eq("user_id", userId!)
        .order("completed_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

export const useBookmarks = (userId: string | undefined) =>
  useQuery({
    queryKey: ["bookmarks", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookmarks")
        .select("quiz_id")
        .eq("user_id", userId!);
      if (error) throw error;
      return new Set(data.map((b: any) => b.quiz_id as string));
    },
  });

export const useToggleBookmark = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ quizId, isBookmarked }: { quizId: string; isBookmarked: boolean }) => {
      const userId = (await supabase.auth.getUser()).data.user?.id;
      if (!userId) throw new Error("Not authenticated");
      if (isBookmarked) {
        const { error } = await supabase.from("bookmarks").delete().eq("user_id", userId).eq("quiz_id", quizId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("bookmarks").insert({ user_id: userId, quiz_id: quizId });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bookmarks"] });
    },
  });
};
