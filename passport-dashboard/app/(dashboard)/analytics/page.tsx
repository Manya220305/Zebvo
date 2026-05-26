import { SentimentChart, CategoryChart, PlatformActivityChart } from "@/components/analytics/charts";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-1">Detailed insights and trends from passport discussions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SentimentChart />
        <CategoryChart />
        <PlatformActivityChart />
      </div>
    </div>
  );
}
