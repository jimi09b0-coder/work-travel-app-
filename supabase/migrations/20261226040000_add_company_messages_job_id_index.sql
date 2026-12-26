-- Cover the company_messages.job_id foreign key to keep job-related message lookups efficient.
-- Additive and safe: this does not alter or remove existing messages.
CREATE INDEX IF NOT EXISTS company_messages_job_id_idx
ON public.company_messages (job_id);
