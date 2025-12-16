"use client";

import { useState, useEffect } from 'react';
import { askNotificationPermission } from '../utils/notifications';

interface TimerProps {
  fastingHours: number;
  onFastComplete: () => void;
}

export default function Timer({ fastingHours, onFastComplete }: TimerProps) {
  const [isActive, setIsActive] = useState(false);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(fastingHours * 3600 * 1000);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && endTime) {
      interval = setInterval(() => {
        const now = new Date().getTime();
        const remaining = endTime - now;

        if (remaining <= 0) {
          clearInterval(interval!);
          if (!isCompleted) {
            onFastComplete();
            setIsCompleted(true);
          }
          setTimeRemaining(0);
        } else {
          setTimeRemaining(remaining);
        }
      }, 1000);
    } else {
      clearInterval(interval!);
    }

    return () => {
      if(interval) clearInterval(interval);
    };
  }, [isActive, endTime, onFastComplete, isCompleted]);

  const toggleTimer = () => {
    if (isActive) {
      // Resetting the timer
      setIsActive(false);
      setEndTime(null);
      setTimeRemaining(fastingHours * 3600 * 1000);
      setIsCompleted(false);
    } else {
      // Starting a new fast
      askNotificationPermission(); // Ask for permission
      const now = new Date().getTime();
      const newEndTime = now + fastingHours * 3600 * 1000;
      setEndTime(newEndTime);
      setIsActive(true);
      setIsCompleted(false); // Reset completion state for the new fast
    }
  };

  const formatTime = (ms: number) => {
    if (ms <= 0 && isCompleted) return "Puasa Selesai!";
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
    const minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const buttonStyle = "w-full p-3 font-bold border-2 border-foreground rounded-md shadow-neobrutal transition-all duration-150 hover:scale-[1.02] active:shadow-none active:translate-x-1 active:translate-y-1";

  const isEndingSoon = timeRemaining < 10000 && timeRemaining > 0;

  return (
    <div className="flex flex-col items-center justify-center space-y-8">
      <div className={`text-6xl font-bold font-mono text-center ${isEndingSoon ? 'animate-pulse text-accent' : ''}`}>
        {formatTime(timeRemaining)}
      </div>
      <button 
        onClick={toggleTimer} 
        className={`${buttonStyle} ${isActive ? 'bg-accent text-white' : 'bg-primary'}`}
        // Disable button if fast is completed but not yet reset
        disabled={isCompleted && timeRemaining <= 0}
      >
        {isActive ? 'Selesaikan Puasa' : 'Mulai Puasa'}
      </button>
    </div>
  );
}
