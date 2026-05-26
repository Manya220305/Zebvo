"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

// Fallback mock data
const mockSentimentData = [
  { name: "Positive", value: 45, color: "#22c55e" },
  { name: "Neutral", value: 20, color: "#6b7280" },
  { name: "Negative", value: 35, color: "#ef4444" },
];

const mockCategoryData = [
  { name: "Renewal", value: 400 },
  { name: "Tatkal", value: 300 },
  { name: "Visa", value: 200 },
  { name: "Fraud", value: 100 },
  { name: "Other", value: 50 },
];

const mockPlatformData = [
  { name: "Mon", reddit: 120, youtube: 80 },
  { name: "Tue", reddit: 150, youtube: 90 },
  { name: "Wed", reddit: 180, youtube: 110 },
  { name: "Thu", reddit: 140, youtube: 85 },
  { name: "Fri", reddit: 200, youtube: 130 },
  { name: "Sat", reddit: 250, youtube: 180 },
  { name: "Sun", reddit: 220, youtube: 160 },
];

const SENTIMENT_COLORS: Record<string, string> = {
  positive: "#22c55e",
  neutral: "#6b7280",
  negative: "#ef4444",
};

export function SentimentChart() {
  const posts = useQuery(api.posts.getPosts, {});

  let sentimentData = mockSentimentData;
  if (posts && posts.length > 0) {
    const counts: Record<string, number> = { positive: 0, neutral: 0, negative: 0 };
    posts.forEach(p => {
      const s = p.sentiment?.toLowerCase() || "neutral";
      counts[s] = (counts[s] || 0) + 1;
    });
    sentimentData = Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
      color: SENTIMENT_COLORS[name] || "#6b7280",
    }));
  }

  return (
    <Card className="bg-card border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">Sentiment Distribution</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={sentimentData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {sentimentData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ backgroundColor: 'oklch(0.22 0.02 260)', borderColor: 'oklch(0.3 0.02 260)', borderRadius: '8px' }} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function CategoryChart() {
  const posts = useQuery(api.posts.getPosts, {});

  let categoryData = mockCategoryData;
  if (posts && posts.length > 0) {
    const counts: Record<string, number> = {};
    posts.forEach(p => {
      const cat = p.category || "Other";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    categoryData = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value]) => ({ name, value }));
  }

  return (
    <Card className="bg-card border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">Top Categories</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tickMargin={10} />
            <YAxis axisLine={false} tickLine={false} fontSize={12} />
            <Tooltip cursor={{fill: 'oklch(0.26 0.02 260)'}} contentStyle={{ backgroundColor: 'oklch(0.22 0.02 260)', borderColor: 'oklch(0.3 0.02 260)', borderRadius: '8px' }} />
            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function PlatformActivityChart() {
  const posts = useQuery(api.posts.getPosts, {});

  let platformData = mockPlatformData;
  if (posts && posts.length > 0) {
    // Group posts by day of week
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const dayCounts: Record<string, { reddit: number; youtube: number }> = {};
    days.forEach(d => { dayCounts[d] = { reddit: 0, youtube: 0 }; });

    posts.forEach(p => {
      const day = days[new Date(p.postedAt).getDay()];
      if (p.platform === "reddit") dayCounts[day].reddit++;
      else if (p.platform === "youtube") dayCounts[day].youtube++;
    });

    platformData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(name => ({
      name,
      reddit: dayCounts[name].reddit,
      youtube: dayCounts[name].youtube,
    }));
  }

  return (
    <Card className="bg-card border-border/50 shadow-sm lg:col-span-2">
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground">Platform Activity (Last 7 Days)</CardTitle>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={platformData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} fontSize={12} tickMargin={10} />
            <YAxis axisLine={false} tickLine={false} fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: 'oklch(0.22 0.02 260)', borderColor: 'oklch(0.3 0.02 260)', borderRadius: '8px' }} />
            <Line type="monotone" dataKey="reddit" stroke="#f97316" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="youtube" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
