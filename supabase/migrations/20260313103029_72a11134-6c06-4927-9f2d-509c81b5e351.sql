
-- Add best_streak column to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS best_streak integer NOT NULL DEFAULT 0;

-- Add last_quiz_date to profiles to track consecutive days
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS last_quiz_date date;

-- Create function to update streak on quiz completion
CREATE OR REPLACE FUNCTION public.update_streak_on_attempt()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  _last_date date;
  _current_streak integer;
  _best_streak integer;
  _today date := CURRENT_DATE;
BEGIN
  SELECT last_quiz_date, streak, best_streak
  INTO _last_date, _current_streak, _best_streak
  FROM public.profiles
  WHERE id = NEW.user_id;

  IF _last_date = _today THEN
    -- Already took a quiz today, no streak change
    NULL;
  ELSIF _last_date = _today - 1 THEN
    -- Consecutive day, increment streak
    _current_streak := _current_streak + 1;
    IF _current_streak > _best_streak THEN
      _best_streak := _current_streak;
    END IF;
    UPDATE public.profiles
    SET streak = _current_streak, best_streak = _best_streak, last_quiz_date = _today
    WHERE id = NEW.user_id;
  ELSE
    -- Streak broken or first quiz, reset to 1
    UPDATE public.profiles
    SET streak = 1, best_streak = GREATEST(_best_streak, 1), last_quiz_date = _today
    WHERE id = NEW.user_id;
  END IF;

  RETURN NEW;
END;
$$;

-- Create trigger on quiz_attempts
CREATE TRIGGER on_quiz_attempt_update_streak
AFTER INSERT ON public.quiz_attempts
FOR EACH ROW
EXECUTE FUNCTION public.update_streak_on_attempt();

-- Allow anon users to read quizzes
CREATE POLICY "Anon can read quizzes" ON public.quizzes FOR SELECT TO anon USING (true);

-- Allow anon users to read questions
CREATE POLICY "Anon can read questions" ON public.questions FOR SELECT TO anon USING (true);

-- Allow anon users to read quiz_attempts for stats
CREATE POLICY "Anon can read attempts" ON public.quiz_attempts FOR SELECT TO anon USING (true);

-- Allow anon users to read profiles for display names
CREATE POLICY "Anon can read profiles" ON public.profiles FOR SELECT TO anon USING (true);

-- Allow anon to read quiz_stats view (no RLS needed for views, but ensure leaderboard too)
