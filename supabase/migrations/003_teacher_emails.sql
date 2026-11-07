-- Öğretmen yetkisi: bu listedeki e-posta ile kayıt olan (veya kaydı olan) kişi öğretmen olur.
-- Liste öğretmen panelinden yönetilir; ilk öğretmeni aşağıdaki son satırla ekleyin.
create table if not exists public.teacher_emails (
  email      text primary key check (email = lower(email)),
  added_by   uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.teacher_emails enable row level security; -- politika yok: yalnızca sunucu (service_role) erişir

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_allowed_email(new.email) then
    raise exception 'EMAIL_DOMAIN_NOT_ALLOWED';
  end if;
  if coalesce((new.raw_user_meta_data ->> 'kvkk_consent')::boolean, false) is not true then
    raise exception 'KVKK_CONSENT_REQUIRED';
  end if;

  insert into public.profiles (id, full_name, email, role, kvkk_consent_at)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), split_part(new.email, '@', 1)),
    lower(new.email),
    case when exists (select 1 from public.teacher_emails t where t.email = lower(new.email)) then 'teacher' else 'student' end,
    now()
  );
  return new;
end;
$$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- İlk öğretmen (örnek): insert into public.teacher_emails (email) values ('ogretmen@subu.edu.tr') on conflict do nothing;
--                       update public.profiles set role = 'teacher' where email = 'ogretmen@subu.edu.tr';
