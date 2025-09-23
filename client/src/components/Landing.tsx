import { Button } from "@/components/ui/button";
import { Target, TrendingUp, Users, Shield } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative px-6 py-12">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="p-3 rounded-full bg-primary/10 w-16 h-16 mx-auto flex items-center justify-center">
            <Target className="w-8 h-8 text-primary" />
          </div>
          
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-foreground" data-testid="text-landing-title">
              Achieve Your Savings Goals
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed" data-testid="text-landing-subtitle">
              Track, visualize, and achieve multiple financial goals with friends' support and motivation.
            </p>
          </div>

          <Button 
            size="lg" 
            className="w-full" 
            onClick={handleLogin}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
        </div>
      </div>

      {/* Features */}
      <div className="px-6 py-8">
        <div className="max-w-md mx-auto space-y-6">
          <h2 className="text-xl font-semibold text-center mb-8" data-testid="text-features-title">
            Why Choose Our App?
          </h2>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-success/10 flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-success" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Visual Progress Tracking</h3>
                <p className="text-sm text-muted-foreground">
                  See your progress with beautiful charts and get motivated by milestones.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-warning/10 flex-shrink-0">
                <Users className="w-5 h-5 text-warning" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Social Motivation</h3>
                <p className="text-sm text-muted-foreground">
                  Share goals with friends and get encouragement to stay on track.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Multiple Goals</h3>
                <p className="text-sm text-muted-foreground">
                  Track vacation, emergency fund, car purchase, and more simultaneously.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-accent/10 flex-shrink-0">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">
                  Your financial data is encrypted and never shared without permission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="px-6 py-8">
        <div className="max-w-md mx-auto text-center space-y-4">
          <p className="text-muted-foreground">
            Join thousands of young professionals already achieving their financial goals.
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full" 
            onClick={handleLogin}
            data-testid="button-login-cta"
          >
            Start Saving Today
          </Button>
        </div>
      </div>
    </div>
  );
}