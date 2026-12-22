"use client";

import { Pause, Play } from "lucide-react";
import { type ReactNode, useState } from "react";

/** Moves its children sideways forever. Pauses on hover or with the button. */
export function MarqueeTrack({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="flex items-center border-y border-line">
      <div className="min-w-0 flex-1 overflow-clip mask-x-from-90% py-6">
        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: "paused" } : undefined}
        >
          {children}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? "Play moving technology list" : "Pause moving technology list"}
        className="mr-3 grid size-11 shrink-0 place-items-center rounded-xl text-muted transition-colors hover:bg-raised hover:text-fg motion-reduce:hidden [&_svg]:size-4"
      >
        {paused ? <Play /> : <Pause />}
      </button>
    </div>
  );
}
