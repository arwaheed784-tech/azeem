
import React, { useState } from 'react';

interface ProfileViewProps {
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ onLogout }) => {
  const [is2FAEnabled, setIs2FAEnabled] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleDisable2FA = () => {
    if (confirm('Are you sure you want to disable 2FA? This will decrease your account security.')) {
      setIs2FAEnabled(false);
    }
  };

  const handleCopyReferral = () => {
    navigator.clipboard.writeText('STAKE-JD-8821');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center pt-4 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-full max-w-md">
        {/* User Info Card */}
        <div className="glass-panel p-8 rounded-3xl border border-gray-200 dark:border-gray-800 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
             <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest ${is2FAEnabled ? 'bg-black dark:bg-white text-white dark:text-black' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                {is2FAEnabled ? 'Secure' : 'At Risk'}
             </div>
          </div>

          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full bg-black dark:bg-white flex items-center justify-center text-3xl font-bold text-white dark:text-black shadow-xl">
              JD
            </div>
            <div className={`absolute bottom-0 right-0 w-6 h-6 border-4 border-white dark:border-gray-900 rounded-full ${is2FAEnabled ? 'bg-black dark:bg-white' : 'bg-gray-400'}`}></div>
          </div>
          <h2 className="text-2xl font-bold font-outfit text-black dark:text-white">John Doe</h2>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Pro Staker • Since Jan 2024</p>
          
          <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800 space-y-4 text-left">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Email</span>
              <span className="text-black dark:text-white">j.doe@example.com</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Account Tier</span>
              <span className="bg-gray-100 dark:bg-gray-800 text-black dark:text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider">Pro</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500 dark:text-gray-400 font-medium">Security</span>
              <div className="flex items-center gap-2">
                <span 
                  onClick={handleDisable2FA}
                  className={`${is2FAEnabled ? 'text-black dark:text-white' : 'text-gray-400'} text-sm font-medium flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  {is2FAEnabled ? '2FA Enabled' : '2FA Disabled'}
                </span>
              </div>
            </div>
          </div>

          {/* Referral Section */}
          <div className="mt-6 bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700 p-5 rounded-2xl text-left">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-black dark:bg-white text-white dark:text-black flex items-center justify-center shadow-md">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold font-outfit text-black dark:text-white">Refer & Earn</h3>
                  <p className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">Get 5% of friends' rewards</p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-2">
              <div className="flex-1 bg-white dark:bg-black border border-gray-200 dark:border-gray-600 rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-black dark:text-white tracking-widest flex items-center justify-center border-dashed">
                STAKE-JD-8821
              </div>
              <button 
                onClick={handleCopyReferral}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${copied ? 'bg-green-600 text-white' : 'bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200'}`}
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>

          <button 
            onClick={onLogout}
            className="mt-6 w-full border border-gray-200 dark:border-gray-700 text-black dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 py-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 group"
          >
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
