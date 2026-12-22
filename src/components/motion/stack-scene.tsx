"use client";

import { motion, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { easeOut } from "./reveal";

/**
 * One booking from the Doctor Appointment System, shown as the three layers it
 * passes through. The visitor picks a layer; on load it plays through once.
 */
const layers: { id: string; label: string; caption: string; content: ReactNode }[] = [
  {
    id: "interface",
    label: "Interface",
    caption: "A patient picks a time in the React interface.",
    content: (
      <div className="flex h-full flex-col justify-between font-sans">
        <p className="text-[17px] font-medium">Book an appointment</p>
        <div className="flex gap-2">
          {["Tue 22", "Wed 23", "Thu 24", "Fri 25"].map((day, i) => (
            <span key={day} className={cn("flex-1 rounded-lg py-2.5 text-center text-[13px]", i === 2 ? "bg-accent text-white" : "bg-raised")}>
              {day}
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          {["11:30", "12:00", "12:30", "13:00"].map((time, i) => (
            <span key={time} className={cn("flex-1 rounded-lg border py-2 text-center text-[13px]", i === 1 ? "border-accent-text text-accent-text" : "border-line-strong")}>
              {time}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "api",
    label: "API",
    caption: "The API checks who is asking and that the slot is still free.",
    content: (
      <pre className="font-mono text-[13px] leading-[1.75]">
        <span className="text-accent-text">POST</span> /api/user/book-appointment{"\n"}
        <span className="text-muted">1</span> authUser(token){"\n"}
        <span className="text-muted">2</span> doctor.available{"\n"}
        <span className="text-muted">3</span> slot not taken{"\n"}
        <span className="text-muted">4</span> appointment.save(){"\n"}
        <span className="text-ok">success: true</span>
      </pre>
    ),
  },
  {
    id: "database",
    label: "Database",
    caption: "MongoDB stores the appointment and marks the slot as taken.",
    content: (
      <pre className="font-mono text-[13px] leading-[1.75]">
        <span className="text-muted">appointments</span>
        {"\n{"}
        {"\n  "}slotDate: <span className="text-accent-text">&quot;24/12/2026&quot;</span>,{"\n  "}slotTime:{" "}
        <span className="text-accent-text">&quot;12:00 PM&quot;</span>,{"\n  "}cancelled: false,{"\n  "}isCompleted: false
        {"\n}"}
      </pre>
    ),
  },
];

const GAP = 118;

export function StackScene() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (touched || reduceMotion) return;
    const steps = [1, 2, 0];
    const timers = steps.map((layer, i) => setTimeout(() => setActive(layer), 3000 + i * 2200));
    return () => timers.forEach(clearTimeout);
  }, [touched, reduceMotion]);

  const choose = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  return (
    <motion.div
      data-motion
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.35 }}
      className="mx-auto w-full max-w-[30rem]"
    >
      <div aria-hidden="true" className="relative h-[21rem] sm:h-[31rem]">
        <div className="absolute top-0 left-1/2 h-[31rem] w-[30rem] origin-top -translate-x-1/2 scale-[0.68] sm:scale-100">
          {/* Drawn from the bottom layer up so each one covers the line below it. */}
          {[2, 1, 0].map((index) => {
            const layer = layers[index];
            const isActive = index === active;
            return (
              <div key={layer.id} className="absolute inset-x-0" style={{ top: index * GAP }}>
                {index < 2 && (
                  <span className="absolute left-[69%] w-px border-l border-dashed border-line-strong" style={{ top: 128, height: GAP }}>
                    <span
                      className="absolute top-0 -left-[4.5px] size-2 animate-pulse-down rounded-full bg-accent-text motion-reduce:hidden"
                      style={{ "--travel": `${GAP}px`, animationDelay: `${index * 1.3}s` } as React.CSSProperties}
                    />
                  </span>
                )}
                <motion.div
                  initial={{ y: -46 - (2 - index) * 26, opacity: 0 }}
                  // Layers above the chosen one lift away and fade, so its content can be read.
                  animate={{ y: index < active ? -64 : isActive ? -10 : 0, opacity: index < active ? 0.22 : 1 }}
                  transition={{ duration: 0.8, ease: easeOut }}
                >
                  <div className="grid h-64 animate-float place-items-center" style={{ animationDelay: `${index * -1.8}s` }}>
                    <div
                      onClick={() => choose(index)}
                      className={cn(
                        "h-[14rem] w-[22rem] shrink-0 cursor-pointer rounded-2xl border p-6 shadow-lift transition-[background-color,border-color,color] duration-500 [transform:rotateX(52deg)_rotateZ(-38deg)]",
                        isActive ? "border-accent-text bg-surface text-fg" : "border-line-strong bg-bg text-fg/65",
                      )}
                    >
                      {layer.content}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      <div role="group" aria-label="Follow one booking through the stack" className="mt-3 grid grid-cols-3 rounded-xl border border-line bg-surface p-1">
        {layers.map((layer, index) => (
          <button
            key={layer.id}
            type="button"
            aria-pressed={index === active}
            onClick={() => choose(index)}
            className={cn("relative h-10 rounded-lg text-[0.95rem] transition-colors", index === active ? "text-fg" : "text-muted hover:text-fg")}
          >
            {index === active && (
              <motion.span
                layoutId="active-layer"
                className="absolute inset-0 rounded-lg bg-raised"
                transition={{ type: "spring", stiffness: 380, damping: 34 }}
              />
            )}
            <span className="relative">{layer.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 min-h-12 text-center text-[0.95rem] text-muted">{layers[active].caption}</p>
    </motion.div>
  );
}
