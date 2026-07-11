import { Code2 } from "lucide-react";
import { cx } from "@/lib/utils";

export function FallbackVisual({
  title,
  label = "Visual pending",
  className,
}: {
  title: string;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cx(
        "flex aspect-[4/3] min-h-64 flex-col justify-between overflow-hidden rounded-xl border border-dashed border-border bg-[linear-gradient(135deg,var(--surface),var(--soft))] p-6",
        className,
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-border bg-background text-accent">
        <Code2 aria-hidden="true" size={24} />
      </div>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{label}</p>
        <p className="mt-3 max-w-sm text-xl font-semibold text-primary">{title}</p>
      </div>
    </div>
  );
}
