-- Keep the provider cache available only to the trusted Edge Function service role.
-- Browser roles must never read or write cached provider payloads.
ALTER TABLE public.job_feed_cache ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.job_feed_cache FROM anon, authenticated;
GRANT ALL ON TABLE public.job_feed_cache TO service_role;
DROP POLICY IF EXISTS "No browser access to job feed cache" ON public.job_feed_cache;
CREATE POLICY "No browser access to job feed cache"
ON public.job_feed_cache
FOR ALL
TO anon, authenticated
USING (false)
WITH CHECK (false);
