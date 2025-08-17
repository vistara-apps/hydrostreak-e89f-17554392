
"use client";

interface UserData {
  fid: string;
  currentStreak: number;
  longestStreak: number;
  lastWaterLogTimestamp: number;
  hydrationGoal: number;
  dailyLogs: number;
}

interface StatsModalProps {
  userData: UserData;
  onClose: () => void;
}

export function StatsModal({ userData, onClose }: StatsModalProps) {
  const stats = [
    {
      label: "Current Streak",
      value: `${userData.currentStreak} days`,
      icon: "🔥"
    },
    {
      label: "Longest Streak",
      value: `${userData.longestStreak} days`,
      icon: "🏆"
    },
    {
      label: "Today's Progress",
      value: `${userData.dailyLogs} glasses`,
      icon: "💧"
    },
    {
      label: "Daily Goal",
      value: `${userData.hydrationGoal}ml`,
      icon: "🎯"
    }
  ];

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fade-in"
      onClick={handleBackdropClick}
    >
      <div className="bg-surface rounded-lg p-6 mx-4 w-full max-w-sm animate-scale-in">
        <div className="flex justify-between items-center mb-4">
          <h2 className="goal-text">Your Stats</h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text-default text-xl"
          >
            ✕
          </button>
        </div>
        
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
              <div className="flex items-center space-x-3">
                <span className="text-xl">{stat.icon}</span>
                <span className="body-text">{stat.label}</span>
              </div>
              <span className="body-text font-semibold">{stat.value}</span>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-primary/10 rounded-md">
          <p className="caption-text text-center">
            Keep up the great work! Every drop counts towards building a healthier you. 💪
          </p>
        </div>
      </div>
    </div>
  );
}
