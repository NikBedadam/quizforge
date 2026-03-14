-- Allow authenticated users to insert quizzes
CREATE POLICY "Authenticated users can insert quizzes"
ON public.quizzes
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Allow authenticated users to update quizzes
CREATE POLICY "Authenticated users can update quizzes"
ON public.quizzes
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to insert questions
CREATE POLICY "Authenticated users can insert questions"
ON public.questions
FOR INSERT
TO authenticated
WITH CHECK (true);

-- Allow authenticated users to update questions
CREATE POLICY "Authenticated users can update questions"
ON public.questions
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Allow authenticated users to delete questions
CREATE POLICY "Authenticated users can delete questions"
ON public.questions
FOR DELETE
TO authenticated
USING (true);