/**
 * fetchers.ts
 * 
 * Pure data-fetching functions — no AI, no DB writes.
 * Each function fetches raw posts from a platform and returns
 * a clean, normalized array ready for the AI pipeline.
 */

export interface RawPost {
  platform: "reddit" | "youtube";
  author: string;
  text: string;       // Title + selftext for Reddit, title + description for YouTube
  externalId: string;
  sourceUrl: string;
  engagement: { likes: number; comments: number };
  postedAt: string;
}

// ─── Reddit ────────────────────────────────────────────────────────────────

export async function fetchRedditPosts(limit = 5): Promise<RawPost[]> {
  const subreddits = ["Passports", "india", "IndianPassport"];
  const results: RawPost[] = [];

  for (const subreddit of subreddits) {
    try {
      const url = `https://www.reddit.com/r/${subreddit}/search.json?q=passport&sort=new&limit=${limit}&restrict_sr=on`;
      const response = await fetch(url, {
        headers: { "User-Agent": "PassportIntelBot/1.0" },
      });

      if (!response.ok) {
        console.warn(`Reddit fetch failed for r/${subreddit}: ${response.status}`);
        continue;
      }

      const data = await response.json();
      const posts = data?.data?.children ?? [];

      for (const child of posts) {
        const post = child.data;

        // Use selftext if available, otherwise fall back to title
        const text = post.selftext?.trim()
          ? `${post.title}\n\n${post.selftext}`.trim()
          : post.title;

        if (!text) continue;

        results.push({
          platform: "reddit",
          author: post.author ?? "unknown",
          text,
          externalId: `reddit_${post.id}`,
          sourceUrl: `https://reddit.com${post.permalink}`,
          engagement: {
            likes: post.ups ?? 0,
            comments: post.num_comments ?? 0,
          },
          postedAt: new Date((post.created_utc ?? Date.now() / 1000) * 1000).toISOString(),
        });
      }
    } catch (err) {
      console.error(`Error fetching from r/${subreddit}:`, err);
    }
  }

  return results;
}

// ─── YouTube ───────────────────────────────────────────────────────────────

export async function fetchYouTubePosts(apiKey: string, limit = 5): Promise<RawPost[]> {
  const queries = ["passport application india", "tatkal passport", "passport renewal india"];
  const results: RawPost[] = [];

  for (const query of queries) {
    try {
      const searchUrl =
        `https://www.googleapis.com/youtube/v3/search` +
        `?part=snippet&q=${encodeURIComponent(query)}&type=video&maxResults=${limit}&key=${apiKey}`;

      const response = await fetch(searchUrl);

      if (!response.ok) {
        const err = await response.json();
        console.warn(`YouTube fetch failed for "${query}":`, err?.error?.message);
        continue;
      }

      const data = await response.json();
      const items = data?.items ?? [];

      for (const item of items) {
        const snippet = item.snippet;
        const videoId = item.id?.videoId;
        if (!videoId) continue;

        const text = snippet.description?.trim()
          ? `${snippet.title}\n\n${snippet.description}`.trim()
          : snippet.title;

        results.push({
          platform: "youtube",
          author: snippet.channelTitle ?? "unknown",
          text,
          externalId: `youtube_${videoId}`,
          sourceUrl: `https://www.youtube.com/watch?v=${videoId}`,
          engagement: { likes: 0, comments: 0 }, // Requires extra API call; keep 0 for now
          postedAt: snippet.publishedAt ?? new Date().toISOString(),
        });
      }
    } catch (err) {
      console.error(`Error fetching YouTube results for "${query}":`, err);
    }
  }

  return results;
}
