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

-- 5. Attendance Sessions Table (Instructor creates/manages sessions)
create table if not exists public.se_attendance_sessions (
  id uuid primary key default gen_random_uuid(),
  week integer not null check (week between 1 and 17),
  topic text not null,
  session_date date not null default current_date,
  section text not null default 'ทุกหมู่เรียน',
  pin_code text not null check (char_length(pin_code) between 4 and 6),
  duration_min integer not null default 30 check (duration_min >= 0),
  late_after_min integer not null default 15 check (late_after_min >= 0),
  is_open boolean not null default true,
  opened_at timestamptz not null default now(),
  closes_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_se_att_sessions_week on public.se_attendance_sessions(week, session_date desc);
create index if not exists idx_se_att_sessions_open on public.se_attendance_sessions(is_open) where is_open = true;

alter table public.se_attendance_sessions enable row level security;

create policy "Authenticated users can view attendance sessions"
  on public.se_attendance_sessions for select
  to authenticated
  using (true);

create policy "Instructors can insert attendance sessions"
  on public.se_attendance_sessions for insert
  to authenticated
  with check (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

create policy "Instructors can update attendance sessions"
  on public.se_attendance_sessions for update
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())))
  with check (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

create policy "Instructors can delete attendance sessions"
  on public.se_attendance_sessions for delete
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

-- 6. Attendance Records Table (Student check-in / leave + Instructor roll call)
create table if not exists public.se_attendance_records (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.se_attendance_sessions(id) on delete cascade,
  user_id uuid references auth.users(id) on delete set null,
  student_code text not null,
  full_name text not null,
  section text not null default '01',
  status text not null check (status in ('present', 'late', 'leave', 'absent')),
  method text not null default 'pin' check (method in ('pin', 'manual', 'leave-form')),
  note text not null default '',
  checked_in_at timestamptz not null default now(),
  unique (session_id, student_code)
);

create index if not exists idx_se_att_records_session on public.se_attendance_records(session_id);
create index if not exists idx_se_att_records_student on public.se_attendance_records(student_code);
create index if not exists idx_se_att_records_user on public.se_attendance_records(user_id);

alter table public.se_attendance_records enable row level security;

create policy "Students read own attendance; instructors read all"
  on public.se_attendance_records for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid()))
  );

create policy "Students insert own attendance; instructors insert any"
  on public.se_attendance_records for insert
  to authenticated
  with check (
    (select auth.uid()) = user_id
    or exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid()))
  );

create policy "Instructors can update attendance records"
  on public.se_attendance_records for update
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())))
  with check (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

create policy "Instructors can delete attendance records"
  on public.se_attendance_records for delete
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

-- 7. Activity Logs Table (Audit Logfile for all user selections & events)
create table if not exists public.se_activity_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  source text not null default 'front-office' check (source in ('front-office', 'back-office')),
  category text not null,
  action text not null,
  detail text not null default '',
  actor text not null default 'Guest',
  actor_code text not null default '',
  page text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists idx_se_activity_logs_created on public.se_activity_logs(created_at desc);
create index if not exists idx_se_activity_logs_category on public.se_activity_logs(category, created_at desc);

alter table public.se_activity_logs enable row level security;

create policy "Anyone can insert activity logs"
  on public.se_activity_logs for insert
  to anon, authenticated
  with check (true);

create policy "Instructors can read all activity logs"
  on public.se_activity_logs for select
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

create policy "Instructors can delete activity logs"
  on public.se_activity_logs for delete
  to authenticated
  using (exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid())));

-- 8. Teaching Evaluation Responses & Access Logs (Official SKRU 34-Item Form)
create table if not exists public.se_evaluations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  student_code text not null,
  student_name text not null,
  section text not null default '01',
  gpax numeric(3,2),
  answers jsonb not null,
  overall_mean numeric(4,2) not null,
  comment text not null default '',
  submitted_at timestamptz not null default now()
);

create index if not exists idx_se_evaluations_code on public.se_evaluations(student_code);
create index if not exists idx_se_evaluations_submitted on public.se_evaluations(submitted_at desc);

alter table public.se_evaluations enable row level security;

create policy "Students can submit evaluation"
  on public.se_evaluations for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Students read own evaluation; instructors read all"
  on public.se_evaluations for select
  to authenticated
  using (
    (select auth.uid()) = user_id
    or exists (select 1 from public.se_instructors i where i.user_id = (select auth.uid()))
  );

-- Explicit API Grants
grant usage on schema public to anon, authenticated;
grant select on public.se_announcements to anon, authenticated;
grant select, insert, update on public.se_students to authenticated;
grant select, insert on public.se_quiz_scores to authenticated;
grant insert, delete on public.se_announcements to authenticated;
grant select on public.se_instructors to authenticated;
grant select, insert, update, delete on public.se_attendance_sessions to authenticated;
grant select, insert, update, delete on public.se_attendance_records to authenticated;
grant insert on public.se_activity_logs to anon, authenticated;
grant select, delete on public.se_activity_logs to authenticated;
grant select, insert on public.se_evaluations to authenticated;
