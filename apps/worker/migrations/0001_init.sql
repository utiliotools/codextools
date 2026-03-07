create table if not exists categories (
  id integer primary key autoincrement,
  slug text unique not null,
  name text not null,
  intro text not null,
  methodology text not null,
  updated_at text not null,
  status text not null default 'draft'
);
create table if not exists affiliate_programs (
  id integer primary key autoincrement,
  name text not null,
  network text not null,
  disclosure text not null
);
create table if not exists offers (
  id integer primary key autoincrement,
  category_id integer not null,
  affiliate_program_id integer,
  slug text unique not null,
  name text not null,
  summary text not null,
  pros text not null,
  cons text not null,
  target_url text not null,
  link_mode text not null default 'affiliate',
  status text not null default 'draft',
  updated_at text not null,
  last_verified_at text not null,
  foreign key(category_id) references categories(id)
);
create table if not exists offer_affiliate_links (
  id integer primary key autoincrement,
  offer_id integer not null,
  network text not null,
  base_url text not null,
  foreign key(offer_id) references offers(id)
);
create table if not exists clicks (
  id integer primary key autoincrement,
  click_id text unique not null,
  offer_slug text not null,
  path text not null,
  created_at text not null
);
create table if not exists leads (
  id integer primary key autoincrement,
  name text not null,
  email text not null,
  phone text,
  category_slug text not null,
  offer_slug text,
  message text,
  status text not null,
  created_at text not null
);
create table if not exists consent_log (
  id integer primary key autoincrement,
  consent_state text not null,
  policy_version text not null,
  created_at text not null
);
create table if not exists jobs (
  id integer primary key autoincrement,
  type text not null,
  payload text not null,
  status text not null,
  created_at text not null
);
create table if not exists admin_users (
  id integer primary key autoincrement,
  email text unique not null,
  password_hash text not null,
  created_at text not null
);
create table if not exists admin_sessions (
  id integer primary key autoincrement,
  user_id integer not null,
  token text unique not null,
  expires_at text not null,
  created_at text not null,
  foreign key(user_id) references admin_users(id)
);
create table if not exists admin_audit (
  id integer primary key autoincrement,
  user_id integer,
  action text not null,
  entity text not null,
  entity_id text,
  metadata text,
  created_at text not null
);

create index if not exists idx_categories_slug on categories(slug);
create index if not exists idx_offers_slug on offers(slug);
create index if not exists idx_offers_category on offers(category_id);
create index if not exists idx_clicks_ts on clicks(created_at);
create index if not exists idx_leads_ts on leads(created_at);
create index if not exists idx_leads_category on leads(category_slug);
