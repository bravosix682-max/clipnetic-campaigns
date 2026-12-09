"use client";

import React, { useState } from 'react';

type TabId = 'kill-switch' | 'flags' | 'appeals' | 'bans' | 'ledger' | 'settings';

export const AdminConsole: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('kill-switch');
  const [killSwitch, setKillSwitch] = useState(false);
  const [fee, setFee] = useState('5%');
  const [holdDays, setHoldDays] = useState('3');
  const [threshold, setThreshold] = useState('75');

  const navItems: { id: TabId; label: string; icon: string }[] = [
    { id: 'kill-switch', label: 'Kill Switch', icon: 'M18.485 11.25a9 9 0 00-17.772 0l2.107-2.107a4 4 0 015.656-5.656l4.101-4.101a2 2 0 012.828 0l4.101 4.101a4 4 0 015.656 5.656l2.107 2.107zM15 15a3 3 0 11-6 0 3 3 0 016 0z' },
    { id: 'flags', label: 'Flag Review', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'appeals', label: 'Appeals', icon: 'M8 7h1a2 2 0 110 4H8a2 2 0 010-4zM8 13h1a2 2 0 110 4H8a2 2 0 010-4zM8 19h1a2 2 0 110 4H8a2 2 0 010-4zM16 7h-2a2 2 0 100 4h2a2 2 0 100-4zM16 13h-2a2 2 0 100 4h2a2 2 0 100-4zM16 19h-2a2 2 0 100 4h2a2 2 0 100-4z' },
    { id: 'bans', label: 'Bans', icon: 'M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z' },
    { id: 'ledger', label: 'Ledger', icon: 'M3 10h18M3 10v10a2 2 0 002 2h12a2 2 0 002-2V10M3 10l3 4 5-6M3 10l9 12m-9-12v10' },
    { id: 'settings', label: 'Settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  return (
    <div className="flex h-screen bg-[#0c0a12] text-[#f4efe9] overflow-hidden font-sans">
      <aside className="w-64 bg-[#14101e] border-r border-[#261e35] flex flex-col p-4">
        <div className="flex items-center gap-3 px-3 py-4 mb-8">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#a855f7] to-[#06b6d4] flex items-center justify-center font-bold text-white shadow-lg shadow-[#a855f7]/20">A</div>
          <span className="font-bold text-lg tracking-tight text-white">Clipnetic Admin</span>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === item.id
                  ? 'bg-[#201830] text-[#06b6d4] shadow-sm border border-[#3b2d55]/50'
                  : 'text-[#a79d94] hover:text-white hover:bg-[#191324]'
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto p-3 bg-[#181325] border border-[#261e35] rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#201830] border border-[#3b2d55] flex items-center justify-center font-bold text-xs text-[#06b6d4]">AH</div>
            <div>
              <p className="text-xs font-semibold text-white">Admin Console</p>
              <p className="text-[10px] text-textMuted">Platform Owner</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-6 bg-[#0c0a12]">
        <header className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white capitalize">{activeTab.replace('-', ' ')}</h1>
            <p className="text-textMuted text-sm mt-1">Manage platform integrity, finances, and user accounts</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-[#181325] border border-[#261e35] hover:border-[#a855f7]/50 text-white text-xs font-semibold rounded-xl">Export</button>
            <button className="px-4 py-2 bg-gradient-to-r from-[#a855f7] to-[#06b6d4] hover:opacity-90 text-white text-xs font-semibold rounded-xl shadow-lg">All Users</button>
          </div>
        </header>

        {activeTab === 'kill-switch' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Payout Kill Switch</h3>
              <div className="bg-[#181325] border border-[#261e35] p-5 rounded-2xl">
                <p className="text-xs text-textMuted mb-4">
                  {killSwitch ? 'Kill switch is ACTIVE. All payouts are paused.' : 'Instantly pauses all payouts across the platform.'}
                </p>
                <button
                  onClick={() => setKillSwitch(!killSwitch)}
                  className={`w-full py-3 text-white rounded-xl font-bold text-sm shadow-lg transition-all ${killSwitch ? 'bg-emerald-500 hover:bg-emerald-500/90 shadow-emerald-500/25' : 'bg-[#ef4444] hover:bg-[#ef4444]/90 shadow-[#ef4444]/25'}`}
                >
                  {killSwitch ? 'DEACTIVATE KILL SWITCH' : 'ACTIVATE KILL SWITCH'}
                </button>
                <p className="mt-4 text-[10px] text-textMuted">When active, all transfers.create calls are blocked. Use only in emergency.</p>
              </div>
            </div>

            <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Platform Health</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">YouTube Data API</span>
                  <span className="text-[10px] text-[#10b981] font-bold">Healthy</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">TikTok Display API</span>
                  <span className="text-[10px] text-[#10b981] font-bold">Healthy</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">Instagram Graph API</span>
                  <span className="text-[10px] text-[#f59e0b] font-bold">Degraded</span>
                </div>
              </div>
            </div>

            <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Ledger Balance</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">Total Funded</span>
                  <span className="text-xs font-bold text-white">$10,000</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">Reserved</span>
                  <span className="text-xs font-bold text-white">$6,760</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#181325] border border-[#261e35] rounded-xl">
                  <span className="text-xs font-medium text-white">Available</span>
                  <span className="text-xs font-bold text-emerald-400">$3,240</span>
                </div>
              </div>
            </div>

            <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-white mb-4">Audit Actions</h3>
              <div className="space-y-3">
                <button className="w-full text-left p-3 bg-[#181325] border border-[#261e35] rounded-xl text-xs font-medium text-white hover:bg-[#201830] transition-all">View full audit log</button>
                <button className="w-full text-left p-3 bg-[#181325] border border-[#261e35] rounded-xl text-xs font-medium text-white hover:bg-[#201830] transition-all">Reconcile balances</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'flags' && (
          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Flag Review Queue</h3>
            <div className="space-y-3">
              {[
                { clip: 'Summer Vibes', creator: 'Jasmine Lei', score: 82, platform: 'TikTok', type: 'View spike' },
                { clip: 'Epic Moments', creator: 'Marcus Chen', score: 67, platform: 'Instagram', type: 'Engagement anomaly' },
              ].map((f) => (
                <div key={f.clip} className="p-4 bg-[#181325] border border-[#261e35] rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-white">{f.clip}</p>
                    <p className="text-[10px] text-textMuted">{f.creator} • {f.platform} • {f.type}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${f.score > 75 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-[#201830] text-textMuted border border-[#261e35]'}`}>{f.score}</span>
                    <button className="px-3 py-1 bg-[#10b981] text-white text-xs rounded-lg hover:bg-[#10b981]/90">Dismiss</button>
                    <button className="px-3 py-1 bg-[#ef4444] text-white text-xs rounded-lg hover:bg-[#ef4444]/90">Uphold</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'appeals' && (
          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Appeals Queue</h3>
            <div className="space-y-3">
              <div className="p-4 bg-[#181325] border border-[#261e35] rounded-xl flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-white">You Can Do It</p>
                  <p className="text-[10px] text-textMuted">Sofia Martinez • Video was private temporarily • 2 days ago</p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1 bg-[#10b981] text-white text-xs rounded-lg hover:bg-[#10b981]/90">Grant</button>
                  <button className="px-3 py-1 bg-[#ef4444] text-white text-xs rounded-lg hover:bg-[#ef4444]/90">Deny</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bans' && (
          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Bans & Linked Accounts</h3>
            <div className="space-y-3">
              <div className="p-4 bg-[#181325] border border-[#261e35] rounded-xl flex justify-between items-center">
                <div>
                  <p className="text-xs font-bold text-white">User #4421</p>
                  <p className="text-[10px] text-textMuted">Banned from Halonetic Media</p>
                </div>
                <button className="px-3 py-1 bg-[#10b981] text-white text-xs rounded-lg hover:bg-[#10b981]/90">Unban</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ledger' && (
          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Ledger Entries</h3>
            <div className="space-y-3">
              {[
                { desc: 'Brand funded Summer Creator Sprint', type: 'credit', amount: '$10,000', date: '10 days ago' },
                { desc: 'Earnings credit for sub_001', type: 'credit', amount: '$1,240', date: '1 day ago' },
                { desc: 'Spending reserve for approved clips', type: 'debit', amount: '$6,760', date: '1 day ago' },
              ].map((l) => (
                <div key={l.desc} className="p-4 bg-[#181325] border border-[#261e35] rounded-xl flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-white">{l.desc}</p>
                    <p className="text-[10px] text-textMuted">{l.date}</p>
                  </div>
                  <span className={`text-xs font-bold ${l.type === 'credit' ? 'text-emerald-400' : 'text-rose-400'}`}>{l.type === 'credit' ? '+' : '-'} {l.amount}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="bg-[#14101e] border border-[#261e35] rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Platform Settings</h3>
            <div className="space-y-4 max-w-md">
              <div className="p-4 bg-[#181325] border border-[#261e35] rounded-xl">
                <p className="text-xs text-textMuted mb-2">Platform fee (from brands)</p>
                <input className="w-full bg-[#0c0a12] border border-[#261e35] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#a855f7]" value={fee} onChange={(e) => setFee(e.target.value)} />
              </div>
              <div className="p-4 bg-[#181325] border border-[#261e35] rounded-xl">
                <p className="text-xs text-textMuted mb-2">Default hold days</p>
                <input className="w-full bg-[#0c0a12] border border-[#261e35] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#a855f7]" value={holdDays} onChange={(e) => setHoldDays(e.target.value)} />
              </div>
              <div className="p-4 bg-[#181325] border border-[#261e35] rounded-xl">
                <p className="text-xs text-textMuted mb-2">Bot flag threshold</p>
                <input className="w-full bg-[#0c0a12] border border-[#261e35] rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#a855f7]" value={threshold} onChange={(e) => setThreshold(e.target.value)} />
              </div>
              <p className="text-[10px] text-textMuted">Whop routes use getActor() with verifyUserToken + checkAccess; every money action writes to audit_log.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
