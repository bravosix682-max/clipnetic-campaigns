'use client';

import React, { useState } from 'react';
import { CustomAreaChart } from '@/components/shared/CustomAreaChart';
import { mockStore } from '@/lib/mockStore';
import type { CampaignCard, Platform } from '@/types';

export const ClipperDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'discover' | 'myclips' | 'accounts' | 'earnings' | 'appeals' | 'notifications' | 'settings'>('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState<Platform | 'All'>('All');

  const campaignCards: CampaignCard[] = [
    { id: 'camp_001', cover_image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=250&fit=crop', brand_name: 'Clipnetic', title: 'Summer Creator Sprint', payout: '$1.00 per 1,000 views', budget_progress: 67, platforms: ['YouTube', 'TikTok', 'Instagram'], tags: ['Lifestyle', 'Travel'], join_url: '/clipper' },
    { id: 'camp_002', cover_image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=250&fit=crop', brand_name: 'Clipnetic', title: 'The Founder Files', payout: '$250 per approved post', budget_progress: 50, platforms: ['YouTube', 'TikTok'], tags: ['Business', 'Entrepreneurship'], join_url: '/clipper' },
    { id: 'camp_003', cover_image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=250&fit=crop', brand_name: 'Clipnetic', title: 'Level Up Gaming', payout: '$1.50 per 1,000 views', budget_progress: 60, platforms: ['YouTube', 'TikTok', 'Instagram'], tags: ['Gaming', 'Tech'], join_url: '/clipper' },
    { id: 'camp_004', cover_image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=250&fit=crop', brand_name: 'Clipnetic', title: 'Move Better Daily', payout: '$0.75 per 1,000 views', budget_progress: 40, platforms: ['YouTube', 'TikTok', 'Instagram'], tags: ['Fitness', 'Health'], join_url: '/clipper' },
  ];

  const monthlyProgress = [84000, 120000, 145000, 110000, 160000, 190000, 284000];
  const monthlyLabels = ['Apr 21', 'Apr 22', 'Apr 23', 'Apr 24', 'Apr 25', 'Apr 26', 'Apr 27'];

  const filteredCampaigns = campaignCards.filter((c) =>
    c.brand_name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (filterPlatform === 'All' || c.platforms.includes(filterPlatform))
  );

  return (
    <div className="flex h-screen bg-[#0c0a12] text-[#f4efe9] overflow-hidden font-sans">
      <aside className="w-64 bg-[#14101e] border-r border-[#261e35] flex flex-col p-4">
        <div className="flex items-center gap-3 px-3 py-4 mb-8">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-bold text-white shadow-lg shadow-[#a855f7]/20">C</div>
          <span className="font-bold text-lg tracking-tight text-white">Clipnetic Campaigns</span>
        </div>

        <nav className="space-y-1.5">
          {[
            { id: 'discover', label: 'Discover', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm24 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zm-16 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm0 16v-2a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v2zm8 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v2zm16-16h-2a2 2 0 01-2 2v2a2 2 0 01-2-2h-2a2 2 0 01-2 2v2a2 2 0 01-2-2h-2a2 2 0 01-2-2v-2a2 2 0 012-2h2a2 2 0 012 2z' },
            { id: 'myclips', label: 'My clips', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
            { id: 'accounts', label: 'Accounts', icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' },
            { id: 'earnings', label: 'Earnings', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
            { id: 'appeals', label: 'Appeals', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
            { id: 'notifications', label: 'Notifications', icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9' },
            { id: 'settings', label: 'Settings', icon: 'M19.428 15.428a2 2 0 00-1.023-.553l-2.164-.541a2 2 0 00-2.502 1.06l-.421 1.412a2 2 0 01-1.023 1.678l-1.357.678a2 2 0 01-2.502-1.06l-.421-1.412a2 2 0 00-1.023-1.678l-1.357-.678a2 2 0 00-2.502 1.06l-.421-1.412a2 2 0 01-1.023 1.678l-1.357.678a2 2 0 01-2.502-1.06l-.421-1.412a2 2 0 00-1.023-1.678l-1.357-.678zm2.572-2.572a2 2 0 00-1.023 1.678l-.421 1.412a2 2 0 01-1.023 1.678l-1.357.678a2 2 0 01-2.502-1.06l-.421-1.412a2 2 0 00-1.023-1.678l-1.357-.678a2 2 0 00-2.502 1.06l-.421 1.412a2 2 0 01-1.023 1.678l-1.357.678a2 2 0 01-2.502-1.06l-.421-1.412a2 2 0 00-1.023-1.678l-1.357-.678a2 2 0 00-2.502 1.06l-.421 1.412a2 2 0 01-1.023 1.678l-.421-1.412zm-7.286-7.286a2 2 0 001.023 1.678l1.357.678a2 2 0 01-1.023 2.502l-.421 1.412a2 2 0 01-2.502-1.06l-1.357-.678a2 2 0 01-1.023-2.502l.421-1.412a2 2 0 012.502-1.06l1.357.678a2 2 0 011.023-1.678l.421-1.412a2 2 0 012.502 1.06l1.357.678a2 2 0 01-1.023 2.502l-.421 1.412a2 2 0 01-2.502-1.06l-1.357-.678a2 2 0 01-1.023-2.502l.421-1.412a2 2 0 012.502-1.06l1.357.678a2 2 0 011.023 1.678l.421 1.412z' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id ? 'bg-[#201830] text-[#06b6d4] shadow-sm border border-[#3b2d55]/50' : 'text-[#a79d94] hover:text-white hover:bg-[#191324]'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 bg-[#0c0a12]">
        <header className="h-16 flex items-center justify-between mb-6">
          <input type="text" placeholder="Search campaigns" className="w-96 bg-[#181325] border border-[#261e35] rounded-xl px-4 py-2 text-sm text-white" />
          <div className="flex items-center gap-3">
            <span className="text-xs text-white">Jordan</span>
            <div className="w-8 h-8 rounded-full bg-[#201830]" />
          </div>
        </header>

        {activeTab === 'discover' && (
          <div className="grid grid-cols-4 gap-6">
            {filteredCampaigns.map((c) => (
              <div key={c.id} className="bg-[#14101e] border border-[#261e35] rounded-2xl p-4">
                <img src={c.cover_image} alt="" className="w-full h-32 rounded-xl object-cover mb-3" />
                <h3 className="font-bold text-white text-sm mb-1">{c.title}</h3>
                <p className="text-xs text-[#06b6d4] mb-3">{c.payout}</p>
                <button className="w-full py-2 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] rounded-xl text-xs font-bold text-white">Join</button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
