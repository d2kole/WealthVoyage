import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Goals from "@/pages/Goals";
import Friends from "@/pages/Friends";
import Profile from "@/pages/Profile";
import ShareGoal from "@/pages/ShareGoal";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/goals" component={Goals} />
      <Route path="/friends" component={Friends} />
      <Route path="/profile" component={Profile} />
      <Route path="/share" component={ShareGoal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
