-- Replace the public projection view with a narrow RLS-protected table.
-- This avoids a SECURITY DEFINER view while keeping public employer cards working.
DROP FUNCTION IF EXISTS public.get_company_public_profile(uuid);
DROP VIEW IF EXISTS public.company_public_profiles;

CREATE TABLE IF NOT EXISTS public.company_public_profiles (
  user_id uuid PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
  company_name text,
  company_logo_url text,
  company_description text,
  company_website text,
  company_phone text,
  company_email text,
  company_city text,
  company_country text,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.company_public_profiles ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON public.company_public_profiles TO anon, authenticated, service_role;

DROP POLICY IF EXISTS "public can read approved company profiles" ON public.company_public_profiles;
CREATE POLICY "public can read approved company profiles"
ON public.company_public_profiles
FOR SELECT
TO anon, authenticated
USING (true);

-- This trigger-only function mirrors only fields explicitly used on public
-- employer cards. It is not executable by API roles.
CREATE OR REPLACE FUNCTION private.sync_company_public_profile()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
BEGIN
  IF NEW.role = 'employer' THEN
    INSERT INTO public.company_public_profiles (
      user_id, company_name, company_logo_url, company_description,
      company_website, company_phone, company_email, company_city,
      company_country, updated_at
    )
    VALUES (
      NEW.id, NEW.company_name, NEW.company_logo_url, NEW.company_description,
      NEW.company_website, NEW.company_phone, NEW.company_email, NEW.company_city,
      NEW.company_country, now()
    )
    ON CONFLICT (user_id) DO UPDATE SET
      company_name = EXCLUDED.company_name,
      company_logo_url = EXCLUDED.company_logo_url,
      company_description = EXCLUDED.company_description,
      company_website = EXCLUDED.company_website,
      company_phone = EXCLUDED.company_phone,
      company_email = EXCLUDED.company_email,
      company_city = EXCLUDED.company_city,
      company_country = EXCLUDED.company_country,
      updated_at = now();
  ELSE
    DELETE FROM public.company_public_profiles WHERE user_id = NEW.id;
  END IF;
  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION private.sync_company_public_profile() FROM PUBLIC, anon, authenticated, service_role;

DROP TRIGGER IF EXISTS sync_company_public_profile_after_write ON public.profiles;
CREATE TRIGGER sync_company_public_profile_after_write
AFTER INSERT OR UPDATE OF
  role, company_name, company_logo_url, company_description,
  company_website, company_phone, company_email, company_city, company_country
ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION private.sync_company_public_profile();

-- Backfill approved employers that existed before this migration.
INSERT INTO public.company_public_profiles (
  user_id, company_name, company_logo_url, company_description,
  company_website, company_phone, company_email, company_city,
  company_country, updated_at
)
SELECT
  id, company_name, company_logo_url, company_description,
  company_website, company_phone, company_email, company_city,
  company_country, now()
FROM public.profiles
WHERE role = 'employer'
ON CONFLICT (user_id) DO UPDATE SET
  company_name = EXCLUDED.company_name,
  company_logo_url = EXCLUDED.company_logo_url,
  company_description = EXCLUDED.company_description,
  company_website = EXCLUDED.company_website,
  company_phone = EXCLUDED.company_phone,
  company_email = EXCLUDED.company_email,
  company_city = EXCLUDED.company_city,
  company_country = EXCLUDED.company_country,
  updated_at = now();

CREATE OR REPLACE FUNCTION public.get_company_public_profile(company_user_id uuid)
RETURNS TABLE (
  user_id uuid, company_name text, company_logo_url text, company_description text,
  company_website text, company_phone text, company_email text, company_city text, company_country text
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
  SELECT
    c.user_id, c.company_name, c.company_logo_url, c.company_description,
    c.company_website, c.company_phone, c.company_email, c.company_city, c.company_country
  FROM public.company_public_profiles c
  WHERE c.user_id = company_user_id;
$function$;

REVOKE ALL ON FUNCTION public.get_company_public_profile(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_company_public_profile(uuid)
TO anon, authenticated, service_role;
