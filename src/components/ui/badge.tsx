import type { ReactNode } from "react";

export function Badge({ children }: { children: ReactNode }) {
  return <li className="rounded-lg bg-raised px-2.5 py-1 text-sm text-fg/85">{children}</li>;
}
