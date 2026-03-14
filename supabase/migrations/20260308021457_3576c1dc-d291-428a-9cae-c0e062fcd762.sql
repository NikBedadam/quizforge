
-- Fix: Convert leaderboard view to use security_invoker
DROP VIEW IF EXISTS public.leaderboard;
CREATE VIEW public.leaderboard WITH (security_invoker = true) AS
SELECT
  p.id AS user_id,
  COALESCE(p.display_name, 'Anonymous') AS display_name,
  p.avatar_url,
  COUNT(a.id)::INTEGER AS total_quizzes,
  COALESCE(ROUND(AVG(a.score))::INTEGER, 0) AS avg_score,
  COALESCE(SUM(a.score)::INTEGER, 0) AS total_score,
  p.streak
FROM public.profiles p
LEFT JOIN public.quiz_attempts a ON a.user_id = p.id
GROUP BY p.id, p.display_name, p.avatar_url, p.streak
ORDER BY total_score DESC;
