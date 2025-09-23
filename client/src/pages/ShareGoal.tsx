import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, DollarSign, Target, TrendingUp } from "lucide-react";
import { Goal } from "@shared/schema";

export default function ShareGoal() {
  const [, setLocation] = useLocation();
  const [goal, setGoal] = useState<Goal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Extract goal data from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const sharedData = urlParams.get('data');
    
    if (sharedData) {
      try {
        const decodedData = JSON.parse(decodeURIComponent(sharedData));
        setGoal(decodedData);
      } catch (err) {
        setError('Invalid or corrupted share link');
      }
    } else {
      setError('No goal data found in share link');
    }
    
    setLoading(false);
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !goal) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-destructive">Share Link Error</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              {error || 'This share link is invalid or expired.'}
            </p>
            <Button onClick={() => setLocation('/')} className="w-full" data-testid="button-back-home">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go to Marcus : by DJ
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const progress = goal.targetAmount > 0 ? (goal.currentAmount / goal.targetAmount) * 100 : 0;
  const isCompleted = progress >= 100;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b">
        <div className="flex items-center justify-between px-6 py-3">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => setLocation('/')}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-lg font-semibold">Shared Goal</h1>
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Goal Overview Card */}
        <Card data-testid="card-shared-goal">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <CardTitle className="text-xl" data-testid="text-goal-title">
                  {goal.title}
                </CardTitle>
                <Badge variant="secondary" data-testid="badge-category">
                  {goal.category}
                </Badge>
              </div>
              {isCompleted && (
                <Badge variant="default" className="bg-success text-success-foreground">
                  Completed!
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium" data-testid="text-progress-percent">
                  {progress.toFixed(1)}%
                </span>
              </div>
              <Progress value={Math.min(progress, 100)} className="h-2" data-testid="progress-bar" />
            </div>

            {/* Amount Information */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>Current Amount</span>
                </div>
                <p className="text-lg font-semibold" data-testid="text-current-amount">
                  {formatCurrency(goal.currentAmount)}
                </p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Target className="w-4 h-4" />
                  <span>Target Amount</span>
                </div>
                <p className="text-lg font-semibold" data-testid="text-target-amount">
                  {formatCurrency(goal.targetAmount)}
                </p>
              </div>
            </div>

            {/* Target Date */}
            {goal.targetDate && (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Target Date</span>
                </div>
                <p className="font-medium" data-testid="text-target-date">
                  {formatDate(goal.targetDate)}
                </p>
              </div>
            )}

            {/* Remaining Amount */}
            {!isCompleted && (
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Still needed</span>
                </div>
                <p className="text-xl font-bold" data-testid="text-remaining-amount">
                  {formatCurrency(Math.max(0, goal.targetAmount - goal.currentAmount))}
                </p>
              </div>
            )}

            {/* Completion Message */}
            {isCompleted && (
              <div className="bg-success/10 border border-success/20 rounded-lg p-4 text-center">
                <p className="text-success font-medium">
                  This goal has been completed! Congratulations to the goal setter!
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card>
          <CardContent className="pt-6 text-center space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold">Inspired by this goal?</h3>
              <p className="text-muted-foreground text-sm">
                Start tracking your own savings goals with Marcus : by DJ
              </p>
            </div>
            <Button 
              onClick={() => setLocation('/')} 
              className="w-full" 
              data-testid="button-start-tracking"
            >
              Start Your Own Goals
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-xs text-muted-foreground pt-4">
          <p>Shared from Marcus : by DJ • Goal created {formatDate(goal.createdAt)}</p>
        </div>
      </div>
    </div>
  );
}