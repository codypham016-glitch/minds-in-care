-- Minds in Care: Benefits & Everyday Support database
--
-- Run this whole file once in the Supabase SQL editor of a new, free project, then run seed.sql.
-- It is safe to publish: it holds the structure and the rules, and no private information.
--
-- WHO CAN DO WHAT
--   Visitors        send a business application, and read the three public_ views. Nothing else.
--   Signed-in user  nothing extra, unless their account is listed in "admins".
--   Administrator   read and change everything below.
-- The rules are enforced here in the database, so they hold even if someone changes the web page.

create type public.listing_status as enum ('pending', 'approved', 'active', 'expired', 'rejected');

-- ---------- administrators ----------
create table public.admins (
  user_id  uuid primary key references auth.users (id) on delete cascade,
  added_on timestamptz not null default now()
);

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()))
$$;

create function public.site_today() returns date
language sql stable set search_path = '' as $$
  select (now() at time zone 'America/Chicago')::date
$$;

-- ---------- tables ----------
-- A business that has agreed to work with Minds in Care.
create table public.business_partners (
  id              uuid primary key default gen_random_uuid(),
  name            text not null check (char_length(name) between 1 and 150),
  category        text not null,
  description     text not null default '' check (char_length(description) <= 600),
  website         text check (website ~ '^https://'),
  location        text not null default '',
  contact_name    text not null default '',            -- private
  contact_email   text not null default '',            -- private
  agreed_on       date,                                -- the day the business agreed in writing
  notes           text not null default '',            -- private
  status          public.listing_status not null default 'pending',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid,
  constraint active_partner_has_agreed check (status <> 'active' or agreed_on is not null)
);

-- What a business sends through the "Partner With Minds in Care" form. Never public.
create table public.partnership_applications (
  id              uuid primary key default gen_random_uuid(),
  business_name   text not null check (char_length(btrim(business_name)) between 1 and 150),
  contact_name    text not null check (char_length(btrim(contact_name)) between 1 and 150),
  email           text not null check (char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+$'),
  website         text check (char_length(website) <= 500 and website ~ '^https?://'),
  category        text not null check (char_length(category) <= 100),
  interest        text not null check (char_length(interest) <= 100),
  proposal        text not null check (char_length(btrim(proposal)) between 1 and 5000),
  extra           text check (char_length(extra) <= 5000),
  consent         boolean not null check (consent),
  status          public.listing_status not null default 'pending',
  notes           text not null default '',
  partner_id      uuid references public.business_partners (id) on delete set null,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  updated_by      uuid
);

-- A discount or offer, with how to redeem it.
create table public.offers (
  id                 uuid primary key default gen_random_uuid(),
  slug               text unique,
  partner_id         uuid references public.business_partners (id) on delete restrict,
  business_name      text not null check (char_length(business_name) between 1 and 150),
  kind               text not null default 'public' check (kind in ('partner', 'public')),
  category           text not null,
  offer_type         text not null check (offer_type in ('free', 'percent', 'reduced', 'gift')),
  title              text not null check (char_length(title) between 1 and 120),
  amount             text not null check (char_length(amount) between 1 and 80),
  description        text not null default '' check (char_length(description) <= 600),
  area               text not null check (area in ('houston', 'texas', 'national')),
  location           text not null default '',
  online             boolean not null default false,
  in_person          boolean not null default true,
  how_to_redeem      text not null check (char_length(btrim(how_to_redeem)) between 1 and 600),
  code               text,
  eligibility        text not null check (char_length(btrim(eligibility)) between 1 and 400),
  ends_on            date,
  url                text not null check (url ~ '^https://'),
  source_url         text check (source_url ~ '^https://'),  -- where the details were confirmed
  verified_on        date,
  image_url          text check (image_url ~ '^https://'),
  image_permission   boolean not null default false,
  show_in_relaxation boolean not null default false,
  notes              text not null default '',         -- private
  status             public.listing_status not null default 'pending',
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now(),
  updated_by         uuid,
  constraint partner_offer_names_partner check (kind <> 'partner' or partner_id is not null),
  constraint active_offer_is_verified check (status <> 'active' or verified_on is not null)
);

create table public.products (
  id               uuid primary key default gen_random_uuid(),
  slug             text unique,
  name             text not null check (char_length(name) between 1 and 150),
  merchant         text not null check (char_length(merchant) between 1 and 150),
  need             text not null,
  compare_group    text,                               -- products in the same group are alternatives
  description      text not null check (char_length(description) between 1 and 400),
  price            numeric(9, 2) check (price > 0),
  price_is_from    boolean not null default false,
  unit             text not null default '',
  url              text not null check (url ~ '^https://'),
  verified_on      date,
  image_url        text check (image_url ~ '^https://'),
  image_permission boolean not null default false,
  notes            text not null default '',           -- private
  status           public.listing_status not null default 'pending',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  updated_by       uuid,
  constraint active_product_is_verified check (status <> 'active' or verified_on is not null)
);

-- An active affiliate link replaces the plain link AND adds the "Affiliate" label. One cannot happen without the other.
create table public.affiliate_links (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid references public.products (id) on delete cascade,
  offer_id    uuid references public.offers (id) on delete cascade,
  program     text not null check (char_length(program) between 1 and 150),
  url         text not null check (url ~ '^https://'),
  ends_on     date,
  notes       text not null default '',
  status      public.listing_status not null default 'pending',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  uuid,
  constraint one_listing check (num_nonnulls(product_id, offer_id) = 1)
);
create unique index one_active_link_per_product on public.affiliate_links (product_id) where status = 'active';
create unique index one_active_link_per_offer on public.affiliate_links (offer_id) where status = 'active';

-- An active paid placement adds the "Sponsored" label. It does not change the order of any list.
create table public.sponsored_placements (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid references public.products (id) on delete cascade,
  offer_id    uuid references public.offers (id) on delete cascade,
  sponsor     text not null check (char_length(sponsor) between 1 and 150),
  starts_on   date not null default public.site_today(),
  ends_on     date,
  notes       text not null default '',
  status      public.listing_status not null default 'pending',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  updated_by  uuid,
  constraint one_listing check (num_nonnulls(product_id, offer_id) = 1),
  constraint ends_after_start check (ends_on is null or ends_on >= starts_on)
);
create index on public.partnership_applications (created_at desc);
create index on public.partnership_applications (partner_id);
create index on public.offers (partner_id);
create index on public.sponsored_placements (product_id);
create index on public.sponsored_placements (offer_id);
create index on public.affiliate_links (product_id);
create index on public.affiliate_links (offer_id);

-- ---------- record who changed what, and slow down form spam ----------
create function public.stamp() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.updated_by := (select auth.uid());
  return new;
end $$;

create function public.limit_applications() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.partnership_applications where created_at > now() - interval '1 hour') >= 30 then
    raise exception 'Too many applications right now. Please try again later.';
  end if;
  return new;
