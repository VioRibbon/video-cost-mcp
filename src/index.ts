#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { compareVideoModels, estimateCost, listModels } from "./pricing.js";

const server = new McpServer({ name: "video-cost-mcp", version: "0.1.0" });

const json = (data: unknown) => ({
  content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
});

server.registerTool(
  "compare_video_models",
  {
    description:
      "Compare AI video generation cost across providers for a given duration. " +
      "Ranked cheapest-first within each currency (currencies are not converted). " +
      "Use before generating to pick the cheapest model/plan.",
    inputSchema: {
      durationSeconds: z.number().positive().describe("Planned video length in seconds"),
      resolution: z.string().optional().describe('Optional filter, e.g. "1080p"'),
    },
  },
  async ({ durationSeconds, resolution }) => json(compareVideoModels(durationSeconds, resolution)),
);

server.registerTool(
  "estimate_cost",
  {
    description:
      "Estimate the cost of one provider/model for a given duration. " +
      "Returns the cheapest matching plan plus other plans, with price source and date.",
    inputSchema: {
      provider: z.string().describe('Provider name, e.g. "Kling" or "Higgsfield"'),
      model: z.string().describe('Model name, e.g. "Kling 4.5"'),
      durationSeconds: z.number().positive().describe("Planned video length in seconds"),
    },
  },
  async ({ provider, model, durationSeconds }) => {
    try {
      return json(estimateCost(provider, model, durationSeconds));
    } catch (err) {
      return { content: [{ type: "text" as const, text: String(err) }], isError: true };
    }
  },
);

server.registerTool(
  "list_models",
  {
    description: "List every provider/model/plan in the maintained price table, with sources and dates.",
    inputSchema: {},
  },
  async () => json(listModels()),
);

await server.connect(new StdioServerTransport());
