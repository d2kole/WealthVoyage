import { cn } from "@/lib/utils";
import { Home, Target, Users, User } from "lucide-react";

interface MobileNavigationProps {
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

const navItems = [
  { path: "/", label: "Dashboard", icon: Home },
  { path: "/goals", label: "Goals", icon: Target },
  { path: "/friends", label: "Friends", icon: Users },
  { path: "/profile", label: "Profile", icon: User },
];

export default function MobileNavigation({ currentPath = "/", onNavigate }: MobileNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
      <nav className="flex items-center justify-around px-4 py-2 safe-area-bottom">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          return (
            <button
              key={item.path}
              onClick={() => {
                onNavigate?.(item.path);
                console.log('Navigate to:', item.path);
              }}
              className={cn(
                "flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-lg transition-colors min-h-[48px] hover-elevate",
                isActive 
                  ? "text-primary bg-primary/10" 
                  : "text-muted-foreground hover:text-foreground"
              )}
              data-testid={`nav-${item.path.slice(1) || 'dashboard'}`}
            >
              <item.icon className={cn("w-5 h-5", isActive && "scale-110 transition-transform")} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}