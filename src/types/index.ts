export interface Crypto {
  id: string;
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  image: string;
}

export interface ChartData {
  timestamp: number;
  price: number;
}

export interface Alert {
  id: string;
  cryptoId: string;
  cryptoName: string;
  cryptoSymbol: string;
  targetPrice: number;
  condition: 'above' | 'below';
  createdAt: string;
  triggeredAt?: string;
  isTriggered: boolean;
  currentPrice?: number;
}

export interface CryptoListItem {
  id: string;
  name: string;
  symbol: string;
}

export interface ApiPriceResponse {
  [key: string]: {
    usd: number;
    usd_24h_change: number;
  };
}

export interface ApiChartResponse {
  prices: [number, number][];
}
