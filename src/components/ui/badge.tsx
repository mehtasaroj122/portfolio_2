import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-border bg-surface/80 px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
