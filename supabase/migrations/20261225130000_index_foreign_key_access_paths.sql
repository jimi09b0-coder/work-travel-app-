-- Add the missing covering indexes reported by the Supabase performance advisor.
CREATE INDEX IF NOT EXISTS company_messages_recipient_id_idx
  ON public.company_messages (recipient_id);

CREATE INDEX IF NOT EXISTS notifications_application_id_idx
  ON public.notifications (application_id);
