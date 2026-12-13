import { useEffect, useState } from 'react';

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  launched: boolean;
  accessibleSummary: string;
}

function computeCountdown(targetMs: number): CountdownState {
  const now = Date.now();
  const diff = Math.max(0, targetMs - now);
  if (diff === 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      launched: true,
      accessibleSummary: 'Prism 1 and Prism 1 Max are now open for ordering.',
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    launched: false,
    accessibleSummary: `${days} days, ${hours} hours, and ${minutes} minutes until launch.`,
  };
}

export function useCountdown(targetIso: string): CountdownState {
  const targetMs = Date.parse(targetIso);
  const [state, setState] = useState<CountdownState>(() => computeCountdown(targetMs));

  useEffect(() => {
    setState(computeCountdown(targetMs));
    const timer = window.setInterval(() => {
      setState(computeCountdown(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  return state;
}
