
export interface Asset {
  id: string;
  name: string;
  symbol: string;
  price: number;
  apy: number;
  icon: string;
  tvl: string;
  change24h: number;
}

export interface StakingPosition {
  assetId: string;
  amount: number;
  rewardEarned: number;
  stakedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface TransactionRecord {
  id: string;
  assetId: string;
  assetSymbol: string;
  assetIcon: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

export enum DashboardTab {
  OVERVIEW = 'overview',
  STAKING = 'staking',
  GOVERNANCE = 'governance',
  ASSETS = 'assets',
  PROFILE = 'profile',
  ADMIN = 'admin'
}
