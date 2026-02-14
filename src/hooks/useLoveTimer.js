import { useEffect, useState } from "react";

export default function useLoveTimer(startDate) {
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(startDate);
      const diff = now - start;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);

      setTime({ days, hours, minutes });
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return time;
}
