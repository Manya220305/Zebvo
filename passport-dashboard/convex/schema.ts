import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  posts: defineTable({
    platform: v.string(),       // 'reddit' or 'youtube'
    author: v.string(),
    originalText: v.string(),
    summary: v.string(),
    sentiment: v.string(),      // 'positive', 'negative', 'neutral'
    category: v.string(),       // e.g. 'Tatkal', 'Renewal', etc.
    engagement: v.object({
      likes: v.number(),
      comments: v.number(),
    }),
    postedAt: v.string(),       // ISO date string
    translation: v.optional(v.string()),  // Hindi translation
    externalId: v.string(),     // To prevent duplicates
    sourceUrl: v.optional(v.string()),    // URL to original post
  }).index("by_platform", ["platform"])
    .index("by_sentiment", ["sentiment"])
    .index("by_category", ["category"]),

  users: defineTable({
    clerkId: v.string(),
    email: v.string(),
  }).index("by_clerkId", ["clerkId"]),

  syncMeta: defineTable({
    key: v.string(),            // e.g. "last_sync"
    lastSyncedAt: v.string(),   // ISO date string
    status: v.string(),         // 'success' | 'error'
    message: v.optional(v.string()),
    newPostsCount: v.optional(v.number()),
  }).index("by_key", ["key"]),
});
