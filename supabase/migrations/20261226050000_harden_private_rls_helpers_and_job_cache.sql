-- Harden policy helper functions and make the internal job cache explicitly deny browser roles.
-- SECURITY DEFINER helpers live in the non-exposed private schema and only answer
-- questions scoped to auth.uid(), avoiding recursive RLS evaluation.
CREATE OR REPLACE FUNCTION private.is_employer()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles AS p
    WHERE p.id = (SELECT auth.uid())
      AND p.role = 'employer'
  );
$function$;

CREATE OR REPLACE FUNCTION private.can_read_candidate_profile(target_profile_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.applications AS a
    JOIN public.jobs AS j ON j.id = a.job_id
    WHERE a.user_id = target_profile_id
      AND j.employer_id = (SELECT auth.uid())
  );
$function$;

GRANT USAGE ON SCHEMA private TO authenticated;
REVOKE ALL ON FUNCTION private.is_employer() FROM PUBLIC, anon;
REVOKE ALL ON FUNCTION private.can_read_candidate_profile(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION private.is_employer() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION private.can_read_candidate_profile(uuid) TO authenticated, service_role;

DROP POLICY IF EXISTS "Authenticated can read active or own jobs" ON public.jobs;
CREATE POLICY "Authenticated can read active or own jobs"
ON public.jobs FOR SELECT TO authenticated
USING (is_active = true OR (employer_id = (SELECT auth.uid()) AND private.is_employer()));

DROP POLICY IF EXISTS "Employers can create own jobs" ON public.jobs;
CREATE POLICY "Employers can create own jobs"
ON public.jobs FOR INSERT TO authenticated
WITH CHECK (employer_id = (SELECT auth.uid()) AND private.is_employer());

DROP POLICY IF EXISTS "Employers can delete own jobs" ON public.jobs;
CREATE POLICY "Employers can delete own jobs"
ON public.jobs FOR DELETE TO authenticated
USING (employer_id = (SELECT auth.uid()) AND private.is_employer());

DROP POLICY IF EXISTS "Employers can update own jobs" ON public.jobs;
CREATE POLICY "Employers can update own jobs"
ON public.jobs FOR UPDATE TO authenticated
USING (employer_id = (SELECT auth.uid()) AND private.is_employer())
WITH CHECK (employer_id = (SELECT auth.uid()) AND private.is_employer());

DROP POLICY IF EXISTS "Candidates and relevant employers can read profiles" ON public.profiles;
CREATE POLICY "Candidates and relevant employers can read profiles"
ON public.profiles FOR SELECT TO authenticated
USING (id = (SELECT auth.uid()) OR private.can_read_candidate_profile(id));

DROP FUNCTION IF EXISTS public.is_employer();
DROP FUNCTION IF EXISTS public.can_read_candidate_profile(uuid);

DROP POLICY IF EXISTS "No browser access to job feed cache" ON public.job_feed_cache;
CREATE POLICY "No browser access to job feed cache"
ON public.job_feed_cache FOR ALL TO anon, authenticated
USING (false) WITH CHECK (false);
