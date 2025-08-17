"use client";

interface LogButtonProps {
  onLog: () => void;
  progress: number;
  goal: number;
}

export function LogButton({ onLog, progress, goal }: LogButtonProps) {
  const isComplete = progress >= goal;
  
  return (
    <button
      onClick={onLog}
      className={`w-full btn-primary text-lg py-4 ${
        isComplete ? 'bg-accent hover:bg-accent/90' : ''
      } transform hover:scale-105 transition-all duration-150`}
    >
      {isComplete ? '🎉 Extra Hydration!' : '💧 Log Water'}
    </button>
  );
}
