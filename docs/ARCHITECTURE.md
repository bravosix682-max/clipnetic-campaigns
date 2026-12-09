# Clipnetic Campaigns — Architecture

## Overview
Campaign platform for clipping and UGC content. Two front doors (Whop embedded app + public website with Sign in with Whop), one shared backend (Supabase Postgres + Next.js API routes). All money tracked in a double-entry ledger.

## Tech Stack
- Next.js (App Router, TypeScript), Tailwind CSS
- Supabase: Postgres, RLS, pg_cron, Storage
- Whop SDK: verifyUserToken, checkAccess, OAuth PKCE, payout portal
- Vitest (unit), Playwright (E2E at 390px/820px/1280px)
- Custom SVG charts, Space Grotesk font

## Directory Layout
```
src/app/             # Next.js App Router pages (layout.tsx, page.tsx)
src/components/
  layout/            # shared shell, sidebar, top bar
  brand/             # Brand/Agency dashboard (Image 1 layout)
  clipper/           # Clipper/Creator dashboard (Image 2 layout)
  shared/            # charts, form primitives
  icons/             # line icon set
  landing/           # public marketing page
  admin/             # platform admin console
src/lib/
  mockStore.ts       # in-memory state (dev; replace with Supabase)
  ledger.ts          # double-entry ledger engine
  whop.ts            # Whop SDK wrappers
src/types/index.ts   # TypeScript domain types
supabase/migrations/ # SQL schema
tests/               # Vitest + Playwright
```

## Core Modules

### getActor() (src/lib/whop.ts)
Returns `{ whopUserId, source: 'embed' | 'web', orgRoles }`. Used by every server route. Whop embedded apps use `verifyUserToken(headers())` + `checkAccess`. Website uses "Sign in with Whop" OAuth PKCE with a signed httpOnly session cookie.

### Double-Entry Ledger (src/lib/ledger.ts)
Every cent has a debit and a credit. `idempotency_key` enforced on `ledger_entries` (unique). Payouts, fundings, and platform fees each write their own ledger entries. Nightly pg_cron job reconciles against Whop balances.

### Bot Score (src/lib/mockStore.ts)
`computeBotScore(submission)` returns 0–100 from signals: view velocity, engagement anomaly, follower ratio, view drop. Threshold is campaign's `bot_flag_threshold` (default 75). Score is an estimate, never labelled "fake".

## Data Model (Key Tables)
- `orgs` — brand/agency orgs (multi-tenant from day one)
- `org_members` — roles: owner, manager, moderator, viewer
- `clipper_profiles` — whop_user_id, country, status
- `social_accounts` — platform, handle, external_id, encrypted_tokens, followers
- `campaigns` — settings, budget, payout model, dates
- `submissions` — status, bot_score, earned_cents, paid_cents
- `view_snapshots` — per-check metrics with timestamp
- `ledger_accounts`, `ledger_entries` — double-entry money
- `fundings`, `payouts` — Whop checkout & transfers
- `flags`, `appeals`, `bans` — fraud/review workflow
- `notifications`, `webhook_events`, `audit_log`, `settings`, `provider_status`

## Money Flow
1. Brand funds campaign via Whop checkout → `payment.succeeded` webhook → credit campaign budget in ledger
2. Clipper gets Whop subaccount (external id = our user id), completes Whop identity + payout setup
3. We pay clipper via `transfers.create` (platform account → clipper subaccount), unique idempotency key per payout
4. Platform fee computed in code, recorded as its own ledger entries
5. Earnings accrue during earning period (default 7 days) + hold (default 3 days). Only unflagged submissions pay.

## Feature Flags
- `LIVE_PAYMENTS=false` (sandbox). Kill switch in admin console pauses all payouts.
- Platform fee: configurable percent from brands; optionally from clippers (default clipper pays Whop payout fees).

## Routes
- `/brand/*` — Brand/Agency dashboard
- `/clipper/*` — Clipper/Creator dashboard
- `/admin/*` — Platform admin console
- `/api/webhooks/whop` — verified webhook handler (idempotent)
- `/api/payouts`, `/api/fundings` — money routes (server-authorized, idempotency keys)

## Themes
Dark first (#0b0807 bg, #191310 panel), Light and System themes via Settings. Accent gradient violet (#a855f7) → cyan (#06b6d4) used for both Brand and Clipper sides.

## Phases
- Phase 0: shell, design tokens, layout, theme, getActor, migrations, seed
- Phase 1: private campaigns, wizard, join, submit, YouTube tracking, review, ledger, sandbox payouts
- Phase 2: website Sign in with Whop, TikTok/Instagram, bot score v1, flags, appeals, admin console
- Phase 3: public discovery, agency workspaces, exports, pool campaigns
