import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Target, DollarSign } from "lucide-react";
import { Goal } from "@shared/schema";
import { goalStorage } from "@/lib/storage";
import GoalCard from "./GoalCard";
import AddGoalDialog from "./AddGoalDialog";
import AddProgressDialog from "./AddProgressDialog";
import InviteFriendDialog from "./InviteFriendDialog";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [progressDialogOpen, setProgressDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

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

  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0;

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

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="bg-card border-b sticky top-0 z-10">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground" data-testid="text-dashboard-title">
              My Savings Goals
            </h1>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="px-6 py-6">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-card rounded-lg p-4 border">
            <div className="flex items-center gap-2 text-success mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm font-medium">Total Saved</span>
            </div>
            <p className="text-2xl font-bold" data-testid="text-total-saved">
              {formatCurrency(totalSaved)}
            </p>
          </div>
          
          <div className="bg-card rounded-lg p-4 border">
            <div className="flex items-center gap-2 text-primary mb-1">
              <Target className="w-4 h-4" />
              <span className="text-sm font-medium">Total Target</span>
            </div>
            <p className="text-2xl font-bold" data-testid="text-total-target">
              {formatCurrency(totalTarget)}
            </p>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="bg-card rounded-lg p-4 border mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Overall Progress</span>
            <span className="text-sm text-muted-foreground" data-testid="text-overall-progress">
              {overallProgress.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${Math.min(overallProgress, 100)}%` }}
            />
          </div>
        </div>

        {/* Add Goal Button */}
        <div className="mb-6">
          <AddGoalDialog onAddGoal={handleAddGoal} />
        </div>

        {/* Goals List */}
        <div className="space-y-4">
          {goals.length === 0 ? (
            <div className="text-center py-12">
              <DollarSign className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No goals yet</h3>
              <p className="text-muted-foreground mb-4">
                Create your first savings goal to get started
              </p>
            </div>
          ) : (
            goals.map((goal) => (
              <GoalCard
                key={goal.id}
                {...goal}
                onViewDetails={() => handleGoalClick(goal.id)}
                onAddProgress={() => handleGoalClick(goal.id)}
                onShare={() => handleShareGoal(goal.id)}
              />
            ))
          )}
        </div>
      </div>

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
            goalTitle={selectedGoal.title}
            shareableLink={`https://savingsapp.com/goal/${selectedGoal.id}`}
          />
        </>
      )}
    </div>
  );
}