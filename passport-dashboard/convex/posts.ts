import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const getPosts = query({
  args: {
    platform: v.optional(v.string()),
    sentiment: v.optional(v.string()),
    category: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    let postsQuery = ctx.db.query("posts");

    // We fetch all and filter in memory for simplicity unless indexes are strictly needed
    // For production with massive data, we'd use indexes or search
    const posts = await postsQuery.order("desc").take(100);

    return posts.filter(p => {
      if (args.platform && args.platform !== "all" && p.platform !== args.platform) return false;
      if (args.sentiment && args.sentiment !== "all" && p.sentiment !== args.sentiment) return false;
      if (args.category && args.category !== "all" && p.category !== args.category) return false;
      return true;
    });
  },
});

export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const posts = await ctx.db.query("posts").collect();
    
    let positive = 0;
    let negative = 0;
    let neutral = 0;
    let reddit = 0;
    let youtube = 0;

    posts.forEach(p => {
      if (p.sentiment === 'positive') positive++;
      else if (p.sentiment === 'negative') negative++;
      else neutral++;

      if (p.platform === 'reddit') reddit++;
      else if (p.platform === 'youtube') youtube++;
    });

    const total = posts.length || 1; // avoid div by 0
    const mostActive = reddit > youtube ? "Reddit" : "YouTube";

    return {
      totalPosts: posts.length,
      positiveSentiment: Math.round((positive / total) * 100),
      negativeSentiment: Math.round((negative / total) * 100),
      neutralSentiment: Math.round((neutral / total) * 100),
      mostActivePlatform: posts.length === 0 ? "N/A" : mostActive
    };
  }
});
