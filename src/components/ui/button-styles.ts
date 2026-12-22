import { cva } from "class-variance-authority";

/** One source for how every button and button-like link looks (shadcn/ui pattern). */
export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium whitespace-nowrap transition-colors disabled:opacity-60 [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-accent text-white hover:bg-[color-mix(in_oklab,var(--accent)_86%,white)]",
        outline: "border border-line-strong text-fg hover:border-accent-text hover:bg-accent-soft",
        ghost: "text-muted hover:bg-raised hover:text-fg",
      },
      size: {
        md: "h-11 px-5 text-[0.95rem]",
        lg: "h-13 px-6 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
