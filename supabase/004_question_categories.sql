-- Prompt Challenge update 4: question categories (Classroom, Teacher training).
-- Run once in Supabase → SQL Editor → New query → paste all → Run. Safe to run again.
-- Not needed on a fresh project set up with the current schema.sql.

-- Existing questions keep an empty category; the app shows them under Classroom
-- (ready-made teacher training questions are recognised by their text).
alter table public.questions add column if not exists category text;
alter table public.questions drop constraint if exists questions_category_check;
alter table public.questions add constraint questions_category_check check (category ~ '^[a-z_]{2,30}$');

notify pgrst, 'reload schema';
