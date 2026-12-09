'use client';

import React, { useState } from 'react';
import { CustomAreaChart } from '@/components/shared/CustomAreaChart';

export const LandingPage: React.FC = () => {
  const [role, setRole] = useState<'brand' | 'clipper'>('brand');

  const campaignCards = [
    { id: 'camp_001', cover_image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=250&fit=crop', brand_name: 'Nexa', title: 'Summer Creator Sprint', payout: '$1.00 per 1,000 views', budget_progress: 67, platforms: ['YouTube Shorts', 'TikTok', 'Instagram Reels'], tags: ['Lifestyle', 'Travel'] },
    { id: 'camp_002', cover_image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=250&fit=crop', brand_name: 'Stripe', title: 'The Founder Files', payout: '$250 per approved post', budget_progress: 50, platforms: ['YouTube Shorts', 'TikTok'], tags: ['Business', 'Entrepreneurship'] },
    { id: 'camp_003', cover_image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop', brand_name: 'Razer', title: 'Level Up Gaming', payout: '$1.50 per 1,000 views', budget_progress: 60, platforms: ['YouTube Shorts', 'TikTok', 'Instagram Reels'], tags: ['Gaming', 'Tech'] },
    { id: 'camp_004', cover_image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop', brand_name: 'Gympass', title: 'Move Better Daily', payout: '$0.75 per 1,000 views', budget_progress: 40, platforms: ['YouTube Shorts', 'TikTok', 'Instagram Reels'], tags: ['Fitness', 'Health'] },
  ];

  const reachData = [200000, 320000, 290000, 410000, 380000, 350000, 482000];
  const reachLabels = ['Apr 21', 'Apr 22', 'Apr 23', 'Apr 24', 'Apr 25', 'Apr 26', 'Apr 27'];

  return (
    <div className="min-h-screen bg-[#0c0a12] text-textPrimary font-sans antialiased overflow-x-hidden">
      <header className="h-20 border-b border-[#261e35]/50 bg-[#14101e]/80 backdrop-blur-xl px-6 md:px-12 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-black text-white text-lg shadow-lg shadow-[#a855f7]/30">C</div>
          <span className="text-xl font-black tracking-tight text-white">Clipnetic</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-textMuted">
          <a href="#how" className="hover:text-white transition-colors">How it works</a>
          <a href="#campaigns" className="hover:text-white transition-colors">Campaigns</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="/brand" className="px-4 py-2 text-sm font-medium text-white hover:bg-white/10 rounded-xl transition-all">Brand Dashboard</a>
          <a href="/clipper" className="px-4 py-2 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] hover:opacity-90 text-white text-sm font-semibold rounded-xl shadow-lg shadow-[#a855f7]/20 transition-all">Clipper Dashboard</a>
        </div>
      </header>

      <section className="relative px-6 md:px-12 py-16 md:py-24 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-[50%] w-[800px] h-[400px] bg-gradient-to-r from-[#a855f7]/20 to-[#06b6d4]/20 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#201830] border border-[#3b2d55] rounded-full text-xs font-semibold text-textMuted mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Trusted by 500+ creators and agencies
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white leading-tight">
            {role === 'brand'
              ? (<>Launch clipping campaigns<br />that grow your brand</>)
              : (<>Turn clips into cash.<br />Fast payouts, real campaigns.</>)}
          </h1>
          <p className="mt-6 text-lg text-textMuted max-w-2xl mx-auto leading-relaxed">
            {role === 'brand'
              ? 'Fund campaigns, connect with creators, and drive millions of views. Pay per view, per post, or retainer — with built-in fraud protection.'
              : 'Join top campaigns, submit your best clips, and earn per view or per post. Real-time tracking, transparent payments, instant withdrawals.'}
          </p>
          <div className="mt-10 flex justify-center">
            <div className="flex bg-[#181325] border border-[#261e35] p-1.5 rounded-2xl">
              <button
                onClick={() => setRole('brand')}
                className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all ${role === 'brand' ? 'bg-gradient-to-r from-[#a855f7] to-[#06b6d4] text-white shadow-lg' : 'text-textMuted hover:text-white'}`}
              >
                I&apos;m a Brand / Agency
              </button>
              <button
                onClick={() => setRole('clipper')}
                className={`px-6 py-3 text-sm font-semibold rounded-xl transition-all ${role === 'clipper' ? 'bg-gradient-to-r from-[#a855f7] to-[#06b6d4] text-white shadow-lg' : 'text-textMuted hover:text-white'}`}
              >
                I&apos;m a Clipper / Creator
              </button>
            </div>
          </div>
          <div className="mt-12 flex gap-4 justify-center">
            <a href={role === 'brand' ? '/brand' : '/clipper'} className="px-8 py-4 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] hover:opacity-90 text-white font-bold rounded-xl shadow-xl shadow-[#a855f7]/25 transition-all">
              {role === 'brand' ? 'Start a Campaign' : 'Find Campaigns'}
            </a>
            <a href="#how" className="px-8 py-4 bg-[#181325] border border-[#261e35] hover:bg-[#201830] text-white font-semibold rounded-xl transition-all">
              See How It Works
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-b border-[#261e35] bg-[#14101e] px-6 md:px-12 py-10">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            ['12.4M+', 'Total views tracked'],
            ['$842K', 'Paid to creators'],
            ['500+', 'Active clippers'],
            ['120+', 'Campaigns launched'],
          ].map(([v, l]) => (
            <div key={l} className="text-center">
              <p className="text-3xl font-black text-white">{v}</p>
              <p className="text-xs text-textMuted font-medium mt-1 uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">How it works</h2>
          <p className="text-center text-textMuted max-w-xl mx-auto mb-12">Three simple steps to turn content into revenue</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '1', t: role === 'brand' ? 'Create a Campaign' : 'Join a Campaign', d: role === 'brand' ? 'Set your budget, payout rate, and brief. Fund instantly via Whop checkout. Your campaign goes live in minutes.' : 'Browse campaigns matching your niche. Connect your TikTok, Instagram, or YouTube account and join in seconds.' },
              { n: '2', t: role === 'brand' ? 'Review Submissions' : 'Submit Your Clips', d: role === 'brand' ? 'Clippers submit content. We automatically track views and score for fraud. Approve, reject, or bulk review in one click.' : 'Paste your post link. Views are tracked automatically every few hours. Watch your earnings grow in real time.' },
              { n: '3', t: role === 'brand' ? 'Pay & Grow' : 'Get Paid Fast', d: role === 'brand' ? 'Payouts happen automatically after the hold period. See exactly what drove growth — every view, every dollar accounted for.' : 'Earn per 1,000 views, per post, or retainer. Withdraw anytime to your Whop wallet. Transparent ledger, always.' },
            ].map((s) => (
              <div key={s.n} className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6 hover:border-[#3b2d55] transition-all">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-black text-white mb-4">{s.n}</div>
                <h3 className="font-bold text-white mb-2">{s.t}</h3>
                <p className="text-sm text-textMuted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="campaigns" className="px-6 md:px-12 py-20 bg-[#14101e] border-t border-b border-[#261e35]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">Live campaign examples</h2>
          <p className="text-center text-textMuted max-w-xl mx-auto mb-12">Real campaigns, real creators, real earnings</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {campaignCards.map((c) => (
              <div key={c.id} className="bg-[#0c0a12] border border-[#261e35] rounded-2xl overflow-hidden hover:border-[#3b2d55] transition-all">
                <div className="relative h-32">
                  <img src={c.cover_image} alt={c.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-black/60 backdrop-blur px-2 py-1 rounded-md text-[10px] font-bold text-white">{c.brand_name}</div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white text-sm mb-2">{c.title}</h3>
                  <div className="w-full bg-[#181325] h-1.5 rounded-full overflow-hidden mb-2">
                    <div className="bg-gradient-to-r from-[#a855f7] to-[#06b6d4] h-full" style={{ width: `${c.budget_progress}%` }} />
                  </div>
                  <p className="text-[10px] text-textMuted mb-3">Budget {c.budget_progress}% of $15,000</p>
                  <p className="text-sm font-bold text-white mb-2">{c.payout}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {c.platforms.map((p) => (
                      <span key={p} className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-[#201830] border border-[#3b2d55] text-textMuted">{p}</span>
                    ))}
                  </div>
                  <div className="flex gap-1.5 mb-3">
                    {c.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 text-[10px] font-medium rounded-md bg-[#181325] border border-[#261e35] text-textMuted">{t}</span>
                    ))}
                  </div>
                  <a href="/clipper" className="block w-full text-center py-2 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] hover:opacity-90 text-white text-xs font-bold rounded-xl transition-all">
                    Join campaign
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-16 bg-[#14101e]">
        <div className="max-w-6xl mx-auto bg-[#0c0a12] border border-[#261e35] rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white">Reach</h2>
            <span className="text-xs text-textMuted">2.84M total views</span>
          </div>
          <CustomAreaChart data={reachData} labels={reachLabels} height={160} color="#a855f7" fillGradient={['rgba(168, 85, 247, 0.35)', 'rgba(6, 182, 212, 0.0)']} tooltipSuffix=" views" />
        </div>
      </section>

      <section id="features" className="px-6 md:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">Built for creators & brands</h2>
          <p className="text-center text-textMuted max-w-xl mx-auto mb-12">Everything you need to run clipping campaigns at scale</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Automatic view tracking', desc: 'Views, likes, and shares tracked every 6 hours via official APIs. No manual reporting, no fake numbers.' },
              { title: 'Fraud protection', desc: 'Bot scoring detects anomalies in view patterns, engagement ratios, and account behavior. Human review when needed.' },
              { title: 'Instant payouts', desc: 'Earnings clear after a 3-day hold. Withdraw anytime to your Whop wallet or bank account.' },
              { title: 'Multiple payout models', desc: 'CPM per 1,000 views, flat rate per post, or monthly retainer. Flexible for any campaign goal.' },
              { title: 'Real-time leaderboards', desc: 'See top creators ranked by views and earnings. Stay motivated with live competition.' },
              { title: 'Transparent ledger', desc: 'Every cent tracked in a double-entry ledger. Full audit trail from funding to payout.' },
            ].map((f) => (
              <div key={f.title} className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6 hover:border-[#3b2d55] transition-all">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h3 className="font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-textMuted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-6 md:px-12 py-20 bg-[#14101e] border-t border-b border-[#261e35]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              { q: 'How do I get paid?', a: "Earnings accumulate during the tracking window (7 or 30 days), then clear after a 3-day hold. Withdraw anytime via your Whop wallet. Payouts are processed through Whop's secure payment rails." },
              { q: 'Which platforms are supported?', a: 'YouTube (Shorts & videos), TikTok, and Instagram Reels. Views are tracked via official APIs for accuracy and compliance.' },
              { q: 'What is the bot score?', a: 'An automated fraud detection score (0-100) based on view velocity, engagement ratios, and account history. High scores trigger manual review. The score is an estimate to help moderators — never a definitive label.' },
              { q: 'Can I run multiple campaigns?', a: 'Yes. Brands can launch unlimited campaigns. Clippers can join multiple campaigns simultaneously and submit to each.' },
              { q: 'What are the fees?', a: 'Platform fee is configurable (default 5% from brands). Whop payout fees apply on withdrawals. All fees are transparent and shown before you confirm.' },
              { q: 'How long does tracking last?', a: 'Default 7 days, configurable to 30 days. Views are checked every 6 hours in the first 3 days, then daily until tracking ends.' },
            ].map((item) => (
              <details key={item.q} className="bg-[#0c0a12] border border-[#261e35] rounded-2xl p-5 group">
                <summary className="font-semibold text-white cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <svg className="w-5 h-5 text-textMuted group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <p className="mt-3 text-sm text-textMuted leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-12 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-textMuted mb-8">Join hundreds of creators and brands already growing with Clipnetic.</p>
          <a href={role === 'brand' ? '/brand' : '/clipper'} className="inline-block px-8 py-4 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] hover:opacity-90 text-white font-bold rounded-xl shadow-xl shadow-[#a855f7]/25 transition-all">
            {role === 'brand' ? "Launch a Campaign — It's Free" : 'Browse Campaigns'}
          </a>
        </div>
      </section>

      <footer className="border-t border-[#261e35] bg-[#14101e] px-6 md:px-12 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-black text-white">C</div>
              <span className="font-bold text-white">Clipnetic Campaigns</span>
            </div>
            <p className="text-sm text-textMuted max-w-xs">The campaign platform for clipping and UGC content. Built for creators, brands, and agencies.</p>
          </div>
          <div className="flex gap-12 text-sm">
            <div>
              <p className="font-semibold text-white mb-3">Product</p>
              <ul className="space-y-2 text-textMuted">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#campaigns" className="hover:text-white">Campaigns</a></li>
                <li><a href="/brand" className="hover:text-white">Brand Dashboard</a></li>
                <li><a href="/clipper" className="hover:text-white">Clipper Dashboard</a></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-3">Legal</p>
              <ul className="space-y-2 text-textMuted">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-[#261e35] text-center text-xs text-textMuted">
          &copy; {new Date().getFullYear()} Clipnetic Campaigns. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
