"use client";

interface NotificationToggleProps {
  enabled: boolean;
  onToggle: () => void;
  canNotify: boolean;
}

export function NotificationToggle({ enabled, onToggle, canNotify }: NotificationToggleProps) {
  if (!canNotify) {
    return (
      <div className="text-center text-text-muted caption">
        Save frame to enable hydration reminders
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-4 bg-surface border border-border rounded-lg">
      <div>
        <div className="body font-medium">Hydration Reminders</div>
        <div className="caption text-text-muted">Get notified to drink water</div>
      </div>
      <button
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          enabled ? 'bg-primary' : 'bg-border'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );
}
