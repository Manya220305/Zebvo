import Link from 'next/link';
import { Home, BarChart2, Download, Settings, Plane } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sidebar({ className }: { className?: string }) {
  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 },
    { name: 'Export', href: '/export', icon: Download },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className={cn("w-64 border-r border-border bg-card h-full flex flex-col", className)}>
      <div className="h-16 flex items-center px-6 border-b border-border">
        <Plane className="w-6 h-6 text-primary mr-3" />
        <span className="font-semibold text-lg tracking-tight">Passport Intel</span>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="flex items-center space-x-3 px-3 py-2.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
              <Icon className="w-5 h-5" />
              <span className="text-sm font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border text-xs text-muted-foreground">
        &copy; 2026 Passport Intel
      </div>
    </div>
  );
}
