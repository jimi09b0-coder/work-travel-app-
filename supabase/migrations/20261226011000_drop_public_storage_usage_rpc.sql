-- Storage usage is now served by an authenticated Edge Function using the service role.
-- Remove the public SECURITY DEFINER RPC to avoid exposing aggregate storage access through PostgREST.
DROP FUNCTION IF EXISTS public.workway_storage_usage(text);
