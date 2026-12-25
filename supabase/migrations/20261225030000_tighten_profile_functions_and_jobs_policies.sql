-- Reduce avoidable SECURITY DEFINER exposure and remove overlapping jobs SELECT policies.
-- These functions only update the authenticated user's own profile row; the existing
-- profiles UPDATE RLS policy enforces ownership, so SECURITY INVOKER is sufficient.

CREATE OR REPLACE FUNCTION public.update_company_profile(
  p_company_name text,
  p_company_logo_url text,
  p_company_description text,
  p_company_website text,
  p_company_phone text,
  p_company_email text,
  p_company_city text,
  p_company_country text
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path TO ''
AS $function$
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  update public.profiles set
    company_name = p_company_name,
    company_logo_url = p_company_logo_url,
    company_description = p_company_description,
    company_website = p_company_website,
    company_phone = p_company_phone,
    company_email = p_company_email,
    company_city = p_company_city,
    company_country = p_company_country,
    updated_at = now()
  where id = auth.uid() and role = 'employer';
  return found;
end;
$function$;

CREATE OR REPLACE FUNCTION public.update_own_cv_path(p_cv_path text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY INVOKER
SET search_path TO ''
AS $function$
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if p_cv_path is not null and p_cv_path not like auth.uid()::text || '/%' then
    raise exception 'Invalid CV path';
  end if;
  update public.profiles
  set cv_path = p_cv_path, updated_at = now()
  where id = auth.uid();
  return found;
end;
$function$;

-- Keep one public SELECT policy for active jobs and allow owners/admins to see
-- their inactive jobs through that same policy. Split write actions out of the
-- previous ALL policy to avoid two permissive SELECT policies being OR-ed.
DROP POLICY IF EXISTS "employers manage own jobs" ON public.jobs;

CREATE POLICY "employers insert own jobs"
ON public.jobs
FOR INSERT
TO authenticated
WITH CHECK (
  (employer_id = (SELECT auth.uid())
   AND EXISTS (
     SELECT 1 FROM public.profiles p
     WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
   ))
  OR (SELECT private.is_admin())
);

CREATE POLICY "employers update own jobs"
ON public.jobs
FOR UPDATE
TO authenticated
USING (
  employer_id = (SELECT auth.uid())
  OR (SELECT private.is_admin())
)
WITH CHECK (
  (employer_id = (SELECT auth.uid())
   AND EXISTS (
     SELECT 1 FROM public.profiles p
     WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
   ))
  OR (SELECT private.is_admin())
);

CREATE POLICY "employers delete own jobs"
ON public.jobs
FOR DELETE
TO authenticated
USING (
  employer_id = (SELECT auth.uid())
  OR (SELECT private.is_admin())
);
