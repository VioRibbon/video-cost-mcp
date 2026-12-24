# video-cost-mcp

An MCP server that helps AI agents **pick the cheapest AI video model and estimate the cost before generating**.

Most video MCP servers wrap a single provider (Kling, Higgsfield, Runway...). This one sits in front of all of them: it keeps a maintained, sourced price-per-second table across providers and answers one question — *"for a 10-second 1080p clip, what will each option cost?"* — so your agent can choose before it spends your credits.

No API keys. No generation. Just prices, with sources and dates.

## Tools

| Tool | Input | Returns |
| --- | --- | --- |
| `compare_video_models` | `durationSeconds`, optional `resolution` | All entries ranked cheapest-first **within each currency** (currencies are never converted — no fake FX rates), with total estimated cost |
| `estimate_cost` | `provider`, `model`, `durationSeconds` | Cheapest matching plan + other plans, with price source and date |
| `list_models` | — | The full price table |

## Quick start

Requires Node.js >= 18.

### Claude Code

```bash
claude mcp add video-cost -- npx -y video-cost-mcp
```

### Cursor / other MCP clients

```json
{
  "mcpServers": {
    "video-cost": {
      "command": "npx",
      "args": ["-y", "video-cost-mcp"]
    }
  }
}
```

### From source

```bash
git clone https://github.com/VioRibbon/video-cost-mcp
cd video-cost-mcp
npm install
npm run build
node dist/index.js
```

## Example

Ask your agent: *"Compare video models for a 10 second clip."*

`compare_video_models({ durationSeconds: 10 })` returns (trimmed):

```json
{
  "durationSeconds": 10,
  "resolution": "any",
  "note": "Estimates only. Ranked within each currency; currencies are not converted. Check the provider's current pricing before buying.",
  "byCurrency": {
    "CNY": [
      { "provider": "Kling", "model": "Kling 4.5", "plan": "diamond annual",
        "resolution": "1080p", "pricePerSecond": 0.87, "currency": "CNY",
        "estimatedCost": 8.7, "updatedAt": "2026-12-24" },
      { "provider": "Kling", "model": "Kling 4.5", "plan": "platinum annual",
        "resolution": "1080p", "pricePerSecond": 0.93, "currency": "CNY",
        "estimatedCost": 9.3, "updatedAt": "2026-12-24" }
    ],
    "USD": [
      { "provider": "Higgsfield", "model": "Kling 4.5", "plan": "Plus trial, discounted rate",
        "resolution": "1080p", "pricePerSecond": 0.063, "currency": "USD",
        "estimatedCost": 0.63, "updatedAt": "2026-12-24" }
    ]
  }
}
```

## Price table

All figures are **estimates**: a public plan price divided by the generation seconds it includes. They are not quotes, and plan terms (credits per second, resolution tiers, discounts) change often. Always check the provider's current pricing before buying.

| Provider | Model | Plan | Resolution | Price/sec | Source | Updated |
| --- | --- | --- | --- | --- | --- | --- |
| Kling | Kling 4.5 | diamond annual | 1080p | ¥0.87 | Kling official annual plan pricing, per-second estimate | 2026-12-24 |
| Kling | Kling 4.5 | platinum annual | 1080p | ¥0.93 | Kling official annual plan pricing, per-second estimate | 2026-12-24 |
| Kling | Kling 4.5 | gold annual | 1080p | ¥1.05 | Kling official annual plan pricing, per-second estimate | 2026-12-24 |
| Higgsfield | Kling 4.5 | Plus trial, discounted rate | 1080p | $0.063 | Higgsfield Plus trial in-app Kling 4.5 rate, per-second estimate | 2026-12-24 |

The table is deliberately small and sourced rather than long and invented. Runway, Pika, Luma, Hailuo, Seedance, Veo and aggregator platforms are next — see Contributing.

## Contributing

**Prices change. PRs welcome** — this table is only as good as its last update.

To add or fix an entry, edit `src/prices.ts` and add one object:

```ts
{
  provider: "Runway",          // who you pay
  model: "Gen-4",              // what generates
  plan: "standard monthly",    // tier the price applies to
  resolution: "720p",
  pricePerSecond: 0.05,        // plan price / included seconds, show your math in the PR
  currency: "USD",             // "CNY" | "USD" (add yours if needed)
  source: "Runway pricing page, $X for Y credits at Z credits/sec",
  updatedAt: "2026-12-24",     // date you checked
}
```

Rules: public source, date you checked, math shown in the PR description. No affiliate links, no unsourced numbers.

## Roadmap

- [ ] More providers: Runway, Pika, Luma, Hailuo, Seedance, Veo, aggregators
- [ ] `generate_video` with bring-your-own API key, routed to the cheapest provider that supports the request
- [ ] Credit-pack math (expiry, rollover) instead of pure per-second estimates
- [ ] Price-change watch: flag entries older than 60 days

## License

MIT © VioRibbon
