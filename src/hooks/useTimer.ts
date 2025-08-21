import { useState, useEffect } from 'react';

export const useTimer = (initialTime: number = 0): [number, () => void, () => void, () => void] => {
  const [time, setTime] = useState(initialTime);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (running) {
      interval = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else if (!running && time !== 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running, time]);

  const start = () => setRunning(true);
  const stop = () => setRunning(false);
  const reset = () => setTime(initialTime);

  return [time, start, stop, reset];
};