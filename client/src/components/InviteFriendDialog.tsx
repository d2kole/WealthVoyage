import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Copy, Share2, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InviteFriendDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goalTitle: string;
  shareableLink?: string;
}

export default function InviteFriendDialog({
  open,
  onOpenChange,
  goalTitle,
  shareableLink = "https://savingsapp.com/goal/share/abc123"
}: InviteFriendDialogProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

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

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Check out my savings goal: ${goalTitle}`,
          text: `I'm working towards my savings goal "${goalTitle}". Follow my progress!`,
          url: shareableLink,
        });
        console.log('Share dialog opened');
      } catch (err) {
        console.error('Error sharing:', err);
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
            <div className="text-lg font-semibold" data-testid="text-shared-goal-title">{goalTitle}</div>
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

          <div className="flex gap-3 pt-4">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
              data-testid="button-close-invite"
            >
              Close
            </Button>
            <Button
              onClick={handleShare}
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