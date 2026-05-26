/**
 * sync.ts
 * 
 * Orchestration layer: coordinates fetching, AI analysis, and DB writes.
 * Separated into clean steps: fetch → analyze → save → record metadata.
 */

import { action, internalMutation, query } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { fetchRedditPosts, fetchYouTubePosts, RawPost } from "./fetchers";
import { analyzePostWithAI } from "./ai";

// ─── Main Sync Action ───────────────────────────────────────────────────────

export const syncData = action({
  args: {
    openAIApiKey: v.optional(v.string()),
    redditClientId: v.optional(v.string()), // Reserved for future OAuth use
    youtubeApiKey: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    console.log("🔄 Starting data sync...");

    const openAiKey = args.openAIApiKey || process.env.OPENAI_API_KEY;
    const youtubeKey = args.youtubeApiKey || process.env.YOUTUBE_API_KEY;

    // ── Step 1: Fetch raw posts from each platform ──
    const allRawPosts: RawPost[] = [];

    console.log("📡 Fetching Reddit posts...");
    const redditPosts = await fetchRedditPosts(5);
    allRawPosts.push(...redditPosts);
    console.log(`✅ Fetched ${redditPosts.length} Reddit posts.`);

    if (youtubeKey) {
      console.log("📡 Fetching YouTube posts...");
      const youtubePosts = await fetchYouTubePosts(youtubeKey, 5);
      allRawPosts.push(...youtubePosts);
      console.log(`✅ Fetched ${youtubePosts.length} YouTube posts.`);
    } else {
      console.warn("⚠️  No YouTube API key found — skipping YouTube fetch.");
    }

    if (allRawPosts.length === 0) {
      await ctx.runMutation(internal.sync.upsertSyncMeta, {
        status: "error",
        message: "No posts fetched from any platform.",
        newPostsCount: 0,
      });
      return { success: false, message: "No posts fetched.", count: 0 };
    }

    // ── Step 2: Filter out duplicates (check externalIds already in DB) ──
    const newPosts: RawPost[] = [];
    for (const post of allRawPosts) {
      const exists = await ctx.runMutation(internal.sync.checkDuplicate, {
        externalId: post.externalId,
      });
      if (!exists) newPosts.push(post);
    }

    console.log(`🆕 ${newPosts.length} new posts to process (${allRawPosts.length - newPosts.length} duplicates skipped).`);

    // ── Step 3: Analyze each new post with AI and save to DB ──
    let savedCount = 0;
    for (const post of newPosts) {
      let analysis: {
        summary: string;
        sentiment: "positive" | "negative" | "neutral";
        category: string;
        translation: string;
      } = {
        summary: "A post about passport application or related services.",
        sentiment: "neutral",
        category: "Application",
        translation: "पासपोर्ट आवेदन प्रक्रियाओं के बारे में एक पोस्ट।",
      };

      if (openAiKey) {
        analysis = await analyzePostWithAI(post.text, openAiKey);
      } else {
        console.warn("⚠️  No OpenAI key — saving post with default analysis.");
      }

      await ctx.runMutation(internal.sync.savePost, {
        platform: post.platform,
        author: post.author,
        originalText: post.text,
        summary: analysis.summary,
        sentiment: analysis.sentiment,
        category: analysis.category,
        engagement: post.engagement,
        postedAt: post.postedAt,
        translation: analysis.translation,
        externalId: post.externalId,
        sourceUrl: post.sourceUrl,
      });

      savedCount++;
    }

    // ── Step 4: Record sync metadata ──
    await ctx.runMutation(internal.sync.upsertSyncMeta, {
      status: "success",
      message: `Synced ${savedCount} new posts.`,
      newPostsCount: savedCount,
    });

    console.log(`✅ Sync complete. Saved ${savedCount} new posts.`);
    return { success: true, count: savedCount };
  },
});

// ─── Internal Mutations ─────────────────────────────────────────────────────

/** Check if a post with this externalId already exists. Returns true if duplicate. */
export const checkDuplicate = internalMutation({
  args: { externalId: v.string() },
  handler: async (ctx, { externalId }) => {
    const existing = await ctx.db
      .query("posts")
      .filter((q) => q.eq(q.field("externalId"), externalId))
      .first();
    return !!existing;
  },
});

/** Insert a new post record. */
export const savePost = internalMutation({
  args: {
    platform: v.string(),
    author: v.string(),
    originalText: v.string(),
    summary: v.string(),
    sentiment: v.string(),
    category: v.string(),
    engagement: v.object({ likes: v.number(), comments: v.number() }),
    postedAt: v.string(),
    translation: v.optional(v.string()),
    externalId: v.string(),
    sourceUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("posts", args);
  },
});

/** Upsert the single sync metadata record. */
export const upsertSyncMeta = internalMutation({
  args: {
    status: v.string(),
    message: v.optional(v.string()),
    newPostsCount: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("syncMeta")
      .withIndex("by_key", (q) => q.eq("key", "last_sync"))
      .first();

    const record = {
      key: "last_sync",
      lastSyncedAt: new Date().toISOString(),
      status: args.status,
      message: args.message,
      newPostsCount: args.newPostsCount,
    };

    if (existing) {
      await ctx.db.patch(existing._id, record);
    } else {
      await ctx.db.insert("syncMeta", record);
    }
  },
});

// ─── Public Queries ─────────────────────────────────────────────────────────

/** Query to read the last sync metadata — used by the dashboard UI. */
export const getSyncMeta = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db
      .query("syncMeta")
      .withIndex("by_key", (q) => q.eq("key", "last_sync"))
      .first();
  },
});
