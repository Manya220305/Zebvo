"use client";

import { useState } from "react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, FileSpreadsheet } from "lucide-react";
import { MOCK_POSTS } from "@/lib/mock-data";

export default function ExportPage() {
  const [isExporting, setIsExporting] = useState(false);
  const convexPosts = useQuery(api.posts.getPosts, {});

  const posts = convexPosts !== undefined && convexPosts.length > 0
    ? convexPosts.map(p => ({ ...p, id: p._id }))
    : MOCK_POSTS;

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      const headers = ["ID,Platform,Author,Sentiment,Category,Summary,Date\n"];
      const rows = posts.map(p => 
        `${p.id},${p.platform},${p.author},${p.sentiment},${p.category},"${(p.summary || '').replace(/"/g, '""')}",${p.postedAt}\n`
      );
      const csv = headers.concat(rows).join("");
      
      const blob = new Blob([csv], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.setAttribute("hidden", "");
      a.setAttribute("href", url);
      a.setAttribute("download", "passport_intel_export.csv");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setIsExporting(false);
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Export Data</h1>
        <p className="text-muted-foreground text-sm mt-1">Download filtered discussions for external analysis.</p>
      </div>

      <Card className="bg-card border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">CSV Export</CardTitle>
          <CardDescription>Export all your currently filtered dashboard data to a CSV file.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-16 w-16 bg-primary/10 rounded-full flex items-center justify-center">
              <FileSpreadsheet className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground max-w-[250px] text-center">
              Your export will contain {posts.length} records including summaries, sentiments, and engagement metrics.
            </p>
            <Button onClick={handleExport} disabled={isExporting} className="w-40">
              {isExporting ? "Exporting..." : (
                <>
                  <Download className="mr-2 h-4 w-4" /> Export CSV
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
