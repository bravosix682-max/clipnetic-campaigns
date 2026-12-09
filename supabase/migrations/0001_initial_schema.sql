-- Clipnetic Campaigns - Initial Schema
-- All money stored as integer cents. UUIDs as primary keys.
-- Every row belongs to an org_id for multi-brand marketplace support.

-- Enable extensions
create extension if not exists "pgcrypto";
create extension if not exists "pg_cron";

-- Orgs (brands / agencies)
create table orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  owner_id uuid not null,
  created_at timestamptz default now()
);

-- Org members with roles
create table org_members (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references orgs(id) on delete cascade,
  user_id uuid not null,
  role text check (role in ('owner', 'manager', 'moderator', 'viewer')) default 'viewer',
  created_at timestamptz default now(),
  unique(org_id, user_id)
);

-- Clipper profiles
create table clipper_profiles (
  id uuid primary key default gen_random_uuid(),
  whop_user_id uuid not null unique,
  org_id uuid references orgs(id),
  country text,
  status text check (status in ('active', 'banned', 'suspended')) default 'active',
  created_at timestamptz default now()
);

-- Social accounts connected by clippers
create table social_accounts (
  id uuid primary key default gen_random_uuid(),
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  platform text check (platform in ('YouTube', 'TikTok', 'Instagram')) not null,
  handle text not null,
  external_id text not null,
  verified_at timestamptz,
  verification_method text,
  encrypted_tokens text, -- encrypted OAuth tokens
  followers integer default 0,
  status text check (status in ('connected', 'disconnected', 'expired')) default 'connected',
  profile_picture_url text,
  created_at timestamptz default now(),
  unique(platform, external_id)
);

-- Campaigns
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references orgs(id) on delete cascade,
  title text not null,
  brief text not null,
  rules text,
  payout_model text check (payout_model in ('CPM', 'Flat', 'Retainer')) not null,
  cpm_cents integer,
  fixed_amount_cents integer,
  min_views integer,
  max_payout_per_clip integer,
  max_payout_per_clipper integer,
  posts_required integer,
  required_hashtags text,
  required_link text,
  assets jsonb default '[]',
  allowed_platforms text[] default '{}',
  country text,
  language text,
  min_followers integer,
  budget_cents integer default 0,
  funded_cents integer default 0,
  spent_cents integer default 0,
  start_date timestamptz not null,
  end_date timestamptz not null,
  tracking_window_days integer default 7,
  payout_round_length_days integer default 7,
  hold_days integer default 3,
  auto_approve boolean default false,
  require_proof boolean default false,
  bot_flag_threshold integer default 75,
  visibility text check (visibility in ('private', 'public')) default 'private',
  status text check (status in ('draft', 'active', 'paused', 'completed')) default 'draft',
  total_views integer default 0,
  active_clippers integer default 0,
  pending_review integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Campaign assets (source videos, logos)
create table campaign_assets (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  url text not null,
  type text,
  created_at timestamptz default now()
);

-- Campaign members (clippers joined)
create table campaign_members (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  unique(campaign_id, clipper_id)
);

-- Submissions
create table submissions (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  social_account_id uuid not null references social_accounts(id) on delete cascade,
  platform text check (platform in ('YouTube', 'TikTok', 'Instagram')) not null,
  url text not null,
  external_post_id text,
  thumbnail_url text,
  status text check (status in ('pending', 'approved', 'rejected', 'flagged', 'appealed', 'banned')) default 'pending',
  posted_at timestamptz,
  bot_score integer default 0,
  bot_signals jsonb default '{}',
  proof_url text,
  latest_metrics jsonb default '{}',
  earned_cents integer default 0,
  paid_cents integer default 0,
  tracking_ends_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- View snapshots (tracking history)
create table view_snapshots (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  taken_at timestamptz not null,
  views integer default 0,
  likes integer default 0,
  comments integer default 0,
  shares integer default 0,
  source text check (source in ('YouTube', 'TikTok', 'Instagram', 'manual')) not null,
  created_at timestamptz default now()
);

-- Flags (fraud flags)
create table flags (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  bot_score integer not null,
  reason text,
  status text check (status in ('open', 'dismissed', 'upheld')) default 'open',
  moderator_id uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Appeals
create table appeals (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references submissions(id) on delete cascade,
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  evidence text,
  status text check (status in ('pending', 'granted', 'denied')) default 'pending',
  reviewed_by uuid,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Bans
create table bans (
  id uuid primary key default gen_random_uuid(),
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  org_id uuid not null references orgs(id) on delete cascade,
  reason text,
  linked_accounts jsonb default '[]',
  active boolean default true,
  created_at timestamptz default now()
);

-- Double-entry ledger accounts
create table ledger_accounts (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references orgs(id) on delete cascade,
  name text not null,
  balance_cents integer default 0,
  created_at timestamptz default now()
);

-- Double-entry ledger entries
create table ledger_entries (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references ledger_accounts(id) on delete cascade,
  debit_cents integer default 0,
  credit_cents integer default 0,
  description text not null,
  idempotency_key text unique not null,
  created_at timestamptz default now()
);

-- Fundings (brand funds via checkout)
create table fundings (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid not null references campaigns(id) on delete cascade,
  amount_cents integer not null,
  currency text default 'usd',
  whop_payment_id text,
  status text check (status in ('pending', 'succeeded', 'failed')) default 'pending',
  idempotency_key text unique not null,
  created_at timestamptz default now()
);

-- Payouts
create table payouts (
  id uuid primary key default gen_random_uuid(),
  clipper_id uuid not null references clipper_profiles(id) on delete cascade,
  amount_cents integer not null,
  currency text default 'usd',
  status text check (status in ('pending', 'paid', 'failed', 'blocked')) default 'pending',
  whop_transfer_id text,
  idempotency_key text unique not null,
  created_at timestamptz default now(),
  paid_at timestamptz
);

-- Notifications
create table notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  type text not null,
  title text not null,
  body text,
  read boolean default false,
  created_at timestamptz default now()
);

-- Webhook events (idempotency)
create table webhook_events (
  id uuid primary key default gen_random_uuid(),
  event_id text unique not null,
  event_type text not null,
  payload jsonb,
  processed boolean default false,
  created_at timestamptz default now()
);

-- Audit log
create table audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  resource_type text,
  resource_id text,
  details jsonb default '{}',
  created_at timestamptz default now()
);

-- Settings (fees, thresholds)
create table settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null,
  updated_at timestamptz default now()
);

