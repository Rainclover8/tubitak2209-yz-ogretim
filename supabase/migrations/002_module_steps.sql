-- 002: Modüllere adım adım (ekran görüntülü) anlatım ve kalıcı kısa ad (slug) ekler.
-- Supabase → SQL Editor → bu dosyayı yapıştırıp Run. Tekrar çalıştırılabilir.
alter table public.modules add column if not exists slug text;
alter table public.modules add column if not exists steps jsonb not null default '[]'::jsonb;

update public.modules set slug = case
  when title like 'BYS%'               then 'bys'
  when title like 'LMS%'               then 'lms'
  when title like 'Kurumsal E-posta%'  then 'eposta'
  when title like 'KVKK%'              then 'kvkk'
  when title like 'Dijital Güvenlik%'  then 'guvenlik'
  when title like 'Yapay Zek%'         then 'yapay-zeka'
  else slug end
where slug is null;

create unique index if not exists modules_slug_key on public.modules (slug);
