-- Enforce the 300 MiB shared WorkWay Smart storage ceiling at the database layer.
-- Serialize concurrent uploads so parallel clients cannot overrun the aggregate quota.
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
  WHERE o.bucket_id IN ('cvs', 'user-documents', 'company-assets')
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
