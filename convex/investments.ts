import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Get all investments in the pipeline
export const getPipeline = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("investments")
      .filter((q) => q.eq(q.field("status"), "Pipeline"))
      .collect();
  },
});

// Add a new investment opportunity
export const addInvestment = mutation({
  args: {
    title: v.string(),
    sector: v.string(),
    description: v.string(),
    investmentValue: v.number(),
    status: v.union(v.literal("Pipeline"), v.literal("Active"), v.literal("Completed")),
    location: v.string(),
    partneringAgency: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("investments", {
      title: args.title,
      sector: args.sector,
      description: args.description,
      investmentValue: args.investmentValue,
      status: args.status,
      location: args.location,
      partneringAgency: args.partneringAgency,
    });
  },
});
