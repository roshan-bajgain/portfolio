"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { easeOut } from "./motion/reveal";

/** Project picture in a window frame. Several images get a switcher underneath. */
export function ProjectGallery({ images, title, sizes }: { images: Project["images"]; title: string; sizes: string }) {
  const [index, setIndex] = useState(0);
  const image = images[index];

  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-lift">
        <div aria-hidden="true" className="flex h-9 items-center gap-1.5 border-b border-line px-4">
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
          <i className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <div className="relative aspect-[8/5] overflow-hidden bg-raised">
          <AnimatePresence initial={false}>
            <motion.div
              key={image.label}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes={sizes}
                placeholder="blur"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover/project:scale-[1.035] motion-reduce:transform-none"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      {images.length > 1 && (
        <div role="group" aria-label={`${title} screens`} className="mt-4 flex flex-wrap gap-1">
          {images.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={cn(
                "h-10 rounded-lg px-3.5 text-[0.95rem] transition-colors",
                i === index ? "bg-raised text-fg" : "text-muted hover:text-fg",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
