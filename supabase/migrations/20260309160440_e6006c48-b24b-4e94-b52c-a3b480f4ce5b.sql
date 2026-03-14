
-- Add created_by column to quizzes
ALTER TABLE public.quizzes ADD COLUMN created_by uuid REFERENCES auth.users(id);

-- Backfill existing quizzes with null (they won't be editable by anyone specific)

-- Drop old permissive update/delete policies
DROP POLICY IF EXISTS "Authenticated users can update quizzes" ON public.quizzes;
DROP POLICY IF EXISTS "Authenticated users can delete quizzes" ON public.quizzes;

-- New policies: only creator can update/delete
CREATE POLICY "Creator can update own quizzes" ON public.quizzes
  FOR UPDATE TO authenticated
  USING (auth.uid() = created_by)
  WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Creator can delete own quizzes" ON public.quizzes
  FOR DELETE TO authenticated
  USING (auth.uid() = created_by);

-- Update insert policy to ensure created_by is set
DROP POLICY IF EXISTS "Authenticated users can insert quizzes" ON public.quizzes;
CREATE POLICY "Authenticated users can insert quizzes" ON public.quizzes
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- Same for questions: only quiz creator can update/delete
DROP POLICY IF EXISTS "Authenticated users can update questions" ON public.questions;
DROP POLICY IF EXISTS "Authenticated users can delete questions" ON public.questions;

CREATE POLICY "Quiz creator can update questions" ON public.questions
  FOR UPDATE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.quizzes WHERE id = quiz_id AND created_by = auth.uid()))
  WITH CHECK (EXISTS (SELECT 1 FROM public.quizzes WHERE id = quiz_id AND created_by = auth.uid()));

CREATE POLICY "Quiz creator can delete questions" ON public.questions
  FOR DELETE TO authenticated
  USING (EXISTS (SELECT 1 FROM public.quizzes WHERE id = quiz_id AND created_by = auth.uid()));

-- Update questions insert to check quiz ownership
DROP POLICY IF EXISTS "Authenticated users can insert questions" ON public.questions;
CREATE POLICY "Quiz creator can insert questions" ON public.questions
  FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM public.quizzes WHERE id = quiz_id AND created_by = auth.uid()));
