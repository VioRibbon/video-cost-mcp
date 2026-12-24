import { PRICES, type PriceEntry } from "./prices.js";

export interface Estimate extends PriceEntry {
  durationSeconds: number;
  estimatedCost: number;
}

const round4 = (n: number) => Math.round(n * 10000) / 10000;

const toEstimate = (e: PriceEntry, durationSeconds: number): Estimate => ({
  ...e,
  durationSeconds,
  estimatedCost: round4(e.pricePerSecond * durationSeconds),
});

export function compareVideoModels(durationSeconds: number, resolution?: string) {
  const entries = PRICES.filter((e) => !resolution || e.resolution === resolution);
  const byCurrency: Record<string, Estimate[]> = {};
  for (const e of entries) {
    (byCurrency[e.currency] ??= []).push(toEstimate(e, durationSeconds));
  }
  for (const list of Object.values(byCurrency)) {
    list.sort((a, b) => a.estimatedCost - b.estimatedCost);
  }
  return {
    durationSeconds,
    resolution: resolution ?? "any",
    note: "Estimates only. Ranked within each currency; currencies are not converted. Check the provider's current pricing before buying.",
    byCurrency,
  };
}

export function estimateCost(provider: string, model: string, durationSeconds: number) {
  const matches = PRICES.filter(
    (e) =>
      e.provider.toLowerCase() === provider.toLowerCase() &&
      e.model.toLowerCase() === model.toLowerCase(),
  );
  if (matches.length === 0) {
    const known = [...new Set(PRICES.map((e) => `${e.provider} / ${e.model}`))].join(", ");
    throw new Error(`Unknown provider/model: ${provider} / ${model}. Known: ${known}`);
  }
  const estimates = matches
    .map((e) => toEstimate(e, durationSeconds))
    .sort((a, b) => a.estimatedCost - b.estimatedCost);
  return { cheapest: estimates[0], otherPlans: estimates.slice(1) };
}

export function listModels() {
  return { count: PRICES.length, entries: PRICES };
}
