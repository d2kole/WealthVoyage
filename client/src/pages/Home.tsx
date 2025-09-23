import Dashboard from "@/components/Dashboard";
import MobileNavigation from "@/components/MobileNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useLocation } from "wouter";
import marcusLogo from "@assets/marcuslogo_1758636845076.png";

export default function Home() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b">
        <div className="flex items-center justify-between px-6 py-3">
          <img src={marcusLogo} alt="Marcus : by DJ" className="h-12 w-12 rounded-lg" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <Dashboard />
      
      {/* Mobile Navigation */}
      <MobileNavigation 
        currentPath="/" 
        onNavigate={(path) => setLocation(path)}
      />
    </div>
  );
}