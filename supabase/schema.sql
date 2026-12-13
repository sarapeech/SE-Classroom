-- ============================================================================
-- 4613240 Software Engineering (SKRU) — Supabase PostgreSQL + RLS Schema
-- Follows Supabase Postgres Best Practices & Security Checklist:
--   - RLS enabled on every public table
--   - Explicit TO authenticated / TO anon policies (no deprecated auth.role())
--   - Ownership predicates using (select auth.uid())
--   - Both USING and WITH CHECK on UPDATE policies
--   - Authorization via dedicated instructor_roles table (never user_metadata)
-- ============================================================================

-- 1. Instructor Roles Table (Server-controlled authorization — never editable by students)
create table if not exists public.se_instructors (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.se_instructors enable row level security;

create policy "Instructors can read own role"
  on public.se_instructors for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- 2. Registered Students Table
create table if not exists public.se_students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  student_code text not null unique,
  full_name text not null,
  section text not null default '01',
  email text not null unique,
  xp integer not null default 0 check (xp >= 0),
  completed_chapters jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_se_students_user_id on public.se_students(user_id);
create index if not exists idx_se_students_code on public.se_students(student_code);

alter table public.se_students enable row level security;

create policy "Students can view own profile"
  on public.se_students for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid()))
  );

create policy "Students can insert own profile"
  on public.se_students for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Students can update own profile"
  on public.se_students for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- 3. Quiz Scores Table
create table if not exists public.se_quiz_scores (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  student_code text not null,
  student_name text not null,
  student_email text not null,
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  submitted_at timestamptz not null default now()
);

create index if not exists idx_se_quiz_scores_user_id on public.se_quiz_scores(user_id);
create index if not exists idx_se_quiz_scores_submitted on public.se_quiz_scores(submitted_at desc);

alter table public.se_quiz_scores enable row level security;

create policy "Students read own scores; instructors read all"
  on public.se_quiz_scores for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid()))
  );

create policy "Students insert own scores"
  on public.se_quiz_scores for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- 4. Announcements Table (Public Read, Instructor Write)
create table if not exists public.se_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  pinned boolean not null default false,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_se_announcements_created on public.se_announcements(pinned desc, created_at desc);

alter table public.se_announcements enable row level security;

create policy "Anyone can read announcements"
  on public.se_announcements for select
  to anon, authenticated
  using (true);

create policy "Instructors can insert announcements"
  on public.se_announcements for insert
  to authenticated
  with check (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

create policy "Instructors can delete announcements"
  on public.se_announcements for delete
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

-- Explicit API Grants
grant usage on schema public to anon, authenticated;
grant select on public.se_announcements to anon, authenticated;
grant select, insert, update on public.se_students to authenticated;
grant select, insert on public.se_quiz_scores to authenticated;
grant insert, delete on public.se_announcements to authenticated;
grant select on public.se_instructors to authenticated;
