-- Enquiries submitted through the AC Experts Dubai website.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.

create table if not exists public.ac_enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  phone       text not null,
  email       text,
  service     text,
  area        text,
  message     text,
  source_page text,          -- page the form was submitted from, e.g. /services/ac-repair-dubai
  form        text,          -- which form: "enquiry" (page form) or "popup"
  status      text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

create index if not exists ac_enquiries_created_at_idx on public.ac_enquiries (created_at desc);

-- Row Level Security on with no policies: the public anon key cannot read or
-- write this table. The website writes with the service role key (server only).
alter table public.ac_enquiries enable row level security;
