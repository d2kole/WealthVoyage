import AddGoalDialog from '../AddGoalDialog';

export default function AddGoalDialogExample() {
  return (
    <div className="p-6 max-w-sm">
      <AddGoalDialog
        onAddGoal={(goal) => console.log('New goal created:', goal)}
      />
    </div>
  );
}