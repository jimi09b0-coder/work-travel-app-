-- Bring the active Work Travel project in line with the current WorkWay app.
-- Safe, additive repair: no user rows or existing CV objects are deleted.

CREATE TABLE IF NOT EXISTS public.job_feed_cache (
  provider text PRIMARY KEY,
  payload jsonb NOT NULL,
  fetched_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.job_feed_cache ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.job_feed_cache FROM anon, authenticated;
GRANT ALL ON TABLE public.job_feed_cache TO service_role;

-- The app stores private certificates and supporting documents under
-- user-documents/<auth-user-id>/..., never in a public bucket.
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

-- Enforce one shared 300 MiB starter quota across CVs and private documents.
-- The advisory lock prevents concurrent uploads from exceeding the limit.
CREATE OR REPLACE FUNCTION public.enforce_workway_storage_quota()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  incoming_bytes bigint;
  current_bytes bigint;
BEGIN
  IF NEW.bucket_id NOT IN ('cvs', 'user-documents') THEN
    RETURN NEW;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(20261226, 300);

  incoming_bytes := CASE
    WHEN (NEW.metadata ->> 'size') ~ '^[0-9]+$' THEN (NEW.metadata ->> 'size')::bigint
    ELSE 0
  END;

  SELECT COALESCE(SUM(
    CASE
      WHEN (o.metadata ->> 'size') ~ '^[0-9]+$' THEN (o.metadata ->> 'size')::bigint
      ELSE 0
    END
  ), 0)::bigint
  INTO current_bytes
  FROM storage.objects AS o
  WHERE o.bucket_id IN ('cvs', 'user-documents')
    AND (TG_OP <> 'UPDATE' OR o.id <> OLD.id);

  IF current_bytes + incoming_bytes > 314572800 THEN
    RAISE EXCEPTION 'WORKWAY_STORAGE_QUOTA_EXCEEDED'
      USING ERRCODE = 'P0001',
            DETAIL = 'The shared WorkWay Smart starter storage quota is 300 MiB.';
  END IF;

  RETURN NEW;
END;
$function$;

DROP TRIGGER IF EXISTS workway_storage_quota_guard ON storage.objects;
CREATE TRIGGER workway_storage_quota_guard
BEFORE INSERT OR UPDATE OF bucket_id, metadata ON storage.objects
FOR EACH ROW
EXECUTE FUNCTION public.enforce_workway_storage_quota();

REVOKE ALL ON FUNCTION public.enforce_workway_storage_quota() FROM PUBLIC, anon, authenticated;
