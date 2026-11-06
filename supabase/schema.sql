-- =====================================================================
-- YZ Destekli Uyarlanabilir Öğretim Sistemi — Supabase (PostgreSQL) şeması
-- Kurulum: Supabase panelinde SQL Editor → bu dosyanın tamamını yapıştırıp
-- "Run" deyin. Ardından seed.sql dosyasını çalıştırın.
-- Dosya tekrar çalıştırılabilir (idempotent).
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1) Kayıt olabilecek e-posta alan adları
--    Yalnızca bu alan adlarından (ve alt alan adlarından) kayıt kabul edilir.
-- ---------------------------------------------------------------------
create table if not exists public.allowed_email_domains (
  domain text primary key check (domain = lower(domain))
);

insert into public.allowed_email_domains (domain) values
  ('subu.edu.tr'),
  ('hendekmyo.edu.tr')
on conflict do nothing;

create or replace function public.is_allowed_email(p_email text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.allowed_email_domains d
    where lower(split_part(p_email, '@', 2)) = d.domain
       or lower(split_part(p_email, '@', 2)) like '%.' || d.domain
  );
$$;

-- ---------------------------------------------------------------------
-- 2) Profiller (auth.users ile birebir)
-- ---------------------------------------------------------------------
create table if not exists public.profiles (
  id              uuid primary key references auth.users (id) on delete cascade,
  full_name       text not null,
  email           text not null,
  role            text not null default 'student' check (role in ('student', 'teacher')),
  kvkk_consent_at timestamptz not null,
  created_at      timestamptz not null default now()
);

-- Yeni kullanıcı kaydında: alan adı ve KVKK onayı kontrolü + profil oluşturma.
-- Rol HER ZAMAN 'student' olarak başlar; öğretmen rolü yalnızca SQL ile verilir.
-- Not: Bu kontrol veritabanı seviyesindedir; Supabase API'si doğrudan çağrılsa bile atlanamaz.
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
    'student',
    now()
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------
-- 3) İçerik ve sonuç tabloları
-- ---------------------------------------------------------------------
create table if not exists public.modules (
  id           bigint generated always as identity primary key,
  slug         text unique,
  title        text not null,
  description  text not null,
  level        text not null check (level in ('beginner', 'intermediate', 'advanced')),
  order_index  integer not null,
  video_url    text,
  content_text text not null,
  steps        jsonb not null default '[]'::jsonb  -- [{title, text, image?}]
);
-- Eski kurulumlar için (002 migration ile aynı)
alter table public.modules add column if not exists slug text;
alter table public.modules add column if not exists steps jsonb not null default '[]'::jsonb;

create table if not exists public.questions (
  id             bigint generated always as identity primary key,
  module_id      bigint not null references public.modules (id) on delete cascade,
  question_text  text not null,
  options_json   jsonb not null,          -- ["A şıkkı", "B şıkkı", ...]
  correct_answer integer not null,        -- doğru şıkkın 0 tabanlı indeksi
  explanation    text not null
);
create index if not exists idx_questions_module on public.questions (module_id);

create table if not exists public.pretest_results (
  id           bigint generated always as identity primary key,
  user_id      uuid not null unique references public.profiles (id) on delete cascade,
  score        integer not null,
  level        text not null check (level in ('beginner', 'intermediate', 'advanced')),
  answers_json jsonb not null,
  taken_at     timestamptz not null default now()
);

create table if not exists public.posttest_results (
  id           bigint generated always as identity primary key,
  user_id      uuid not null unique references public.profiles (id) on delete cascade,
  score        integer not null,
  answers_json jsonb not null,
  taken_at     timestamptz not null default now()
);

create table if not exists public.student_progress (
  id                  bigint generated always as identity primary key,
  user_id             uuid not null references public.profiles (id) on delete cascade,
  module_id           bigint not null references public.modules (id) on delete cascade,
  is_completed        boolean not null default false,
  attempts            integer not null default 0,
  last_answer_correct boolean,
  ai_feedback         text,
  completed_at        timestamptz,
  unique (user_id, module_id)
);
create index if not exists idx_progress_user on public.student_progress (user_id);

create table if not exists public.prompt_exercises (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  scenario     text,
  prompt_text  text not null,
  ai_analysis  jsonb,
  ai_score     integer check (ai_score between 1 and 10),
  ai_feedback  text,
  submitted_at timestamptz not null default now()
);
create index if not exists idx_prompt_user on public.prompt_exercises (user_id, submitted_at desc);

-- Modül cevabını atomik olarak kaydeder (deneme sayısı yarış durumuna karşı güvenli).
create or replace function public.record_module_attempt(
  p_user uuid, p_module bigint, p_correct boolean, p_feedback text
) returns integer
language sql
security definer
set search_path = ''
as $$
  insert into public.student_progress as sp
    (user_id, module_id, is_completed, attempts, last_answer_correct, ai_feedback, completed_at)
  values
    (p_user, p_module, p_correct, 1, p_correct, p_feedback, case when p_correct then now() end)
  on conflict (user_id, module_id) do update set
    attempts            = sp.attempts + 1,
    last_answer_correct = excluded.last_answer_correct,
    ai_feedback         = excluded.ai_feedback,
    is_completed        = sp.is_completed or excluded.is_completed,
    completed_at        = coalesce(sp.completed_at, excluded.completed_at)
  returning attempts;
$$;

-- ---------------------------------------------------------------------
-- 4) Güvenlik: Row Level Security
--    Tüm tablolarda RLS açık ve HİÇBİR politika yok → tarayıcıdaki anon/
--    authenticated anahtarlarla hiçbir satır okunamaz/yazılamaz (doğru cevaplar dahil).
--    Uygulama verilere yalnızca sunucu tarafında, oturumu doğruladıktan sonra
--    service_role anahtarıyla erişir.
-- ---------------------------------------------------------------------
alter table public.allowed_email_domains enable row level security;
alter table public.profiles              enable row level security;
alter table public.modules               enable row level security;
alter table public.questions             enable row level security;
alter table public.pretest_results       enable row level security;
alter table public.posttest_results      enable row level security;
alter table public.student_progress      enable row level security;
alter table public.prompt_exercises      enable row level security;

-- Fonksiyonlar varsayılan olarak herkese (anon dahil) RPC ile açıktır; kapat.
revoke execute on function public.is_allowed_email(text) from public, anon, authenticated;
revoke execute on function public.record_module_attempt(uuid, bigint, boolean, text) from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;
grant execute on function public.is_allowed_email(text) to service_role;
grant execute on function public.record_module_attempt(uuid, bigint, boolean, text) to service_role;
-- Tetikleyici auth şemasından supabase_auth_admin rolüyle çalışır:
grant execute on function public.is_allowed_email(text) to supabase_auth_admin;
grant execute on function public.handle_new_user() to supabase_auth_admin;
grant usage on schema public to supabase_auth_admin;
grant select on public.allowed_email_domains to supabase_auth_admin;
grant insert on public.profiles to supabase_auth_admin;

-- ---------------------------------------------------------------------
-- 5) Öğretmen yapma (kayıt olduktan SONRA, e-postayı kendinizinkiyle değiştirin):
--    update public.profiles set role = 'teacher' where email = 'ogretmen@subu.edu.tr';
-- ---------------------------------------------------------------------
