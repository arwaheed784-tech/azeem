
import React from 'react';
import { Asset } from './types';

export const ASSETS: Asset[] = [
  {
    id: 'eth',
    name: 'Ethereum',
    symbol: 'ETH',
    price: 2450.32,
    apy: 4.2,
    icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
    tvl: '$42.1B',
    change24h: 2.45
  },
  {
    id: 'sol',
    name: 'Solana',
    symbol: 'SOL',
    price: 104.12,
    apy: 7.8,
    icon: 'https://cryptologos.cc/logos/solana-sol-logo.png',
    tvl: '$8.4B',
    change24h: -1.2
  },
  {
    id: 'dot',
    name: 'Polkadot',
    symbol: 'DOT',
    price: 7.45,
    apy: 12.5,
    icon: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
    tvl: '$1.2B',
    change24h: 0.5
  },
  {
    id: 'matic',
    name: 'Polygon',
    symbol: 'MATIC',
    price: 0.82,
    apy: 5.4,
    icon: 'https://cryptologos.cc/logos/polygon-matic-logo.png',
    tvl: '$3.4B',
    change24h: 3.1
  },
  {
    id: 'btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 52140.50,
    apy: 0,
    icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
    tvl: '$1.1T',
    change24h: 1.15
  },
  {
    id: 'link',
    name: 'Chainlink',
    symbol: 'LINK',
    price: 18.25,
    apy: 3.2,
    icon: 'https://cryptologos.cc/logos/chainlink-link-logo.png',
    tvl: '$10.2B',
    change24h: 4.2
  }
];

export const PORTFOLIO_HISTORY = [
  { time: 'Mon', value: 45000 },
  { time: 'Tue', value: 48200 },
  { time: 'Wed', value: 46100 },
  { time: 'Thu', value: 51000 },
  { time: 'Fri', value: 54000 },
  { time: 'Sat', value: 53500 },
  { time: 'Sun', value: 58000 },
];
