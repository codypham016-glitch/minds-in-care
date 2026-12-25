-- Minds in Care: caregiver stories
--
-- Run this whole file once in the Supabase SQL editor, after schema.sql. It adds one table and one view.
-- It is safe to publish: it holds the structure and the rules, and no private information.
--
-- WHO CAN DO WHAT
--   Visitors       send a story, and read the public_stories view. They can never read a story that is waiting.
--   Administrator  read, edit, publish, reject and delete stories in the dashboard.
-- A story is shown only after an administrator sets its status to Active. Nothing is published by itself.

create table public.caregiver_stories (
  id             uuid primary key default gen_random_uuid(),
  display_as     text not null check (display_as in ('first_name', 'anonymous')),
  first_name     text check (char_length(btrim(first_name)) between 1 and 40),
  relationship   text check (char_length(relationship) <= 60),
  title          text check (char_length(btrim(title)) between 1 and 90),
  story          text not null check (char_length(btrim(story)) between 30 and 4000),
  mic_helped     text check (char_length(btrim(mic_helped)) between 1 and 1500),  -- the optional "how Minds in Care helped" part
  show_mic_part  boolean not null default false,  -- an administrator chooses whether that part is shown
  is_13_or_older boolean not null check (is_13_or_older),
  consent        boolean not null check (consent),
  status         public.listing_status not null default 'pending',
  published_on   date,
  notes          text not null default '',        -- private
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  updated_by     uuid,
  constraint first_name_when_chosen check (display_as = 'anonymous' or first_name is not null)
);
create index on public.caregiver_stories (created_at desc);

-- Records who changed a story, and the day it was first published.
create function public.stamp_story() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  if new.status = 'active' and new.published_on is null then
    new.published_on := public.site_today();
  end if;
  return new;
end $$;
create trigger stamp before update on public.caregiver_stories for each row execute function public.stamp_story();

-- Slows down spam: at most 20 new stories an hour from everyone together.
create function public.limit_stories() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.caregiver_stories where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'Too many stories right now. Please try again later.';
  end if;
  return new;
end $$;
create trigger limit_stories before insert on public.caregiver_stories for each row execute function public.limit_stories();

alter table public.caregiver_stories enable row level security;
create policy "administrators only" on public.caregiver_stories for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
revoke all on public.caregiver_stories from anon, authenticated;
grant select, insert, update, delete on public.caregiver_stories to authenticated;

-- Visitors may only add a new story, and only these columns. It always starts as Pending.
grant insert (display_as, first_name, relationship, title, story, mic_helped, is_13_or_older, consent)
  on public.caregiver_stories to anon, authenticated;
create policy "anyone can share a story" on public.caregiver_stories for insert to anon, authenticated
  with check (status = 'pending' and consent and is_13_or_older and not show_mic_part
              and published_on is null and notes = '');

revoke execute on function public.stamp_story(), public.limit_stories() from public, anon, authenticated;

-- What the website can read: published stories only, with the first name only when the writer chose it.
-- Like the other public_ views, it runs with the owner's rights on purpose, so the table itself stays closed.
create view public.public_stories with (security_barrier = true) as
  select id,
         case when display_as = 'first_name' then first_name end as first_name,
         relationship, title, story,
         case when show_mic_part then mic_helped end as mic_helped,
         published_on
  from public.caregiver_stories
  where status = 'active';

revoke all on public.public_stories from anon, authenticated;
grant select on public.public_stories to anon, authenticated;
