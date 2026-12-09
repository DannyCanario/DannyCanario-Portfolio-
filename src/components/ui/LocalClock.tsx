"use client";

import { useEffect, useState } from "react";

import { site } from "@/content/site";

export function LocalClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: site.timeZone,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();

    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <time suppressHydrationWarning dateTime={new Date().toISOString()}>
      {time ?? "--:--"}
    </time>
  );
}
