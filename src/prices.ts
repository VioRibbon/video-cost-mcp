export interface PriceEntry {
  provider: string;
  model: string;
  /** Plan/tier the price applies to, e.g. "platinum annual". */
  plan: string;
  resolution: string;
  pricePerSecond: number;
  currency: "CNY" | "USD";
  /** Where the figure came from. Estimates only — always check before buying. */
  source: string;
  updatedAt: string;
}

export const PRICES: PriceEntry[] = [
  {
    provider: "Kling",
    model: "Kling 4.5",
    plan: "diamond annual",
    resolution: "1080p",
    pricePerSecond: 0.87,
    currency: "CNY",
    source: "Kling official annual plan pricing, per-second estimate",
    updatedAt: "2026-12-24",
  },
  {
    provider: "Kling",
    model: "Kling 4.5",
    plan: "platinum annual",
    resolution: "1080p",
    pricePerSecond: 0.93,
    currency: "CNY",
    source: "Kling official annual plan pricing, per-second estimate",
    updatedAt: "2026-12-24",
  },
  {
    provider: "Kling",
    model: "Kling 4.5",
    plan: "gold annual",
    resolution: "1080p",
    pricePerSecond: 1.05,
    currency: "CNY",
    source: "Kling official annual plan pricing, per-second estimate",
    updatedAt: "2026-12-24",
  },
  {
    provider: "Higgsfield",
    model: "Kling 4.5",
    plan: "Plus trial, discounted rate",
    resolution: "1080p",
    pricePerSecond: 0.063,
    currency: "USD",
    source: "Higgsfield Plus trial in-app Kling 4.5 rate, per-second estimate",
    updatedAt: "2026-12-24",
  },
];
