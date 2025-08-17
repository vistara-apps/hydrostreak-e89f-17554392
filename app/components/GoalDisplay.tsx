"use client";

interface GoalDisplayProps {
  progress: number;
  goal: number;
}

export function GoalDisplay({ progress, goal }: GoalDisplayProps) {
  const percentage = Math.min((progress / goal) * 100, 100);
  const isComplete = progress >= goal;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="heading">Today's Goal</div>
        <div className="caption text-text-muted">
          {progress}/{goal} glasses
        </div>
      </div>
      
      <div className="w-full bg-border rounded-full h-3 overflow-hidden">
        <div 
          className={`h-full transition-all duration-300 ${
            isComplete ? 'bg-accent' : 'bg-primary'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {isComplete && (
        <div className="text-center">
          <div className="text-accent font-semibold animate-fade-in">
            🎉 Goal Complete! Keep it up!
          </div>
        </div>
      )}
    </div>
  );
}
