-- Roller: student | teacher | admin
--  * Öğrenci: okul e-postası öğrenci numarasıdır (yalnızca rakam): 25231301006@subu.edu.tr
--  * Öğretmen (otomatik): @subu.edu.tr adresi isimden oluşuyorsa (ör. ayilmaz@subu.edu.tr) personel kabul edilir.
--  * Öğretmen (elle): teacher_emails listesindeki adresler (admin panelden ekler).
--  * Admin: her şeyi görür, öğretmenleri yönetir. Admin yalnızca SQL ile atanır.

alter table public.profiles drop constraint if exists profiles_role_check;
alter table public.profiles add constraint profiles_role_check check (role in ('student', 'teacher', 'admin'));

create table if not exists public.teacher_emails (
  email      text primary key check (email = lower(email)),
  added_by   uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);
alter table public.teacher_emails enable row level security; -- politika yok: yalnızca sunucu (service_role) erişir

-- Kayıtta rol: listede → öğretmen; @subu.edu.tr ve yerel kısım rakam değilse → öğretmen; aksi halde öğrenci.
create or replace function public.role_for_email(p_email text)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when exists (select 1 from public.teacher_emails t where t.email = lower(p_email)) then 'teacher'
    when lower(split_part(p_email, '@', 2)) = 'subu.edu.tr' and split_part(p_email, '@', 1) !~ '^[0-9]+$' then 'teacher'
    else 'student'
  end;
$$;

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
    public.role_for_email(new.email),
    now()
  );
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;
revoke execute on function public.role_for_email(text) from public, anon, authenticated;
grant execute on function public.role_for_email(text) to service_role;

-- Admin: proje sahibi
update public.profiles set role = 'admin' where email = '25231301006@subu.edu.tr';
