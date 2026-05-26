import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Plane, ArrowRight, LayoutDashboard, Search, Zap } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MarketingPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="flex items-center justify-between px-6 lg:px-10 h-20 border-b border-border bg-background z-50 sticky top-0">
        <div className="flex items-center gap-2 lg:w-1/3">
          <Plane className="w-8 h-8 text-primary" />
          <span className="font-extrabold text-2xl tracking-tight text-foreground">Passport Intel</span>
        </div>
        
        <nav className="hidden lg:flex items-center justify-center gap-8 w-1/3 text-sm font-medium text-muted-foreground">
          <Link href="#" className="hover:text-foreground transition-colors">Products</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Solutions</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Pricing</Link>
          <Link href="#" className="hover:text-foreground transition-colors">Resources</Link>
        </nav>

        <div className="flex items-center justify-end gap-4 lg:w-1/3">
          {userId ? (
            <>
              <Link href="/dashboard">
                <Button variant="ghost" className="hidden sm:flex">Dashboard</Button>
              </Link>
              <UserButton />
            </>
          ) : (
            <>
              <Link href="/sign-in">
                <Button variant="ghost" className="font-semibold text-sm">Log in</Button>
              </Link>
              <Link href="/sign-up">
                <Button className="font-semibold text-sm rounded-full px-6">
                  Start tracking for free
                </Button>
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Split Screen Hero Section */}
      <main className="flex-1 flex flex-col lg:flex-row">
        {/* Left Side: Content */}
        <div className="flex-1 flex flex-col justify-center px-6 lg:px-24 py-20 lg:py-0 bg-secondary/10">
          <div className="max-w-xl">
            <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-primary bg-primary/10 mb-8">
              <Search className="w-4 h-4 mr-2" />
              Real-time Social Intelligence
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
              Smarter passport <br /> insights in 2026.
            </h1>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-lg">
              Monitor social media discussions, analyze sentiment instantly, and extract actionable insights for passport services—all in one unified, AI-powered dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sign-up">
                <Button size="lg" className="w-full sm:w-auto h-14 px-8 rounded-full text-base">
                  Start tracking <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 rounded-full text-base bg-transparent">
                  View Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Side: Graphic/Visual */}
        <div className="flex-1 relative bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center p-10 lg:p-20 overflow-hidden">
          {/* Abstract Floating Shapes */}
          <div className="absolute top-10 left-10 text-white/20"><Zap className="w-12 h-12" /></div>
          <div className="absolute bottom-20 right-20 text-white/20"><LayoutDashboard className="w-24 h-24" /></div>
          
          {/* Mockup Card */}
          <div className="w-full max-w-md bg-card rounded-2xl shadow-2xl border border-white/10 overflow-hidden z-10 animate-fade-in-up">
            <div className="h-12 bg-secondary/50 border-b border-border flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
            </div>
            <div className="p-6 space-y-6">
              <div className="h-8 w-1/2 bg-secondary rounded-lg"></div>
              <div className="space-y-3">
                <div className="h-4 w-full bg-secondary rounded-md"></div>
                <div className="h-4 w-5/6 bg-secondary rounded-md"></div>
                <div className="h-4 w-4/6 bg-secondary rounded-md"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="h-24 bg-primary/20 rounded-xl border border-primary/30 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">84%</div>
                    <div className="text-xs text-primary/80 uppercase tracking-wider">Positive</div>
                  </div>
                </div>
                <div className="h-24 bg-red-500/10 rounded-xl border border-red-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-red-500">16%</div>
                    <div className="text-xs text-red-500/80 uppercase tracking-wider">Negative</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
