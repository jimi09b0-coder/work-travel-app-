-- Increase WorkWay Smart's shared app-file ceiling to 700 MiB.
-- Supabase Free currently includes 1 GB of Storage per organization; this
-- leaves headroom for other projects and platform-managed objects.
-- The app's bucket-level upload limits remain smaller for safety.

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
  IF NEW.bucket_id NOT IN ('cvs', 'user-documents', 'company-assets') THEN
    RETURN NEW;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(20261226, 700);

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
  WHERE o.bucket_id IN ('cvs', 'user-documents', 'company-assets')
    AND (TG_OP <> 'UPDATE' OR o.id <> OLD.id);

  IF current_bytes + incoming_bytes > 734003200 THEN
    RAISE EXCEPTION 'WORKWAY_STORAGE_QUOTA_EXCEEDED'
      USING ERRCODE = 'P0001',
            DETAIL = 'The shared WorkWay Smart storage quota is 700 MiB.';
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
