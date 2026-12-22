import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Shared = { label: string; name: string; error?: string };
type FieldProps = Shared &
  (({ multiline?: false } & ComponentProps<"input">) | ({ multiline: true } & ComponentProps<"textarea">));

/** Label, input and error message, connected so screen readers announce them together. */
export function Field({ label, name, error, className, ...props }: FieldProps) {
  const shared = {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
    className: cn(
      "w-full rounded-xl border bg-bg px-4 text-base text-fg transition-colors placeholder:text-muted hover:border-line-strong focus:border-accent-text focus:outline-none focus:ring-3 focus:ring-accent-soft",
      error ? "border-danger" : "border-line-strong/70",
    ),
  };
  const { multiline, ...rest } = props;

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...(rest as ComponentProps<"textarea">)} {...shared} className={cn(shared.className, "min-h-36 resize-y py-3")} />
      ) : (
        <input {...(rest as ComponentProps<"input">)} {...shared} className={cn(shared.className, "h-12")} />
      )}
      {error && (
        <p id={`${name}-error`} className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
