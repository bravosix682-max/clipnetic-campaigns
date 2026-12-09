'use client';

import React, { useState } from 'react';
import { CustomAreaChart } from '@/components/shared/CustomAreaChart';
import { mockStore } from '@/lib/mockStore';

export const BrandDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'campaigns' | 'submissions' | 'clippers' | 'analytics' | 'payouts' | 'settings'>('overview');
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '90D'>('7D');
  const [submissions, setSubmissions] = useState(mockStore.getSubmissions());
  const [showNewCampaignModal, setShowNewCampaignModal] = useState(false);

  const reachData = [200000, 320000, 290000, 410000, 380000, 350000, 482000];
  const reachLabels = ['Apr 21', 'Apr 22', 'Apr 23', 'Apr 24', 'Apr 25', 'Apr 26', 'Apr 27'];

  const handleApprove = (id: string) => {
    mockStore.updateSubmission(id, { status: 'approved' });
    setSubmissions([...mockStore.getSubmissions()]);
  };

  const handleReject = (id: string) => {
    mockStore.updateSubmission(id, { status: 'rejected' });
    setSubmissions([...mockStore.getSubmissions()]);
  };

  return (
    <div className="flex h-screen bg-[#0c0a12] text-[#f4efe9] overflow-hidden font-sans">
      <aside className="w-64 bg-[#14101e] border-r border-[#261e35] flex flex-col justify-between p-4">
        <div>
          <div className="flex items-center gap-3 px-3 py-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-bold text-white shadow-lg shadow-[#a855f7]/20">C</div>
            <span className="font-bold text-lg tracking-tight text-white">Clipnetic Campaigns</span>
          </div>
          <nav className="mt-6 space-y-1">
            {[
              { id: 'overview', label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
              { id: 'campaigns', label: 'Campaigns', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
              { id: 'submissions', label: 'Submissions', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
              { id: 'clippers', label: 'Clippers', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
              { id: 'analytics', label: 'Analytics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
              { id: 'payouts', label: 'Payouts', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
              { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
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
        </div>
        <div className="p-3 bg-[#181325] border border-[#261e35] rounded-2xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#201830] border border-[#3b2d55] flex items-center justify-center font-bold text-xs text-[#06b6d4]">HM</div>
            <div>
              <p className="text-xs font-semibold text-white">Halonetic Media</p>
              <p className="text-[10px] text-textMuted">Agency Owner</p>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-y-auto">
        <header className="h-16 border-b border-[#261e35] bg-[#14101e]/60 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10">
          <div className="relative w-96">
            <input type="text" placeholder="Search campaigns, creators, or submissions... ⌘K" className="w-full bg-[#181325] border border-[#261e35] rounded-xl px-4 py-2 text-xs text-white placeholder-textMuted focus:outline-none focus:border-[#a855f7]" />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#181325] border border-[#261e35] px-3 py-1.5 rounded-xl text-xs font-medium">
              <span>Summer Creator Sprint</span>
              <svg className="w-4 h-4 text-textMuted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
            <div className="flex items-center gap-3 border-l border-[#261e35] pl-4">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop" alt="Alex" className="w-8 h-8 rounded-full border border-[#a855f7]" />
              <span className="text-xs font-medium text-white">Alex</span>
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tight text-white">Campaign overview</h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live
                </span>
              </div>
              <p className="text-xs text-textMuted mt-1">Track performance, manage submissions, and grow your creator campaign.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right mr-2">
                <p className="text-[10px] text-textMuted font-medium uppercase tracking-wider">Total budget</p>
                <p className="text-base font-bold text-white">$10,000</p>
              </div>
              <button className="px-4 py-2 bg-[#181325] border border-[#261e35] hover:bg-[#201830] text-white text-xs font-semibold rounded-xl">Export</button>
              <button onClick={() => setShowNewCampaignModal(true)} className="px-4 py-2 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] text-white text-xs font-semibold rounded-xl shadow-lg shadow-[#a855f7]/20">New campaign</button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              { title: 'Total views', val: '2.84M', change: '+12%', color: 'text-emerald-400' },
              { title: 'Budget remaining', val: '$3,240', change: '+8%', color: 'text-emerald-400' },
              { title: 'Active clippers', val: '86', change: '+15%', color: 'text-emerald-400' },
              { title: 'Pending review', val: '24', change: '-6%', color: 'text-rose-400' },
            ].map((kpi) => (
              <div key={kpi.title} className="bg-[#14101e] border border-[#261e35] rounded-2xl p-4">
                <span className="text-xs text-textMuted font-medium">{kpi.title}</span>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">{kpi.val}</span>
                  <span className={`text-xs font-semibold ${kpi.color}`}>{kpi.change}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-[#14101e] border border-[#261e35] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-white">Reach</h2>
                <div className="flex bg-[#181325] border border-[#261e35] p-1 rounded-xl text-[10px] font-semibold">
                  {(['7D', '30D', '90D'] as const).map((r) => (
                    <button key={r} onClick={() => setTimeRange(r)} className={`px-2.5 py-1 rounded-lg ${timeRange === r ? 'bg-[#201830] text-[#06b6d4]' : 'text-textMuted'}`}>{r}</button>
                  ))}
                </div>
              </div>
              <CustomAreaChart data={reachData} labels={reachLabels} height={160} color="#a855f7" fillGradient={['rgba(168, 85, 247, 0.35)', 'rgba(6, 182, 212, 0.0)']} tooltipSuffix=" views" />
            </div>

            <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-5 space-y-3">
              {[
                ['Submitted', '412', '100%'],
                ['Approved', '338', '82%'],
                ['Earning', '287', '70%'],
                ['Paid', '198', '48%'],
              ].map(([lbl, val, pct]) => (
                <div key={lbl} className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <div>
                    <p className="text-[10px] text-textMuted uppercase font-medium">{lbl}</p>
                    <p className="text-sm font-bold text-white">{val}</p>
                  </div>
                  <span className="text-xs font-semibold text-textMuted">{pct}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-5">
            <h2 className="text-sm font-semibold text-white mb-4">Submissions queue</h2>
            <div className="space-y-3">
              {submissions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <div className="flex items-center gap-3">
                    <img src={sub.thumbnail_url} alt="" className="w-12 h-12 rounded-lg object-cover bg-black" />
                    <div>
                      <p className="text-xs font-semibold text-white">Jasmine Lei</p>
                      <p className="text-[10px] text-textMuted">{sub.platform} • Pending review</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-xs font-bold text-white">124K views</p>
                      <p className="text-[10px] text-textMuted">$1,240 payout</p>
                    </div>
                    <button onClick={() => handleApprove(sub.id)} className="px-3 py-1 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] text-white text-xs font-semibold rounded-lg">Approve</button>
                    <button onClick={() => handleReject(sub.id)} className="px-3 py-1 bg-[#201830] text-textMuted text-xs font-semibold rounded-lg">Reject</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
