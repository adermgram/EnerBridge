"use client";
import { useState, useEffect } from "react";

export function useLiveClock() {
  const [time, setTime] = useState(() => formatWAT());

  useEffect(() => {
    const id = setInterval(() => setTime(formatWAT()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function formatWAT() {
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
  const hhmm = now.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
  });
  return `${day} · ${hhmm} WAT`;
}
