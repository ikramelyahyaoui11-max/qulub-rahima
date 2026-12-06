"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SAR_PER_EUR } from "./data";

export type CurrencyCode = "SAR" | "EUR";

export type Currency = {
  code: CurrencyCode;
  label: string;
  symbol: string;
};

export const CURRENCIES: Currency[] = [
  { code: "SAR", label: "ريال سعودي", symbol: "ر.س" },
  { code: "EUR", label: "يورو", symbol: "€" },
];

/** A price in SAR, with an optional hand-set EUR price (otherwise converted from SAR). */
export type Prices = { sar: number; eur?: number };

/** `prices` multiplied by a quantity. */
export function timesPrices(prices: Prices, quantity: number): Prices {
  return { sar: prices.sar * quantity, eur: prices.eur === undefined ? undefined : prices.eur * quantity };
}

type CurrencyContextValue = {
  currency: Currency;
  setCurrencyCode: (code: CurrencyCode) => void;
  /** The amount of `prices` in the active currency. */
  pick: (prices: Prices) => number;
  format: (prices: Prices) => { amount: string; symbol: string };
  /** Formats the total of `items` (unit prices × quantity) in the active currency. */
  formatTotal: (items: { prices: Prices; quantity: number }[]) => { amount: string; symbol: string };
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const STORAGE_KEY = "qulub-rahima-currency";

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [code, setCode] = useState<CurrencyCode>("SAR");
  const [sarPerEur, setSarPerEur] = useState(DEFAULT_SAR_PER_EUR);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as CurrencyCode | null;
      if (saved && CURRENCIES.some((c) => c.code === saved)) setCode(saved);
    } catch {
      // ignore inaccessible storage
    }
  }, []);

  useEffect(() => {
    fetch("/api/settings", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((settings: { sarPerEur?: number } | null) => {
        if (settings && typeof settings.sarPerEur === "number" && settings.sarPerEur > 0) {
          setSarPerEur(settings.sarPerEur);
        }
      })
      .catch(() => {
        // keep the default rate if the request fails
      });
  }, []);

  const setCurrencyCode = (next: CurrencyCode) => {
    setCode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write failures
    }
  };

  const currency = useMemo(() => CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0], [code]);

  const pick = (prices: Prices) =>
    currency.code === "EUR" ? (prices.eur ?? prices.sar / sarPerEur) : prices.sar;

  const format = (prices: Prices) => ({
    amount: Math.round(pick(prices)).toLocaleString("en-US"),
    symbol: currency.symbol,
  });

  const formatTotal = (items: { prices: Prices; quantity: number }[]) => ({
    amount: Math.round(items.reduce((sum, i) => sum + pick(i.prices) * i.quantity, 0)).toLocaleString("en-US"),
    symbol: currency.symbol,
  });

  return (
    <CurrencyContext.Provider value={{ currency, setCurrencyCode, pick, format, formatTotal }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within a CurrencyProvider");
  return ctx;
}

/** Convenience hook: format one price into the active currency. */
export function usePrice(prices: Prices) {
  const { format } = useCurrency();
  return format(prices);
}
