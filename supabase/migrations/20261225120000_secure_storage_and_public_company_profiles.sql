-- WorkWay Smart storage hardening.
-- Keep the existing CV bucket private; align its server-side limit with the
-- 20 MiB client limit and allow the candidate-owned application-copy path.
UPDATE storage.buckets
SET file_size_limit = 20971520,
    allowed_mime_types = ARRAY[
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
WHERE id = 'cvs';

DROP POLICY IF EXISTS "users upload own cvs" ON storage.objects;
CREATE POLICY "users upload own cvs"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'cvs'
  AND (
    (storage.foldername(name))[1] = (SELECT auth.uid())::text
    OR (
      (storage.foldername(name))[1] = 'applications'
      AND (storage.foldername(name))[2] = (SELECT auth.uid())::text
    )
  )
);

-- Employers may read only CV copies attached to applications for their own jobs.
-- Candidates retain access to their own files through the existing owner policy.
DROP POLICY IF EXISTS "employers read applicant cvs for own jobs" ON storage.objects;
CREATE POLICY "employers read applicant cvs for own jobs"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'cvs'
  AND (storage.foldername(name))[1] = 'applications'
  AND EXISTS (
    SELECT 1
    FROM public.applications a
    JOIN public.jobs j ON j.id = a.job_id
    WHERE a.cv_path = storage.objects.name
      AND a.user_id::text = (storage.foldername(name))[2]
      AND j.employer_id = (SELECT auth.uid())
  )
);

-- Private supporting documents: certificates, identity/visa documents and
-- other candidate uploads. The project plan still governs total storage quota.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'user-documents',
  'user-documents',
  false,
  10485760,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
)
ON CONFLICT (id) DO UPDATE
SET public = false,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "users manage own private documents" ON storage.objects;
CREATE POLICY "users manage own private documents"
ON storage.objects
FOR ALL
TO authenticated
USING (
  bucket_id = 'user-documents'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
)
WITH CHECK (
  bucket_id = 'user-documents'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
);

-- Public company imagery only (logos and marketing photos); never put CVs or
-- identity documents in this bucket. Upload and mutation remain employer-owned.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'company-assets',
  'company-assets',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
ON CONFLICT (id) DO UPDATE
SET public = true,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "employers upload own company assets" ON storage.objects;
CREATE POLICY "employers upload own company assets"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'company-assets'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
  )
);

DROP POLICY IF EXISTS "employers update own company assets" ON storage.objects;
CREATE POLICY "employers update own company assets"
ON storage.objects
FOR UPDATE
TO authenticated
USING (
  bucket_id = 'company-assets'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
  )
)
WITH CHECK (
  bucket_id = 'company-assets'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
  )
);

DROP POLICY IF EXISTS "employers delete own company assets" ON storage.objects;
CREATE POLICY "employers delete own company assets"
ON storage.objects
FOR DELETE
TO authenticated
USING (
  bucket_id = 'company-assets'
  AND (storage.foldername(name))[1] = (SELECT auth.uid())::text
  AND EXISTS (
    SELECT 1 FROM public.profiles p
    WHERE p.id = (SELECT auth.uid()) AND p.role = 'employer'
  )
);

-- The app intentionally displays these company contact fields on public job
-- listings. Expose only the explicit employer-public fields through this view,
-- not the candidate profile table (which contains CV paths and personal data).
CREATE OR REPLACE VIEW public.company_public_profiles
WITH (security_barrier = true)
AS
SELECT
  p.id AS user_id,
  p.company_name,
  p.company_logo_url,
  p.company_description,
  p.company_website,
  p.company_phone,
  p.company_email,
  p.company_city,
  p.company_country
FROM public.profiles p
WHERE p.role = 'employer';

GRANT SELECT ON public.company_public_profiles TO anon, authenticated, service_role;

-- Use SECURITY INVOKER so the RPC itself does not bypass RLS. The view above
-- is deliberately a narrow, read-only public projection of approved employers.
CREATE OR REPLACE FUNCTION public.get_company_public_profile(company_user_id uuid)
RETURNS TABLE (
  user_id uuid,
  company_name text,
  company_logo_url text,
  company_description text,
  company_website text,
  company_phone text,
  company_email text,
  company_city text,
  company_country text
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path TO ''
AS $function$
  SELECT
    v.user_id,
    v.company_name,
    v.company_logo_url,
    v.company_description,
    v.company_website,
    v.company_phone,
    v.company_email,
    v.company_city,
    v.company_country
  FROM public.company_public_profiles v
  WHERE v.user_id = company_user_id;
$function$;

REVOKE ALL ON FUNCTION public.get_company_public_profile(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_company_public_profile(uuid)
TO anon, authenticated, service_role;
