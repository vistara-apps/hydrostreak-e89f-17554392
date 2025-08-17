"use client";

import {
  useMiniKit,
  useAddFrame,
  useOpenUrl,
  usePrimaryButton,
  useNotification,
} from "@coinbase/onchainkit/minikit";
import {
  Name,
  Identity,
  Address,
  Avatar,
  EthBalance,
} from "@coinbase/onchainkit/identity";
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownDisconnect,
} from "@coinbase/onchainkit/wallet";
import { useEffect, useState, useCallback } from "react";
import { StreakCounter } from "./components/StreakCounter";
import { LogButton } from "./components/LogButton";
import { GoalDisplay } from "./components/GoalDisplay";
import { NotificationToggle } from "./components/NotificationToggle";

export default function App() {
  const { setFrameReady, isFrameReady, context } = useMiniKit();
  const [frameAdded, setFrameAdded] = useState(false);
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [todayGoal] = useState(8); // 8 glasses of water
  const [todayProgress, setTodayProgress] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const addFrame = useAddFrame();
  const openUrl = useOpenUrl();
  const sendNotification = useNotification();

  useEffect(() => {
    if (!isFrameReady) {
      setFrameReady();
    }
  }, [setFrameReady, isFrameReady]);

  const handleAddFrame = useCallback(async () => {
    const frameAdded = await addFrame();
    setFrameAdded(Boolean(frameAdded));
  }, [addFrame]);

  const handleLogWater = useCallback(() => {
    const newProgress = todayProgress + 1;
    setTodayProgress(newProgress);
    
    if (newProgress >= todayGoal) {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      if (newStreak > longestStreak) {
        setLongestStreak(newStreak);
      }
    }
  }, [todayProgress, todayGoal, currentStreak, longestStreak]);

  const handleNotificationToggle = useCallback(async () => {
    const newState = !notificationsEnabled;
    setNotificationsEnabled(newState);
    
    if (newState && context?.client.added) {
      try {
        await sendNotification({
          title: "HydroStreak Reminders Enabled! 💧",
          body: "We'll help you stay hydrated throughout the day."
        });
      } catch (error) {
        console.error('Failed to send notification:', error);
      }
    }
  }, [notificationsEnabled, context?.client.added, sendNotification]);

  usePrimaryButton(
    { text: "Log Water 💧" },
    handleLogWater
  );

  const saveFrameButton = context && !context.client.added ? (
    <button
      onClick={handleAddFrame}
      className="btn-secondary text-sm"
    >
      + Save Frame
    </button>
  ) : frameAdded ? (
    <div className="flex items-center space-x-1 text-sm font-medium text-primary animate-fade-in">
      <span>✓ Saved</span>
    </div>
  ) : null;

  return (
    <div className="flex flex-col min-h-screen bg-bg">
      <div className="w-full max-w-md mx-auto px-4 py-3">
        <header className="flex justify-between items-center mb-4">
          <div>
            <Wallet className="z-10">
              <ConnectWallet>
                <Name className="text-inherit" />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
          <div>{saveFrameButton}</div>
        </header>

        <main className="flex-1 space-y-6">
          <div className="text-center">
            <h1 className="display text-primary mb-2">HydroStreak</h1>
            <p className="body text-text-muted">Build your hydration habit, one drop at a time</p>
          </div>

          <div className="card animate-scale-in">
            <StreakCounter 
              currentStreak={currentStreak}
              longestStreak={longestStreak}
            />
          </div>

          <div className="card animate-scale-in">
            <GoalDisplay 
              progress={todayProgress}
              goal={todayGoal}
            />
          </div>

          <div className="space-y-4">
            <LogButton 
              onLog={handleLogWater}
              progress={todayProgress}
              goal={todayGoal}
            />
            
            <NotificationToggle 
              enabled={notificationsEnabled}
              onToggle={handleNotificationToggle}
              canNotify={Boolean(context?.client.added)}
            />
          </div>
        </main>

        <footer className="mt-6 pt-4 flex justify-center">
          <button
            onClick={() => openUrl("https://base.org/builders/minikit")}
            className="text-text-muted text-xs hover:text-text-default transition-colors"
          >
            Built on Base with MiniKit
          </button>
        </footer>
      </div>
    </div>
  );
}
