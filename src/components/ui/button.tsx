"use client";

import type { VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button-styles";

type Look = VariantProps<typeof buttonStyles>;

const press = {
  whileHover: { y: -2 },
  whileTap: { y: 0, scale: 0.97 },
  transition: { type: "spring", stiffness: 420, damping: 26 },
} as const;

export function Button({ variant, size, className, ...props }: ComponentProps<typeof motion.button> & Look) {
  return <motion.button type="button" {...press} className={cn(buttonStyles({ variant, size }), className)} {...props} />;
}

/** A link that looks and moves like a button. Set `external` to open a new tab. */
export function ButtonLink({
  variant,
  size,
  className,
  external,
  ...props
}: ComponentProps<typeof motion.a> & Look & { external?: boolean }) {
  return (
    <motion.a
      {...press}
      {...(external && { target: "_blank", rel: "noreferrer" })}
      className={cn(buttonStyles({ variant, size }), className)}
      {...props}
    />
  );
}
