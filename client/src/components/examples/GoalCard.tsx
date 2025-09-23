import GoalCard from '../GoalCard';

export default function GoalCardExample() {
  return (
    <div className="space-y-4 p-6 max-w-md">
      <GoalCard
        id="1"
        title="Emergency Fund"
        category="General Savings"
        targetAmount={5000}
        currentAmount={3750}
        targetDate="2025-06-01"
        onAddProgress={() => console.log('Add progress clicked')}
        onShare={() => console.log('Share clicked')}
        onViewDetails={() => console.log('View details clicked')}
      />
      <GoalCard
        id="2"
        title="Dream Vacation"
        category="Vacation"
        targetAmount={2500}
        currentAmount={650}
        targetDate="2025-12-01"
        onAddProgress={() => console.log('Add progress clicked')}
        onShare={() => console.log('Share clicked')}
        onViewDetails={() => console.log('View details clicked')}
      />
      <GoalCard
        id="3"
        title="New Car"
        category="Car Purchase"
        targetAmount={15000}
        currentAmount={12000}
        onAddProgress={() => console.log('Add progress clicked')}
        onShare={() => console.log('Share clicked')}
        onViewDetails={() => console.log('View details clicked')}
      />
    </div>
  );
}