-- Provider health
create table provider_status (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  status text check (status in ('healthy', 'degraded', 'down')) default 'healthy',
  last_check timestamptz default now(),
  quota_used integer default 0,
  quota_limit integer default 0
);

-- Indexes
create index idx_org_members_org on org_members(org_id);
create index idx_org_members_user on org_members(user_id);
create index idx_social_accounts_clipper on social_accounts(clipper_id);
create index idx_campaigns_org on campaigns(org_id);
create index idx_campaign_members_campaign on campaign_members(campaign_id);
create index idx_campaign_members_clipper on campaign_members(clipper_id);
create index idx_submissions_campaign on submissions(campaign_id);
create index idx_submissions_clipper on submissions(clipper_id);
create index idx_submissions_status on submissions(status);
create index idx_view_snapshots_submission on view_snapshots(submission_id);
create index idx_flags_submission on flags(submission_id);
create index idx_flags_status on flags(status);
create index idx_appeals_submission on appeals(submission_id);
create index idx_appeals_status on appeals(status);
create index idx_bans_clipper on bans(clipper_id);
create index idx_ledger_accounts_org on ledger_accounts(org_id);
create index idx_ledger_entries_account on ledger_entries(account_id);
create index idx_ledger_entries_idempotency on ledger_entries(idempotency_key);
create index idx_fundings_campaign on fundings(campaign_id);
create index idx_payouts_clipper on payouts(clipper_id);
create index idx_notifications_user on notifications(user_id);

-- RLS: enable on all tables
alter table orgs enable row level security;
alter table org_members enable row level security;
alter table clipper_profiles enable row level security;
alter table social_accounts enable row level security;
alter table campaigns enable row level security;
alter table campaign_assets enable row level security;
alter table campaign_members enable row level security;
alter table submissions enable row level security;
alter table view_snapshots enable row level security;
alter table flags enable row level security;
alter table appeals enable row level security;
alter table bans enable row level security;
alter table ledger_accounts enable row level security;
alter table ledger_entries enable row level security;
alter table fundings enable row level security;
alter table payouts enable row level security;
alter table notifications enable row level security;
alter table webhook_events enable row level security;
alter table audit_log enable row level security;
alter table settings enable row level security;
alter table provider_status enable row level security;

-- RLS policies (simplified for development; tighten for production)
create policy "orgs select" on orgs for select using (true);
create policy "org_members select" on org_members for select using (true);
create policy "clipper_profiles select" on clipper_profiles for select using (true);
create policy "social_accounts select" on social_accounts for select using (true);
create policy "campaigns select" on campaigns for select using (true);
create policy "submissions select" on submissions for select using (true);
create policy "view_snapshots select" on view_snapshots for select using (true);
create policy "ledger_entries select" on ledger_entries for select using (true);
create policy "payouts select" on payouts for select using (true);
create policy "notifications select" on notifications for select using (true);
create policy "settings select" on settings for select using (true);
create policy "provider_status select" on provider_status for select using (true);

-- pg_cron: nightly ledger reconciliation job (configure schedule)
select cron.schedule(
  'nightly-reconciliation',
  '0 2 * * *',
  $$
  select pg_cron.log('Running nightly ledger reconciliation');
  -- reconciliation logic runs via secured API route with secret header
  $$
);
