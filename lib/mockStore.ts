import type {
  Campaign, ClipperProfile, SocialAccount, Submission, ViewSnapshot,
  LedgerEntry, Payout, BotScore, Org, OrgMember, ClipWithMetrics,
  TopClipper, RecentClip, CampaignCard,
} from '@/types/index';

const ADMIN_CLIPPER_ID = 'clipper_admin_001';
const BRAND_ORG_ID = 'org_brand_001';
const BRAND_USER_ID = 'user_brand_001';

let state: {
  campaigns: Campaign[];
  clippers: ClipperProfile[];
  socialAccounts: SocialAccount[];
  submissions: Submission[];
  viewSnapshots: ViewSnapshot[];
  ledger: LedgerEntry[];
  payouts: Payout[];
  orgs: Org[];
  orgMembers: OrgMember[];
};

function initState() {
  state = {
    campaigns: [
      {
        id: 'camp_001',
        org_id: BRAND_ORG_ID,
        title: 'Summer Creator Sprint',
        brief: 'Create short-form videos showcasing summer lifestyle moments.',
        rules: 'Post at least once per week. Include #SummerSprint in caption.',
        payout_model: 'CPM',
        cpm_cents: 100,
        min_views: 1000,
        max_payout_per_clip: 10000,
        required_hashtags: '#SummerSprint',
        allowed_platforms: ['YouTube', 'TikTok', 'Instagram'],
        min_followers: 1000,
        budget_cents: 1000000,
        start_date: '2026-04-21',
        end_date: '2026-04-28',
        tracking_window_days: 7,
        payout_round_length_days: 7,
        hold_days: 3,
        auto_approve: false,
        require_proof: false,
        bot_flag_threshold: 75,
        visibility: 'public',
        status: 'active',
        funded_cents: 1000000,
        spent_cents: 676000,
        remaining_cents: 324000,
        total_views: 2840000,
        active_clippers: 3,
        pending_review: 24,
        created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        updated_at: new Date().toISOString(),
      },
    ],
    clippers: [
      { id: ADMIN_CLIPPER_ID, whop_user_id: 'user_clipper_001', org_id: BRAND_ORG_ID, country: 'US', status: 'active', created_at: new Date().toISOString() },
    ],
    socialAccounts: [
      { id: 'sa_001', clipper_id: ADMIN_CLIPPER_ID, platform: 'YouTube', handle: '@jasminelei', external_id: 'yt_001', verified_at: new Date().toISOString(), followers: 124000, status: 'connected', created_at: new Date().toISOString() },
    ],
    submissions: [
      {
        id: 'sub_001', campaign_id: 'camp_001', clipper_id: ADMIN_CLIPPER_ID, social_account_id: 'sa_001',
        platform: 'YouTube', url: 'https://youtube.com/shorts/abc123', external_post_id: 'abc123',
        thumbnail_url: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=200&h=200&fit=crop',
        status: 'pending', posted_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        bot_score: 23, earned_cents: 1240, paid_cents: 0, tracking_ends_at: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString(),
      },
      {
        id: 'sub_002', campaign_id: 'camp_001', clipper_id: ADMIN_CLIPPER_ID, social_account_id: 'sa_001',
        platform: 'TikTok', url: 'https://tiktok.com/@jasminelei/video/xyz789', external_post_id: 'xyz789',
        thumbnail_url: 'https://images.unsplash.com/photo-1527020677219-7e77a37f7e44?w=200&h=200&fit=crop',
        status: 'pending', posted_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        bot_score: 18, earned_cents: 980, paid_cents: 0, tracking_ends_at: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString(),
      },
      {
        id: 'sub_003', campaign_id: 'camp_001', clipper_id: ADMIN_CLIPPER_ID, social_account_id: 'sa_001',
        platform: 'Instagram', url: 'https://instagram.com/reels/pqr321', external_post_id: 'pqr321',
        thumbnail_url: 'https://images.unsplash.com/photo-1543198644-1ef00e32e8c9?w=200&h=200&fit=crop',
        status: 'pending', posted_at: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(),
        bot_score: 67, earned_cents: 760, paid_cents: 0, tracking_ends_at: new Date(Date.now() + 6.5 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date(Date.now() - 0.5 * 24 * 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString(),
      },
      {
        id: 'sub_004', campaign_id: 'camp_001', clipper_id: ADMIN_CLIPPER_ID, social_account_id: 'sa_001',
        platform: 'YouTube', url: 'https://youtube.com/shorts/def456', external_post_id: 'def456',
        thumbnail_url: 'https://images.unsplash.com/photo-1509062322223-d2e5a5a1a0e4?w=200&h=200&fit=crop',
        status: 'pending', posted_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        bot_score: 12, earned_cents: 610, paid_cents: 0, tracking_ends_at: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString(),
        created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString(),
      },
    ],
    viewSnapshots: [
      { id: 'vs_001', submission_id: 'sub_001', taken_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), views: 124000, likes: 8900, comments: 450, shares: 120, source: 'YouTube' },
      { id: 'vs_002', submission_id: 'sub_002', taken_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), views: 98000, likes: 5400, comments: 210, shares: 89, source: 'TikTok' },
      { id: 'vs_003', submission_id: 'sub_003', taken_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), views: 76000, likes: 3200, comments: 180, shares: 67, source: 'Instagram' },
      { id: 'vs_004', submission_id: 'sub_004', taken_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(), views: 61000, likes: 4100, comments: 190, shares: 54, source: 'YouTube' },
    ],
    ledger: [
      { id: 'ledger_001', account_id: BRAND_ORG_ID, debit_cents: 0, credit_cents: 1000000, description: 'Brand funded campaign Summer Creator Sprint', idempotency_key: 'fund_camp_001_001', created_at: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString() },
      { id: 'ledger_002', account_id: 'clip_001', debit_cents: 0, credit_cents: 1240, description: 'Earnings credit for sub_001', idempotency_key: 'earn_sub_001_001', created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
      { id: 'ledger_003', account_id: BRAND_ORG_ID, debit_cents: 676000, credit_cents: 0, description: 'Spending reserve for approved clips', idempotency_key: 'reserve_camp_001_001', created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    ],
    payouts: [],
    orgs: [
      { id: BRAND_ORG_ID, name: 'Halonetic Media', slug: 'halonetic-media', owner_id: BRAND_USER_ID, created_at: new Date().toISOString() },
    ],
    orgMembers: [
      { id: 'om_001', org_id: BRAND_ORG_ID, user_id: BRAND_USER_ID, role: 'owner', created_at: new Date().toISOString() },
    ],
  };
}
initState();

export const mockStore = {
  getCampaigns: () => state.campaigns,
  getCampaignById: (id: string) => state.campaigns.find(c => c.id === id),
  createCampaign: (campaign: Omit<Campaign, 'id' | 'created_at' | 'updated_at'>) => {
    const c: Campaign = { ...campaign, id: `camp_${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    state.campaigns.push(c);
    return c;
  },
  updateCampaign: (id: string, patch: Partial<Campaign>) => {
    const idx = state.campaigns.findIndex(c => c.id === id);
    if (idx === -1) return null;
    state.campaigns[idx] = { ...state.campaigns[idx], ...patch, updated_at: new Date().toISOString() };
    return state.campaigns[idx];
  },
  getClippers: () => state.clippers,
  getClippersByOrg: (orgId: string) => state.clippers.filter(c => c.org_id === orgId),
  getSocialAccounts: () => state.socialAccounts,
  getSocialAccountsByClipper: (clipperId: string) => state.socialAccounts.filter(s => s.clipper_id === clipperId),
  createSocialAccount: (account: Omit<SocialAccount, 'id' | 'created_at'>) => {
    const a: SocialAccount = { ...account, id: `sa_${Date.now()}`, created_at: new Date().toISOString() };
    state.socialAccounts.push(a);
    return a;
  },
  getSubmissions: () => state.submissions,
  getSubmissionsByCampaign: (campaignId: string) => state.submissions.filter(s => s.campaign_id === campaignId),
  getSubmissionsByClipper: (clipperId: string) => state.submissions.filter(s => s.clipper_id === clipperId),
  createSubmission: (sub: Omit<Submission, 'id' | 'created_at' | 'updated_at'>) => {
    const s: Submission = { ...sub, id: `sub_${Date.now()}`, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    state.submissions.push(s);
    return s;
  },
  updateSubmission: (id: string, patch: Partial<Submission>) => {
    const idx = state.submissions.findIndex(s => s.id === id);
    if (idx === -1) return null;
    state.submissions[idx] = { ...state.submissions[idx], ...patch, updated_at: new Date().toISOString() };
    return state.submissions[idx];
  },
  getViewSnapshots: (submissionId?: string) => submissionId ? state.viewSnapshots.filter(v => v.submission_id === submissionId) : state.viewSnapshots,
  createViewSnapshot: (snapshot: Omit<ViewSnapshot, 'id'>) => {
    const v: ViewSnapshot = { ...snapshot, id: `vs_${Date.now()}` };
    state.viewSnapshots.push(v);
    return v;
  },
  getLedger: () => state.ledger,
  createLedgerEntry: (entry: Omit<LedgerEntry, 'id' | 'created_at'>) => {
    const e: LedgerEntry = { ...entry, id: `ledger_${Date.now()}`, created_at: new Date().toISOString() };
    state.ledger.push(e);
    return e;
  },
  getPayouts: () => state.payouts,
  getPayoutsByClipper: (clipperId: string) => state.payouts.filter(p => p.clipper_id === clipperId),
  createPayout: (payout: Omit<Payout, 'id' | 'created_at'>) => {
    const p: Payout = { ...payout, id: `pay_${Date.now()}`, created_at: new Date().toISOString() };
    state.payouts.push(p);
    return p;
  },
  getOrgMembers: (orgId: string) => state.orgMembers.filter(m => m.org_id === orgId),
};

export const computeBotScore = (submission: Submission): BotScore => {
  const signals: Record<string, number> = {};
  let score = 0;

  const viewsPerHour = submission.latest_metrics?.views || submission.earned_cents * 100;
  signals['viewVelocity'] = Math.min(Math.max(viewsPerHour / 10000, 0), 40);

  const engagementRate = (submission.latest_metrics?.engagement_rate || 4.5);
  signals['engagementAnomaly'] = engagementRate < 2 ? 30 : engagementRate < 3 ? 15 : 5;

  const followerRatio = submission.latest_metrics?.followerRatio || 0.5;
  signals['followerRatio'] = followerRatio > 1 ? 35 : followerRatio > 0.5 ? 20 : 5;

  const viewDrop = submission.latest_metrics?.viewDrop || 0;
  signals['viewDrop'] = viewDrop > 0.3 ? 40 : viewDrop > 0.1 ? 20 : 0;

  score = Math.min(Math.round(signals['viewVelocity'] + signals['engagementAnomaly'] + signals['followerRatio'] + signals['viewDrop']), 100);

  return { score, signals, flagged: score >= 75, reason: score >= 75 ? 'High bot score detected' : undefined };
};

export const formatCurrency = (cents: number) => (cents / 100).toFixed(2);

export const getCampaignMetrics = (campaignId: string) => {
  const subs = state.submissions.filter(s => s.campaign_id === campaignId);
  const totalViews = subs.reduce((sum, s) => sum + (s.latest_metrics?.views || 0), 0);
  const totalEarned = subs.reduce((sum, s) => sum + s.earned_cents, 0);
  const pendingReview = subs.filter(s => s.status === 'pending').length;
  return { totalViews, totalEarned, pendingReview, submissionCount: subs.length };
};

export const getClipperEarnings = (clipperId: string) => {
  const subs = state.submissions.filter(s => s.clipper_id === clipperId);
  return {
    pending: subs.reduce((sum, s) => sum + s.earned_cents, 0),
    cleared: subs.reduce((sum, s) => sum + s.paid_cents, 0),
    total: subs.reduce((sum, s) => sum + s.earned_cents + s.paid_cents, 0),
  };
};
