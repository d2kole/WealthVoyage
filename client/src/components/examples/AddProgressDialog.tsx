import { useState } from "react";
import { Button } from "@/components/ui/button";
import AddProgressDialog from '../AddProgressDialog';

export default function AddProgressDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-6 max-w-sm">
      <Button onClick={() => setOpen(true)}>
        Open Add Progress Dialog
      </Button>
      
      <AddProgressDialog
        open={open}
        onOpenChange={setOpen}
        goalTitle="Emergency Fund"
        currentAmount={3750}
        targetAmount={5000}
        onAddProgress={(amount) => console.log('Added progress:', amount)}
      />
    </div>
  );
}