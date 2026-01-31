import { CryptoListItem } from '../types';

export const TOP_10_CRYPTOS: CryptoListItem[] = [
  { id: 'bitcoin', name: 'Bitcoin', symbol: 'BTC' },
  { id: 'ethereum', name: 'Ethereum', symbol: 'ETH' },
  { id: 'tether', name: 'Tether', symbol: 'USDT' },
  { id: 'binancecoin', name: 'BNB', symbol: 'BNB' },
  { id: 'solana', name: 'Solana', symbol: 'SOL' },
  { id: 'usd-coin', name: 'USDC', symbol: 'USDC' },
  { id: 'ripple', name: 'XRP', symbol: 'XRP' },
  { id: 'cardano', name: 'Cardano', symbol: 'ADA' },
  { id: 'dogecoin', name: 'Dogecoin', symbol: 'DOGE' },
  { id: 'tron', name: 'TRON', symbol: 'TRX' },
];

export const CRYPTO_IDS = TOP_10_CRYPTOS.map(c => c.id).join(',');

export const PRICE_UPDATE_INTERVAL = 30000; // 30 seconds
export const CHART_DAYS = 7; // 7 days of historical data
