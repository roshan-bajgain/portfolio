"use client";

import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
import { socials } from "@/data/site";
import type { Streak } from "@/lib/streak";
import { cn } from "@/lib/utils";

const github = socials.find((social) => social.id === "github")!;

const days = (count: number) => `${count} ${count === 1 ? "day" : "days"}`;
const formatDay = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(date).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });

export function GitHubStreak() {
  const [streak, setStreak] = useState<Streak | "loading" | "failed">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/streak", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then((data: Streak) => setStreak(data))
      .catch(() => {
        if (!controller.signal.aborted) setStreak("failed");
      });
    return () => controller.abort();
  }, []);

  const loaded = typeof streak === "object" ? streak : null;
  // Between streaks, show the best one instead of a zero.
  const running = loaded !== null && loaded.current > 0;

  return (
    <div className="flex min-h-54 flex-wrap content-center items-center sm:min-h-36 justify-between gap-x-10 gap-y-6 rounded-2xl border border-line bg-surface p-6 sm:px-8">
      <div className="flex items-center gap-5">
        <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-text">
          <Flame aria-hidden className="size-7" />
        </span>
        <div>
          <h3 className="text-muted">{loaded && !running ? "Longest GitHub streak this past year" : "Daily GitHub streak"}</h3>
          {loaded && <p className="text-4xl tracking-tight tabular-nums">{days(running ? loaded.current : loaded.longest)}</p>}
          {running && <p className="mt-1 text-sm text-muted">Longest this past year: {days(loaded.longest)}</p>}
          {streak === "loading" && <p className="mt-1 text-muted">Checking GitHub…</p>}
          {streak === "failed" && (
            <a href={github.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-accent-text underline underline-offset-4">
              See my activity on GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      {loaded && (
        <ul aria-label="Last 7 days" className="flex gap-2 sm:gap-3">
          {loaded.week.map((day) => (
            <li key={day.date} className="text-center">
              <span aria-hidden className={cn("block size-8 rounded-lg sm:size-9", day.active ? "bg-accent" : "bg-raised")} />
              <span aria-hidden className="mt-1.5 block text-sm text-muted">
                {formatDay(day.date, { weekday: "short" })}
              </span>
              <span className="sr-only">
                {formatDay(day.date, { weekday: "long", month: "long", day: "numeric" })}: {day.active ? "contributed" : "no contributions"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
