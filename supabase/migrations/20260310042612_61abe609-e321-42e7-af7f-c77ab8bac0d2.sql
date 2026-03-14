
CREATE OR REPLACE VIEW public.quiz_stats AS
SELECT
  quiz_id,
  COUNT(*)::integer AS times_taken,
  ROUND(AVG(score * 100.0 / NULLIF(total_questions, 0)))::integer AS avg_score_pct
FROM public.quiz_attempts
GROUP BY quiz_id;
