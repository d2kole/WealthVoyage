import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, TrendingUp, Target, DollarSign } from "lucide-react";
import GoalCard from "./GoalCard";
import AddGoalDialog from "./AddGoalDialog";
import AddProgressDialog from "./AddProgressDialog";
import InviteFriendDialog from "./InviteFriendDialog";

interface Goal {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
}

// todo: remove mock functionality - replace with real data from backend
const mockGoals: Goal[] = [
  {
    id: "1",
    title: "Emergency Fund",
    category: "General Savings",
    targetAmount: 5000,
    currentAmount: 3750,
    targetDate: "2025-06-01",
  },
  {
    id: "2", 
    title: "Dream Vacation",
    category: "Vacation",
    targetAmount: 2500,
    currentAmount: 650,
    targetDate: "2025-12-01",
  },
  {
    id: "3",
    title: "New Car",
    category: "Car Purchase", 
    targetAmount: 15000,
    currentAmount: 12000,
  },
];

export default function Dashboard() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [progressDialogOpen, setProgressDialogOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);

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

  const handleAddGoal = (newGoal: Omit<Goal, 'id' | 'currentAmount'>) => {
    const goal: Goal = {
      ...newGoal,
      id: Date.now().toString(),
      currentAmount: 0,
    };
    setGoals([...goals, goal]);
    console.log('New goal added:', goal);
  };

  const handleAddProgress = (goalId: string, amount: number) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, currentAmount: goal.currentAmount + amount }
        : goal
    ));
    console.log(`Added ${amount} to goal ${goalId}`);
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