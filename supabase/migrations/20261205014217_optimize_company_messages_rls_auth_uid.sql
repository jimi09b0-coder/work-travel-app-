-- Keep company-message authorization unchanged while evaluating auth.uid() once per statement.
drop policy if exists "candidate can contact employer and participants can reply" on public.company_messages;
create policy "candidate can contact employer and participants can reply"
on public.company_messages
for insert
to authenticated
with check (
  (select auth.uid()) = sender_id
  and (
    exists (
      select 1
      from public.profiles p
      where p.id = company_messages.recipient_id
        and p.role = 'employer'
    )
    or exists (
      select 1
      from public.company_messages prior
      where prior.sender_id = company_messages.recipient_id
        and prior.recipient_id = (select auth.uid())
    )
  )
);

drop policy if exists "participants can read company messages" on public.company_messages;
create policy "participants can read company messages"
on public.company_messages
for select
to authenticated
using (
  (select auth.uid()) = sender_id
  or (select auth.uid()) = recipient_id
);

drop policy if exists "recipient can mark message read" on public.company_messages;
create policy "recipient can mark message read"
on public.company_messages
for update
to authenticated
using ((select auth.uid()) = recipient_id)
with check ((select auth.uid()) = recipient_id);
