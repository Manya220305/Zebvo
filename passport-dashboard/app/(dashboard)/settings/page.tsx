"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Save, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
  const [openaiKey, setOpenaiKey] = useState("");
  const [redditId, setRedditId] = useState("");
  const [youtubeKey, setYoutubeKey] = useState("");
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // Load existing keys from local storage on mount
    setOpenaiKey(localStorage.getItem("passport_openai_key") || "");
    setRedditId(localStorage.getItem("passport_reddit_id") || "");
    setYoutubeKey(localStorage.getItem("passport_youtube_key") || "");
  }, []);

  const handleSave = () => {
    localStorage.setItem("passport_openai_key", openaiKey);
    localStorage.setItem("passport_reddit_id", redditId);
    localStorage.setItem("passport_youtube_key", youtubeKey);
    
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage API keys and dashboard preferences.</p>
      </div>

      <Card className="bg-card border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">API Configuration</CardTitle>
          <CardDescription>Enter your API keys for external integrations. These are stored locally in your browser.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="openai">OpenAI API Key</Label>
            <Input 
              id="openai" 
              type="password" 
              placeholder="sk-..." 
              className="max-w-md bg-background"
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="reddit">Reddit Client ID</Label>
            <Input 
              id="reddit" 
              type="password" 
              placeholder="Reddit Client ID" 
              className="max-w-md bg-background"
              value={redditId}
              onChange={(e) => setRedditId(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="youtube">YouTube Data API Key</Label>
            <Input 
              id="youtube" 
              type="password" 
              placeholder="YouTube API Key" 
              className="max-w-md bg-background"
              value={youtubeKey}
              onChange={(e) => setYoutubeKey(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <Button onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              Save Configuration
            </Button>
            {isSaved && (
              <span className="text-green-500 text-sm flex items-center animate-in fade-in slide-in-from-left-2">
                <CheckCircle2 className="w-4 h-4 mr-1" />
                Saved successfully!
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
