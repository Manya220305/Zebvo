"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tv, MessageSquare, ThumbsUp, MessageCircle, Clock, Languages, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PostCardProps {
  post: {
    id: string;
    platform: string;
    author: string;
    originalText: string;
    summary: string;
    sentiment: string;
    category: string;
    engagement: { likes: number; comments: number };
    postedAt: string;
    translation?: string;
    sourceUrl?: string;
  };
}

export function PostCard({ post }: PostCardProps) {
  const [showTranslation, setShowTranslation] = useState(false);

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment.toLowerCase()) {
      case "positive": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "negative": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  const PlatformIcon = post.platform === "youtube" ? Tv : MessageSquare;
  const platformColor = post.platform === "youtube" ? "text-red-500" : "text-orange-500";

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -2 }}
    >
      <Card className="bg-card border-border/40 hover:border-border transition-colors shadow-sm overflow-hidden">
        <CardHeader className="flex flex-row items-start justify-between pb-2 pt-4 px-5">
          <div className="flex items-center space-x-2">
            <PlatformIcon className={cn("w-5 h-5", platformColor)} />
            <span className="font-medium text-sm text-foreground">@{post.author}</span>
            <span className="text-xs text-muted-foreground flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {new Date(post.postedAt).toLocaleDateString('en-GB')}
            </span>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className={cn("capitalize text-xs font-medium", getSentimentColor(post.sentiment))}>
              {post.sentiment}
            </Badge>
            <Badge variant="secondary" className="capitalize text-xs font-medium bg-secondary text-secondary-foreground">
              {post.category}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="px-5 pb-4 space-y-4">
          
          <div className="space-y-1 relative">
            <h4 className="text-xs font-semibold text-primary uppercase tracking-wider">AI Summary</h4>
            <p className="text-sm text-foreground leading-relaxed font-medium">
              {post.summary}
            </p>
          </div>

          <div className="bg-secondary/30 p-3 rounded-md border border-border/30">
            <div className="flex justify-between items-center mb-1">
              <h4 className="text-xs text-muted-foreground uppercase tracking-wider">Original Post</h4>
              {post.translation && (
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-6 w-6 text-muted-foreground hover:text-primary"
                  onClick={() => setShowTranslation(!showTranslation)}
                  title="Translate to Hindi"
                >
                  <Languages className="w-3 h-3" />
                </Button>
              )}
            </div>
            <p className="text-sm text-muted-foreground italic leading-relaxed">
              "{showTranslation && post.translation ? post.translation : post.originalText}"
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex gap-4 text-muted-foreground text-xs font-medium">
              <span className="flex items-center"><ThumbsUp className="w-3 h-3 mr-1.5" /> {post.engagement.likes}</span>
              <span className="flex items-center"><MessageCircle className="w-3 h-3 mr-1.5" /> {post.engagement.comments}</span>
            </div>
            {post.sourceUrl && (
              <a
                href={post.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                View Source <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
