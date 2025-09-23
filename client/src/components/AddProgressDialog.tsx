import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, DollarSign } from "lucide-react";

interface AddProgressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goalTitle: string;
  currentAmount: number;
  targetAmount: number;
  onAddProgress?: (amount: number) => void;
}

export default function AddProgressDialog({
  open,
  onOpenChange,
  goalTitle,
  currentAmount,
  targetAmount,
  onAddProgress
}: AddProgressDialogProps) {
  const [amount, setAmount] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const progressAmount = parseFloat(amount);
    if (progressAmount > 0) {
      onAddProgress?.(progressAmount);
      console.log(`Added $${progressAmount} to ${goalTitle}`);
      setAmount("");
      onOpenChange(false);
    }
  };

  const newTotal = currentAmount + parseFloat(amount || "0");
  const willComplete = newTotal >= targetAmount;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle data-testid="text-progress-dialog-title">Add Progress to {goalTitle}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span>Current Amount:</span>
              <span className="font-medium" data-testid="text-current-progress-amount">{formatCurrency(currentAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Target Amount:</span>
              <span className="font-medium" data-testid="text-target-progress-amount">{formatCurrency(targetAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Remaining:</span>
              <span className="font-medium text-muted-foreground" data-testid="text-remaining-amount">
                {formatCurrency(Math.max(0, targetAmount - currentAmount))}
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount to Add</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-9"
                  data-testid="input-progress-amount"
                />
              </div>
            </div>

            {amount && parseFloat(amount) > 0 && (
              <div className="bg-primary/5 rounded-lg p-3 space-y-1">
                <div className="flex justify-between text-sm">
                  <span>New Total:</span>
                  <span className="font-semibold" data-testid="text-new-total">{formatCurrency(newTotal)}</span>
                </div>
                {willComplete && (
                  <div className="text-success text-sm font-medium flex items-center gap-1" data-testid="text-goal-complete">
                    🎉 Goal will be completed!
                  </div>
                )}
              </div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setAmount("");
                  onOpenChange(false);
                }}
                className="flex-1"
                data-testid="button-cancel-progress"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                className="flex-1" 
                disabled={!amount || parseFloat(amount) <= 0}
                data-testid="button-add-progress-confirm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Progress
              </Button>
            </div>
          </form>
        </div>
      </DialogContent>
    </Dialog>
  );
}