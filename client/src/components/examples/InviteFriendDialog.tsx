import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/toaster";
import InviteFriendDialog from '../InviteFriendDialog';

export default function InviteFriendDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6 max-w-sm">
      <Button onClick={() => setOpen(true)}>
        Open Invite Friend Dialog
      </Button>
      
      <InviteFriendDialog
        open={open}
        onOpenChange={setOpen}
        goalTitle="Dream Vacation"
        shareableLink="https://savingsapp.com/goal/share/vacation123"
      />
      
      <Toaster />
    </div>
  );
}