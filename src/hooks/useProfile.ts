import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export const useProfile = (userId: string | undefined) =>
  useQuery({
    queryKey: ["profile", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId!)
        .single();
      if (error) throw error;
      return data as {
        id: string;
        display_name: string | null;
        username: string | null;
        avatar_url: string | null;
        streak: number;
        best_streak: number;
        last_quiz_date: string | null;
        created_at: string;
        updated_at: string;
      };
    },
  });
