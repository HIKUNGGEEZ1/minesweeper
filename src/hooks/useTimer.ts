import { useState, useEffect, useCallback } from 'react';

export function useTimer(isPlaying: boolean) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    let interval: number | undefined;
    if (isPlaying) {
      interval = window.setInterval(() => {
        setSeconds(s => Math.min(s + 1, 999));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const resetTimer = useCallback(() => setSeconds(0), []);

  return { seconds, resetTimer };
}
