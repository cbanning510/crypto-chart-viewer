import axios from "axios";
import {
  Crypto,
  ChartData,
  ApiPriceResponse,
  ApiChartResponse,
} from "../types";
import { CRYPTO_IDS } from "../utils/constants";

const BASE_URL = "https://api.coingecko.com/api/v3";

// Free tier API client
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

const MAX_RETRIES = 3;
const RETRY_DELAY = 2000; // 2 seconds

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fetchCryptoPrices = async (
  retryCount = 0,
): Promise<Record<string, Crypto>> => {
  try {
    const response = await api.get<ApiPriceResponse>("/simple/price", {
      params: {
        ids: CRYPTO_IDS,
        vs_currencies: "usd",
        include_24hr_change: true,
      },
    });

    const cryptoData: Record<string, Crypto> = {};

    Object.keys(response.data).forEach((id) => {
      const data = response.data[id];
      cryptoData[id] = {
        id,
        name: id.charAt(0).toUpperCase() + id.slice(1),
        symbol: id.substring(0, 3).toUpperCase(),
        current_price: data.usd,
        price_change_percentage_24h: data.usd_24h_change || 0,
        market_cap: 0,
        image: "",
      };
    });

    return cryptoData;
  } catch (error: any) {
    console.error("Error fetching crypto prices:", error);

    // Handle rate limiting with exponential backoff
    if (error.response?.status === 429 && retryCount < MAX_RETRIES) {
      const backoffDelay = RETRY_DELAY * Math.pow(2, retryCount);
      console.log(
        `Rate limited. Retrying in ${backoffDelay}ms... (attempt ${retryCount + 1}/${MAX_RETRIES})`,
      );
      await delay(backoffDelay);
      return fetchCryptoPrices(retryCount + 1);
    }

    // Handle network errors with retry
    if (error.code === "ECONNABORTED" || error.code === "ERR_NETWORK") {
      if (retryCount < MAX_RETRIES) {
        console.log(
          `Network error. Retrying... (attempt ${retryCount + 1}/${MAX_RETRIES})`,
        );
        await delay(RETRY_DELAY);
        return fetchCryptoPrices(retryCount + 1);
      }
    }

    throw error;
  }
};

export const fetchCryptoDetails = async (
  cryptoId: string,
): Promise<Crypto | null> => {
  try {
    const response = await api.get(`/coins/${cryptoId}`, {
      params: {
        localization: false,
        tickers: false,
        community_data: false,
        developer_data: false,
      },
    });

    const data = response.data;

    return {
      id: data.id,
      name: data.name,
      symbol: data.symbol.toUpperCase(),
      current_price: data.market_data.current_price.usd,
      price_change_percentage_24h:
        data.market_data.price_change_percentage_24h || 0,
      market_cap: data.market_data.market_cap.usd,
      image: data.image.large,
    };
  } catch (error) {
    console.error(`Error fetching details for ${cryptoId}:`, error);
    return null;
  }
};

export const fetchChartData = async (
  cryptoId: string,
  days: number = 7,
): Promise<ChartData[]> => {
  try {
    const response = await api.get<ApiChartResponse>(
      `/coins/${cryptoId}/market_chart`,
      {
        params: {
          vs_currency: "usd",
          days,
          interval: days === 1 ? "hourly" : "daily",
        },
      },
    );

    return response.data.prices.map(([timestamp, price]) => ({
      timestamp,
      price,
    }));
  } catch (error) {
    console.error(`Error fetching chart data for ${cryptoId}:`, error);
    throw error;
  }
};

// Fallback for when API fails
export const getMockPrice = (cryptoId: string): number => {
  const mockPrices: Record<string, number> = {
    bitcoin: 95000,
    ethereum: 3500,
    tether: 1.0,
    binancecoin: 650,
    solana: 180,
    "usd-coin": 1.0,
    ripple: 2.5,
    cardano: 1.2,
    dogecoin: 0.35,
    tron: 0.25,
  };

  return mockPrices[cryptoId] || 100;
};
