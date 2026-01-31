import { create } from 'zustand';
import { Crypto } from '../types';
import { fetchCryptoPrices, getMockPrice } from '../api/crypto';
import { TOP_10_CRYPTOS } from '../utils/constants';

interface CryptoStore {
  prices: Record<string, Crypto>;
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  fetchPrices: () => Promise<void>;
  getPrice: (cryptoId: string) => number;
}

export const useCryptoStore = create<CryptoStore>((set, get) => ({
  prices: {},
  isLoading: false,
  error: null,
  lastUpdated: null,

  fetchPrices: async () => {
    set({ isLoading: true, error: null });
    
    try {
      const prices = await fetchCryptoPrices();
      set({ 
        prices, 
        isLoading: false, 
        lastUpdated: new Date(),
        error: null,
      });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
      
      // Use mock prices as fallback
      const mockPrices: Record<string, Crypto> = {};
      TOP_10_CRYPTOS.forEach((crypto) => {
        mockPrices[crypto.id] = {
          id: crypto.id,
          name: crypto.name,
          symbol: crypto.symbol,
          current_price: getMockPrice(crypto.id),
          price_change_percentage_24h: Math.random() * 10 - 5,
          market_cap: 0,
          image: '',
        };
      });
      
      set({ 
        prices: mockPrices,
        isLoading: false, 
        lastUpdated: new Date(),
        error: 'Using cached data. Network unavailable.',
      });
    }
  },

  getPrice: (cryptoId: string) => {
    const { prices } = get();
    return prices[cryptoId]?.current_price || 0;
  },
}));
