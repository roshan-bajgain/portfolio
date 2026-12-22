import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({ title, children, className }: { title: string; children?: ReactNode; className?: string }) {
  return (
    <Reveal className={cn("mb-10 max-w-3xl sm:mb-14", className)}>
      <h2 className="text-title">{title}</h2>
      {children && <p className="mt-4 max-w-[58ch] text-lg text-muted">{children}</p>}
    </Reveal>
  );
}
