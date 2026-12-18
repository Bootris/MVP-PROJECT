"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});
const zoneFormat = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.timeZone,
  timeZoneName: "short",
});

function read() {
  const now = new Date();
  const zone = zoneFormat.formatToParts(now).find((p) => p.type === "timeZoneName")?.value ?? "CET";
  return { time: timeFormat.format(now), zone };
}

/** Live local time in Niš. Renders a stable placeholder until mounted. */
export function Clock({ zoneClassName }: { zoneClassName?: string }) {
  const [now, setNow] = useState<{ time: string; zone: string } | null>(null);

  useEffect(() => {
    const tick = () => setNow(read());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time suppressHydrationWarning className="tabular-nums">
      {now?.time ?? "--:--:--"}
      <span className={zoneClassName}> {now?.zone ?? "CET"}</span>
    </time>
  );
}
