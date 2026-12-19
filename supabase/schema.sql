create table if not exists public.portfolio_content (
  id smallint primary key check (id = 1),
  content jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users (id)
);

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null default '',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.portfolio_content enable row level security;
alter table public.portfolio_admins enable row level security;
alter table public.contact_messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.portfolio_content to anon, authenticated;
grant insert, update on public.portfolio_content to authenticated;
grant select on public.portfolio_admins to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;

drop policy if exists "Portfolio content is publicly readable" on public.portfolio_content;
create policy "Portfolio content is publicly readable"
  on public.portfolio_content for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can initialize portfolio content" on public.portfolio_content;
create policy "Admins can initialize portfolio content"
  on public.portfolio_content for insert
  to authenticated
  with check (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can update portfolio content" on public.portfolio_content;
create policy "Admins can update portfolio content"
  on public.portfolio_content for update
  to authenticated
  using (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can view own membership" on public.portfolio_admins;
create policy "Admins can view own membership"
  on public.portfolio_admins for select
  to authenticated
  using (user_id = auth.uid());

-- Contact inbox policies
drop policy if exists "Anyone can submit contact messages" on public.contact_messages;
create policy "Anyone can submit contact messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) > 0
    and char_length(trim(email)) > 0
    and char_length(trim(message)) > 0
  );

drop policy if exists "Admins can read contact messages" on public.contact_messages;
create policy "Admins can read contact messages"
  on public.contact_messages for select
  to authenticated
  using (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  );

drop policy if exists "Admins can update contact messages" on public.contact_messages;
create policy "Admins can update contact messages"
  on public.contact_messages for update
  to authenticated
  using (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  );

drop policy if exists "Admins can delete contact messages" on public.contact_messages;
create policy "Admins can delete contact messages"
  on public.contact_messages for delete
  to authenticated
  using (
    exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  );

-- Storage bucket for resume PDFs and portfolio images
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-files',
  'portfolio-files',
  true,
  10485760,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Portfolio admins can upload resume PDFs" on storage.objects;
drop policy if exists "Portfolio admins can upload portfolio files" on storage.objects;
create policy "Portfolio admins can upload portfolio files"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'portfolio-files'
    and exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  );

drop policy if exists "Portfolio admins can update portfolio files" on storage.objects;
create policy "Portfolio admins can update portfolio files"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'portfolio-files'
    and exists (
      select 1 from public.portfolio_admins
      where user_id = auth.uid()
    )
  );
