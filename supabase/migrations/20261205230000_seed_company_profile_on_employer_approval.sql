create or replace function public.review_employer_request(request_id bigint, review_status text)
returns boolean
language plpgsql
set search_path to public
as $function$
declare
  target_user uuid;
  current_status text;
  request_company_name text;
  request_phone text;
  request_website text;
  request_message text;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if review_status not in ('approved','rejected') then
    raise exception 'Invalid review status';
  end if;

  if not (select private.is_admin()) then
    raise exception 'Administrator access required';
  end if;

  select er.user_id, er.status, er.company_name, er.contact_phone, er.website, er.message
  into target_user, current_status, request_company_name, request_phone, request_website, request_message
  from public.employer_requests er
  where er.id = request_id
  for update;

  if target_user is null then
    raise exception 'Employer request not found';
  end if;

  if current_status <> 'pending' then
    raise exception 'Employer request has already been reviewed';
  end if;

  update public.employer_requests
  set status = review_status, reviewed_at = now()
  where id = request_id;

  if review_status = 'approved' then
    update public.profiles
    set role = 'employer',
        company_name = coalesce(nullif(trim(company_name), ''), nullif(trim(request_company_name), '')),
        company_phone = coalesce(nullif(trim(company_phone), ''), nullif(trim(request_phone), '')),
        company_website = coalesce(nullif(trim(company_website), ''), nullif(trim(request_website), '')),
        company_description = coalesce(nullif(trim(company_description), ''), nullif(trim(request_message), '')),
        updated_at = now()
    where id = target_user;

    if not found then
      raise exception 'Employer profile not found';
    end if;
  end if;

  return true;
end;
$function$;
