import { useState, useEffect } from "react";

// Fallback exchange rate if live API is unreachable or still loading
export const DEFAULT_INR_PER_USD = 85;
export const INR_PER_USD = DEFAULT_INR_PER_USD;

const CACHE_KEY = "dourism_usd_inr_rate_v1";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // Refresh every 6 hours

let currentInrPerUsd = DEFAULT_INR_PER_USD;
let fetchPromise = null;

// Load valid cached rate immediately on startup
try {
  const raw = localStorage.getItem(CACHE_KEY);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed.rate === "number" &&
      parsed.rate > 50 &&
      Date.now() - parsed.timestamp < CACHE_TTL_MS
    ) {
      currentInrPerUsd = parsed.rate;
    }
  }
} catch {
  // Ignore storage access errors (e.g. private browsing)
}

export function getInrPerUsd() {
  return currentInrPerUsd;
}

/**
 * Fetches live USD -> INR exchange rate (no API key needed) and notifies subscribers
 */
export async function syncLiveUsdRate() {
  if (fetchPromise) return fetchPromise;

  fetchPromise = fetch("https://open.er-api.com/v6/latest/USD")
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const liveRate = data?.rates?.INR;
      if (typeof liveRate === "number" && liveRate > 50) {
        currentInrPerUsd = Number(liveRate.toFixed(2));
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ rate: currentInrPerUsd, timestamp: Date.now() })
          );
        } catch {
          // Ignore storage quota errors
        }
        window.dispatchEvent(
          new CustomEvent("dourism:rate-updated", { detail: currentInrPerUsd })
        );
      }
      return currentInrPerUsd;
    })
    .catch(() => currentInrPerUsd)
    .finally(() => {
      fetchPromise = null;
    });

  return fetchPromise;
}

/**
 * React hook to automatically re-render components when the live USD rate arrives
 */
export function useLiveUsdRate() {
  const [rate, setRate] = useState(currentInrPerUsd);

  useEffect(() => {
    syncLiveUsdRate();

    const handleRateUpdate = (e) => {
      if (typeof e.detail === "number") {
        setRate(e.detail);
      }
    };

    window.addEventListener("dourism:rate-updated", handleRateUpdate);
    return () => {
      window.removeEventListener("dourism:rate-updated", handleRateUpdate);
    };
  }, []);

  return rate;
}

/**
 * Extracts numeric INR value from a string like "₹2,499" or number 2499
 */
export function parseINR(value) {
  if (typeof value === "number") return value;
  const numeric = Number(String(value || "").replace(/[^\d]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

/**
 * Formats an INR value with its live USD equivalent: "₹2,500 (~$29)"
 */
export function formatDualPrice(
  value,
  { compact = false, rate = currentInrPerUsd } = {}
) {
  const inrAmount = parseINR(value);
  if (!inrAmount) return String(value || "");

  const formattedINR = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(inrAmount);

  const effectiveRate = rate > 50 ? rate : DEFAULT_INR_PER_USD;
  const usdAmount = Math.max(1, Math.round(inrAmount / effectiveRate));

  return compact
    ? `${formattedINR} (~$${usdAmount})`
    : `${formattedINR} (~$${usdAmount} USD)`;
}