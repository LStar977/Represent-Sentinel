import { useLocation, Link } from "wouter";
import { Search, BookOpen, FileText, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const tabs = [
    { name: "Analyze", icon: Search, path: "/" },
    { name: "Principles", icon: BookOpen, path: "/principles" },
    { name: "Cases", icon: FileText, path: "/cases" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 flex justify-center font-sans text-foreground">
      {/* Responsive Container - Mobile centered, Desktop expanded */}
      <div className="w-full max-w-md md:max-w-4xl lg:max-w-6xl bg-background min-h-screen md:h-screen flex flex-col md:flex-row relative shadow-2xl overflow-hidden border-x border-white/5">
        
        {/* Desktop Side Navigation - Hidden on mobile */}
        <div className="hidden md:flex flex-col w-64 bg-card/30 border-r border-white/5 p-6 shrink-0">
          <div className="flex items-center gap-3 mb-8">
            <img src={logo} alt="Represent Logo" className="w-10 h-10 rounded-full border border-primary/20" />
            <h1 className="text-xl font-bold">Sentinel</h1>
          </div>
          <nav className="flex flex-col gap-2">
            {tabs.map((tab) => {
              const isActive = location === tab.path || (tab.path !== '/' && location.startsWith(tab.path));
              const Icon = tab.icon;
              
              return (
                <Link 
                  key={tab.name} 
                  href={tab.path}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary font-medium" 
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                  <span>{tab.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Main Content Wrapper */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Status Bar Area (Mock) - Mobile only */}
          <div className="md:hidden h-12 bg-background/80 backdrop-blur-md shrink-0 z-50 flex items-center justify-between px-6 pt-2">
            <div className="text-xs font-semibold text-muted-foreground">9:41</div>
            <div className="flex gap-1.5">
              <div className="w-4 h-2.5 bg-muted rounded-sm" />
              <div className="w-4 h-2.5 bg-muted rounded-sm" />
              <div className="w-6 h-2.5 bg-foreground rounded-sm" />
            </div>
          </div>

          {/* Main Content Area - Scrollable */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 md:pb-0 relative scrollbar-hide">
            {children}
          </div>

          {/* Bottom Tab Bar - Mobile only */}
          <div className="md:hidden absolute bottom-0 left-0 right-0 h-[88px] bg-card/90 backdrop-blur-xl border-t border-white/5 flex items-start justify-around pt-3 pb-8 z-50">
            {tabs.map((tab) => {
              const isActive = location === tab.path || (tab.path !== '/' && location.startsWith(tab.path));
              const Icon = tab.icon;
              
              return (
                <Link 
                  key={tab.name} 
                  href={tab.path}
                  className="flex flex-col items-center gap-1.5 w-16 group active:scale-95 transition-transform"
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
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
