import { useLocation, Link } from "wouter";
import { Search, BookOpen, FileText, Settings, Shield, LogOut, User, Sliders, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "./ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { user } = useAuth();

  const tabs = [
    { name: "Analyze", icon: Search, path: "/" },
    { name: "Principles", icon: BookOpen, path: "/principles" },
    { name: "My Framework", icon: Shield, path: "/my-principles" },
    { name: "Cases", icon: FileText, path: "/cases" },
    { name: "Settings", icon: Settings, path: "/settings" },
    ...(user?.isAdmin === 'true' ? [{ name: "Admin", icon: Sliders, path: "/admin" }, { name: "Analytics", icon: BarChart3, path: "/analytics" }] : []),
  ];

  return (
    <div className="min-h-screen bg-neutral-950 flex font-sans text-foreground">
      {/* Desktop Sidebar - Hidden on mobile */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-card border-r border-white/5 h-screen sticky top-0">
        {/* Logo and Brand */}
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sentinel Logo" className="w-10 h-10 rounded-full border border-primary/20" data-testid="img-logo-desktop" />
            <div>
              <h1 className="text-xl font-bold tracking-tight" data-testid="text-app-name">Sentinel</h1>
              <p className="text-xs text-muted-foreground">Governance Analysis</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-1">
            {tabs.map((tab) => {
              const isActive = location === tab.path || (tab.path !== '/' && location.startsWith(tab.path));
              const Icon = tab.icon;
              
              return (
                <Link key={tab.name} href={tab.path}>
                  <div 
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors cursor-pointer",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:bg-card-foreground/5 hover:text-foreground"
                    )}
                    data-testid={`link-nav-${tab.name.toLowerCase()}`}
                  >
                    <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                    <span className="font-medium">{tab.name}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex justify-center lg:justify-start">
        {/* Mobile Container - Centered on desktop, full on mobile */}
        <div className="w-full lg:max-w-none max-w-md bg-background h-[100dvh] flex flex-col relative shadow-2xl lg:shadow-none overflow-hidden border-x lg:border-x-0 border-white/5">
          
          {/* Status Bar Area (Mock) - Only on mobile */}
          <div className="h-12 lg:hidden bg-background/80 backdrop-blur-md shrink-0 z-50 flex items-center justify-between px-6 pt-2">
            <div className="text-xs font-semibold text-muted-foreground">9:41</div>
            <div className="flex gap-1.5">
              <div className="w-4 h-2.5 bg-muted rounded-sm" />
              <div className="w-4 h-2.5 bg-muted rounded-sm" />
              <div className="w-6 h-2.5 bg-foreground rounded-sm" />
            </div>
          </div>

          {/* Desktop Header - Only on desktop */}
          <header className="hidden lg:flex items-center justify-between px-8 py-6 border-b border-white/5 bg-background/80 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <img src={logo} alt="Sentinel Logo" className="w-8 h-8 rounded-full border border-primary/20" data-testid="img-logo-header" />
              <h1 className="text-lg font-bold tracking-tight" data-testid="text-header-title">Sentinel</h1>
            </div>
            {user && (
              <div className="flex items-center gap-4">
                <div className="text-right text-sm">
                  <div className="font-medium">{user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : user.email}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </div>
                <a href="/api/logout">
                  <Button variant="ghost" size="icon" data-testid="button-logout">
                    <LogOut size={18} />
                  </Button>
                </a>
              </div>
            )}
          </header>

          {/* Main Content Area - Scrollable */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 lg:pb-0 relative scrollbar-hide">
            {children}
          </div>

          {/* Bottom Tab Bar - Only on mobile */}
          <div className="lg:hidden absolute bottom-0 left-0 right-0 h-[88px] bg-card/90 backdrop-blur-xl border-t border-white/5 flex items-start justify-around pt-3 pb-8 z-50">
            {tabs.map((tab) => {
              const isActive = location === tab.path || (tab.path !== '/' && location.startsWith(tab.path));
              const Icon = tab.icon;
              
              return (
                <Link key={tab.name} href={tab.path}>
                  <div 
                    className="flex flex-col items-center gap-1.5 w-16 group active:scale-95 transition-transform cursor-pointer"
                    data-testid={`link-nav-mobile-${tab.name.toLowerCase()}`}
                  >
                    <div className={cn(
                      "p-1.5 rounded-xl transition-colors duration-300",
                      isActive ? "bg-primary/10 text-primary" : "text-muted-foreground group-hover:text-foreground"
                    )}>
                      <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                    </div>
                    <span className={cn(
                      "text-[10px] font-medium transition-colors",
                      isActive ? "text-primary" : "text-muted-foreground"
                    )}>
                      {tab.name}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
