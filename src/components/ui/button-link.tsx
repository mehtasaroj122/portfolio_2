import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight, Lock } from "lucide-react";
import { cx, isExternalUrl } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary: "border-accent bg-accent text-white shadow-accent",
  secondary: "border-border bg-surface text-primary hover:border-accent/60",
  ghost: "border-transparent bg-transparent text-secondary hover:text-primary",
};

export function ButtonLink({
  href,
  children,
  variant = "secondary",
  icon: Icon,
  unavailableLabel = "Unavailable",
  className,
  download,
}: {
  href: string | null;
  children: React.ReactNode;
  variant?: ButtonVariant;
  icon?: LucideIcon;
  unavailableLabel?: string;
  className?: string;
  download?: boolean;
}) {
  const base = cx(
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition duration-200 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
    href ? "hover:-translate-y-0.5" : "cursor-not-allowed opacity-60",
    variants[variant],
    className,
  );

  const content = (
    <>
      {Icon ? <Icon aria-hidden="true" size={17} /> : null}
      <span>{href ? children : unavailableLabel}</span>
      {href && isExternalUrl(href) ? <ArrowUpRight aria-hidden="true" size={16} /> : null}
      {!href ? <Lock aria-hidden="true" size={15} /> : null}
    </>
  );

  if (!href) {
    return (
      <span aria-disabled="true" className={base} title={unavailableLabel}>
        {content}
      </span>
    );
  }

  if (isExternalUrl(href)) {
    return (
      <a className={base} href={href} target="_blank" rel="noreferrer" download={download}>
        {content}
      </a>
    );
  }

  return (
    <Link className={base} href={href} download={download}>
      {content}
    </Link>
  );
}
