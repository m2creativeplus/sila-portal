import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  investments: defineTable({
    title: v.string(),
    sector: v.string(),
    description: v.string(),
    investmentValue: v.number(), // in USD
    status: v.union(
      v.literal("Pipeline"),
      v.literal("Active"),
      v.literal("Completed")
    ),
    location: v.string(),
    partneringAgency: v.string(),
  }).index("by_sector", ["sector"])
    .index("by_status", ["status"]),
});
