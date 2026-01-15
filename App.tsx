
import React, { useState, useEffect } from 'react';
import StatCard from './components/StatCard';
import StakingTable from './components/StakingTable';
import PortfolioChart from './components/PortfolioChart';
import Auth from './components/Auth';
import ProfileView from './components/ProfileView';
import AdminView from './components/AdminView';
import { DashboardTab, Asset, TransactionRecord } from './types';
import { ASSETS as INITIAL_ASSETS } from './constants';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>(DashboardTab.OVERVIEW);
  const [assets] = useState<Asset[]>(INITIAL_ASSETS);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Initialize theme from system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  // Mock transaction history for the Assets tab
  const [mockHistory] = useState<TransactionRecord[]>([
    {
      id: 'tx1',
      assetId: 'eth',
      assetSymbol: 'ETH',
      assetIcon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
      type: 'deposit',
      amount: 2.5,
      timestamp: '2 hours ago',
      status: 'completed'
    },
    {
      id: 'tx2',
      assetId: 'sol',
      assetSymbol: 'SOL',
      assetIcon: 'https://cryptologos.cc/logos/solana-sol-logo.png',
      type: 'withdraw',
      amount: 45.0,
      timestamp: '5 hours ago',
      status: 'completed'
    },
    {
      id: 'tx3',
      assetId: 'matic',
      assetSymbol: 'MATIC',
      assetIcon: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
      type: 'deposit',
      amount: 1200.0,
      timestamp: 'Yesterday',
      status: 'completed'
    }
  ]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActiveTab(DashboardTab.OVERVIEW);
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  if (!isLoggedIn) {
    return (
      <div className={isDarkMode ? 'dark' : ''}>
        <Auth onLogin={() => setIsLoggedIn(true)} />
      </div>
    );
  }

  // Simulated real-time balances for portfolio calculation
  const balances: Record<string, number> = {
    eth: 12.5,
    sol: 145.2,
    dot: 890,
    matic: 5400,
    btc: 0.25,
    link: 450,
  };

  const totalPortfolioValue = assets.reduce((acc, asset) => {
    return acc + ((balances[asset.id] || 0) * asset.price);
  }, 0);

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen flex flex-col md:flex-row bg-white dark:bg-black text-black dark:text-white animate-in fade-in duration-700 transition-colors">
        {/* Sidebar - Desktop */}
        <aside className="w-full md:w-64 border-r border-gray-200 dark:border-gray-800 p-6 space-y-8 glass-panel dark:bg-gray-900 hidden md:flex flex-col shrink-0 relative">
          <div className="flex items-center gap-2 px-2">
            <div className="w-10 h-10 rounded-xl bg-black dark:bg-white flex items-center justify-center font-bold text-2xl shadow-lg text-white dark:text-black cursor-pointer transition-colors" onClick={() => setActiveTab(DashboardTab.OVERVIEW)}>S</div>
            <span className="text-xl font-bold font-outfit tracking-tight text-black dark:text-white">STAKE.AI</span>
          </div>

          <nav className="space-y-2 flex-1">
            {[
              { id: DashboardTab.OVERVIEW, icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z', label: 'Dashboard' },
              { id: DashboardTab.STAKING, icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Staking' },
              { id: DashboardTab.GOVERNANCE, icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', label: 'DAO' },
              { id: DashboardTab.ASSETS, icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10', label: 'Assets' },
              { id: DashboardTab.ADMIN, icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', label: 'Admin Panel' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-black dark:bg-white text-white dark:text-black shadow-lg' 
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-black dark:hover:text-white'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
                <span className="font-medium">{item.label}</span>
                {item.id === DashboardTab.GOVERNANCE && (
                  <span className="ml-auto text-[8px] bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded text-gray-500 dark:text-gray-400 font-bold uppercase tracking-tighter">Soon</span>
                )}
              </button>
            ))}
          </nav>

          <div className="space-y-4">
             {/* Theme Toggle */}
             <div className="px-2">
                <button 
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <span className="text-xs font-bold uppercase tracking-wider">Mode</span>
                  <div className="flex items-center gap-2">
                    <svg className={`w-4 h-4 ${!isDarkMode ? 'text-black' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <div className={`w-8 h-4 rounded-full p-0.5 flex transition-colors ${isDarkMode ? 'bg-indigo-500' : 'bg-gray-300'}`}>
                       <div className={`w-3 h-3 bg-white rounded-full shadow-sm transform transition-transform ${isDarkMode ? 'translate-x-4' : 'translate-x-0'}`}></div>
                    </div>
                    <svg className={`w-4 h-4 ${isDarkMode ? 'text-white' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  </div>
                </button>
             </div>

            <div className="flex items-center justify-between px-2 pt-2 border-t border-gray-100 dark:border-gray-800">
               <div 
                className="flex items-center gap-2 cursor-pointer group"
                onClick={() => setActiveTab(DashboardTab.PROFILE)}
               >
                  <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xs font-bold text-black dark:text-white group-hover:bg-black dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all">JD</div>
                  <div className="text-[10px]">
                    <p className="text-black dark:text-white font-semibold">John Doe</p>
                    <p className={`transition-colors ${activeTab === DashboardTab.PROFILE ? 'text-black dark:text-white' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}>View Profile</p>
                  </div>
               </div>
               <button 
                onClick={handleLogout}
                className="text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                title="Sign Out"
               >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
               </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 md:p-10 space-y-8 overflow-y-auto max-h-screen pb-24 md:pb-10 bg-white dark:bg-black transition-colors">
          {activeTab === DashboardTab.ASSETS ? (
            <div className="flex flex-col items-center text-center space-y-12 py-12 animate-in fade-in duration-700">
              {/* Centered Portfolio Section */}
              <div className="flex flex-col items-center space-y-8">
                <div className="border border-black dark:border-gray-700 bg-white dark:bg-gray-900 px-10 py-8 rounded-[40px] shadow-xl flex flex-col items-center gap-2 group hover:shadow-2xl transition-all duration-500">
                  <h1 className="text-sm font-bold font-outfit text-gray-500 dark:text-gray-400 uppercase tracking-[0.2em]">
                    Portfolio Assets
                  </h1>
                  <span className="text-5xl md:text-7xl font-black font-outfit text-black dark:text-white tracking-tighter">
                    ${totalPortfolioValue.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}
                  </span>
                </div>

                <div className="bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-5 py-2 rounded-full text-xs font-black border border-gray-200 dark:border-gray-700 flex items-center gap-1.5 shadow-sm animate-in slide-in-from-top-2 duration-700 delay-200">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  +2.4% Today
                </div>

                <div className="flex gap-4 w-full max-w-sm pt-4 animate-in slide-in-from-bottom-4 duration-700 delay-300">
                   <button className="flex-1 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 text-black dark:text-white px-8 py-5 rounded-2xl text-base font-bold transition-all active:scale-95">Withdraw</button>
                   <button className="flex-1 bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black px-8 py-5 rounded-2xl text-base font-bold shadow-xl transition-all active:scale-95">Deposit</button>
                </div>
              </div>

              {/* Transaction History Section */}
              <div className="w-full max-w-4xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
                <div className="flex items-center justify-between px-2">
                  <h2 className="text-xl font-bold font-outfit text-black dark:text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Transaction History
                  </h2>
                  <button className="text-xs font-bold text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest">View All</button>
                </div>

                <div className="glass-panel border border-gray-200 dark:border-gray-800 rounded-[32px] overflow-hidden shadow-lg">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
                        <tr>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Type</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Asset</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Amount</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Time</th>
                          <th className="px-8 py-4 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                        {mockHistory.map((tx) => (
                          <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-all group">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-black dark:text-white`}>
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {tx.type === 'deposit' ? (
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                    ) : (
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                                    )}
                                  </svg>
                                </div>
                                <span className="font-bold text-black dark:text-white capitalize">{tx.type}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-3">
                                <img src={tx.assetIcon} alt={tx.assetSymbol} className="w-6 h-6 rounded-full" />
                                <span className="font-semibold text-gray-600 dark:text-gray-300">{tx.assetSymbol}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <span className="text-black dark:text-white font-bold">{tx.amount.toLocaleString()} {tx.assetSymbol}</span>
                            </td>
                            <td className="px-8 py-6">
                              <span className="text-gray-500 dark:text-gray-400 text-sm">{tx.timestamp}</span>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="inline-flex items-center gap-2 bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-gray-200 dark:border-gray-700">
                                <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white"></div>
                                {tx.status}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-900 py-4 text-center border-t border-gray-100 dark:border-gray-800">
                     <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest italic">All transactions are secured by blockchain encryption</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-1">
                  <h1 className="text-3xl font-bold font-outfit text-black dark:text-white">
                    {activeTab === DashboardTab.PROFILE ? 'Account Settings' : 
                     activeTab === DashboardTab.STAKING ? 'Staking Hub' : 
                     activeTab === DashboardTab.GOVERNANCE ? 'DAO Governance' : 
                     activeTab === DashboardTab.ADMIN ? 'Administrator' :
                     'Welcome back'}
                  </h1>
                  <p className="text-gray-500 dark:text-gray-400">
                    {activeTab === DashboardTab.PROFILE ? 'Manage your account security and preferences.' : 
                     activeTab === DashboardTab.STAKING ? 'Explore and manage your staking opportunities.' : 
                     activeTab === DashboardTab.GOVERNANCE ? 'Vote on proposals and shape the future of STAKE.ai.' :
                     activeTab === DashboardTab.ADMIN ? 'Manage platform users, settings and system health.' :
                     'Your DeFi performance at a glance.'}
                  </p>
                </div>
              </header>

              {activeTab === DashboardTab.OVERVIEW && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard label="Total Staked" value="$42,125.00" change="12.5%" isPositive={true} />
                    <StatCard label="Pending Rewards" value="$1,240.42" />
                    <StatCard label="Average APY" value="6.82%" />
                    <StatCard label="Reward Efficiency" value="98.2%" change="1.4%" isPositive={true} />
                  </div>
                  <div className="w-full">
                    <PortfolioChart isDarkMode={isDarkMode} />
                  </div>
                </div>
              )}

              {activeTab === DashboardTab.STAKING && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                   <div className="flex justify-between items-center">
                      <h2 className="text-2xl font-bold font-outfit text-black dark:text-white">Yield Opportunities</h2>
                      <div className="flex gap-2">
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white transition-colors">All Tokens</span>
                        <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-xs cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 text-black dark:text-white transition-colors">High APY</span>
                      </div>
                   </div>
                   <StakingTable />
                </div>
              )}

              {activeTab === DashboardTab.GOVERNANCE && (
                <div className="flex flex-col items-center justify-center py-20 animate-in fade-in zoom-in-95 duration-500">
                  <div className="glass-panel p-12 rounded-[40px] text-center max-w-lg border border-gray-200 dark:border-gray-700 shadow-xl relative overflow-hidden group">
                    <div className="w-24 h-24 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-8 border border-gray-200 dark:border-gray-700 group-hover:scale-110 transition-transform duration-500 text-black dark:text-white">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h2 className="text-4xl font-bold font-outfit text-black dark:text-white mb-4">DAO Governance</h2>
                    <div className="inline-block bg-black dark:bg-white text-white dark:text-black px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-6">Coming Soon</div>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">The STAKE.ai DAO is currently in development. Soon, you'll be able to propose changes, vote on protocol upgrades, and earn extra rewards for participating in the community ecosystem.</p>
                    <button className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 py-4 rounded-2xl text-sm font-bold transition-all text-black dark:text-white">Notify Me When Launched</button>
                  </div>
                </div>
              )}

              {activeTab === DashboardTab.ADMIN && (
                <AdminView />
              )}

              {activeTab === DashboardTab.PROFILE && (
                <ProfileView onLogout={handleLogout} />
              )}
            </>
          )}
        </main>

        {/* Bottom Navigation - Mobile only */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-6 py-4 flex justify-around items-center z-50 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {[DashboardTab.OVERVIEW, DashboardTab.STAKING, DashboardTab.GOVERNANCE, DashboardTab.ASSETS, DashboardTab.ADMIN, DashboardTab.PROFILE].map(tab => (
             <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`p-2 rounded-lg transition-colors relative flex-shrink-0 min-w-[50px] ${activeTab === tab ? 'text-black dark:text-white' : 'text-gray-400'}`}
             >
                <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={
                    tab === DashboardTab.OVERVIEW ? "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" :
                    tab === DashboardTab.STAKING ? "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" :
                    tab === DashboardTab.GOVERNANCE ? "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" :
                    tab === DashboardTab.ASSETS ? "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" :
                    tab === DashboardTab.ADMIN ? "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" :
                    "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  } />
                </svg>
             </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default App;
