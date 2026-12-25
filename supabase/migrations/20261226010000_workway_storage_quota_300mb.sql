-- WorkWay Smart starter storage quota: 300 MiB shared across uploaded app files.
-- The RPC exposes only aggregate usage; no file names or user identifiers are returned.
CREATE OR REPLACE FUNCTION public.workway_storage_usage(p_exclude_cv_path text DEFAULT NULL)
RETURNS TABLE (used_bytes bigint, quota_bytes bigint, file_count bigint)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT
    COALESCE(SUM(
      CASE
        WHEN (o.metadata ->> 'size') ~ '^[0-9]+$' THEN (o.metadata ->> 'size')::bigint
        ELSE 0
      END
    ), 0)::bigint AS used_bytes,
    314572800::bigint AS quota_bytes,
    COUNT(*)::bigint AS file_count
  FROM storage.objects AS o
  WHERE NOT (
    p_exclude_cv_path IS NOT NULL
    AND o.bucket_id = 'cvs'
    AND o.name = p_exclude_cv_path
    AND (storage.foldername(o.name))[1] = (SELECT auth.uid())::text
  );
$function$;

REVOKE ALL ON FUNCTION public.workway_storage_usage(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.workway_storage_usage(text) TO authenticated;
