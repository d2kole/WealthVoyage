import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Target, Calendar, Plus, Share2 } from "lucide-react";
import ProgressBar from "./ProgressBar";

interface GoalCardProps {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  color?: string;
  onAddProgress?: () => void;
  onShare?: () => void;
  onViewDetails?: () => void;
}

export default function GoalCard({
  title,
  category,
  targetAmount,
  currentAmount,
  targetDate,
  onAddProgress,
  onShare,
  onViewDetails
}: GoalCardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const daysUntilTarget = targetDate ? Math.ceil((new Date(targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <Card className="p-6 hover-elevate active-elevate-2 cursor-pointer" onClick={onViewDetails} data-testid={`card-goal-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary/10">
              <Target className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-lg" data-testid={`text-goal-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>{title}</h3>
              <Badge variant="secondary" className="text-xs" data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
                {category}
              </Badge>
            </div>
          </div>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              onShare?.();
            }}
            className="gap-1 text-xs"
            data-testid="button-share-goal"
          >
            <Share2 className="w-3 h-3" />
            Share
          </Button>
        </div>

        {/* Progress */}
        <div className="space-y-3">
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold text-foreground" data-testid={`text-current-amount-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              {formatCurrency(currentAmount)}
            </span>
            <span className="text-sm text-muted-foreground" data-testid={`text-target-amount-${title.toLowerCase().replace(/\s+/g, '-')}`}>
              of {formatCurrency(targetAmount)}
            </span>
          </div>
          <ProgressBar value={currentAmount} max={targetAmount} />
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2">
          {targetDate && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              {daysUntilTarget !== null && daysUntilTarget > 0 ? (
                <span data-testid={`text-days-remaining-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                  {daysUntilTarget} days left
                </span>
              ) : (
                <span className="text-destructive" data-testid={`text-overdue-${title.toLowerCase().replace(/\s+/g, '-')}`}>
                  Overdue
                </span>
              )}
            </div>
          )}
          <Button 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              onAddProgress?.();
              console.log('Add progress clicked for goal:', title);
            }}
            data-testid="button-add-progress"
          >
            <Plus className="w-4 h-4 mr-1" />
            Add Progress
          </Button>
        </div>
      </div>
    </Card>
  );
}