
import React, { useState } from 'react';
import { ASSETS } from '../constants';
import { Asset, TransactionRecord } from '../types';

type TransactionType = 'deposit' | 'withdraw';

interface TransactionState {
  isOpen: boolean;
  type: TransactionType;
  asset: Asset | null;
}

const StakingTable: React.FC = () => {
  const [transaction, setTransaction] = useState<TransactionState>({
    isOpen: false,
    type: 'deposit',
    asset: null,
  });
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [history, setHistory] = useState<TransactionRecord[]>([]);

  // Simulated balances
  const [balances] = useState<Record<string, { available: number; staked: number }>>({
    eth: { available: 12.5, staked: 4.2 },
    sol: { available: 145.2, staked: 50.0 },
    dot: { available: 890, staked: 200 },
    matic: { available: 5400, staked: 1200 },
  });

  const openTransaction = (type: TransactionType, asset: Asset) => {
    setTransaction({ isOpen: true, type, asset });
    setAmount('');
    setIsSuccess(false);
  };

  const closeTransaction = () => {
    if (!isProcessing) {
      setTransaction({ ...transaction, isOpen: false });
    }
  };

  const handleTransaction = () => {
    if (!amount || parseFloat(amount) <= 0 || !transaction.asset) return;
    setIsProcessing(true);
    
    // Simulate network delay
    setTimeout(() => {
      const newRecord: TransactionRecord = {
        id: Math.random().toString(36).substr(2, 9),
        assetId: transaction.asset!.id,
        assetSymbol: transaction.asset!.symbol,
        assetIcon: transaction.asset!.icon,
        type: transaction.type,
        amount: parseFloat(amount),
        timestamp: new Date().toISOString(),
        status: 'completed'
      };

      setIsProcessing(false);
      setIsSuccess(true);
      setHistory(prev => [newRecord, ...prev]);

      // In a real app, we would update the balance here
      setTimeout(() => {
        closeTransaction();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="space-y-12">
      {/* Assets Table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Asset</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">APY</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Wallet Balance</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Staked Balance</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">24h Change</th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {ASSETS.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400 italic">
                    No assets currently available for staking.
                  </td>
                </tr>
              ) : (
                ASSETS.map((asset) => (
                  <tr key={asset.id} className="hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <img src={asset.icon} alt={asset.name} className="w-8 h-8 rounded-full" />
                        <div>
                          <div className="font-semibold text-black dark:text-white">{asset.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{asset.symbol}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5 font-medium text-black dark:text-white">
                      ${asset.price.toLocaleString()}
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-black dark:text-white font-bold">{asset.apy}%</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                         <div className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white"></div>
                         <div className="text-black dark:text-white font-medium">{balances[asset.id]?.available.toLocaleString() || 0} {asset.symbol}</div>
                      </div>
                      <div className="text-[10px] text-gray-500 dark:text-gray-400 mt-0.5">Ready to stake</div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-gray-800 dark:text-gray-200 font-semibold">{balances[asset.id]?.staked.toLocaleString() || 0} {asset.symbol}</div>
                      <div className="text-[10px] text-gray-400 font-medium">Earning Yield</div>
                    </td>
                    <td className={`px-6 py-5 font-medium ${asset.change24h >= 0 ? 'text-black dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                      {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => openTransaction('withdraw', asset)}
                          className="border border-gray-200 dark:border-gray-700 hover:border-black dark:hover:border-white text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white text-xs font-bold py-2 px-4 rounded-lg transition-all"
                        >
                          Withdraw
                        </button>
                        <button 
                          onClick={() => openTransaction('deposit', asset)}
                          className="bg-black dark:bg-white hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black text-xs font-bold py-2 px-5 rounded-lg transition-all transform group-hover:scale-105"
                        >
                          Stake
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Modal */}
      {transaction.isOpen && transaction.asset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-gray-900 w-full max-w-md rounded-3xl p-8 border border-gray-200 dark:border-gray-800 shadow-2xl animate-in zoom-in-95 duration-200">
            {isSuccess ? (
              <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 text-black dark:text-white rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold font-outfit text-black dark:text-white mb-2">Transaction Success!</h3>
                <p className="text-gray-500 dark:text-gray-400">Your {transaction.type} of {amount} {transaction.asset.symbol} has been confirmed on the blockchain.</p>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-bold font-outfit text-black dark:text-white">
                    {transaction.type === 'deposit' ? 'Stake' : 'Withdraw'} {transaction.asset.name}
                  </h3>
                  <button onClick={closeTransaction} className="text-gray-400 hover:text-black dark:hover:text-white transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 mb-6 border border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-2 font-medium uppercase tracking-wider">
                    <span>{transaction.type === 'deposit' ? 'Wallet Balance' : 'Staked Balance'}</span>
                    <span>Max {transaction.type === 'deposit' ? balances[transaction.asset.id].available : balances[transaction.asset.id].staked} {transaction.asset.symbol}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      placeholder="0.0"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent text-2xl font-bold text-black dark:text-white focus:outline-none w-full placeholder:text-gray-400"
                      disabled={isProcessing}
                    />
                    <button 
                      onClick={() => setAmount(String(transaction.type === 'deposit' ? balances[transaction.asset!.id].available : balances[transaction.asset!.id].staked))}
                      className="bg-black dark:bg-white text-white dark:text-black text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all uppercase tracking-tight"
                    >
                      Max
                    </button>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Network Fee</span>
                    <span className="text-gray-800 dark:text-gray-200 font-medium">~ $0.42</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500 dark:text-gray-400">Est. Time</span>
                    <span className="text-gray-800 dark:text-gray-200 font-medium">~ 30 Seconds</span>
                  </div>
                </div>

                <button 
                  disabled={isProcessing || !amount}
                  onClick={handleTransaction}
                  className="w-full bg-black dark:bg-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 dark:hover:bg-gray-200 text-white dark:text-black font-bold py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white dark:text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Confirming on-chain...
                    </>
                  ) : (
                    `Confirm ${transaction.type === 'deposit' ? 'Staking' : 'Withdrawal'}`
                  )}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StakingTable;
