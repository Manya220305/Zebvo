"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { StatCard } from "@/components/dashboard/stat-card";
import { PostCard } from "@/components/dashboard/post-card";
import { MessageSquare, ThumbsUp, ThumbsDown, Activity, Clock, RefreshCw } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

function LastSyncedBadge() {
  const syncMeta = useQuery(api.sync.getSyncMeta);

  if (!syncMeta) {
    return (
      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Clock className="w-3 h-3" />
        Never synced — click &quot;Sync Data&quot; to fetch posts
      </span>
    );
  }

  const date = new Date(syncMeta.lastSyncedAt);
  const formatted = date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  return (
    <span
      className={`text-xs flex items-center gap-1.5 ${
        syncMeta.status === "success" ? "text-green-500" : "text-red-400"
      }`}
    >
      <Clock className="w-3 h-3" />
      Last synced: {formatted}
      {syncMeta.newPostsCount !== undefined && syncMeta.status === "success" && (
        <span className="text-muted-foreground ml-1">
          ({syncMeta.newPostsCount} new)
        </span>
      )}
    </span>
  );
}

export default function Dashboard() {
  const [platform, setPlatform] = useState("all");
  const [sentiment, setSentiment] = useState("all");

  const convexPosts = useQuery(api.posts.getPosts, { platform, sentiment });
  const convexStats = useQuery(api.posts.getStats);

  // Show loading skeleton while data is being fetched
  const isLoading = convexPosts === undefined || convexStats === undefined;

  const posts = convexPosts?.map((p) => ({ ...p, id: p._id })) ?? [];
  const stats = convexStats ?? { totalPosts: 0, positiveSentiment: 0, negativeSentiment: 0, mostActivePlatform: "—" };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Monitor passport-related discussions across platforms.
          </p>
        </div>
        <LastSyncedBadge />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 bg-card rounded-lg border border-border animate-pulse" />
          ))
        ) : (
          <>
            <StatCard title="Total Posts" value={stats.totalPosts} icon={<MessageSquare className="w-4 h-4" />} />
            <StatCard title="Positive" value={`${stats.positiveSentiment}%`} icon={<ThumbsUp className="w-4 h-4 text-green-500" />} />
            <StatCard title="Negative" value={`${stats.negativeSentiment}%`} icon={<ThumbsDown className="w-4 h-4 text-red-500" />} />
            <StatCard title="Most Active" value={stats.mostActivePlatform} icon={<Activity className="w-4 h-4 text-primary" />} />
          </>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-card p-3 px-4 rounded-lg border border-border shadow-sm">
        <h2 className="font-semibold text-sm text-foreground">Latest Posts</h2>
        <div className="flex flex-wrap gap-2">
          <Select value={platform} onValueChange={(v) => v && setPlatform(v)}>
            <SelectTrigger className="w-[130px] h-8 text-xs bg-background">
              <SelectValue placeholder="Platform" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Platforms</SelectItem>
              <SelectItem value="reddit">Reddit</SelectItem>
              <SelectItem value="youtube">YouTube</SelectItem>
            </SelectContent>
          </Select>
          <Select value={sentiment} onValueChange={(v) => v && setSentiment(v)}>
            <SelectTrigger className="w-[130px] h-8 text-xs bg-background">
              <SelectValue placeholder="Sentiment" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sentiments</SelectItem>
              <SelectItem value="positive">Positive</SelectItem>
              <SelectItem value="negative">Negative</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-48 bg-card rounded-lg border border-border animate-pulse" />
          ))
        ) : posts.length === 0 ? (
          <div className="col-span-1 lg:col-span-2 flex flex-col items-center justify-center p-16 text-center bg-card rounded-lg border border-dashed border-border">
            <RefreshCw className="w-10 h-10 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No posts yet</h3>
            <p className="text-muted-foreground text-sm max-w-sm">
              Click the <span className="font-medium text-foreground">&quot;Sync Data&quot;</span> button in the top navigation bar to fetch the latest passport discussions from Reddit and YouTube.
            </p>
          </div>
        ) : (
          posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
}
