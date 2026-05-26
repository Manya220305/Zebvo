export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex w-full flex-1 min-h-screen flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-background to-background"></div>
      
      <div className="z-10 w-full max-w-md mb-8 flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold tracking-tight text-foreground mb-2">Passport Intel</h1>
        <p className="text-muted-foreground text-sm">Sign in to access your social media intelligence dashboard.</p>
      </div>

      <div className="z-10 bg-card rounded-xl p-1 shadow-2xl border border-white/10 ring-1 ring-white/5 backdrop-blur-sm">
        {children}
      </div>
    </div>
  );
}
