import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Share2, Check, Mail, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Goal } from "@shared/schema";

interface InviteFriendDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goal: Goal | null;
}

export default function InviteFriendDialog({
  open,
  onOpenChange,
  goal
}: InviteFriendDialogProps) {
  const [copied, setCopied] = useState(false);
  const [shareableLink, setShareableLink] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (goal) {
      // Create a shareable URL with goal data encoded
      const goalData = {
        id: goal.id,
        title: goal.title,
        category: goal.category,
        targetAmount: goal.targetAmount,
        currentAmount: goal.currentAmount,
        targetDate: goal.targetDate,
        createdAt: goal.createdAt,
      };
      
      const encodedData = encodeURIComponent(JSON.stringify(goalData));
      const baseUrl = window.location.origin;
      setShareableLink(`${baseUrl}/share?data=${encodedData}`);
    }
  }, [goal]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareableLink);
      setCopied(true);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard",
      });
      setTimeout(() => setCopied(false), 2000);
      console.log('Share link copied:', shareableLink);
    } catch (err) {
      console.error('Failed to copy link:', err);
      toast({
        title: "Failed to copy",
        description: "Please copy the link manually",
        variant: "destructive",
      });
    }
  };

  const handleShare = async (platform?: 'email' | 'sms') => {
    if (!goal) return;

    const progress = ((goal.currentAmount / goal.targetAmount) * 100).toFixed(1);
    const message = `Check out my savings goal "${goal.title}" on SavingsTracker! I'm ${progress}% of the way to my target. ${shareableLink}`;

    if (platform === 'email') {
      window.open(`mailto:?subject=My Savings Goal - ${goal.title}&body=${encodeURIComponent(message)}`);
      return;
    }

    if (platform === 'sms') {
      window.open(`sms:?body=${encodeURIComponent(message)}`);
      return;
    }

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Check out my savings goal: ${goal.title}`,
          text: message,
          url: shareableLink,
        });
        console.log('Share dialog opened');
      } catch (err) {
        console.error('Error sharing:', err);
        // Fallback to copy link
        handleCopyLink();
      }
    } else {
      // Fallback to copy link
      handleCopyLink();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle data-testid="text-invite-dialog-title">Invite Friends to Follow</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="text-center space-y-2">
            <div className="text-lg font-semibold" data-testid="text-shared-goal-title">{goal?.title}</div>
            <p className="text-sm text-muted-foreground">
              Share your goal with friends to stay motivated and get encouragement!
            </p>
          </div>

          <div className="space-y-3">
            <Label htmlFor="shareLink">Shareable Link</Label>
            <div className="flex gap-2">
              <Input
                id="shareLink"
                value={shareableLink}
                readOnly
                className="text-sm"
                data-testid="input-share-link"
              />
              <Button
                variant="outline"
                size="icon"
                onClick={handleCopyLink}
                data-testid="button-copy-link"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-success" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Quick Share Options */}
          <div className="space-y-2">
            <Label>Quick Share</Label>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('email')}
                className="flex-1"
                data-testid="button-share-email"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleShare('sms')}
                className="flex-1"
                data-testid="button-share-sms"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                SMS
              </Button>
            </div>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Share link includes current goal progress</p>
            <p>• No account required for friends to view</p>
            <p>• Link updates automatically as you make progress</p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              data-testid="button-close-invite"
            >
              Close
            </Button>
            <Button
              onClick={() => handleShare()}
              className="flex-1"
              data-testid="button-share-goal"
            >
              <Share2 className="w-4 h-4 mr-1" />
              Share Goal
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}