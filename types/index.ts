export type Platform = 'YouTube' | 'TikTok' | 'Instagram';

export interface Campaign {
  id: string;
  org_id: string;
  title: string;
  brief: string;
  rules: string;
  payout_model: 'CPM' | 'Flat' | 'Retainer';
  cpm_cents?: number;
  fixed_amount_cents?: number;
  min_views?: number;
  max_payout_per_clip?: number;
  max_payout_per_clipper?: number;
  posts_required?: number;
  required_hashtags?: string;
  required_link?: string;
  assets?: string[];
  allowed_platforms: Platform[];
  country?: string;
  language?: string;
  min_followers?: number;
  budget_cents: number;
  start_date: string;
  end_date: string;
  tracking_window_days: number;
  payout_round_length_days: number;
  hold_days: number;
  auto_approve: boolean;
  require_proof: boolean;
  bot_flag_threshold: number;
  visibility: 'private' | 'public';
  roster?: string[];
  status: 'draft' | 'active' | 'paused' | 'completed';
  funded_cents: number;
  spent_cents: number;
  remaining_cents: number;
  total_views: number;
  active_clippers: number;
  pending_review: number;
  created_at: string;
  updated_at: string;
}

export interface ClipperProfile {
  id: string;
  whop_user_id: string;
  org_id?: string;
  country?: string;
  status: 'active' | 'banned' | 'suspended';
  created_at: string;
}

export interface SocialAccount {
  id: string;
  clipper_id: string;
  platform: Platform;
  handle: string;
  external_id: string;
  verified_at?: string;
  verification_method?: string;
  encrypted_tokens?: string;
  followers: number;
  status: 'connected' | 'disconnected' | 'expired';
  profile_picture_url?: string;
  created_at: string;
}

export interface Submission {
  id: string;
  campaign_id: string;
  clipper_id: string;
  social_account_id: string;
  platform: Platform;
  url: string;
  external_post_id?: string;
  thumbnail_url?: string;
  status: 'pending' | 'approved' | 'rejected' | 'flagged' | 'appealed' | 'banned';
  posted_at?: string;
  bot_score: number;
  bot_signals?: Record<string, any>;
  proof_url?: string;
  latest_metrics?: Record<string, any>;
  earned_cents: number;
  paid_cents: number;
  tracking_ends_at?: string;
  created_at: string;
  updated_at: string;
}

export interface ViewSnapshot {
  id: string;
  submission_id: string;
  taken_at: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  source: 'YouTube' | 'TikTok' | 'Instagram' | 'manual';
}

export interface LedgerEntry {
  id: string;
  account_id: string;
  debit_cents: number;
  credit_cents: number;
  description: string;
  idempotency_key: string;
  created_at: string;
}

export interface Payout {
  id: string;
  clipper_id: string;
  amount_cents: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed' | 'blocked';
  whop_transfer_id?: string;
  idempotency_key: string;
  created_at: string;
}

export interface BotScore {
  score: number; // 0-100
  signals: Record<string, number>;
  flagged: boolean;
  reason?: string;
}

export interface Org {
  id: string;
  name: string;
  slug: string;
  owner_id: string;
  created_at: string;
}

export interface OrgMember {
  id: string;
  org_id: string;
  user_id: string;
  role: 'owner' | 'manager' | 'moderator' | 'viewer';
  created_at: string;
}

export interface ClipWithMetrics extends Submission {
  clipper_name: string;
  clipper_picture: string;
  platform_logo: string;
  engagement_rate: number;
  estimated_payout: number;
}

export interface TopClipper {
  rank: number;
  name: string;
  picture: string;
  earnings: number;
}

export interface RecentClip {
  id: string;
  title: string;
  platform: Platform;
  views: number;
  status: 'Approved' | 'Pending review' | 'Flagged' | 'Rejected';
  earnings: number;
  thumbnail: string;
}

export interface CampaignCard {
  id: string;
  cover_image: string;
  brand_name: string;
  title: string;
  payout: string;
  budget_progress: number;
  platforms: Platform[];
  tags: string[];
  join_url: string;
  logo?: string;
}

export interface AuthState {
  whopUserId: string | null;
  source: 'embed' | 'web' | null;
  orgRoles: Record<string, 'owner' | 'manager' | 'moderator' | 'viewer'>;
  isAuthenticated: boolean;
}