end $$;
create trigger limit_applications before insert on public.partnership_applications for each row execute function public.limit_applications();

-- ---------- access rules ----------
alter table public.admins enable row level security;
create policy "see your own admin entry" on public.admins for select to authenticated using (user_id = (select auth.uid()));

do $$
declare t text;
begin
  foreach t in array array['business_partners', 'partnership_applications', 'offers', 'products', 'affiliate_links', 'sponsored_placements'] loop
    execute format('create trigger stamp before update on public.%I for each row execute function public.stamp()', t);
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "administrators only" on public.%I for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
  end loop;
end $$;
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

-- Visitors may only add a new application, and only these columns.
grant insert (business_name, contact_name, email, website, category, interest, proposal, extra, consent)
  on public.partnership_applications to anon, authenticated;
create policy "anyone can apply" on public.partnership_applications for insert to anon, authenticated
  with check (status = 'pending' and consent and notes = '' and partner_id is null);

revoke execute on function public.is_admin(), public.stamp(), public.limit_applications() from public, anon;
revoke execute on function public.stamp(), public.limit_applications() from authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.site_today() to authenticated;

-- ---------- what the website can read ----------
-- These views run with the owner's rights on purpose: the tables stay closed to visitors, and each view
-- shows only safe columns of entries that are active, in date and, for partner offers, backed by an agreement.
-- Supabase's advisor may point them out as "security definer views". That is expected here.
create view public.public_partners with (security_barrier = true) as
  select id, name, category, description, website, location, agreed_on
  from public.business_partners where status = 'active';

create view public.public_offers with (security_barrier = true) as
  select o.id, o.partner_id, coalesce(p.name, o.business_name) as business_name, o.kind,
         a.url is not null as affiliate,
         exists (select 1 from public.sponsored_placements s where s.offer_id = o.id and s.status = 'active'
                   and s.starts_on <= public.site_today() and (s.ends_on is null or s.ends_on >= public.site_today())) as sponsored,
         o.category, o.offer_type, o.title, o.amount, o.description, o.area, o.location, o.online, o.in_person,
         o.how_to_redeem, o.code, o.eligibility, o.ends_on, coalesce(a.url, o.url) as url, o.verified_on,
         case when o.image_permission then o.image_url end as image_url, o.show_in_relaxation
  from public.offers o
  left join public.business_partners p on p.id = o.partner_id and p.status = 'active'
  left join public.affiliate_links a on a.offer_id = o.id and a.status = 'active' and (a.ends_on is null or a.ends_on >= public.site_today())
  where o.status = 'active' and (o.ends_on is null or o.ends_on >= public.site_today())
    and (o.kind <> 'partner' or p.id is not null);

create view public.public_products with (security_barrier = true) as
  select g.id, g.name, g.merchant, g.need, g.compare_group, g.description, g.price, g.price_is_from, g.unit,
         coalesce(a.url, g.url) as url, g.verified_on, a.url is not null as affiliate,
         exists (select 1 from public.sponsored_placements s where s.product_id = g.id and s.status = 'active'
                   and s.starts_on <= public.site_today() and (s.ends_on is null or s.ends_on >= public.site_today())) as sponsored,
         case when g.image_permission then g.image_url end as image_url
  from public.products g
  left join public.affiliate_links a on a.product_id = g.id and a.status = 'active' and (a.ends_on is null or a.ends_on >= public.site_today())
  where g.status = 'active';

revoke all on public.public_partners, public.public_offers, public.public_products from anon, authenticated;
grant select on public.public_partners, public.public_offers, public.public_products to anon, authenticated;

-- ---------- after you create your own login (Authentication > Users > Add user) ----------
-- Make that login an administrator. Replace the address, then run only this line:
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.org';

-- ---------- caregiver stories ----------
-- After this file and seed.sql, run supabase/stories.sql for the Caregiver stories page.
