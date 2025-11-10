import React, { useState, useEffect } from "react";

export default function Countdown({ seconds = 900 }) { // 15 minutes = 900 s
  const [time, setTime] = useState(seconds);

  useEffect(() => {
    if (time <= 0) return;
    const t = setInterval(() => setTime((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [time]);

  const mins = String(Math.floor(time / 60)).padStart(2, "0");
  const secs = String(time % 60).padStart(2, "0");

  return (
    <span className="font-mono text-sm text-gray-600">
      ⏳ {mins}:{secs}
    </span>
  );
}
