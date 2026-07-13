"use client";

import { useEffect, useState } from "react";

type Parts = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number): Parts {
  const now = Date.now();
  let d = Math.max(0, Math.floor((target - now) / 1000));
  const days = Math.floor(d / 86400);
  d -= days * 86400;
  const hours = Math.floor(d / 3600);
  d -= hours * 3600;
  const minutes = Math.floor(d / 60);
  const seconds = d - minutes * 60;
  return { days, hours, minutes, seconds };
}

const UNITS: { key: keyof Parts; label: string }[] = [
  { key: "days", label: "дней" },
  { key: "hours", label: "часов" },
  { key: "minutes", label: "минут" },
  { key: "seconds", label: "секунд" },
];

export function Countdown({
  targetISO,
  variant = "light",
  layout = "boxes",
}: {
  targetISO: string;
  variant?: "light" | "dark";
  layout?: "boxes" | "inline";
}) {
  const target = new Date(targetISO).getTime();
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(diff(target));
    const id = setInterval(() => setParts(diff(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  const dark = variant === "dark";

  if (layout === "inline") {
    return (
      <div className="text-center">
        <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-blue-300">
          До начала форума осталось:
        </div>
        <div className="flex items-start justify-center gap-6 sm:gap-9">
          {UNITS.map(({ key, label }) => (
            <div key={key} className="flex flex-col items-center">
              <span className="font-display text-4xl font-extrabold leading-none tabular-nums text-white sm:text-5xl">
                {parts ? String(parts[key]).padStart(2, "0") : "—"}
              </span>
              <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.15em] text-blue-300">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div
        className={
          "mb-3 text-xs font-semibold uppercase tracking-[0.18em] " +
          (dark ? "text-blue-300" : "text-muted")
        }
      >
        До начала форума осталось
      </div>
      <div className="flex gap-2.5 sm:gap-3">
        {UNITS.map(({ key, label }) => (
          <div
            key={key}
            className={
              "flex min-w-[64px] flex-col items-center rounded-2xl px-3 py-3 sm:min-w-[76px] sm:px-4 " +
              (dark
                ? "bg-white/10 ring-1 ring-white/15 backdrop-blur"
                : "bg-white shadow-card ring-1 ring-line")
            }
          >
            <span
              className={
                "font-display text-3xl font-extrabold tabular-nums sm:text-4xl " +
                (dark ? "text-white" : "text-navy")
              }
            >
              {parts ? String(parts[key]).padStart(2, "0") : "—"}
            </span>
            <span
              className={
                "mt-1 text-[11px] font-medium uppercase tracking-wide " +
                (dark ? "text-blue-300" : "text-muted")
              }
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
