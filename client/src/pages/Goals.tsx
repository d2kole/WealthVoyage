import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, Target, TrendingUp, Calendar, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Goal } from "@shared/schema";
import { goalStorage } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";
import GoalCard from "@/components/GoalCard";
import AddGoalDialog from "@/components/AddGoalDialog";
import AddProgressDialog from "@/components/AddProgressDialog";
import InviteFriendDialog from "@/components/InviteFriendDialog";
import MobileNavigation from "@/components/MobileNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useLocation } from "wouter";
import marcusLogo from "@assets/marcuslogo_1758636845076.png";

export default function Goals() {
  const [, setLocation] = useLocation();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [progressDialogOpen, setProgressDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const { toast } = useToast();

  // Load goals from localStorage on mount
  useEffect(() => {
    const loadGoals = async () => {
      try {
        const storedGoals = await goalStorage.getGoals();
        setGoals(storedGoals);
      } catch (error) {
        console.error('Failed to load goals:', error);
        toast({
          title: "Error loading goals",
          description: "Failed to load your saved goals",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    loadGoals();
  }, [toast]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleAddGoal = async (newGoalData: { title: string; category: string; targetAmount: number; targetDate?: string }) => {
    try {
      const newGoal = await goalStorage.createGoal(newGoalData);
      setGoals(prev => [...prev, newGoal]);
      toast({
        title: "Goal created!",
        description: `Your ${newGoal.title} goal has been created successfully`,
      });
    } catch (error) {
      console.error('Failed to create goal:', error);
      toast({
        title: "Failed to create goal",
        description: "There was an error creating your goal",
        variant: "destructive",
      });
    }
  };

  const handleAddProgress = async (goalId: string, amount: number) => {
    try {
      const result = await goalStorage.addProgress({ goalId, amount });
      setGoals(prev => prev.map(goal => 
        goal.id === goalId ? result.goal : goal
      ));
      
      // Show encouragement based on progress
      const progressPercent = (result.goal.currentAmount / result.goal.targetAmount) * 100;
      let message = `Added ${formatCurrency(amount)} to your goal!`;
      
      if (progressPercent >= 100) {
        message = `Congratulations! You've completed your ${result.goal.title} goal!`;
      } else if (progressPercent >= 75) {
        message = `Amazing! You're ${progressPercent.toFixed(1)}% of the way to your goal!`;
      } else if (progressPercent >= 50) {
        message = `Great job! You've reached the halfway point!`;
      } else if (progressPercent >= 25) {
        message = `Keep it up! You're making great progress!`;
      }

      toast({
        title: "Progress added!",
        description: message,
      });
    } catch (error) {
      console.error('Failed to add progress:', error);
      toast({
        title: "Failed to add progress",
        description: "There was an error updating your goal",
        variant: "destructive",
      });
    }
  };

  const handleGoalClick = (goalId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      setSelectedGoal(goal);
      setProgressDialogOpen(true);
    }
  };

  const handleShareGoal = (goalId: string) => {
    const goal = goals.find(g => g.id === goalId);
    if (goal) {
      setSelectedGoal(goal);
      setInviteDialogOpen(true);
    }
  };

  const handleDeleteGoal = async (goalId: string) => {
    try {
      await goalStorage.deleteGoal(goalId);
      setGoals(prev => prev.filter(goal => goal.id !== goalId));
      toast({
        title: "Goal deleted",
        description: "Your goal has been removed",
      });
    } catch (error) {
      console.error('Failed to delete goal:', error);
      toast({
        title: "Failed to delete goal",
        description: "There was an error deleting your goal",
        variant: "destructive",
      });
    }
  };

  const completedGoals = goals.filter(goal => (goal.currentAmount / goal.targetAmount) * 100 >= 100);
  const activeGoals = goals.filter(goal => (goal.currentAmount / goal.targetAmount) * 100 < 100);

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b">
        <div className="flex items-center justify-between px-6 py-3">
          <img src={marcusLogo} alt="Marcus : by DJ" className="h-12 w-12 rounded-lg" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <AddGoalDialog onAddGoal={handleAddGoal} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-goals">
                {activeGoals.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-success" />
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-completed-goals">
                {completedGoals.length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Goals */}
        {activeGoals.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Active Goals</h2>
            <div className="space-y-4">
              {activeGoals.map((goal) => (
                <GoalCard
                  key={goal.id}
                  {...goal}
                  onViewDetails={() => handleGoalClick(goal.id)}
                  onAddProgress={() => handleGoalClick(goal.id)}
                  onShare={() => handleShareGoal(goal.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Completed Goals */}
        {completedGoals.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Completed Goals</h2>
            <div className="space-y-4">
              {completedGoals.map((goal) => (
                <div key={goal.id} className="relative">
                  <GoalCard
                    {...goal}
                    onViewDetails={() => handleGoalClick(goal.id)}
                    onAddProgress={() => handleGoalClick(goal.id)}
                    onShare={() => handleShareGoal(goal.id)}
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="default" className="bg-success text-success-foreground">
                      Completed!
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your goals...</p>
          </div>
        ) : goals.length === 0 ? (
          <div className="text-center py-12">
            <Target className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No goals yet</h3>
            <p className="text-muted-foreground mb-4">
              Create your first savings goal to get started
            </p>
            <AddGoalDialog onAddGoal={handleAddGoal} />
          </div>
        ) : null}
      </div>

      {/* Mobile Navigation */}
      <MobileNavigation 
        currentPath="/goals" 
        onNavigate={(path) => setLocation(path)}
      />

      {/* Dialogs */}
      {selectedGoal && (
        <>
          <AddProgressDialog
            open={progressDialogOpen}
            onOpenChange={setProgressDialogOpen}
            goalTitle={selectedGoal.title}
            currentAmount={selectedGoal.currentAmount}
            targetAmount={selectedGoal.targetAmount}
            onAddProgress={(amount) => {
              handleAddProgress(selectedGoal.id, amount);
              setSelectedGoal(null);
            }}
          />
          
          <InviteFriendDialog
            open={inviteDialogOpen}
            onOpenChange={setInviteDialogOpen}
            goal={selectedGoal}
          />
        </>
      )}

    </div>
  );
}