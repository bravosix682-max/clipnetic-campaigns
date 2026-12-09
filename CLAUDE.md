# Product Summary
## Clipnetic Campaigns Platform

A modern campaign platform for clipping and UGC content, modeled after Content Rewards and AffiliateNetwork. Brands fund campaigns, clippers connect social accounts, join campaigns, and submit post links for review and payment.

## Tech Stack
- **Frontend**: Next.js (App Router) with TypeScript
- **Design**: Tailwind CSS with custom design tokens (dark theme first, then light/system)
- **Backend**: Supabase (PostgreSQL with RLS, pg_cron, Storage)
- **Auth**: @whop/sdk for Whop integration
- **Testing**: Vitest (unit), Playwright (E2E with 390px, 820px, 1280px viewports)
- **Charts**: Custom SVG with smooth area lines and hover tooltips
- **Icons**: Consistent line icon set
- **Fonts**: Space Grotesk (UI) with Inter fallback

## Core Concepts
- Two front doors: Whop app (embedded) and public website with "Sign in with Whop"
- Shared backend database and API with same user identity across both
- Double-entry ledger system for accurate money tracking
- Bot scoring for submission review
- Two roles: Brand/Agency (funders) and Clipper (creators)

## Project Structure
- CLAUDE.md - Product summary, conventions, commands
- PROGRESS.md - Done/next/known issues tracker
- docs/ARCHITECTURE.md - Technical architecture documentation
- src/ - Application codebase

## Phase 0: Foundations
- Read Whop developer docs (platforms, OAuth, embedded apps, sandbox)
- Create project scaffold with Next.js + Tailwind
- Set up design tokens and layout shell
- Implement getActor() helper and RLS policies
- Seed initial database state
- Verify project loads in Whop and on website (admin/customer views)