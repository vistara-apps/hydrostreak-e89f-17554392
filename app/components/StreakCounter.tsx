"use client";

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakCounter({ currentStreak, longestStreak }: StreakCounterProps) {
  return (
    <div className="text-center space-y-4">
      <div>
        <div className="display text-primary">{currentStreak}</div>
        <div className="caption text-text-muted">Current Streak</div>
      </div>
      
      <div className="flex justify-center space-x-8">
        <div className="text-center">
          <div className="heading text-accent">{longestStreak}</div>
          <div className="caption text-text-muted">Best Streak</div>
        </div>
        <div className="text-center">
          <div className="heading text-text-default">💧</div>
          <div className="caption text-text-muted">Days</div>
        </div>
      </div>
    </div>
  );
}
