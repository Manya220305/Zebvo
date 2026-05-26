"use client";

import { Search, Loader2, RefreshCw, CheckCircle2, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useAction } from 'convex/react';
import { api } from '@/convex/_generated/api';
import { UserButton } from '@clerk/nextjs';

type SyncState = "idle" | "syncing" | "success" | "error";

export function TopNavbar() {
  const [syncState, setSyncState] = useState<SyncState>("idle");
  const [syncMessage, setSyncMessage] = useState("");
  const syncData = useAction(api.sync.syncData);

  const handleSync = async () => {
    setSyncState("syncing");
    setSyncMessage("");

    try {
      const openAIApiKey = localStorage.getItem("passport_openai_key") || undefined;
      const redditClientId = localStorage.getItem("passport_reddit_id") || undefined;
      const youtubeApiKey = localStorage.getItem("passport_youtube_key") || undefined;

      const result = await syncData({ openAIApiKey, redditClientId, youtubeApiKey });

      setSyncState("success");
      setSyncMessage(
        result.count > 0
          ? `${result.count} new post${result.count !== 1 ? "s" : ""} synced!`
          : "Up to date — no new posts."
      );
    } catch (err) {
      console.error("Sync failed:", err);
      setSyncState("error");
      setSyncMessage("Sync failed. Check console.");
    } finally {
      // Reset back to idle after 4 seconds
      setTimeout(() => {
        setSyncState("idle");
        setSyncMessage("");
      }, 4000);
    }
  };

  const syncButtonContent = () => {
    switch (syncState) {
      case "syncing":
        return (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Syncing...
          </>
        );
      case "success":
        return (
          <>
            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
            {syncMessage}
          </>
        );
      case "error":
        return (
          <>
            <AlertCircle className="w-4 h-4 mr-2 text-red-500" />
            {syncMessage}
          </>
        );
      default:
        return (
          <>
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync Data
          </>
        );
    }
  };

  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-6 shrink-0">
      <div className="flex-1 max-w-md relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search keywords..."
          className="pl-9 bg-card border-none ring-1 ring-border focus-visible:ring-primary h-9 text-sm"
        />
      </div>
      <div className="flex items-center space-x-4">
        <Button
          variant={syncState === "error" ? "destructive" : syncState === "success" ? "outline" : "outline"}
          size="sm"
          className="h-9 min-w-[130px] transition-all"
          onClick={handleSync}
          disabled={syncState === "syncing"}
        >
          {syncButtonContent()}
        </Button>
        <UserButton />
      </div>
    </header>
  );
}
