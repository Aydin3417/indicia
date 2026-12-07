-- W33-L: German as the third content language. 0003 created the column with an unnamed check (Postgres names it
-- user_profiles_locale_check); without this, PUT /me/locale with 'de' fails in the database although the API accepts it.
alter table public.user_profiles drop constraint if exists user_profiles_locale_check;
alter table public.user_profiles add constraint user_profiles_locale_check check (locale in ('en', 'tr', 'de'));
