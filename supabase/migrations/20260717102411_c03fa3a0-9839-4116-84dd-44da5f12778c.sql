REVOKE INSERT ON public.reviews FROM anon;
DROP POLICY IF EXISTS "Anyone can submit reviews" ON public.reviews;